"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { User, Mail, Shield, Building2, Calendar, Edit2, Save, X, Camera, Upload } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { showToast } from "@/lib/toast"
import { getAuthCookie } from "@/lib/auth"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [userName, setUserName] = useState("User")
  const [userRole, setUserRole] = useState("admin")
  const [userEmail, setUserEmail] = useState("")
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
  })

  useEffect(() => {
    const auth = getAuthCookie()
    if (auth) {
      setUserName(auth.name)
      setUserRole(auth.role)
      const email = `${auth.name.toLowerCase().replace(/\s+/g, ".")}@example.com`
      setUserEmail(email)
      setFormData({
        name: auth.name,
        email: email,
        phone: "",
        bio: "",
      })
      // Load profile photo from localStorage
      const savedPhoto = localStorage.getItem(`profile-photo-${auth.name}`)
      if (savedPhoto) {
        setProfilePhoto(savedPhoto)
      }
    }
  }, [])

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        showToast.error("Invalid file type", "Please select an image file")
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        showToast.error("File too large", "Please select an image smaller than 5MB")
        return
      }
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePhotoUpload = () => {
    if (photoPreview) {
      setProfilePhoto(photoPreview)
      // Save to localStorage
      const auth = getAuthCookie()
      if (auth) {
        localStorage.setItem(`profile-photo-${auth.name}`, photoPreview)
      }
      showToast.success("Photo updated", "Your profile photo has been updated successfully")
      setPhotoPreview(null)
    }
  }

  const handleRemovePhoto = () => {
    setProfilePhoto(null)
    setPhotoPreview(null)
    // Remove from localStorage
    const auth = getAuthCookie()
    if (auth) {
      localStorage.removeItem(`profile-photo-${auth.name}`)
    }
    showToast.success("Photo removed", "Your profile photo has been removed")
  }

  const handleSave = () => {
    if (photoPreview) {
      setProfilePhoto(photoPreview)
      // Save to localStorage
      const auth = getAuthCookie()
      if (auth) {
        localStorage.setItem(`profile-photo-${auth.name}`, photoPreview)
      }
      setPhotoPreview(null)
    }
    showToast.success("Profile updated", "Your profile has been updated successfully")
    setUserName(formData.name)
    setUserEmail(formData.email)
    setIsEditing(false)
    // Trigger a custom event to update navbar photo
    window.dispatchEvent(new Event('profile-photo-updated'))
  }

  const handleCancel = () => {
    setFormData({
      name: userName,
      email: userEmail,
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
    <DashboardLayout userRole={userRole} userName={userName}>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Profile</h1>
            <p className="text-muted-foreground mt-1">View and edit your profile information</p>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={handleCancel}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              {/* Profile Photo Section */}
              <div className="relative shrink-0">
                <Avatar className="h-20 w-20 sm:h-24 sm:w-24 ring-2 ring-border">
                  <AvatarImage src={photoPreview || profilePhoto || ""} alt={userName} />
                  <AvatarFallback className="text-xl sm:text-2xl bg-accent text-accent-foreground">
                    {getInitials(userName)}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <div className="absolute -bottom-2 -right-2 flex gap-1">
                    <label
                      htmlFor="photo-upload"
                      className="cursor-pointer bg-primary text-primary-foreground rounded-full p-1.5 hover:bg-primary/90 transition-colors shadow-md"
                      title="Upload photo"
                    >
                      <Camera className="w-3 h-3" />
                      <input
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoChange}
                      />
                    </label>
                    {(photoPreview || profilePhoto) && (
                      <button
                        onClick={handleRemovePhoto}
                        className="bg-destructive text-destructive-foreground rounded-full p-1.5 hover:bg-destructive/90 transition-colors shadow-md"
                        title="Remove photo"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-3">
                  {isEditing ? (
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-lg sm:text-xl font-semibold w-full max-w-md"
                    />
                  ) : (
                    <h2 className="text-lg sm:text-xl font-semibold text-foreground">{formData.name || userName}</h2>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2">
                  <Badge className={getRoleColor(userRole)}>{userRole}</Badge>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3 shrink-0" />
                    {isEditing ? (
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-8 text-sm flex-1 min-w-0 max-w-md"
                      />
                    ) : (
                      <span>{formData.email || userEmail}</span>
                    )}
                  </span>
                </div>
              </div>
            </div>
            {isEditing && photoPreview && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-border">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">New photo preview</p>
                    <p className="text-xs text-muted-foreground">Click Save Changes to apply</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setPhotoPreview(null)
                      const input = document.getElementById("photo-upload") as HTMLInputElement
                      if (input) input.value = ""
                    }}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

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
                  <p className="text-foreground font-medium">{formData.name || userName}</p>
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
                  <p className="text-foreground font-medium">{formData.email || userEmail}</p>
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
                <p className="text-foreground whitespace-pre-wrap">
                  {formData.bio || "No bio available. Click Edit Profile to add one."}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

