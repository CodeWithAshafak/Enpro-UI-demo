"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <Moon className="w-5 h-5" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => {
        console.log("[v0] Current theme:", theme)
        const newTheme = theme === "dark" ? "light" : "dark"
        console.log("[v0] Switching to theme:", newTheme)
        setTheme(newTheme)
      }}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative"
    >
      {theme === "dark" ? <Sun className="w-5 h-5 transition-all" /> : <Moon className="w-5 h-5 transition-all" />}
    </Button>
  )
}
