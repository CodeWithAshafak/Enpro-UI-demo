"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { User, Mail, Shield, Building2, Calendar, Edit2, Save, X } from "lucide-react"
import { showToast } from "@/lib/toast"

interface ProfileModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userName: string
  userRole: string
  userEmail?: string
}

export function ProfileModal({ open, onOpenChange, userName, userRole, userEmail }: ProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: userName,
    email: userEmail || `${userName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    phone: "",
    bio: "",
  })

  const handleSave = () => {
    showToast.success("Profile updated", "Your profile has been updated successfully")
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: userName,
      email: userEmail || `${userName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      phone: "",
      bio: "",
    })
    setIsEditing(false)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      superadmin: "bg-purple-500/20 text-purple-500",
      admin: "bg-blue-500/20 text-blue-500",
      tester: "bg-green-500/20 text-green-500",
      developer: "bg-orange-500/20 text-orange-500",
      client: "bg-gray-500/20 text-gray-500",
    }
    return colors[role] || colors.client
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="shrink-0">
          <DialogTitle>Profile</DialogTitle>
          <DialogDescription>View and edit your profile information</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 overflow-y-auto flex-1 pr-2 -mr-2">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24 shrink-0">
              <AvatarImage src="" alt={userName} />
              <AvatarFallback className="text-xl sm:text-2xl bg-accent text-accent-foreground">
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-3">
                {isEditing ? (
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="text-lg sm:text-xl font-semibold w-full"
                  />
                ) : (
                  <h2 className="text-lg sm:text-xl font-semibold text-foreground truncate">{formData.name}</h2>
                )}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2">
                <Badge className={getRoleColor(userRole)}>{userRole}</Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1 truncate">
                  <Mail className="w-3 h-3 shrink-0" />
                  {isEditing ? (
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-8 text-sm flex-1 min-w-0"
                    />
                  ) : (
                    <span className="truncate">{formData.email}</span>
                  )}
                </span>
              </div>
            </div>
            <div className="flex gap-2 shrink-0 w-full sm:w-auto">
              {isEditing ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleCancel} className="flex-1 sm:flex-initial">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave} className="flex-1 sm:flex-initial">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="w-full sm:w-auto">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          <Separator />

          {/* Profile Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4 shrink-0" />
                    <Label className="text-xs font-medium uppercase">Full Name</Label>
                  </div>
                  {isEditing ? (
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-foreground font-medium wrap-break-word">{formData.name}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="w-4 h-4 shrink-0" />
                    <Label className="text-xs font-medium uppercase">Email</Label>
                  </div>
                  {isEditing ? (
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-foreground font-medium wrap-break-word">{formData.email}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Shield className="w-4 h-4 shrink-0" />
                    <Label className="text-xs font-medium uppercase">Role</Label>
                  </div>
                  <Badge className={getRoleColor(userRole)}>{userRole}</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 pb-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4 shrink-0" />
                    <Label className="text-xs font-medium uppercase">Member Since</Label>
                  </div>
                  <p className="text-foreground font-medium">January 2024</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Information */}
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <Label className="text-xs font-medium uppercase">Bio</Label>
                </div>
                {isEditing ? (
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full min-h-[100px] resize-none"
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                ) : (
                  <p className="text-foreground wrap-break-word whitespace-pre-wrap">
                    {formData.bio || "No bio available. Click Edit Profile to add one."}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}

