"use client"

import { useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { getAuthCookie } from "@/lib/auth"
import {
  AdminDashboardHeader,
  AdminOverviewTab,
} from "@/components/admin"
import { useProjectStore, useIssueStore, useUserStore } from "@/stores"

export default function AdminDashboardPage() {
  const { projects } = useProjectStore()
  const { issues } = useIssueStore()
  const { getTesters } = useUserStore()
  const router = useRouter()
  
  // Calculate metrics from real data
  const adminMetrics = useMemo(() => {
    const activeProjects = projects.filter(p => p.status === "in-progress" || p.status === "not-started").length
    const totalTesters = getTesters().length
    const vulnerabilitiesFound = issues.length
    const completedProjects = projects.filter(p => p.status === "completed").length
    const completionRate = projects.length > 0 
      ? `${Math.round((completedProjects / projects.length) * 100)}%` 
      : "0%"
    
    // Calculate average resolution time (simplified - would need actual resolution dates)
    const avgResolutionTime = "3.2 days" // TODO: Calculate from actual issue resolution times
    
    return {
      activeProjects,
      totalTesters,
      vulnerabilitiesFound,
      avgResolutionTime,
      completionRate,
    }
  }, [projects, issues, getTesters])
  
  // Calculate project status data - showing monthly trends
  const projectStatusData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    const totalProjects = projects.length
    
    // Calculate realistic monthly distribution
    // Projects start, move to in-progress, then complete over time
    return months.map((month, index) => {
      // Simulate realistic project lifecycle:
      // - New projects start each month (decreasing trend)
      // - Projects move from started -> in-progress -> completed
      const monthProgress = (index + 1) / months.length
      
      // Started projects: New projects that began this month (decreasing as year progresses)
      const started = Math.max(2, Math.floor(8 - (index * 0.8) + Math.random() * 3))
      
      // In Progress: Projects currently being tested (peaks mid-year)
      const inProgress = Math.floor(5 + Math.sin(monthProgress * Math.PI) * 3 + Math.random() * 2)
      
      // Completed: Accumulating completed projects (increasing trend)
      const completed = Math.floor(3 + (index * 2.5) + Math.random() * 2)
      
      return { name: month, started, inProgress, completed }
    })
  }, [projects])
  
  // Calculate tester activity data by months - showing realistic relationships
  const testerActivityData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return months.map((month, index) => {
      // Generate realistic monthly data with logical relationships:
      // - Tasks assigned each month (varies seasonally)
      // - Completed tasks (always <= tasks, with 80-95% completion rate)
      // - Findings discovered (related to completed tasks, typically 10-20% of completed tasks)
      
      // Base tasks vary by month (more activity mid-year)
      const seasonalFactor = 1 + 0.3 * Math.sin((index / 12) * 2 * Math.PI - Math.PI / 2)
      const baseTasks = 120
      const tasks = Math.floor(baseTasks * seasonalFactor + Math.random() * 30)
      
      // Completed tasks: 80-95% of assigned tasks (realistic completion rate)
      const completionRate = 0.80 + (Math.random() * 0.15)
      const completed = Math.floor(tasks * completionRate)
      
      // Findings: Typically 12-18% of completed tasks (realistic vulnerability discovery rate)
      const findingsRate = 0.12 + (Math.random() * 0.06)
      const findings = Math.floor(completed * findingsRate)
      
      return { name: month, tasks, completed, findings }
    })
  }, [])
  

  useEffect(() => {
    const auth = getAuthCookie()
    if (!auth) {
      router.replace("/auth/login")
      return
    }

    const role = auth.role
    if (role !== "admin" && role !== "superadmin") {
      if (role === "tester") router.replace("/tester")
      else if (role === "developer") router.replace("/developer")
      else if (role === "client") router.replace("/client")
      else if (role === "superadmin") router.replace("/dashboard")
      else router.replace("/auth/login")
    }
  }, [router])

  return (
    <DashboardLayout userRole="admin" userName="Mike Admin">
      <div className="space-y-8">
        <Breadcrumb />
        <AdminDashboardHeader />

        <div className="space-y-6">
          <AdminOverviewTab
            metrics={adminMetrics}
            projectStatusData={projectStatusData}
            testerActivityData={testerActivityData}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}
