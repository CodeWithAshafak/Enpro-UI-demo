'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  AlertTriangle,
  Calendar,
  User,
  Building2,
  FileText,
  Hash,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { Issue, IssueStatus } from '@/types/issue';

interface IssueDetailsModalProps {
  issue: Issue | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStatusUpdate?: (issueId: string, status: IssueStatus) => void;
  onCommentAdd?: (issueId: string, comment: string) => void;
  userRole?: string;
}

const severityColors: Record<string, string> = {
  critical: 'bg-destructive text-destructive-foreground',
  high: 'bg-orange-500 text-white',
  medium: 'bg-yellow-500 text-white',
  low: 'bg-blue-500 text-white',
};

const statusColors: Record<string, string> = {
  open: 'bg-gray-400/20 text-gray-500',
  assigned: 'bg-blue-500/20 text-blue-500',
  'in-progress': 'bg-orange-500/20 text-orange-500',
  fixed: 'bg-green-500/20 text-green-500',
  retest: 'bg-purple-500/20 text-purple-500',
  verified: 'bg-green-600/20 text-green-600',
  reopened: 'bg-red-500/20 text-red-500',
  closed: 'bg-slate-500/20 text-slate-500',
};

export function IssueDetailsModal({
  issue,
  open,
  onOpenChange,
  onStatusUpdate,
  onCommentAdd,
  userRole,
}: IssueDetailsModalProps) {
  if (!issue) return null;

  const isAdmin = userRole === 'admin' || userRole === 'superadmin';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Professional Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b bg-gradient-to-r from-accent/5 to-transparent">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-destructive/10 to-orange-500/10 flex items-center justify-center flex-shrink-0 shadow-sm border border-border/50">
              <AlertTriangle className="w-7 h-7 text-destructive" />
            </div>
            <div className="flex-1 min-w-0">
              <DialogTitle className="text-2xl font-bold text-foreground mb-1">{issue.title}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 text-sm">
                <Hash className="w-3.5 h-3.5" />
                <span className="font-mono text-xs">{issue.id}</span>
                <span className="text-muted-foreground">•</span>
                <Badge variant="outline" className="font-mono text-xs">
                  {issue.category}
                </Badge>
              </DialogDescription>
            </div>
            <Badge className={severityColors[issue.severity]}>{issue.severity}</Badge>
          </div>
        </DialogHeader>

        <div className="px-6 py-6 space-y-6">
          {/* Key Information */}
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                Key Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                      <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Project
                      </p>
                      <p className="text-sm font-semibold text-foreground">{issue.project}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                      <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Category
                      </p>
                      <p className="text-sm font-semibold text-foreground">{issue.category}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                      <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Status
                      </p>
                      <Badge className={`${statusColors[issue.status]} mt-1`}>{issue.status}</Badge>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center border border-green-500/20">
                      <User className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Reporter
                      </p>
                      <p className="text-sm font-semibold text-foreground">{issue.reporter}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                      <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Assignee
                      </p>
                      <p className="text-sm font-semibold text-foreground">{issue.assignee}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center border border-red-500/20">
                      <Calendar className="w-5 h-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                        Due Date
                      </p>
                      <p className="text-sm font-semibold text-foreground">{issue.dueDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          {issue.description && (
            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-5">
                <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                  <div className="w-1 h-5 bg-primary rounded-full" />
                  Description
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{issue.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Proof of Concept */}
          {issue.poc && (
            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-5">
                <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                  <div className="w-1 h-5 bg-primary rounded-full" />
                  Proof of Concept
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{issue.poc}</p>
              </CardContent>
            </Card>
          )}

          {/* Remediation */}
          {issue.remediation && (
            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-5">
                <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                  <div className="w-1 h-5 bg-primary rounded-full" />
                  Remediation
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">{issue.remediation}</p>
              </CardContent>
            </Card>
          )}

          {/* Comments */}
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                Comments
              </h3>
              <div className="space-y-3">
                {(issue.comments || []).length === 0 ? (
                  <p className="text-sm text-muted-foreground">No comments yet.</p>
                ) : (
                  issue.comments?.map((comment, index) => (
                    <div
                      key={index}
                      className="rounded-md border border-border/60 bg-card/60 px-4 py-3 text-sm text-foreground"
                    >
                      {comment}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Admin Actions */}
          {isAdmin && (
            <>
              <Separator />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Update Status</Label>
                  <Select
                    value={issue.status}
                    onValueChange={(value) => {
                      if (onStatusUpdate) {
                        onStatusUpdate(issue.id, value as IssueStatus);
                      }
                    }}
                  >
                    <SelectTrigger className="w-full md:w-[220px]">
                      <SelectValue placeholder="Select new status" />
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
            </>
          )}

          {/* SLA Status */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-card/50">
            <div className="flex items-center gap-3">
              {issue.slaBreach ? (
                <XCircle className="w-5 h-5 text-destructive" />
              ) : (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
              <div>
                <p className="text-sm font-semibold text-foreground">
                  SLA Status: {issue.slaBreach ? 'Breached' : 'On Track'}
                </p>
                <p className="text-xs text-muted-foreground">Due: {issue.dueDate}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

