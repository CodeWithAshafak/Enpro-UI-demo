'use client';

import { MetricCard } from '@/components/admin/metric-card';
import { AlertCircle, Clock, CheckCircle, TrendingUp } from 'lucide-react';

interface TesterStats {
  assignedIssues: number;
  completed: number;
  inProgress: number;
  critical: number;
}

interface TesterStatsGridProps {
  stats: TesterStats;
}

export function TesterStatsGrid({ stats }: TesterStatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricCard
        title="Assigned"
        value={stats.assignedIssues}
        description="Total issues"
        icon={AlertCircle}
      />
      <MetricCard
        title="In Progress"
        value={stats.inProgress}
        description="Being tested"
        icon={Clock}
        iconClassName="text-orange-500"
      />
      <MetricCard
        title="Completed"
        value={stats.completed}
        description="Verified"
        icon={CheckCircle}
        iconClassName="text-green-500"
      />
      <MetricCard
        title="Critical"
        value={stats.critical}
        description="Severity level"
        icon={TrendingUp}
        iconClassName="text-destructive"
      />
    </div>
  );
}

