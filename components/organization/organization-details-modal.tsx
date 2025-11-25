'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Building2,
  Mail,
  Phone,
  Globe,
  Calendar,
  Users,
  FolderOpen,
  AlertCircle,
  Briefcase,
  MapPin,
  FileText,
  Hash,
  ExternalLink,
  UserCircle,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Organization } from '@/types/organization';
import { useProjectStore } from '@/stores';
import { useIssueStore } from '@/stores';
import { useUserStore } from '@/stores';

interface OrganizationDetailsModalProps {
  organization: Organization | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrganizationDetailsModal({
  organization,
  open,
  onOpenChange,
}: OrganizationDetailsModalProps) {
  const router = useRouter();
  const { getProjectsByOrganization } = useProjectStore();
  const { getIssuesByOrganization } = useIssueStore();
  const { getUsersByOrganization } = useUserStore();

  // Map organization ID to match the format used in projects/issues/users (e.g., "1" -> "org-1")
  const orgIdForQuery = useMemo(() => {
    if (!organization) return '';
    // Check if organization ID is already in "org-X" format
    if (organization.id.startsWith('org-')) {
      return organization.id;
    }
    // Convert numeric ID to "org-X" format
    return `org-${organization.id}`;
  }, [organization]);

  const relatedProjects = useMemo(() => {
    if (!organization) return [];
    // Try both formats: "org-X" and numeric "X"
    const projects = getProjectsByOrganization(orgIdForQuery);
    if (projects.length === 0 && !organization.id.startsWith('org-')) {
      // Fallback to numeric ID
      return getProjectsByOrganization(organization.id);
    }
    return projects;
  }, [organization, orgIdForQuery, getProjectsByOrganization]);

  const relatedIssues = useMemo(() => {
    if (!organization) return [];
    // Try both formats: "org-X" and numeric "X"
    const issues = getIssuesByOrganization(orgIdForQuery);
    if (issues.length === 0 && !organization.id.startsWith('org-')) {
      // Fallback to numeric ID
      return getIssuesByOrganization(organization.id);
    }
    return issues;
  }, [organization, orgIdForQuery, getIssuesByOrganization]);

  const relatedUsers = useMemo(() => {
    if (!organization) return [];
    // Try both formats: "org-X" and numeric "X"
    const users = getUsersByOrganization(orgIdForQuery);
    if (users.length === 0 && !organization.id.startsWith('org-')) {
      // Fallback to numeric ID
      return getUsersByOrganization(organization.id);
    }
    return users;
  }, [organization, orgIdForQuery, getUsersByOrganization]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'in-progress':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'completed':
      case 'fixed':
      case 'verified':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'not-started':
      case 'open':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20';
      case 'inactive':
      case 'closed':
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      case 'high':
        return 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20';
      case 'low':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  if (!organization) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="max-h-[90vh] overflow-hidden p-0 gap-0"
        style={{ maxWidth: '98vw', width: '98vw' }}
      >
        {/* Premium Header with Gradient */}
        <div className="relative bg-linear-to-br from-primary/20 via-primary/10 to-accent/5 border-b border-border/50">
          <DialogHeader className="px-8 pt-8 pb-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-lg border-2 border-primary/20">
                  <Building2 className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  {organization.status === 'active' ? (
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-gray-400" />
                  )}
                </div>
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <DialogTitle className="text-3xl font-bold text-foreground mb-2 tracking-tight">
                  {organization.name}
                </DialogTitle>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50 border border-border/50">
                    <Hash className="w-3.5 h-3.5" />
                    <span className="font-mono text-xs">{organization.slug}</span>
                  </span>
                  {organization.industry && (
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50 border border-border/50">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span className="text-xs">{organization.industry}</span>
                    </span>
                  )}
                </div>
              </div>
              <Badge
                variant={organization.status === 'active' ? 'default' : 'secondary'}
                className="mt-2 text-xs font-semibold px-4 py-1.5 h-fit shadow-sm"
              >
                {organization.status === 'active' ? (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Active
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-gray-400" />
                    Inactive
                  </div>
                )}
              </Badge>
            </div>
          </DialogHeader>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[calc(95vh-200px)]">
          <div className="px-8 py-6 space-y-6">
            {/* Statistics Cards - Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card 
                className="border-border/50 shadow-md hover:shadow-lg transition-all duration-300 bg-linear-to-br from-blue-50/50 to-blue-100/30 dark:from-blue-950/20 dark:to-blue-900/10 cursor-pointer group"
                onClick={() => {
                  if (organization) {
                    // Close modal and navigate to projects page with organization filter
                    onOpenChange(false);
                    // Use the mapped organization ID for filtering
                    const orgIdForFilter = orgIdForQuery || organization.id;
                    router.push(`/projects?organization=${orgIdForFilter}`);
                  }
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Total Projects
                      </p>
                      <p className="text-4xl font-bold text-foreground mb-1">{relatedProjects.length}</p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground group-hover:text-primary transition-colors">
                        <span>View all projects</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 group-hover:bg-blue-500/30 transition-colors">
                      <FolderOpen className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50 shadow-md hover:shadow-lg transition-all duration-300 bg-linear-to-br from-green-50/50 to-green-100/30 dark:from-green-950/20 dark:to-green-900/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Team Members
                      </p>
                      <p className="text-4xl font-bold text-foreground mb-1">{relatedUsers.length}</p>
                      <p className="text-xs text-muted-foreground">Active users</p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center border border-green-500/30">
                      <Users className="w-7 h-7 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50 shadow-md hover:shadow-lg transition-all duration-300 bg-linear-to-br from-red-50/50 to-red-100/30 dark:from-red-950/20 dark:to-red-900/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Vulnerabilities
                      </p>
                      <p className="text-4xl font-bold text-foreground mb-1">{relatedIssues.length}</p>
                      <p className="text-xs text-muted-foreground">Total issues</p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-red-500/20 flex items-center justify-center border border-red-500/30">
                      <AlertCircle className="w-7 h-7 text-red-600 dark:text-red-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Basic Information */}
            <Card className="border-border/50 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                  <div className="w-1.5 h-6 bg-primary rounded-full" />
                  <h3 className="text-lg font-bold text-foreground">Organization Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      Created Date
                    </label>
                    <div className="flex items-center gap-3 p-3.5 rounded-lg bg-muted/40 border border-border/50">
                      <p className="text-sm font-medium text-foreground">
                        {new Date(organization.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  {organization.description && (
                    <div className="space-y-3 md:col-span-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" />
                        Description
                      </label>
                      <div className="p-3.5 rounded-lg bg-muted/40 border border-border/50">
                        <p className="text-sm text-foreground leading-relaxed">{organization.description}</p>
                      </div>
                    </div>
                  )}
                  {organization.address && (
                    <div className="space-y-3 md:col-span-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5" />
                        Address
                      </label>
                      <div className="flex items-start gap-3 p-3.5 rounded-lg bg-muted/40 border border-border/50">
                        <p className="text-sm text-foreground leading-relaxed">{organization.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            {organization.contact && (
              <Card className="border-border/50 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                    <div className="w-1.5 h-6 bg-primary rounded-full" />
                    <h3 className="text-lg font-bold text-foreground">Contact Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {organization.contact.email && (
                      <a
                        href={`mailto:${organization.contact.email}`}
                        className="group flex items-center gap-3 p-4 rounded-lg bg-muted/40 border border-border/50 hover:bg-muted/60 hover:border-primary/30 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                            Email Address
                          </p>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                            {organization.contact.email}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
                      </a>
                    )}
                    {organization.contact.phone && (
                      <a
                        href={`tel:${organization.contact.phone}`}
                        className="group flex items-center gap-3 p-4 rounded-lg bg-muted/40 border border-border/50 hover:bg-muted/60 hover:border-primary/30 transition-all duration-200"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                            Phone Number
                          </p>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {organization.contact.phone}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
                      </a>
                    )}
                    {organization.contact.website && (
                      <a
                        href={organization.contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 p-4 rounded-lg bg-muted/40 border border-border/50 hover:bg-muted/60 hover:border-primary/30 transition-all duration-200 md:col-span-2"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <Globe className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                            Website
                          </p>
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                            {organization.contact.website}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Related Projects */}
            <Card className="border-border/50 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-primary rounded-full" />
                    <h3 className="text-lg font-bold text-foreground">Related Projects</h3>
                    <Badge variant="outline" className="ml-2">
                      {relatedProjects.length}
                    </Badge>
                  </div>
                </div>
                {relatedProjects.length > 0 ? (
                  <div className="overflow-x-auto rounded-lg border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30">
                          <TableHead className="font-semibold">Project Name</TableHead>
                          <TableHead className="font-semibold">Type</TableHead>
                          <TableHead className="font-semibold">Status</TableHead>
                          <TableHead className="font-semibold">Progress</TableHead>
                          <TableHead className="font-semibold">Issues</TableHead>
                          <TableHead className="font-semibold">Testers</TableHead>
                          <TableHead className="font-semibold">Timeline</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {relatedProjects.map((project) => (
                          <TableRow key={project.id} className="hover:bg-muted/20 transition-colors">
                            <TableCell className="font-semibold">{project.name}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs font-medium">
                                {project.type}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={`text-xs border font-medium ${getStatusColor(project.status)}`}>
                                {project.status.replace('-', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 min-w-[80px]">
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary transition-all rounded-full"
                                    style={{ width: `${project.progress}%` }}
                                  />
                                </div>
                                <span className="text-xs font-medium text-muted-foreground w-10 text-right">
                                  {project.progress}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5">
                                <AlertCircle className="w-4 h-4 text-red-500" />
                                <span className="text-sm font-medium">{project.issues}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-blue-500" />
                                <span className="text-sm font-medium">{project.testers}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-xs">
                              <div className="font-medium">{new Date(project.startDate).toLocaleDateString()}</div>
                              <div className="text-muted-foreground/70">
                                → {new Date(project.endDate).toLocaleDateString()}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-3">
                      <FolderOpen className="w-8 h-8 opacity-50" />
                    </div>
                    <p className="font-medium">No projects found</p>
                    <p className="text-sm mt-1">This organization doesn't have any projects yet</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Vulnerabilities/Issues */}
            <Card className="border-border/50 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-primary rounded-full" />
                    <h3 className="text-lg font-bold text-foreground">Vulnerabilities</h3>
                    <Badge variant="outline" className="ml-2">
                      {relatedIssues.length}
                    </Badge>
                  </div>
                </div>
                {relatedIssues.length > 0 ? (
                  <div className="overflow-x-auto rounded-lg border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30">
                          <TableHead className="font-semibold">Title</TableHead>
                          <TableHead className="font-semibold">Severity</TableHead>
                          <TableHead className="font-semibold">Status</TableHead>
                          <TableHead className="font-semibold">Project</TableHead>
                          <TableHead className="font-semibold">Assignee</TableHead>
                          <TableHead className="font-semibold">Due Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {relatedIssues.map((issue) => (
                          <TableRow key={issue.id} className="hover:bg-muted/20 transition-colors">
                            <TableCell className="font-medium max-w-xs">{issue.title}</TableCell>
                            <TableCell>
                              <Badge className={`text-xs border font-medium ${getSeverityColor(issue.severity)}`}>
                                {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={`text-xs border font-medium ${getStatusColor(issue.status)}`}>
                                {issue.status.replace('-', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm font-medium">{issue.project}</TableCell>
                            <TableCell className="text-sm">{issue.assignee || <span className="text-muted-foreground">Unassigned</span>}</TableCell>
                            <TableCell className="text-xs">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                                <span className="font-medium">{new Date(issue.dueDate).toLocaleDateString()}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-3">
                      <AlertCircle className="w-8 h-8 opacity-50" />
                    </div>
                    <p className="font-medium">No vulnerabilities found</p>
                    <p className="text-sm mt-1">This organization has no reported vulnerabilities</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Members/Users */}
            <Card className="border-border/50 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-primary rounded-full" />
                    <h3 className="text-lg font-bold text-foreground">Team Members</h3>
                    <Badge variant="outline" className="ml-2">
                      {relatedUsers.length}
                    </Badge>
                  </div>
                </div>
                {relatedUsers.length > 0 ? (
                  <div className="overflow-x-auto rounded-lg border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/30">
                          <TableHead className="font-semibold">Name</TableHead>
                          <TableHead className="font-semibold">Email</TableHead>
                          <TableHead className="font-semibold">Roles</TableHead>
                          <TableHead className="font-semibold">Status</TableHead>
                          <TableHead className="font-semibold">Last Login</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {relatedUsers.map((user) => (
                          <TableRow key={user.id} className="hover:bg-muted/20 transition-colors">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                  <AvatarImage src={undefined} alt={user.name} />
                                  <AvatarFallback className="bg-primary/10 text-primary border border-primary/20">
                                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-semibold">{user.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1.5">
                                {user.roles.map((role) => (
                                  <Badge key={role} variant="outline" className="text-xs font-medium">
                                    {role}
                                  </Badge>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                className={`text-xs border font-medium ${
                                  user.status === 'active'
                                    ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20'
                                    : 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20'
                                }`}
                              >
                                {user.status === 'active' ? (
                                  <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Active
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5">
                                    <XCircle className="w-3.5 h-3.5" />
                                    Inactive
                                  </div>
                                )}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-xs">
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                <span className="font-medium text-muted-foreground">{user.lastLogin}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 opacity-50" />
                    </div>
                    <p className="font-medium">No members found</p>
                    <p className="text-sm mt-1">This organization doesn't have any members yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

