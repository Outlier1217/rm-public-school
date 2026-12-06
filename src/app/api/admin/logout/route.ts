
import { NextRequest, NextResponse } from "next/server";
import { destroyAdminSession } from "@/lib/auth/session";


export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (!origin || new URL(origin).origin !== request.nextUrl.origin) {
      return NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      );
    }

    await destroyAdminSession();

    return NextResponse.redirect(
      new URL("/admin/login", request.url),
      { status: 303 }
    );
  } catch {
    console.error("Admin logout failed.");

    return NextResponse.json(
      { success: false, message: "Unable to sign out. Please try again." },
      { status: 500 }
    );
  }
}
