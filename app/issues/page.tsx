"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { motion } from "framer-motion"
import { Search, Plus, MoreHorizontal, AlertTriangle, Eye, Edit, Trash2, ExternalLink, Building2, User, Calendar, Clock, CheckCircle, XCircle, FileText, Hash, Copy, Share2, ChevronLeft, ChevronRight } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { LoadingSpinner, LoadingCard } from "@/components/loading-spinner"
import { showToast } from "@/lib/toast"
import { useIssueStore } from "@/stores"
import { Issue, IssueStatus, IssueSeverity, IssueCategory } from "@/types/issue"

const severityColors: Record<string, string> = {
  critical: "bg-destructive text-destructive-foreground",
  high: "bg-orange-500 text-white",
  medium: "bg-yellow-500 text-white",
  low: "bg-blue-500 text-white",
}

const statusColors: Record<string, string> = {
  open: "bg-gray-400/20 text-gray-500",
  assigned: "bg-blue-500/20 text-blue-500",
  "in-progress": "bg-orange-500/20 text-orange-500",
  fixed: "bg-green-500/20 text-green-500",
  retest: "bg-purple-500/20 text-purple-500",
  verified: "bg-green-600/20 text-green-600",
  reopened: "bg-red-500/20 text-red-500",
  closed: "bg-slate-500/20 text-slate-500",
}

export default function IssuesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { issues, selectedIssue, setSelectedIssue, updateIssueStatus, addComment, addIssue, updateIssue, deleteIssue } = useIssueStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus | "">("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [issueToDelete, setIssueToDelete] = useState<Issue | null>(null)
  const [newComment, setNewComment] = useState("")
  const [isAddingComment, setIsAddingComment] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  
  const [editFormData, setEditFormData] = useState<Partial<Issue>>({
    title: "",
    severity: "medium",
    status: "open",
    category: "WAPT",
    description: "",
    poc: "",
    remediation: "",
  })

  const filteredIssues = issues.filter((issue) => {
    let match = true
    if (searchTerm) match = issue.title.toLowerCase().includes(searchTerm.toLowerCase())
    if (severityFilter !== "all") match = match && issue.severity === severityFilter
    if (statusFilter !== "all") match = match && issue.status === statusFilter
    return match
  })

  // Pagination calculations
  const totalPages = Math.ceil(filteredIssues.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedIssues = filteredIssues.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, severityFilter, statusFilter])

  const handleCreateIssue = async () => {
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading("Creating issue...")
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsCreateOpen(false)
      showToast.dismiss(loadingToastId)
      showToast.success("Issue created", "The vulnerability has been reported successfully")
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to create issue"
      showToast.error("Issue creation failed", errorMessage)
    }
  }

  const handleUpdateStatus = async () => {
    if (!selectedIssue) return
    
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading("Updating issue status...")
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      const nextStatus = (selectedStatus || selectedIssue.status) as IssueStatus
      updateIssueStatus(selectedIssue.id, nextStatus)
      
      showToast.dismiss(loadingToastId)
      showToast.success("Status updated", `Issue status changed to ${nextStatus}`)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to update status"
      showToast.error("Status update failed", errorMessage)
    }
  }

  const handleAddComment = async () => {
    if (!newComment.trim() || !selectedIssue) return
    
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading("Adding comment...")
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      addComment(selectedIssue.id, newComment.trim())
      setNewComment("")
      setIsAddingComment(false)
      
      showToast.dismiss(loadingToastId)
      showToast.success("Comment added", "Your comment has been saved")
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to add comment"
      showToast.error("Comment failed", errorMessage)
    }
  }

  // Handle URL query params for viewing
  useEffect(() => {
    const viewId = searchParams.get("view")
    if (viewId) {
      const issue = issues.find((i) => i.id === viewId)
      if (issue) {
        setSelectedIssue(issue)
        setIsViewOpen(true)
      }
    }
  }, [searchParams, issues, setSelectedIssue])

  const handleView = (issue: Issue) => {
    setSelectedIssue(issue)
    setIsViewOpen(true)
    router.push(`/issues?view=${issue.id}`)
  }

  const handleEdit = (issue: Issue) => {
    setSelectedIssue(issue)
    setEditFormData({
      title: issue.title,
      severity: issue.severity,
      status: issue.status,
      category: issue.category,
      description: issue.description || "",
      poc: issue.poc || "",
      remediation: issue.remediation || "",
      assignee: issue.assignee,
      assigneeId: issue.assigneeId,
      dueDate: issue.dueDate,
    })
    setIsEditOpen(true)
  }

  const handleUpdateIssue = async () => {
    if (!selectedIssue) return
    
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading("Updating vulnerability...")
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      updateIssue(selectedIssue.id, editFormData)
      
      showToast.dismiss(loadingToastId)
      showToast.success("Vulnerability updated", "The vulnerability has been updated successfully")
      setIsEditOpen(false)
      setSelectedIssue(null)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to update vulnerability"
      showToast.error("Update failed", errorMessage)
    }
  }

  const handleDeleteClick = (issue: Issue) => {
    setIssueToDelete(issue)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!issueToDelete) return
    
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading("Deleting vulnerability...")
      await new Promise((resolve) => setTimeout(resolve, 800))
      
      deleteIssue(issueToDelete.id)
      
      showToast.dismiss(loadingToastId)
      showToast.success("Vulnerability deleted", `${issueToDelete.title} has been deleted`)
      setDeleteDialogOpen(false)
      setIssueToDelete(null)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to delete vulnerability"
      showToast.error("Delete failed", errorMessage)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout userRole="tester" userName="Alice Tester">
        <LoadingCard />
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout userRole="tester" userName="Alice Tester">
        <Card className="border-destructive/50">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <p className="text-destructive font-semibold mb-2">Error Loading Issues</p>
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="tester" userName="Alice Tester">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Vulnerabilities</h1>
            <p className="text-muted-foreground mt-1">Manage security findings across the vulnerability lifecycle</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Report Issue
          </Button>
        </div>

        {/* Search & Filters */}
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[240px]">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Severities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="fixed">Fixed</SelectItem>
              <SelectItem value="retest">Retest</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="reopened">Reopened</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Issues Table */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedIssues.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No vulnerabilities found
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedIssues.map((issue, index) => (
                      <TableRow key={issue.id}>
                      <TableCell className="font-medium">{issue.title}</TableCell>
                      <TableCell>
                        <Badge className={severityColors[issue.severity]}>{issue.severity}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[issue.status]}>{issue.status}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{issue.project}</TableCell>
                      <TableCell className="text-muted-foreground">{issue.dueDate}</TableCell>
                      <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleView(issue)
                              }}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleEdit(issue)
                              }}
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeleteClick(issue)
                              }}
                              className="text-destructive hover:text-destructive"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                        </Button>
                          </div>
                      </TableCell>
                    </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pagination Controls */}
        {filteredIssues.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Label className="text-sm text-muted-foreground">Items per page:</Label>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(Number(value))
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="w-[80px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredIssues.length)} of {filteredIssues.length} vulnerabilities
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="w-10"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredIssues.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No vulnerabilities found</p>
          </motion.div>
        )}
      </div>

      {/* Create Issue Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Report New Vulnerability</DialogTitle>
            <DialogDescription>
              Document a security finding with complete details for remediation tracking
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g., SQL Injection in Login Form" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="severity">Severity</Label>
                <Select>
                  <SelectTrigger id="severity">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wapt">WAPT - Web App Penetration Testing</SelectItem>
                    <SelectItem value="mapt">MAPT - Mobile App Penetration Testing</SelectItem>
                    <SelectItem value="wspt">WSPT - Web Services/API Testing</SelectItem>
                    <SelectItem value="ntpt">NTPT - Network Penetration Testing</SelectItem>
                    <SelectItem value="scr">SCR - Source Code Review</SelectItem>
                    <SelectItem value="sca">SCA - Smart Contract Audit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Detailed description of the vulnerability..."
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="poc">Proof of Concept / Steps to Reproduce</Label>
              <Textarea
                id="poc"
                placeholder="1. Navigate to...&#10;2. Click on...&#10;3. Observe..."
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="remediation">Remediation & References</Label>
              <Textarea
                id="remediation"
                placeholder="Suggested fixes, CWE references, and remediation steps..."
                className="min-h-[80px]"
              />
            </div>
            <Separator />
            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleCreateIssue}>Submit Finding</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Professional Page-like View Modal */}
      {selectedIssue && (
        <Dialog open={isViewOpen} onOpenChange={(open) => {
          setIsViewOpen(open)
          if (!open) {
            setSelectedIssue(null)
            router.push("/issues")
          }
        }}>
          <DialogContent className="max-w-5xl max-h-[95vh] overflow-hidden p-0 gap-0">
            {/* Professional Header with Gradient */}
            <div className="px-6 pt-6 pb-4 border-b bg-gradient-to-r from-accent/5 via-accent/3 to-transparent">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-destructive/10 to-orange-500/10 flex items-center justify-center flex-shrink-0 shadow-lg border border-border/50">
                    <AlertTriangle className="w-8 h-8 text-destructive" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <DialogTitle className="text-2xl font-bold text-foreground mb-2 leading-tight">
                      {selectedIssue.title}
                    </DialogTitle>
                    <div className="flex items-center gap-3 flex-wrap text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Hash className="w-3.5 h-3.5" />
                        <span className="font-mono text-xs">{selectedIssue.id}</span>
                      </span>
                      <span>•</span>
                      <Badge variant="outline" className="font-mono text-xs">
                        {selectedIssue.category}
                      </Badge>
                      <span>•</span>
                      <span className="text-xs">Created {selectedIssue.createdAt}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Badge className={`${severityColors[selectedIssue.severity]} text-sm px-3 py-1`}>
                    {selectedIssue.severity.toUpperCase()}
                  </Badge>
                </div>
              </div>
              
              {/* URL Share Section */}
              <div className="mt-4 p-3 bg-background/50 rounded-lg border border-border/50 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <Label className="text-xs font-medium text-muted-foreground mb-1 block">Share Vulnerability</Label>
                    <code className="text-xs text-foreground break-all block font-mono">
                      {typeof window !== "undefined" ? `${window.location.origin}/issues?view=${selectedIssue.id}` : ""}
                    </code>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/issues?view=${selectedIssue.id}`)
                        showToast.success("URL copied", "Vulnerability URL copied to clipboard")
                      }}
                      className="gap-2"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: selectedIssue.title,
                            text: `View vulnerability: ${selectedIssue.title}`,
                            url: `${window.location.origin}/issues?view=${selectedIssue.id}`
                          })
                        } else {
                          navigator.clipboard.writeText(`${window.location.origin}/issues?view=${selectedIssue.id}`)
                          showToast.success("URL copied", "Vulnerability URL copied to clipboard")
                        }
                      }}
                      className="gap-2"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto max-h-[calc(95vh-200px)] px-6 py-6 space-y-6">
              {/* Key Information Cards */}
              <Card className="border-border/50 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-1 h-5 bg-primary rounded-full" />
                    Key Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                          <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Project
                          </p>
                          <p className="text-sm font-semibold text-foreground">{selectedIssue.project}</p>
                        </div>
                </div>
              </div>
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                          <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Category
                          </p>
                          <p className="text-sm font-semibold text-foreground">{selectedIssue.category}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                          <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Status
                          </p>
                  <Badge className={`${statusColors[selectedIssue.status]} mt-1`}>{selectedIssue.status}</Badge>
                </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center border border-green-500/20">
                          <User className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Reporter
                          </p>
                          <p className="text-sm font-semibold text-foreground">{selectedIssue.reporter}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                          <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Assignee
                          </p>
                          <p className="text-sm font-semibold text-foreground">{selectedIssue.assignee}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/70 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center border border-red-500/20">
                          <Calendar className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            Due Date
                          </p>
                          <p className="text-sm font-semibold text-foreground">{selectedIssue.dueDate}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organization & SLA Status */}
              {(selectedIssue.organization || selectedIssue.slaBreach !== undefined) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedIssue.organization && (
                    <Card className="border-border/50 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Building2 className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                              Organization
                            </p>
                            <p className="text-sm font-semibold text-foreground">{selectedIssue.organization}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  <Card className="border-border/50 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        {selectedIssue.slaBreach ? (
                          <XCircle className="w-5 h-5 text-destructive" />
                        ) : (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        )}
                        <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            SLA Status
                          </p>
                  <Badge
                    className={`${selectedIssue.slaBreach ? "bg-destructive/20 text-destructive" : "bg-green-500/20 text-green-600"} mt-1`}
                  >
                    {selectedIssue.slaBreach ? "Breached" : "On Track"}
                  </Badge>
                </div>
              </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Description */}
              {selectedIssue.description && (
                <Card className="border-border/50 shadow-sm">
                  <CardContent className="p-5">
                    <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                      <div className="w-1 h-5 bg-primary rounded-full" />
                      Description
                    </h3>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                        {selectedIssue.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Proof of Concept */}
              {selectedIssue.poc && (
                <Card className="border-border/50 shadow-sm">
                  <CardContent className="p-5">
                    <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                      <div className="w-1 h-5 bg-primary rounded-full" />
                      Proof of Concept
                    </h3>
                    <div className="prose prose-sm max-w-none">
                      <pre className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap font-mono bg-muted/30 p-4 rounded-lg border border-border/50">
                        {selectedIssue.poc}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Remediation */}
              {selectedIssue.remediation && (
                <Card className="border-border/50 shadow-sm">
                  <CardContent className="p-5">
                    <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                      <div className="w-1 h-5 bg-primary rounded-full" />
                      Remediation & Recommendations
                    </h3>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                        {selectedIssue.remediation}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Comments Section */}
              <Card className="border-border/50 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-1 h-5 bg-primary rounded-full" />
                    Comments & Activity
                  </h3>
                  <div className="space-y-3">
                    {(selectedIssue.comments ?? []).length === 0 ? (
                      <p className="text-sm text-muted-foreground italic">No comments yet. Be the first to add one.</p>
                    ) : (
                      selectedIssue.comments?.map((comment, index) => (
                        <div
                          key={index}
                          className="rounded-lg border border-border/60 bg-card/60 px-4 py-3 text-sm text-foreground shadow-sm"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-primary" />
                  </div>
                            <div className="flex-1">
                              <p className="leading-relaxed">{comment}</p>
                  </div>
                </div>
                        </div>
                      ))
                    )}
                  </div>

                  {isAddingComment ? (
                    <div className="mt-4 space-y-3">
                      <Label htmlFor="new-comment" className="text-sm font-medium text-foreground">
                        Add Comment
                      </Label>
                      <Textarea
                        id="new-comment"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a note about status, remediation, or verification..."
                        className="min-h-[100px]"
                      />
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsAddingComment(false)
                            setNewComment("")
                          }}
                        >
                          Cancel
                        </Button>
                        <Button onClick={handleAddComment}>
                          Save Comment
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setIsAddingComment(true)}
                    >
                      Add Comment
                    </Button>
                  )}
                </CardContent>
              </Card>
              </div>

            {/* Fixed Footer with Actions */}
            <div className="px-6 py-4 border-t bg-background/95 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                <Select
                  value={selectedStatus || selectedIssue.status}
                  onValueChange={(value) => setSelectedStatus(value as Issue["status"])}
                >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Update status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="assigned">Assigned</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="fixed">Fixed</SelectItem>
                      <SelectItem value="retest">Retest</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="reopened">Reopened</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUpdateStatus}
                  >
                    Update
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsViewOpen(false)
                      handleEdit(selectedIssue)
                    }}
                    className="gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsAddingComment(true)}
                    className="gap-2"
                  >
                    Add Comment
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Vulnerability Modal */}
      {selectedIssue && (
        <Dialog open={isEditOpen} onOpenChange={(open) => {
          setIsEditOpen(open)
          if (!open) setSelectedIssue(null)
        }}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Vulnerability</DialogTitle>
              <DialogDescription>Update vulnerability details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editFormData.title}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-severity">Severity</Label>
                  <Select
                    value={editFormData.severity}
                    onValueChange={(value) => setEditFormData((prev) => ({ ...prev, severity: value as IssueSeverity }))}
                  >
                    <SelectTrigger id="edit-severity">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={editFormData.status}
                    onValueChange={(value) => setEditFormData((prev) => ({ ...prev, status: value as IssueStatus }))}
                  >
                    <SelectTrigger id="edit-status">
                      <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="fixed">Fixed</SelectItem>
                    <SelectItem value="retest">Retest</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="reopened">Reopened</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select
                  value={editFormData.category}
                  onValueChange={(value) => setEditFormData((prev) => ({ ...prev, category: value as IssueCategory }))}
                >
                  <SelectTrigger id="edit-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WAPT">WAPT - Web App Penetration Testing</SelectItem>
                    <SelectItem value="MAPT">MAPT - Mobile App Penetration Testing</SelectItem>
                    <SelectItem value="WSPT">WSPT - Web Services/API Testing</SelectItem>
                    <SelectItem value="NTPT">NTPT - Network Penetration Testing</SelectItem>
                    <SelectItem value="SCR">SCR - Source Code Review</SelectItem>
                    <SelectItem value="SCA">SCA - Smart Contract Audit</SelectItem>
                  </SelectContent>
                </Select>
                      </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editFormData.description}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="min-h-[100px]"
                />
                  </div>
              <div className="space-y-2">
                <Label htmlFor="edit-poc">Proof of Concept</Label>
                <Textarea
                  id="edit-poc"
                  value={editFormData.poc}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, poc: e.target.value }))}
                  className="min-h-[100px]"
                />
                </div>
                  <div className="space-y-2">
                <Label htmlFor="edit-remediation">Remediation</Label>
                    <Textarea
                  id="edit-remediation"
                  value={editFormData.remediation}
                  onChange={(e) => setEditFormData((prev) => ({ ...prev, remediation: e.target.value }))}
                      className="min-h-[80px]"
                    />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsEditOpen(false)}>
                        Cancel
                      </Button>
                <Button className="flex-1" onClick={handleUpdateIssue}>
                  Update Vulnerability
                </Button>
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
              <span className="font-semibold">{issueToDelete?.title}</span> and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIssueToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  )
}
