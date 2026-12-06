
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/session";

export const instant = false;


export default async function ProtectedAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
