import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Public paths that don't require authentication
  const isPublicPath = path === "/" || path.startsWith("/auth/")

  // Get token from cookie (in real app, this would be a secure JWT)
  const token = request.cookies.get("auth-token")?.value || ""
  const userRole = request.cookies.get("user-role")?.value || ""

  // Redirect to login if trying to access protected route without token
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Redirect authenticated users away from auth pages
  if (isPublicPath && token && path.startsWith("/auth/")) {
    // Redirect based on role
    const roleRedirects: Record<string, string> = {
      superadmin: "/dashboard",
      admin: "/admin",
      tester: "/tester",
      developer: "/developer",
      client: "/client",
    }
    const redirectPath = roleRedirects[userRole] || "/dashboard"
    return NextResponse.redirect(new URL(redirectPath, request.url))
  }

  // Role-based access control
  if (token && userRole) {
    const roleAccess: Record<string, string[]> = {
      superadmin: ["/dashboard", "/organizations", "/projects", "/issues", "/reports", "/analytics", "/users", "/settings", "/profile"],
      admin: ["/admin", "/projects", "/issues", "/reports", "/analytics", "/users", "/organizations", "/settings", "/profile"],
      tester: ["/tester", "/projects", "/issues", "/settings", "/profile"],
      developer: ["/developer", "/issues", "/settings", "/profile"],
      client: ["/client", "/projects", "/reports", "/settings", "/profile"],
    }

    const allowedPaths = roleAccess[userRole] || []
    const hasAccess = allowedPaths.some((allowedPath) => path.startsWith(allowedPath))

    if (!hasAccess && !isPublicPath) {
      return NextResponse.redirect(new URL("/auth/access-denied", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
