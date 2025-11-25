'use client';

import { MetricCard } from './metric-card';
import { FolderOpen, Users, AlertCircle, Zap } from 'lucide-react';

interface AdminMetrics {
  activeProjects: number;
  totalTesters: number;
  vulnerabilitiesFound: number;
  avgResolutionTime: string;
  completionRate: string;
}

interface AdminMetricsGridProps {
  metrics: AdminMetrics;
}

export function AdminMetricsGrid({ metrics }: AdminMetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <MetricCard
        title="Active Projects"
        value={metrics.activeProjects}
        description="Ongoing tests"
        icon={FolderOpen}
      />
      <MetricCard
        title="Testers"
        value={metrics.totalTesters}
        description="Active team members"
        icon={Users}
      />
      <MetricCard
        title="Vulnerabilities"
        value={metrics.vulnerabilitiesFound}
        description="This month"
        icon={AlertCircle}
        iconClassName="text-destructive"
      />
      <MetricCard
        title="Avg Resolution"
        value={metrics.avgResolutionTime}
        description="MTTR"
        icon={Zap}
        iconClassName="text-orange-500"
      />
      <MetricCard
        title="Completion"
        value={metrics.completionRate}
        description="Test completion"
        icon={FolderOpen}
      />
    </div>
  );
}

