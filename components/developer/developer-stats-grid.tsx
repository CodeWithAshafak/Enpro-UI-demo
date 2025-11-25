'use client';

import { MetricCard } from '@/components/admin/metric-card';
import { AlertCircle, Zap, CheckCircle, Clock } from 'lucide-react';

interface DeveloperStats {
  assignedIssues: number;
  fixed: number;
  inProgress: number;
  overdue: number;
}

interface DeveloperStatsGridProps {
  stats: DeveloperStats;
}

export function DeveloperStatsGrid({ stats }: DeveloperStatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricCard
        title="Assigned"
        value={stats.assignedIssues}
        description="To fix"
        icon={AlertCircle}
      />
      <MetricCard
        title="In Progress"
        value={stats.inProgress}
        description="Being worked on"
        icon={Zap}
        iconClassName="text-orange-500"
      />
      <MetricCard
        title="Fixed"
        value={stats.fixed}
        description="Resolved"
        icon={CheckCircle}
        iconClassName="text-green-500"
      />
      <MetricCard
        title="Overdue"
        value={stats.overdue}
        description="Requires attention"
        icon={Clock}
        iconClassName="text-destructive"
      />
    </div>
  );
}

