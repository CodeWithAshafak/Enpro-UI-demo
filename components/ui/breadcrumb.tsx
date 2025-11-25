"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[]
  className?: string
}

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  admin: "Admin Dashboard",
  tester: "Tester Dashboard",
  developer: "Developer Dashboard",
  client: "Client Dashboard",
  projects: "Projects",
  organizations: "Organizations",
  issues: "Issues",
  vulnerabilities: "Vulnerabilities",
  reports: "Reports",
  analytics: "Analytics",
  users: "Users",
  settings: "Settings",
  profile: "Profile",
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  const pathname = usePathname()
  
  // Generate breadcrumb items from pathname if not provided
  const breadcrumbItems: BreadcrumbItem[] = React.useMemo(() => {
    if (items) return items
    
    const paths = pathname.split("/").filter(Boolean)
    const generatedItems: BreadcrumbItem[] = []
    
    // Always start with Home
    generatedItems.push({ label: "Home", href: "/" })
    
    // Build breadcrumb items from path segments
    paths.forEach((path, index) => {
      const href = "/" + paths.slice(0, index + 1).join("/")
      const label = routeLabels[path] || path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, " ")
      generatedItems.push({ label, href })
    })
    
    return generatedItems
  }, [pathname, items])

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center space-x-1 text-sm text-muted-foreground", className)}
    >
      <ol className="flex items-center space-x-1">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1
          
          return (
            <li key={index} className="flex items-center">
              {index === 0 && (
                <Home className="h-4 w-4 mr-1" />
              )}
              {isLast ? (
                <span className="font-medium text-foreground">{item.label}</span>
              ) : (
                <>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                  <ChevronRight className="h-4 w-4 mx-1" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

