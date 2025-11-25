'use client';

import { MetricCard } from '@/components/admin/metric-card';
import { Building2, TrendingUp, AlertCircle, Clock } from 'lucide-react';

interface SuperadminMetrics {
  organizations: number;
  projects: number;
  vulnerabilities: number;
  slaBreached: number;
  resolvedToday?: number;
  avgMttr?: string;
}

interface SuperadminMetricsGridProps {
  metrics: SuperadminMetrics;
}

export function SuperadminMetricsGrid({ metrics }: SuperadminMetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Organizations"
        value={metrics.organizations}
        description="+2 this month"
        icon={Building2}
      />
      <MetricCard
        title="Projects"
        value={metrics.projects}
        description="+12 this month"
        icon={TrendingUp}
      />
      <MetricCard
        title="Vulnerabilities"
        value={metrics.vulnerabilities}
        description={metrics.resolvedToday ? `${metrics.resolvedToday} resolved today` : undefined}
        icon={AlertCircle}
        iconClassName="text-destructive"
      />
      <MetricCard
        title="SLA Breached"
        value={metrics.slaBreached}
        description={metrics.avgMttr ? `Avg MTTR: ${metrics.avgMttr}` : undefined}
        icon={Clock}
        iconClassName="text-orange-500"
      />
    </div>
  );
}

