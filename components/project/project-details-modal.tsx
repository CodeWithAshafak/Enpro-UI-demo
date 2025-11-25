'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  FolderOpen,
  Calendar,
  Users,
  AlertCircle,
  Building2,
  Globe,
  FileText,
  CheckCircle,
  Clock,
  Play,
} from 'lucide-react';
import { Project } from '@/types/project';

interface ProjectDetailsModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartTest?: (projectId: string) => void;
  onSubmitReport?: (projectId: string) => void;
  userRole?: string;
}

export function ProjectDetailsModal({
  project,
  open,
  onOpenChange,
  onStartTest,
  onSubmitReport,
  userRole,
}: ProjectDetailsModalProps) {
  if (!project) return null;

  const statusColors = {
    'not-started': 'bg-muted text-muted-foreground',
    'in-progress': 'bg-accent/20 text-accent',
    completed: 'bg-green-500/20 text-green-500',
  };

  const isTester = userRole === 'tester';
  const canPerformTest = isTester && project.status !== 'completed';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Professional Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b bg-gradient-to-r from-accent/5 to-transparent">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50">
              <FolderOpen className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-2xl font-bold text-foreground mb-1">{project.name}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 text-sm">
                <Badge variant="outline" className="font-mono text-xs">
                  {project.type}
                </Badge>
                {project.organizationName && (
                  <>
                    <span className="text-muted-foreground">•</span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {project.organizationName}
                    </span>
                  </>
                )}
              </DialogDescription>
            </div>
            <Badge className={statusColors[project.status]}>{project.status.replace('-', ' ')}</Badge>
          </div>
        </DialogHeader>

        <div className="px-6 py-6 space-y-6">
          {/* Basic Information */}
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Project ID
                  </label>
                  <div className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50">
                    <span className="text-sm font-medium text-foreground font-mono">{project.id}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Testing Type
                  </label>
                  <div className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50">
                    <Badge variant="outline" className="font-mono text-xs">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                {project.targetUrl && (
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Target URL/IP
                    </label>
                    <div className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50">
                      <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <a
                        href={project.targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary hover:underline truncate"
                      >
                        {project.targetUrl}
                      </a>
                    </div>
                  </div>
                )}
                {project.description && (
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Description
                    </label>
                    <div className="flex items-start gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50 min-h-[60px]">
                      <FileText className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-foreground leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Start Date
                  </label>
                  <div className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50">
                    <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <p className="text-sm font-medium text-foreground">
                      {new Date(project.startDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    End Date
                  </label>
                  <div className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/50">
                    <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <p className="text-sm font-medium text-foreground">
                      {new Date(project.endDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                Statistics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl border border-border/50 bg-gradient-to-br from-blue-50/50 to-blue-100/30 dark:from-blue-950/20 dark:to-blue-900/10 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                      <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Issues Found
                      </p>
                      <p className="text-3xl font-bold text-foreground">{project.issues}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 rounded-xl border border-border/50 bg-gradient-to-br from-green-50/50 to-green-100/30 dark:from-green-950/20 dark:to-green-900/10 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                      <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Testers
                      </p>
                      <p className="text-3xl font-bold text-foreground">{project.testers}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 rounded-xl border border-border/50 bg-gradient-to-br from-purple-50/50 to-purple-100/30 dark:from-purple-950/20 dark:to-purple-900/10 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                      <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Progress
                      </p>
                      <p className="text-3xl font-bold text-foreground">{project.progress}%</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/70 transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tester Actions */}
          {canPerformTest && (
            <Card className="border-border/50 shadow-sm border-primary/20 bg-primary/5">
              <CardContent className="p-5">
                <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                  <div className="w-1 h-5 bg-primary rounded-full" />
                  Penetration Testing Actions
                </h3>
                <div className="flex gap-3">
                  {onStartTest && (
                    <Button
                      onClick={() => onStartTest(project.id)}
                      className="flex-1 gap-2"
                      variant="default"
                    >
                      <Play className="w-4 h-4" />
                      Start Penetration Test
                    </Button>
                  )}
                  {onSubmitReport && project.status === 'in-progress' && (
                    <Button
                      onClick={() => onSubmitReport(project.id)}
                      className="flex-1 gap-2"
                      variant="outline"
                    >
                      <FileText className="w-4 h-4" />
                      Submit Test Report
                    </Button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  You are assigned to this project. Perform penetration testing and submit your findings.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

