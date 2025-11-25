'use client';

import { AdminMetricsGrid } from './admin-metrics-grid';
import { ProjectStatusChart } from './project-status-chart';
import { TesterActivityChart } from './tester-activity-chart';

interface AdminOverviewTabProps {
  metrics: {
    activeProjects: number;
    totalTesters: number;
    vulnerabilitiesFound: number;
    avgResolutionTime: string;
    completionRate: string;
  };
  projectStatusData: Array<{
    name: string;
    started: number;
    inProgress: number;
    completed: number;
  }>;
  testerActivityData: Array<{
    name: string;
    tasks: number;
    completed: number;
    findings: number;
  }>;
}

export function AdminOverviewTab({
  metrics,
  projectStatusData,
  testerActivityData,
}: AdminOverviewTabProps) {
  return (
    <div className="space-y-6">
      <AdminMetricsGrid metrics={metrics} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectStatusChart data={projectStatusData} />
        <TesterActivityChart data={testerActivityData} />
      </div>
    </div>
  );
}

