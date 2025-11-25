'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { LoadingCard } from '@/components/loading-spinner';
import { showToast } from '@/lib/toast';
import { DashboardHeader } from '@/components/shared/dashboard-header';
import { ProjectInfoCard } from '@/components/client/project-info-card';
import { RemediationTimelineChart } from '@/components/shared/remediation-timeline-chart';
import { SeverityPieChart } from '@/components/shared/severity-pie-chart';
import { RecentIssuesList } from '@/components/shared/recent-issues-list';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const projectData = {
  name: 'Mobile Banking Application',
  status: 'in-progress',
  progress: 65,
  totalIssues: 24,
  resolved: 18,
  pending: 6,
};

const remediationTrend = [
  { week: 'Week 1', found: 8, fixed: 2, pending: 6 },
  { week: 'Week 2', found: 12, fixed: 6, pending: 6 },
  { week: 'Week 3', found: 4, fixed: 14, pending: 2 },
  { week: 'Week 4', found: 0, fixed: 4, pending: 0 },
];

const severityDistribution = [
  { name: 'Critical', value: 2, color: '#ef4444' },
  { name: 'High', value: 8, color: '#f97316' },
  { name: 'Medium', value: 10, color: '#eab308' },
  { name: 'Low', value: 4, color: '#3b82f6' },
];

export default function ClientDashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        // In a real app, you would fetch data here
        // const response = await fetch('/api/client/projects');
        // if (!response.ok) throw new Error('Failed to load project data');
        // const data = await response.json();
        
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load dashboard data';
        setError(errorMessage);
        showToast.error('Error loading dashboard', errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleDownloadReport = async () => {
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading('Generating report...');
      
      // Simulate report generation
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      showToast.dismiss(loadingToastId);
      showToast.success('Report generated', 'Your report is ready for download');
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate report';
      showToast.error('Report generation failed', errorMessage);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout userRole="client" userName="Carol Client">
        <LoadingCard />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout userRole="client" userName="Carol Client">
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">Error Loading Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{error}</p>
            <Button 
              onClick={() => window.location.reload()} 
              className="mt-4"
            >
              Retry
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  const recentIssues = [
    { title: 'SQL Injection in Login', severity: 'critical' as const, status: 'in-progress' as const, assignee: 'Dev Team' },
    { title: 'CSRF Token Missing', severity: 'high' as const, status: 'resolved' as const, assignee: 'Dev Team' },
    { title: 'Weak Encryption', severity: 'high' as const, status: 'in-progress' as const, assignee: 'Dev Team' },
  ];

  return (
    <DashboardLayout userRole="client" userName="Carol Client">
      <div className="space-y-8">
        <Breadcrumb />
        <DashboardHeader
          title="Project Overview"
          description="View test results and remediation progress"
          actionButton={{
            label: 'Download Report',
            icon: Download,
            onClick: handleDownloadReport,
          }}
        />

        <ProjectInfoCard project={projectData} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RemediationTimelineChart data={remediationTrend} />
          <SeverityPieChart data={severityDistribution} />
        </div>

        <RecentIssuesList issues={recentIssues} />
      </div>
    </DashboardLayout>
  );
}
