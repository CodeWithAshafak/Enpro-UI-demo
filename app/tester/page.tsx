'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard-layout';
import { getAuthCookie } from '@/lib/auth';
import { DashboardHeader } from '@/components/shared/dashboard-header';
import { TesterStatsGrid } from '@/components/tester/tester-stats-grid';
import { ProjectsList } from '@/components/tester/projects-list';
import { IssuesTrendChart } from '@/components/tester/issues-trend-chart';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ProjectDetailsModal } from '@/components/project';
import { useProjectStore } from '@/stores';
import { showToast } from '@/lib/toast';

const testerIssueTrend = [
  { day: 'Mon', assigned: 5, completed: 3 },
  { day: 'Tue', assigned: 6, completed: 4 },
  { day: 'Wed', assigned: 4, completed: 3 },
  { day: 'Thu', assigned: 5, completed: 4 },
  { day: 'Fri', assigned: 4, completed: 3 },
];

export default function TesterDashboardPage() {
  const router = useRouter();
  const { projects, selectedProject, setSelectedProject, getProjectsByTester, updateProject } = useProjectStore();
  const [testerId] = useState('tester-1'); // In real app, get from auth
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const assignedProjects = getProjectsByTester(testerId);
  
  const testerStats = {
    assignedIssues: assignedProjects.reduce((sum, p) => sum + p.issues, 0),
    completed: assignedProjects.filter((p) => p.status === 'completed').length,
    inProgress: assignedProjects.filter((p) => p.status === 'in-progress').length,
    critical: 2, // This would come from issues
  };

  const handleViewProject = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setSelectedProject(project);
      setIsProjectModalOpen(true);
    }
  };

  const handleStartTest = (projectId: string) => {
    updateProject(projectId, { status: 'in-progress' });
    showToast.success('Test Started', 'Penetration testing has been started');
    setIsProjectModalOpen(false);
  };

  const handleSubmitReport = (projectId: string) => {
    const loadingToastId = showToast.loading('Submitting report...');
    // Simulate API call
    setTimeout(() => {
      updateProject(projectId, { status: 'completed', progress: 100 });
      showToast.dismiss(loadingToastId);
      showToast.success('Report Submitted', 'Your penetration test report has been submitted successfully');
      setIsProjectModalOpen(false);
    }, 1500);
  };

  useEffect(() => {
    const auth = getAuthCookie();
    if (!auth) {
      router.replace('/auth/login');
      return;
    }

    const role = auth.role;
    if (role !== 'tester') {
      if (role === 'superadmin') router.replace('/dashboard');
      else if (role === 'admin') router.replace('/admin');
      else if (role === 'developer') router.replace('/developer');
      else if (role === 'client') router.replace('/client');
      else router.replace('/auth/login');
    }
  }, [router]);

  return (
    <DashboardLayout userRole="tester" userName="Alice Tester">
      <div className="space-y-8">
        <Breadcrumb />
        <DashboardHeader
          title="Tester Dashboard"
          description="Your assigned projects and vulnerabilities"
        />

        <TesterStatsGrid stats={testerStats} />

        <ProjectsList
          projects={assignedProjects.map((p) => ({
            id: p.id,
            name: p.name,
            issues: p.issues,
            critical: 0, // Would come from issues
            status: p.status === 'completed' ? 'completed' : p.status === 'in-progress' ? 'in-progress' : 'not-started',
          }))}
          onViewProject={handleViewProject}
        />

        <IssuesTrendChart data={testerIssueTrend} />
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        open={isProjectModalOpen}
        onOpenChange={setIsProjectModalOpen}
        onStartTest={handleStartTest}
        onSubmitReport={handleSubmitReport}
        userRole="tester"
      />
    </DashboardLayout>
  );
}
