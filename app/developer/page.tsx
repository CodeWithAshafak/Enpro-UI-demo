'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { DashboardHeader } from '@/components/shared/dashboard-header';
import { DeveloperStatsGrid } from '@/components/developer/developer-stats-grid';
import { AssignedIssuesList } from '@/components/developer/assigned-issues-list';

const devStats = {
  assignedIssues: 12,
  fixed: 8,
  inProgress: 3,
  overdue: 1,
};

const assignedIssues = [
  { id: '1', title: 'SQL Injection in Login Form', severity: 'critical', project: 'Mobile Banking', dueDate: '2024-01-17', status: 'in-progress' },
  { id: '2', title: 'CSRF Token Missing', severity: 'high', project: 'Mobile Banking', dueDate: '2024-01-18', status: 'open' },
  { id: '3', title: 'Weak Encryption Algorithm', severity: 'high', project: 'Payment Gateway', dueDate: '2024-01-19', status: 'in-progress' },
  { id: '4', title: 'Insecure Direct Object Reference', severity: 'high', project: 'Admin Dashboard', dueDate: '2024-01-16', status: 'overdue' },
];

export default function DeveloperDashboardPage() {
  const handleIssueClick = (issueId: string) => {
    // Navigate to issue detail page
    console.log('View issue:', issueId);
  };

  return (
    <DashboardLayout userRole="developer" userName="Bob Developer">
      <div className="space-y-8">
        <Breadcrumb />
        <DashboardHeader
          title="Developer Dashboard"
          description="Issues assigned to you for remediation"
        />

        <DeveloperStatsGrid stats={devStats} />

        <AssignedIssuesList issues={assignedIssues} onIssueClick={handleIssueClick} />
      </div>
    </DashboardLayout>
  );
}
