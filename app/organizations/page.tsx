"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { Search, Plus } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { OrganizationTable, OrganizationDetailsModal } from "@/components/organization"
import { Organization } from "@/types/organization"
import { showToast } from "@/lib/toast"
import { useOrganizationStore } from "@/stores"

const initialOrganizations: Organization[] = [
  {
    id: "1",
    name: "Tech Corp",
    slug: "techcorp",
    projects: 12,
    users: 24,
    status: "active",
    createdAt: "2024-01-15",
    industry: "Technology",
    contact: {
      email: "contact@techcorp.com",
      phone: "+1 (555) 123-4567",
      website: "https://techcorp.com",
    },
    description: "Leading technology solutions provider specializing in enterprise software and cloud services.",
    address: "123 Tech Street, San Francisco, CA 94105",
  },
  {
    id: "2",
    name: "Finance Inc",
    slug: "financeinc",
    projects: 8,
    users: 18,
    status: "active",
    createdAt: "2024-02-20",
    industry: "Financial Services",
    contact: {
      email: "info@financeinc.com",
      phone: "+1 (555) 234-5678",
      website: "https://financeinc.com",
    },
    description: "Financial services company providing banking and investment solutions.",
    address: "456 Finance Avenue, New York, NY 10001",
  },
  {
    id: "3",
    name: "Healthcare Plus",
    slug: "healthplus",
    projects: 5,
    users: 12,
    status: "active",
    createdAt: "2024-03-10",
    industry: "Healthcare",
    contact: {
      email: "support@healthplus.com",
      phone: "+1 (555) 345-6789",
      website: "https://healthplus.com",
    },
    description: "Healthcare technology company focused on patient management systems.",
    address: "789 Health Boulevard, Boston, MA 02115",
  },
  {
    id: "4",
    name: "Retail Solutions",
    slug: "retail",
    projects: 3,
    users: 8,
    status: "inactive",
    createdAt: "2024-01-05",
    industry: "Retail",
    contact: {
      email: "hello@retailsolutions.com",
      phone: "+1 (555) 456-7890",
      website: "https://retailsolutions.com",
    },
    description: "Retail management solutions for modern e-commerce platforms.",
    address: "321 Retail Drive, Chicago, IL 60601",
  },
]

export default function OrganizationsPage() {
  const {
    organizations,
    selectedOrganization,
    addOrganization,
    updateOrganization,
    deleteOrganization,
    setSelectedOrganization,
  } = useOrganizationStore()
  
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [editingOrganization, setEditingOrganization] = useState<Organization | null>(null)
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [organizationToDelete, setOrganizationToDelete] = useState<Organization | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    industry: "",
    email: "",
    phone: "",
    website: "",
    description: "",
    address: "",
    status: "active" as "active" | "inactive",
  })

  const filteredOrgs = organizations.filter(
    (org) =>
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.industry?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleViewOrganization = (organization: Organization) => {
    setSelectedOrganization(organization)
    setIsOrgModalOpen(true)
  }

  const handleEditOrganization = (organization: Organization) => {
    setEditingOrganization(organization)
    setFormData({
      name: organization.name,
      slug: organization.slug,
      industry: organization.industry || "",
      email: organization.contact?.email || "",
      phone: organization.contact?.phone || "",
      website: organization.contact?.website || "",
      description: organization.description || "",
      address: organization.address || "",
      status: organization.status,
    })
    setIsEditOpen(true)
  }

  const handleDeleteOrganization = (organization: Organization) => {
    setOrganizationToDelete(organization)
    setDeleteDialogOpen(true)
  }

  const confirmDeleteOrganization = () => {
    if (organizationToDelete) {
      deleteOrganization(organizationToDelete.id)
      showToast.success("Organization deleted", `${organizationToDelete.name} has been deleted successfully`)
      setOrganizationToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleUpdateOrganization = async () => {
    if (!editingOrganization) return

    let loadingToastId: string | number | undefined
    try {
      if (!formData.name.trim()) {
        showToast.error("Validation Error", "Organization name is required")
        return
      }

      if (!formData.slug.trim()) {
        showToast.error("Validation Error", "Organization slug is required")
        return
      }

      // Simulate API call
      loadingToastId = showToast.loading("Updating organization...")
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const updatedOrganization: Organization = {
        ...editingOrganization,
        name: formData.name,
        slug: formData.slug,
        industry: formData.industry || undefined,
        contact: {
          email: formData.email || undefined,
          phone: formData.phone || undefined,
          website: formData.website || undefined,
        },
        description: formData.description || undefined,
        address: formData.address || undefined,
        status: formData.status,
      }

      updateOrganization(editingOrganization.id, updatedOrganization)

      showToast.dismiss(loadingToastId)
      showToast.success("Organization updated", `${formData.name} has been updated successfully`)

      // Reset form and close dialog
      setFormData({
        name: "",
        slug: "",
        industry: "",
        email: "",
        phone: "",
        website: "",
        description: "",
        address: "",
        status: "active",
      })
      setEditingOrganization(null)
      setIsEditOpen(false)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to update organization"
      showToast.error("Update failed", errorMessage)
    }
  }

  const handleCreateOrganization = async () => {
    let loadingToastId: string | number | undefined
    try {
      if (!formData.name.trim()) {
        showToast.error("Validation Error", "Organization name is required")
        return
      }

      if (!formData.slug.trim()) {
        showToast.error("Validation Error", "Organization slug is required")
        return
      }

      // Check if slug already exists
      if (organizations.some((org) => org.slug === formData.slug)) {
        showToast.error("Validation Error", "An organization with this slug already exists")
        return
      }

      // Simulate API call
      loadingToastId = showToast.loading("Creating organization...")
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const newOrganization: Organization = {
        id: Date.now().toString(),
        name: formData.name,
        slug: formData.slug,
        projects: 0,
        users: 0,
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0],
        industry: formData.industry || undefined,
        contact: formData.email || formData.phone || formData.website
          ? {
              email: formData.email || undefined,
              phone: formData.phone || undefined,
              website: formData.website || undefined,
            }
          : undefined,
        description: formData.description || undefined,
        address: formData.address || undefined,
      }

      addOrganization(newOrganization)
      showToast.dismiss(loadingToastId)
      showToast.success("Organization created", `${formData.name} has been created successfully`)

      // Reset form and close dialog
      setFormData({
        name: "",
        slug: "",
        industry: "",
        email: "",
        phone: "",
        website: "",
        description: "",
        address: "",
        status: "active",
      })
      setIsCreateOpen(false)
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId)
      }
      const errorMessage = err instanceof Error ? err.message : "Failed to create organization"
      showToast.error("Creation failed", errorMessage)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: "",
      slug: "",
      industry: "",
      email: "",
      phone: "",
      website: "",
      description: "",
      address: "",
      status: "active",
    })
    setEditingOrganization(null)
    setIsCreateOpen(false)
    setIsEditOpen(false)
  }

  return (
    <DashboardLayout userRole="superadmin" userName="Sarah Admin">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Organizations</h1>
            <p className="text-muted-foreground mt-1">Manage all organizations and teams</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            New Organization
          </Button>
        </div>

        {/* Search */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Organizations Table */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <OrganizationTable
              organizations={filteredOrgs}
              onView={handleViewOrganization}
              onEdit={handleEditOrganization}
              onDelete={handleDeleteOrganization}
            />
          </CardContent>
        </Card>

        {/* Empty State */}
        {filteredOrgs.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-lg bg-muted/20 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No organizations found matching your search</p>
          </div>
        )}
      </div>

      <OrganizationDetailsModal
        organization={selectedOrganization}
        open={isOrgModalOpen}
        onOpenChange={setIsOrgModalOpen}
      />

      {/* Create Organization Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={(open) => {
        setIsCreateOpen(open)
        if (!open) handleCancel()
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Organization</DialogTitle>
            <DialogDescription>Add a new organization to the platform with all required details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="org-name" className="text-sm font-medium text-foreground">
                    Organization Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="org-name"
                    placeholder="Tech Corp"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-slug" className="text-sm font-medium text-foreground">
                    Slug <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="org-slug"
                    placeholder="techcorp"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                    }
                  />
                  <p className="text-xs text-muted-foreground">URL-friendly identifier (auto-formatted)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-industry" className="text-sm font-medium text-foreground">
                    Industry
                  </Label>
                  <Input
                    id="org-industry"
                    placeholder="Technology"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-status" className="text-sm font-medium text-foreground">
                    Status
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as "active" | "inactive" })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-email" className="text-sm font-medium text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="org-email"
                    type="email"
                    placeholder="contact@techcorp.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-phone" className="text-sm font-medium text-foreground">
                    Phone Number
                  </Label>
                  <Input
                    id="org-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="org-website" className="text-sm font-medium text-foreground">
                    Website
                  </Label>
                  <Input
                    id="org-website"
                    type="url"
                    placeholder="https://techcorp.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Additional Information</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="org-description" className="text-sm font-medium text-foreground">
                    Description
                  </Label>
                  <Textarea
                    id="org-description"
                    placeholder="Enter organization description..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-address" className="text-sm font-medium text-foreground">
                    Address
                  </Label>
                  <Textarea
                    id="org-address"
                    placeholder="123 Tech Street, San Francisco, CA 94105"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button variant="outline" className="flex-1" onClick={handleCancel}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleCreateOrganization}>
                Create Organization
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Organization Dialog */}
      <Dialog open={isEditOpen} onOpenChange={(open) => {
        setIsEditOpen(open)
        if (!open) handleCancel()
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Organization</DialogTitle>
            <DialogDescription>Update organization details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="edit-org-name" className="text-sm font-medium text-foreground">
                    Organization Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="edit-org-name"
                    placeholder="Tech Corp"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-org-slug" className="text-sm font-medium text-foreground">
                    Slug <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="edit-org-slug"
                    placeholder="techcorp"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                    }
                  />
                  <p className="text-xs text-muted-foreground">URL-friendly identifier (auto-formatted)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-org-industry" className="text-sm font-medium text-foreground">
                    Industry
                  </Label>
                  <Input
                    id="edit-org-industry"
                    placeholder="Technology"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-org-status" className="text-sm font-medium text-foreground">
                    Status
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as "active" | "inactive" })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-org-email" className="text-sm font-medium text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="edit-org-email"
                    type="email"
                    placeholder="contact@techcorp.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-org-phone" className="text-sm font-medium text-foreground">
                    Phone Number
                  </Label>
                  <Input
                    id="edit-org-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="edit-org-website" className="text-sm font-medium text-foreground">
                    Website
                  </Label>
                  <Input
                    id="edit-org-website"
                    type="url"
                    placeholder="https://techcorp.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground border-b pb-2">Additional Information</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-org-description" className="text-sm font-medium text-foreground">
                    Description
                  </Label>
                  <Textarea
                    id="edit-org-description"
                    placeholder="Enter organization description..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-org-address" className="text-sm font-medium text-foreground">
                    Address
                  </Label>
                  <Textarea
                    id="edit-org-address"
                    placeholder="123 Tech Street, San Francisco, CA 94105"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button variant="outline" className="flex-1" onClick={handleCancel}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleUpdateOrganization}>
                Update Organization
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete{" "}
              <span className="font-semibold">{organizationToDelete?.name}</span> and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setOrganizationToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteOrganization}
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
