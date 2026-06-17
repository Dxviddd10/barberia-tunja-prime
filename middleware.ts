import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "barberia-admin-session";

/**
 * Middleware de autenticación para rutas /admin/*.
 * Verifica la existencia de la cookie de sesión firmada.
 * La verificación criptográfica se realiza en cada route handler/server action
 * usando getAdminSession() de lib/auth.ts.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Sólo proteger rutas /admin que NO sean la página de login
  if (
    pathname.startsWith("/admin") &&
    pathname !== "/admin/login" &&
    !pathname.startsWith("/admin/login/")
  ) {
    const sessionCookie = request.cookies.get(SESSION_COOKIE);

    if (!sessionCookie?.value) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
