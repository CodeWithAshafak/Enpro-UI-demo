export interface User {
  id: string
  email: string
  name: string
  roles: string[]
}

export function setAuthCookie(role: string) {
  // In a real app, this would set secure HTTP-only cookies via an API route
  if (typeof document !== "undefined") {
    document.cookie = `auth-token=demo-token-${Date.now()}; path=/; max-age=86400`
    document.cookie = `user-role=${role}; path=/; max-age=86400`
    document.cookie = `user-name=${role === "superadmin" ? "Sarah Admin" : role === "admin" ? "Mike Admin" : role === "tester" ? "Alice Tester" : role === "developer" ? "Bob Developer" : "Jane Client"}; path=/; max-age=86400`
  }
}

export function clearAuthCookie() {
  if (typeof document !== "undefined") {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
    document.cookie = "user-role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
    document.cookie = "user-name=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
  }
}

export function getAuthCookie(): { role: string; name: string } | null {
  if (typeof document === "undefined") return null

  const cookies = document.cookie.split(";").reduce(
    (acc, cookie) => {
      const [key, value] = cookie.trim().split("=")
      acc[key] = value
      return acc
    },
    {} as Record<string, string>,
  )

  if (!cookies["auth-token"]) return null

  return {
    role: cookies["user-role"] || "client",
    name: cookies["user-name"] || "User",
  }
}
