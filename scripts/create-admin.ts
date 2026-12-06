
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma";
import { AdminRole } from "../src/generated/prisma/client";

async function main() {
  const terminal = createInterface({ input, output });

  try {
    const name = (await terminal.question("Admin name: ")).trim();
    const email = (await terminal.question("Admin email: "))
      .trim()
      .toLowerCase();

    const password = process.env.ADMIN_PASSWORD;

    if (!name || name.length > 150) {
      throw new Error("Enter a valid admin name (1-150 characters).");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      throw new Error("Enter a valid email address.");
    }

    if (!password || password.length < 12 || Buffer.byteLength(password) > 72) {
      throw new Error(
        "Password must be at least 12 characters and no more than 72 bytes."
      );
    }

    const existingSuperAdmin = await prisma.adminUser.count({
      where: { role: AdminRole.SUPER_ADMIN },
    });

    if (existingSuperAdmin > 0) {
      throw new Error(
        "A Super Admin already exists. Setup cannot create another one."
      );
    }

    const existingUser = await prisma.adminUser.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.adminUser.create({
      data: {
        name,
        email,
        passwordHash,
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
      },
    });

    console.log("\nSuper Admin account created successfully.");
    console.log(`Admin email: ${email}`);
    console.log("Keep your password private.");
  } finally {
    terminal.close();
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : "Admin setup failed."
  );
  process.exitCode = 1;
});
