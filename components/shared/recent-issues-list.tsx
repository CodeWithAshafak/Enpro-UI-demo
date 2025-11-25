'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecentIssue {
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'in-progress' | 'resolved' | 'open' | 'fixed';
  assignee: string;
}

interface RecentIssuesListProps {
  issues: RecentIssue[];
  className?: string;
}

export function RecentIssuesList({ issues, className }: RecentIssuesListProps) {
  return (
    <Card className={cn('border-border/50', className)}>
      <CardHeader>
        <CardTitle>Recent Issues</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {issues.map((issue, index) => (
            <div
              key={index}
              className="p-3 border border-border/50 rounded-lg hover:bg-card/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{issue.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">Assigned to: {issue.assignee}</p>
                </div>
                <div className="flex items-center gap-2">
                  {issue.status === 'resolved' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                  )}
                  <Badge
                    className={
                      issue.severity === 'critical'
                        ? 'bg-destructive text-destructive-foreground'
                        : 'bg-orange-500 text-white'
                    }
                  >
                    {issue.severity}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

