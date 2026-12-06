
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createAdminSession } from "@/lib/auth/session";

const LOGIN_WINDOW = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;

type LoginAttempt = {
  count: number;
  resetAt: number;
};

const globalForLogin = globalThis as typeof globalThis & {
  loginAttempts?: Map<string, LoginAttempt>;
};

const loginAttempts =
  globalForLogin.loginAttempts ??
  (globalForLogin.loginAttempts = new Map());

function checkLoginAttempts(ip: string) {
  const now = Date.now();
  const existing = loginAttempts.get(ip);

  if (!existing || now >= existing.resetAt) {
    loginAttempts.set(ip, {
      count: 1,
      resetAt: now + LOGIN_WINDOW,
    });
    return true;
  }

  if (existing.count >= MAX_LOGIN_ATTEMPTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).max(72),
});

export async function POST(request: NextRequest) {
  try {
    // Validate the browser origin against the request host.
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    let validOrigin = false;

    try {
      if (origin && host) {
        const originUrl = new URL(origin);
        validOrigin =
          originUrl.host === host &&
          ["http:", "https:"].includes(originUrl.protocol);
      }
    } catch {
      validOrigin = false;
    }

    if (!validOrigin) {
      return NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress =
      request.headers.get("x-real-ip") ||
      forwardedFor?.split(",")[0]?.trim() ||
      "unknown";

    if (!checkLoginAttempts(ipAddress)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many login attempts. Please try again after 15 minutes.",
        },
        {
          status: 429,
          headers: { "Retry-After": "900" },
        }
      );
    }

    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 4096) {
      return NextResponse.json(
        { success: false, message: "Request is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > 4096) {
      return NextResponse.json(
        { success: false, message: "Request is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request." },
        { status: 400 }
      );
    }

    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email and password.",
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();

    const admin = await prisma.adminUser.findUnique({
      where: { email },
      select: {
        id: true,
        passwordHash: true,
        isActive: true,
      },
    });

    if (
      !admin ||
      !admin.isActive ||
      !(await bcrypt.compare(
        parsed.data.password,
        admin.passwordHash
      ))
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    await createAdminSession(
      admin.id,
      ipAddress,
      request.headers.get("user-agent") || undefined
    );

    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
    });

    return NextResponse.json({
      success: true,
      message: "Login successful.",
      redirectTo: "/admin/dashboard",
    });
  } catch {
    console.error("Admin login failed.");

    return NextResponse.json(
      {
        success: false,
        message: "Unable to sign in. Please try again.",
      },
      { status: 500 }
    );
  }
}
