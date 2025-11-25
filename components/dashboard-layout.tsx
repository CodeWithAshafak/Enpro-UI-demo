"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Menu,
  X,
  Bell,
  Settings,
  LogOut,
  User,
  LayoutDashboard,
  Users,
  FolderOpen,
  AlertCircle,
  FileText,
  BarChart3,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { getAuthCookie, clearAuthCookie } from "@/lib/auth"
import { NotificationsPanel } from "@/components/notifications-panel"

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole?: string
  userName?: string
}

export function DashboardLayout({ children, userRole: propUserRole, userName: propUserName }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userRole, setUserRole] = useState(propUserRole || "admin")
  const [userName, setUserName] = useState(propUserName || "User")
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const auth = getAuthCookie()
    if (auth) {
      setUserRole(auth.role)
      setUserName(auth.name)
      // Load profile photo from localStorage (in a real app, this would come from backend)
      const savedPhoto = localStorage.getItem(`profile-photo-${auth.name}`)
      if (savedPhoto) {
        setProfilePhoto(savedPhoto)
      }
    }

    // Listen for profile photo updates
    const handlePhotoUpdate = () => {
      const auth = getAuthCookie()
      if (auth) {
        const savedPhoto = localStorage.getItem(`profile-photo-${auth.name}`)
        if (savedPhoto) {
          setProfilePhoto(savedPhoto)
        } else {
          setProfilePhoto(null)
        }
      }
    }

    window.addEventListener('profile-photo-updated', handlePhotoUpdate)
    return () => {
      window.removeEventListener('profile-photo-updated', handlePhotoUpdate)
    }
  }, [])

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const handleLogout = () => {
    clearAuthCookie()
    router.push("/auth/login")
  }

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", roles: ["superadmin"] },
    { label: "Dashboard", icon: LayoutDashboard, href: "/admin", roles: ["admin"] },
    { label: "Dashboard", icon: LayoutDashboard, href: "/tester", roles: ["tester"] },
    { label: "Dashboard", icon: LayoutDashboard, href: "/developer", roles: ["developer"] },
    { label: "Dashboard", icon: LayoutDashboard, href: "/client", roles: ["client"] },
    { label: "Organizations", icon: Shield, href: "/organizations", roles: ["superadmin", "admin"] },
    { label: "Projects", icon: FolderOpen, href: "/projects", roles: ["admin", "superadmin", "client", "tester"] },
    { label: "Vulnerabilities", icon: AlertCircle, href: "/issues", roles: ["admin"] },
    { label: "Issues", icon: AlertCircle, href: "/issues", roles: ["tester", "developer", "client"] },
    { label: "Reports", icon: FileText, href: "/reports", roles: ["admin", "superadmin", "client"] },
    { label: "Analytics", icon: BarChart3, href: "/analytics", roles: ["admin", "superadmin"] },
    { label: "Users", icon: Users, href: "/users", roles: ["superadmin", "admin"] },
  ]

  const filteredNavItems = navItems.filter((item) => item.roles.includes(userRole))
  const isActive = (href: string) => pathname === href

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } hidden md:flex fixed left-0 top-0 h-screen bg-card border-r border-border flex-col overflow-hidden z-40`}
      >
        {/* Logo */}
        <div className="h-16 px-6 flex items-center border-b border-border bg-card">
          <Shield className="w-6 h-6 text-accent mr-2" />
          <span className="text-lg font-bold text-foreground">EnProbe</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link key={item.href} href={item.href}>
                <motion.button
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                    active ? "bg-accent text-accent-foreground font-semibold" : "text-foreground hover:bg-accent/10"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="font-medium text-sm">{item.label}</span>
                </motion.button>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-4 space-y-2 bg-card">
          <p className="text-xs text-muted-foreground px-4">
            Current Role: <span className="font-semibold text-foreground capitalize">{userRole}</span>
          </p>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col ${sidebarOpen ? "md:ml-64" : ""}`}>
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden md:flex">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div>
              <h1 className="text-lg font-semibold text-foreground">EnProbe VMS</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative" 
              title="Notifications"
              onClick={() => setNotificationsOpen(true)}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>

            <ThemeToggle />

            <div className="flex items-center gap-2 pl-2 border-l border-border">
              <div className="flex items-center gap-3">
                <Avatar 
                  className="h-8 w-8 sm:h-9 sm:w-9 cursor-pointer hover:ring-2 hover:ring-accent transition-all"
                  onClick={() => router.push("/profile")}
                  title="View Profile"
                >
                  <AvatarImage src={profilePhoto || ""} alt={userName} />
                  <AvatarFallback className="text-xs sm:text-sm bg-accent text-accent-foreground">
                    {getInitials(userName)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-foreground">{userName}</p>
                  <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" title="Profile" onClick={() => router.push("/profile")} className="hidden sm:flex">
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" title="Settings" onClick={() => router.push("/settings")}>
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" title="Logout" onClick={handleLogout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-background">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Notifications Panel */}
      <NotificationsPanel 
        isOpen={notificationsOpen} 
        onClose={() => setNotificationsOpen(false)} 
      />
    </div>
  )
}
