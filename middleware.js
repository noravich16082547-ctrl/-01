import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Edge middleware can't use the `jsonwebtoken` (Node) package, so we use
// `jose` here just for verification. Keep JWT_SECRET in sync with lib/auth.js.
const COOKIE_NAME = "taeng_staff_token";

async function isValidToken(token, secret) {
  try {
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const isProtected =
    pathname.startsWith("/staff") && pathname !== "/staff/login";

  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const secret = new TextEncoder().encode(
    process.env.JWT_SECRET || "dev-secret-change-me"
  );

  if (!token || !(await isValidToken(token, secret))) {
    const loginUrl = new URL("/staff/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/staff/:path*"],
};
