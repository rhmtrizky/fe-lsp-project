import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Ambil token & user dari cookies
  const token = request.cookies.get("token")?.value;
  let user = null;
  const rawUser = request.cookies.get("user")?.value;
  if (rawUser) {
    try {
      user = JSON.parse(rawUser);
    } catch (e) {
      console.warn("Invalid user cookie JSON");
    }
  }

  const isAuth = pathname.startsWith("/auth");
  const isAdmin = pathname.startsWith("/admin");
  const isPublic =
    pathname === "/" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico";

  // Redirect user yang sudah login menjauhi /auth
  if (token && user && isAuth) {
    return NextResponse.redirect(
      new URL(user.role === "admin" ? "/admin" : "/", request.url)
    );
  }

  // Proteksi /admin: wajib login & role admin
  if (isAdmin) {
    if (!token || !user) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
    if (user.role !== "admin") {
      // Arahkan ke halaman unauthorized agar lebih jelas (buatkan page terpisah)
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  // Proteksi halaman non-public (kecuali /auth) untuk user belum login
  if (!token && !isPublic && !isAuth) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
