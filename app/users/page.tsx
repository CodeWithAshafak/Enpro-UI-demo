"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { motion } from "framer-motion"
import { Search, Plus, MoreHorizontal, Mail, UserIcon } from "lucide-react"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Label } from "@/components/ui/label"
import { useUserStore } from "@/stores"
import { User } from "@/types/user"

const roleColors: Record<string, string> = {
  superadmin: "bg-destructive text-destructive-foreground",
  admin: "bg-accent text-accent-foreground",
  tester: "bg-blue-500 text-white",
  developer: "bg-green-500 text-white",
  client: "bg-purple-500 text-white",
}

export default function UsersPage() {
  const { users, setSelectedUser, addUser, updateUser, deleteUser } = useUserStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [selectedUser, setSelectedUserLocal] = useState<User | null>(null)

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleViewUser = (user: User) => {
    setSelectedUserLocal(user)
    setSelectedUser(user)
  }

  return (
    <DashboardLayout userRole="superadmin" userName="Sarah Admin">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Users</h1>
            <p className="text-muted-foreground mt-1">Manage platform users and roles</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            New User
          </Button>
        </div>

        {/* Search */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Users Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="border-border/50 hover:border-accent/30 transition-colors cursor-pointer"
                onClick={() => setSelectedUser(user)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <UserIcon className="w-6 h-6 text-accent" />
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>

                  <h3 className="font-semibold text-foreground mb-1">{user.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </div>

                  <div className="mb-3 space-y-2">
                    <p className="text-xs text-muted-foreground">{user.organization}</p>
                    <div className="flex flex-wrap gap-1">
                      {user.roles.map((role) => (
                        <Badge key={role} className={`text-xs ${roleColors[role]}`}>
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                    <div>
                      <Badge variant={user.status === "active" ? "default" : "secondary"} className="text-xs">
                        {user.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{user.lastLogin}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="w-16 h-16 rounded-lg bg-muted/20 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No users found matching your search</p>
          </motion.div>
        )}
      </div>

      {/* Create User Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
            <DialogDescription>Add a new user to the platform</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="user-fullname" className="text-sm font-medium text-foreground">
                Full Name
              </Label>
              <Input id="user-fullname" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-email" className="text-sm font-medium text-foreground">
                Email
              </Label>
              <Input id="user-email" type="email" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-role" className="text-sm font-medium text-foreground">
                Role
              </Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="tester">Tester</SelectItem>
                  <SelectItem value="client">Client</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-org" className="text-sm font-medium text-foreground">
                Organization
              </Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select organization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="techcorp">Tech Corp</SelectItem>
                  <SelectItem value="financeinc">Finance Inc</SelectItem>
                  <SelectItem value="healthplus">Healthcare Plus</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1">Create User</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* User Details Dialog */}
      {selectedUser && (
        <Dialog open={!!selectedUser} onOpenChange={() => {
          setSelectedUserLocal(null)
          setSelectedUser(null)
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedUser.name}</DialogTitle>
              <DialogDescription>{selectedUser.email}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Organization</p>
                  <p className="font-medium text-foreground">{selectedUser.organization}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <Badge variant={selectedUser.status === "active" ? "default" : "secondary"}>
                    {selectedUser.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Roles</p>
                  <div className="flex gap-1 flex-wrap">
                    {selectedUser.roles.map((role) => (
                      <Badge key={role} className={roleColors[role]}>
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Last Login</p>
                  <p className="font-medium text-foreground">{selectedUser.lastLogin}</p>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1 bg-transparent">
                  Edit
                </Button>
                <Button variant="outline" className="flex-1 text-destructive bg-transparent">
                  Disable
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  )
}
