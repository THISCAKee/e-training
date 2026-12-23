import { REGISTRATION_OPEN } from "@/lib/auth/registration";
// proxy.ts (Middleware for Next.js)

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (!REGISTRATION_OPEN && (pathname === "/register" || pathname === "/register-staff")) {
    return NextResponse.redirect(new URL("/login?error=RegistrationClosed", request.url));
  }

  // Get token from request
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  });

  const isLoggedIn = !!token;
  const userRole = token?.role as string | undefined;

  // กฎข้อที่ 1: ถ้าเป็น ADMIN และกำลังจะไปที่ /dashboard ให้ส่งไป /admin แทน
  if (userRole === "ADMIN" && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // กฎข้อที่ 2: ป้องกันหน้า Admin - ต้องเป็น ADMIN หรือ ORG_ADMIN เท่านั้น
  if (pathname.startsWith("/admin")) {
    if (userRole !== "ADMIN" && userRole !== "ORG_ADMIN") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // กฎข้อที่ 3: ป้องกันหน้า Dashboard ทั่วไป - ต้อง login
  if (pathname.startsWith("/dashboard")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // กฎข้อที่ 4: ผู้ใช้ที่ยังไม่ได้ระบุคณะ/หน่วยงาน (needsFaculty) ต้องเลือกก่อนใช้งานหน้าเรียน
  if (
    isLoggedIn &&
    token?.needsFaculty &&
    userRole !== "ADMIN" &&
    pathname !== "/complete-profile" &&
    pathname !== "/login"
  ) {
    const completeProfileUrl = request.nextUrl.clone();
    completeProfileUrl.pathname = "/complete-profile";
    completeProfileUrl.search = `?callbackUrl=${encodeURIComponent(
      `${pathname}${request.nextUrl.search}`,
    )}`;
    return NextResponse.redirect(completeProfileUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/courses/:path*",
    "/category/:path*",
    "/podcasts/:path*",
    "/library-talk/:path*",
    "/quiz/:path*",
    "/results/:path*",
    "/certificate/:path*",
    "/stats/:path*",
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/register",
    "/register-staff",
  ],
};
