"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { motion } from "framer-motion"
import { Search, Plus, MoreHorizontal, Eye, Play, CheckCircle, X, Building2, Edit, Trash2, Calendar as CalendarIcon } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getAuthCookie } from "@/lib/auth"
import { LoadingSpinner, LoadingCard } from "@/components/loading-spinner"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { showToast } from "@/lib/toast"
import { useProjectStore, useOrganizationStore } from "@/stores"
import { Project, ProjectType } from "@/types/project"
import { ProjectDetailsModal } from "@/components/project"
import { useUserStore } from "@/stores"

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Mobile Banking App",
    type: "MAPT",
    status: "in-progress",
    progress: 65,
    issues: 12,
    testers: 3,
    startDate: "2024-01-10",
    endDate: "2024-02-10",
    assignedTesterIds: ["tester-1", "tester-2"],
  },
  {
    id: "2",
    name: "Payment Gateway API",
    type: "WSPT",
    status: "in-progress",
    progress: 45,
    issues: 8,
    testers: 2,
    startDate: "2024-01-20",
    endDate: "2024-02-20",
    assignedTesterIds: ["tester-1"],
  },
  {
    id: "3",
    name: "Admin Dashboard",
    type: "WAPT",
    status: "completed",
    progress: 100,
    issues: 24,
    testers: 4,
    startDate: "2023-12-01",
    endDate: "2024-01-15",
    assignedTesterIds: ["tester-2", "tester-3"],
  },
  {
    id: "4",
    name: "Network Scanning",
    type: "NTPT",
    status: "not-started",
    progress: 0,
    issues: 0,
    testers: 0,
    startDate: "2024-02-01",
    endDate: "2024-03-01",
    assignedTesterIds: [],
  },
  {
    id: "5",
    name: "Smart Contract Audit",
    type: "SCA",
    status: "in-progress",
    progress: 30,
    issues: 5,
    testers: 2,
    startDate: "2024-01-25",
    endDate: "2024-02-25",
    assignedTesterIds: ["tester-3"],
  },
]


const statusColors = {
  "not-started": "bg-muted text-muted-foreground",
  "in-progress": "bg-accent/20 text-accent",
  completed: "bg-green-500/20 text-green-500",
}

export default function ProjectsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { projects, selectedProject, addProject, setSelectedProject, updateProject, deleteProject } = useProjectStore()
  const { organizations } = useOrganizationStore()
  const { getTesters, getAdmins } = useUserStore()
  
  const mockTesters = getTesters()
  const mockAdmins = getAdmins()
  
  // Get organization filter from URL
  const organizationFilterId = searchParams.get('organization')
  const filteredOrganization = organizations.find(org => org.id === organizationFilterId || `org-${org.id}` === organizationFilterId)
  
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null)
  const [role, setRole] = useState<string>("admin")
  const [testerId, setTesterId] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    type: "" as ProjectType | "",
    targetUrl: "",
    organizationId: "",
    assignedTesterId: "",
    reviewerId: "",
    projectManagerId: "",
    startDate: "",
    endDate: "",
    description: "",
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const auth = getAuthCookie()
        if (auth?.role) {
          setRole(auth.role)
          if (auth.role === "tester") {
            // For now, map the demo tester role to a mock tester ID.
            // In a real app, this would come from the backend/user profile.
            setTesterId("tester-1")
          }
        }

        // Initialize projects if empty
        if (projects.length === 0) {
          useProjectStore.getState().setProjects(initialProjects)
        }

        // Simulate data loading
        await new Promise((resolve) => setTimeout(resolve, 500))
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load projects"
        setError(errorMessage)
        showToast.error("Error loading projects", errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [projects.length])

  const filteredProjects = projects.filter((project) => {
    // Filter by organization if organization filter is set
    if (organizationFilterId && filteredOrganization) {
      // Try multiple ID formats for matching
      const orgId1 = filteredOrganization.id
      const orgId2 = `org-${filteredOrganization.id}`
      const filterId1 = organizationFilterId
      const filterId2 = organizationFilterId.startsWith('org-') ? organizationFilterId : `org-${organizationFilterId}`
      
      // Check if project's organizationId matches any of the possible formats
      const matchesOrg = project.organizationId === orgId1 || 
                        project.organizationId === orgId2 ||
                        project.organizationId === filterId1 ||
                        project.organizationId === filterId2
      
      if (!matchesOrg) {
        return false
      }
    }

    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.type.toLowerCase().includes(searchTerm.toLowerCase())

    if (!matchesSearch) return false

    // Admins and superadmins see all projects that match search.
    if (role === "admin" || role === "superadmin") return true

    // Testers only see projects assigned to them.
    if (role === "tester" && testerId) {
      return project.assignedTesterIds.includes(testerId)
    }

    // Other roles (client/developer) currently see all matching projects.
    return true
  })

  const handleClearOrganizationFilter = () => {
    router.push('/projects')
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setFormData({
      name: project.name,
      type: project.type,
      targetUrl: project.targetUrl || "",
      organizationId: project.organizationId || "",
      assignedTesterId: project.assignedTesterIds[0] || "",
      reviewerId: project.reviewerId || "",
      projectManagerId: project.projectManagerId || "",
      startDate: project.startDate,
      endDate: project.endDate,
      description: project.description || "",
    })
    setIsEditOpen(true)
  }

  const handleUpdateProject = async () => {
    if (!editingProject) return

    let loadingToastId: string | number | undefined
    try {
      if (!formData.name.trim()) {
        showToast.error("Validation Error", "Project name is required")
        return
      }

      if (!formData.type) {
        showToast.error("Validation Error", "Testing type is required")
        return
      }

      if (!formData.startDate || !formData.endDate) {
        showToast.error("Validation Error", "Start date and end date are required")
        return
      }

      loadingToastId = showToast.loading("Updating project...")
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const selectedOrg = organizations.find((org) => org.id === formData.organizationId)
      const assignedTesters = formData.assignedTesterId ? [formData.assignedTesterId] : []

      const updatedProject: Project = {
        ...editingProject,
        name: formData.name,
        type: formData.type as ProjectType,
        targetUrl: formData.targetUrl || undefined,
        organizationId: formData.organizationId || undefined,
        organizationName: selectedOrg?.name,
        assignedTesterIds: assignedTesters,
        reviewerId: formData.reviewerId || undefined,
        projectManagerId: formData.projectManagerId || undefined,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description || undefined,
      }

      updateProject(editingProject.id, updatedProject)
      showToast.dismiss(loadingToastId)
      showToast.success("Project updated", `${formData.name} has been updated successfully`)

      // Reset form and close dialog
      setFormData({
        name: "",
        type: "" as ProjectType | "",
        targetUrl: "",
        organizationId: "",
        assignedTesterId: "",
        reviewerId: "",
        projectManagerId: "",
        startDate: "",
        endDate: "",
        description: "",
      })
      setEditingProject(null)
      setIsEditOpen(false)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to update project"
      showToast.error("Update failed", errorMessage)
    }
  }

  const handleDeleteProject = (project: Project) => {
    setProjectToDelete(project)
    setDeleteDialogOpen(true)
  }

  const confirmDeleteProject = () => {
    if (projectToDelete) {
      deleteProject(projectToDelete.id)
      showToast.success("Project deleted", `${projectToDelete.name} has been deleted successfully`)
      setProjectToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleCreateProject = async () => {
    let loadingToastId: string | number | undefined
    try {
      if (!formData.name.trim()) {
        showToast.error("Validation Error", "Project name is required")
        return
      }

      if (!formData.type) {
        showToast.error("Validation Error", "Testing type is required")
        return
      }

      if (!formData.startDate || !formData.endDate) {
        showToast.error("Validation Error", "Start date and end date are required")
        return
      }

      // Validate dates
      const today = new Date().toISOString().split('T')[0]
      if (formData.startDate < today) {
        showToast.error("Validation Error", "Start date cannot be in the past")
        return
      }

      if (formData.endDate < formData.startDate) {
        showToast.error("Validation Error", "End date cannot be before start date")
        return
      }

      loadingToastId = showToast.loading("Creating project...")
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const selectedOrg = organizations.find((org) => org.id === formData.organizationId)
      const assignedTesters = formData.assignedTesterId ? [formData.assignedTesterId] : []

      const newProject: Project = {
        id: Date.now().toString(),
        name: formData.name,
        type: formData.type as ProjectType,
        status: "not-started",
        progress: 0,
        issues: 0,
        testers: assignedTesters.length,
        startDate: formData.startDate,
        endDate: formData.endDate,
        assignedTesterIds: assignedTesters,
        organizationId: formData.organizationId || undefined,
        organizationName: selectedOrg?.name,
        targetUrl: formData.targetUrl || undefined,
        reviewerId: formData.reviewerId || undefined,
        projectManagerId: formData.projectManagerId || undefined,
        description: formData.description || undefined,
        createdAt: new Date().toISOString().split("T")[0],
      }

      addProject(newProject)
      showToast.dismiss(loadingToastId)
      showToast.success("Project created", `${formData.name} has been created successfully`)

      // Reset form
      setFormData({
        name: "",
        type: "" as ProjectType | "",
        targetUrl: "",
        organizationId: "",
        assignedTesterId: "",
        reviewerId: "",
        projectManagerId: "",
        startDate: "",
        endDate: "",
        description: "",
      })
      setIsCreateOpen(false)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to create project"
      showToast.error("Project creation failed", errorMessage)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: "",
      type: "" as ProjectType | "",
      targetUrl: "",
      organizationId: "",
      assignedTesterId: "",
      reviewerId: "",
      projectManagerId: "",
      startDate: "",
      endDate: "",
      description: "",
    })
    setIsCreateOpen(false)
  }

  if (isLoading) {
    return (
      <DashboardLayout userRole="admin" userName="Mike Admin">
        <LoadingCard />
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout userRole="admin" userName="Mike Admin">
        <Card className="border-destructive/50">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <p className="text-destructive font-semibold mb-2">Error Loading Projects</p>
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="admin" userName="Mike Admin">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Projects</h1>
            <p className="text-muted-foreground mt-1">Manage penetration testing projects</p>
          </div>
          {(role === "admin" || role === "superadmin") && (
            <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          )}
        </div>

        {/* Organization Filter Banner */}
        {filteredOrganization && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Filtered by Organization: {filteredOrganization.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} for this organization
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearOrganizationFilter}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  Clear Filter
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedProject(project)}
            >
              <Card className="border-border/50 hover:border-accent/30 transition-colors cursor-pointer h-full">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{project.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{project.type}</p>
                      {project.organizationName && (
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          {project.organizationName}
                        </p>
                      )}
                    </div>
                    {(role === "admin" || role === "superadmin") && (
                      <TooltipProvider>
                        <div className="flex gap-1">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleEditProject(project)
                                }}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Edit Project</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDeleteProject(project)
                                }}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Delete Project</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </TooltipProvider>
                    )}
                  </div>

                  {/* Status Badge */}
                  <div>
                    <Badge className={statusColors[project.status]}>{project.status.replace("-", " ")}</Badge>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50">
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{project.issues}</p>
                      <p className="text-xs text-muted-foreground">Issues</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-foreground">{project.testers}</p>
                      <p className="text-xs text-muted-foreground">Testers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-mono text-foreground">
                        {project.endDate.split("-")[1]}/{project.endDate.split("-")[2]}
                      </p>
                      <p className="text-xs text-muted-foreground">End Date</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1 gap-2 bg-transparent" variant="outline">
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    {project.status === "not-started" && (
                      <Button size="sm" className="flex-1 gap-2">
                        <Play className="w-4 h-4" />
                        Start
                      </Button>
                    )}
                    {project.status === "completed" && (
                      <Button size="sm" className="flex-1 gap-2" disabled>
                        <CheckCircle className="w-4 h-4" />
                        Done
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="w-16 h-16 rounded-lg bg-muted/20 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No projects found matching your search</p>
          </motion.div>
        )}
      </div>

      {/* Create Project Dialog (admins only) */}
      {(role === "admin" || role === "superadmin") && (
        <Dialog open={isCreateOpen} onOpenChange={(open) => {
          setIsCreateOpen(open)
          if (!open) handleCancel()
        }}>
          <DialogContent className="max-w-3xl overflow-y-auto max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
              <DialogDescription>Start a new penetration testing project</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="project-name" className="text-sm font-medium text-foreground">
                  Project Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="project-name"
                  placeholder="e.g., Mobile Banking App"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-type" className="text-sm font-medium text-foreground">
                  Testing Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value as ProjectType }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WAPT">WAPT - Web Application</SelectItem>
                    <SelectItem value="MAPT">MAPT - Mobile Application</SelectItem>
                    <SelectItem value="WSPT">WSPT - API/Service</SelectItem>
                    <SelectItem value="NTPT">NTPT - Network</SelectItem>
                    <SelectItem value="SCR">SCR - Source Code</SelectItem>
                    <SelectItem value="SCA">SCA - Smart Contract</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-url" className="text-sm font-medium text-foreground">
                  Target URL/IP
                </Label>
                <Input
                  id="project-url"
                  placeholder="https://example.com or 192.168.1.1"
                  value={formData.targetUrl}
                  onChange={(e) => setFormData((prev) => ({ ...prev, targetUrl: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Organization</Label>
                <Select
                  value={formData.organizationId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, organizationId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">Assigned Tester</Label>
                  <Select
                    value={formData.assignedTesterId}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, assignedTesterId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select tester" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockTesters.map((tester) => (
                        <SelectItem key={tester.id} value={tester.id}>
                          {tester.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">Reviewer (Tester)</Label>
                  <Select
                    value={formData.reviewerId}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, reviewerId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select reviewer" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockTesters.map((tester) => (
                        <SelectItem key={tester.id} value={tester.id}>
                          {tester.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Project Manager (Admin)</Label>
                <Select
                  value={formData.projectManagerId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, projectManagerId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select project manager" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockAdmins.map((admin) => (
                      <SelectItem key={admin.id} value={admin.id}>
                        {admin.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="start-date" className="text-sm font-medium text-foreground">
                    Start Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="start-date"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => {
                        const selectedDate = e.target.value
                        setFormData((prev) => ({ ...prev, startDate: selectedDate }))
                      }}
                      min={new Date().toISOString().split('T')[0]}
                      className="pl-10 h-10 w-full border-border/50 bg-background text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date" className="text-sm font-medium text-foreground">
                    End Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="end-date"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => {
                        const selectedDate = e.target.value
                        setFormData((prev) => ({ ...prev, endDate: selectedDate }))
                      }}
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                      className="pl-10 h-10 w-full border-border/50 bg-background text-foreground"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-description" className="text-sm font-medium text-foreground">
                  Description
                </Label>
                <Textarea
                  id="project-description"
                  placeholder="Enter project description..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleCreateProject}>Create Project</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Project Dialog */}
      {(role === "admin" || role === "superadmin") && (
        <Dialog open={isEditOpen} onOpenChange={(open) => {
          setIsEditOpen(open)
          if (!open) {
            setEditingProject(null)
            setFormData({
              name: "",
              type: "" as ProjectType | "",
              targetUrl: "",
              organizationId: "",
              assignedTesterId: "",
              reviewerId: "",
              projectManagerId: "",
              startDate: "",
              endDate: "",
              description: "",
            })
          }
        }}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-visible">
            <DialogHeader>
              <DialogTitle>Edit Project</DialogTitle>
              <DialogDescription>Update project details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-project-name" className="text-sm font-medium text-foreground">
                  Project Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="edit-project-name"
                  placeholder="Mobile Banking App"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Testing Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, type: value as ProjectType }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select testing type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WAPT">WAPT - Web Application Penetration Testing</SelectItem>
                    <SelectItem value="MAPT">MAPT - Mobile Application Penetration Testing</SelectItem>
                    <SelectItem value="WSPT">WSPT - Web Service Penetration Testing</SelectItem>
                    <SelectItem value="NTPT">NTPT - Network Penetration Testing</SelectItem>
                    <SelectItem value="SCR">SCR - Source Code Review</SelectItem>
                    <SelectItem value="SCA">SCA - Smart Contract Audit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-target-url" className="text-sm font-medium text-foreground">
                  Target URL
                </Label>
                <Input
                  id="edit-target-url"
                  placeholder="https://example.com"
                  value={formData.targetUrl}
                  onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Organization</Label>
                <Select
                  value={formData.organizationId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, organizationId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizations.map((org) => (
                      <SelectItem key={org.id} value={org.id}>
                        {org.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Assigned Tester</Label>
                <Select
                  value={formData.assignedTesterId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, assignedTesterId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select tester" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTesters.map((tester) => (
                      <SelectItem key={tester.id} value={tester.id}>
                        {tester.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Reviewer (Admin)</Label>
                <Select
                  value={formData.reviewerId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, reviewerId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select reviewer" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockAdmins.map((admin) => (
                      <SelectItem key={admin.id} value={admin.id}>
                        {admin.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">Project Manager (Admin)</Label>
                <Select
                  value={formData.projectManagerId}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, projectManagerId: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select project manager" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockAdmins.map((admin) => (
                      <SelectItem key={admin.id} value={admin.id}>
                        {admin.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="edit-start-date" className="text-sm font-medium text-foreground">
                    Start Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="edit-start-date"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => {
                        const selectedDate = e.target.value
                        const today = new Date().toISOString().split('T')[0]
                        if (selectedDate < today) {
                          showToast.error("Invalid Date", "Start date cannot be in the past")
                          return
                        }
                        setFormData((prev) => ({ ...prev, startDate: selectedDate }))
                      }}
                      min={new Date().toISOString().split('T')[0]}
                      className="pl-10 h-10 w-full border-border/50 bg-background text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-end-date" className="text-sm font-medium text-foreground">
                    End Date <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="edit-end-date"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => {
                        const selectedDate = e.target.value
                        const minDate = formData.startDate || new Date().toISOString().split('T')[0]
                        if (selectedDate < minDate) {
                          showToast.error("Invalid Date", "End date cannot be before start date")
                          return
                        }
                        setFormData((prev) => ({ ...prev, endDate: selectedDate }))
                      }}
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                      className="pl-10 h-10 w-full border-border/50 bg-background text-foreground"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-project-description" className="text-sm font-medium text-foreground">
                  Description
                </Label>
                <Textarea
                  id="edit-project-description"
                  placeholder="Enter project description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsEditOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleUpdateProject}>Update Project</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete{" "}
              <span className="font-semibold">{projectToDelete?.name}</span> and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setProjectToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteProject}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
        userRole={role}
      />
    </DashboardLayout>
  )
}
