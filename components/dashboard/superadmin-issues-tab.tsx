'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, Eye, Building2, FolderOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Issue {
  id: string;
  name: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In-Progress' | 'Fixed' | 'Retest';
  project: string;
  organization: string;
  dueDate: string;
}

interface SuperadminIssuesTabProps {
  issues: Issue[];
  onViewIssue?: (issueId: string) => void;
}

const severityColors = {
  Critical: 'bg-red-500/20 text-red-700 dark:text-red-400',
  High: 'bg-orange-500/20 text-orange-700 dark:text-orange-400',
  Medium: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  Low: 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
};

const statusColors = {
  Open: 'bg-red-500/10 text-red-600 dark:text-red-400',
  'In-Progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Fixed: 'bg-green-500/10 text-green-600 dark:text-green-400',
  Retest: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
};

export function SuperadminIssuesTab({ issues, onViewIssue }: SuperadminIssuesTabProps) {
  const router = useRouter();

  const handleView = (issueId: string) => {
    if (onViewIssue) {
      onViewIssue(issueId);
    } else {
      router.push(`/issues/${issueId}`);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>All Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Issue Name</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issues.map((issue) => (
                <TableRow key={issue.id} className="cursor-pointer hover:bg-accent/5">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-destructive" />
                      <span className="font-medium">{issue.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={severityColors[issue.severity]}>{issue.severity}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[issue.status]}>{issue.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{issue.organization}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <FolderOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{issue.project}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{issue.dueDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleView(issue.id)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

