'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AssignedIssue {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  project: string;
  dueDate: string;
  status: 'in-progress' | 'open' | 'overdue';
}

interface AssignedIssuesListProps {
  issues: AssignedIssue[];
  onIssueClick?: (issueId: string) => void;
}

const severityColors: Record<string, string> = {
  critical: 'bg-destructive text-destructive-foreground',
  high: 'bg-orange-500 text-white',
  medium: 'bg-yellow-500 text-white',
  low: 'bg-blue-500 text-white',
};

export function AssignedIssuesList({ issues, onIssueClick }: AssignedIssuesListProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>My Issues</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {issues.map((issue) => {
            const isOverdue = issue.status === 'overdue';
            const statusDisplay = isOverdue ? 'Overdue' : issue.status.replace('-', ' ');

            return (
              <div
                key={issue.id}
                className={cn(
                  'p-4 border rounded-lg hover:bg-card/50 transition-colors cursor-pointer',
                  isOverdue ? 'border-destructive/50 bg-destructive/5' : 'border-border/50'
                )}
                onClick={() => onIssueClick?.(issue.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{issue.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{issue.project}</p>
                  </div>
                  <Badge className={severityColors[issue.severity]}>{issue.severity}</Badge>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <Badge variant="outline" className={isOverdue ? 'border-destructive text-destructive' : ''}>
                    {statusDisplay}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className={isOverdue ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                      Due: {issue.dueDate}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

