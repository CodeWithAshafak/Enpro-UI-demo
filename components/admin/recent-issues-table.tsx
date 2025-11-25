'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Issue {
  id: string;
  name: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In-Progress' | 'Fixed' | 'Retest';
  project: string;
  dueDate: string;
}

interface RecentIssuesTableProps {
  issues: Issue[];
  onViewIssue?: (issueId: string) => void;
}

const severityColors: Record<string, string> = {
  Critical: 'bg-red-500/20 text-red-700 dark:text-red-400',
  High: 'bg-orange-500/20 text-orange-700 dark:text-orange-400',
  Medium: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  Low: 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
};

const statusColors: Record<string, string> = {
  Open: 'bg-red-500/10 text-red-600 dark:text-red-400',
  'In-Progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Fixed: 'bg-green-500/10 text-green-600 dark:text-green-400',
  Retest: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
};

export function RecentIssuesTable({ issues, onViewIssue }: RecentIssuesTableProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Recent Issues</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Issue Name</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue) => (
              <TableRow
                key={issue.id}
                className="cursor-pointer hover:bg-accent/5"
                onClick={() => onViewIssue?.(issue.id)}
              >
                <TableCell className="font-medium">{issue.name}</TableCell>
                <TableCell>
                  <Badge className={severityColors[issue.severity]}>{issue.severity}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={statusColors[issue.status]}>{issue.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{issue.project}</TableCell>
                <TableCell className="text-muted-foreground">{issue.dueDate}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={(e) => {
                    e.stopPropagation();
                    onViewIssue?.(issue.id);
                  }}>
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

