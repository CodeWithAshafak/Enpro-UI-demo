'use client';

import { RecentIssuesTable } from './recent-issues-table';

interface Issue {
  id: string;
  name: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In-Progress' | 'Fixed' | 'Retest';
  project: string;
  dueDate: string;
}

interface AdminIssuesTabProps {
  issues: Issue[];
  onViewIssue?: (issueId: string) => void;
}

export function AdminIssuesTab({ issues, onViewIssue }: AdminIssuesTabProps) {
  return (
    <div className="space-y-6">
      <RecentIssuesTable issues={issues} onViewIssue={onViewIssue} />
    </div>
  );
}

