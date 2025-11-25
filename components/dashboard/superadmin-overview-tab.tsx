'use client';

import { SuperadminMetricsGrid } from './superadmin-metrics-grid';
import { VulnerabilityTrendsChart } from './vulnerability-trends-chart';
import { SeverityPieChart } from '@/components/shared/severity-pie-chart';
import { RecentActivityFeed } from './recent-activity-feed';
import { OrganizationStatsChart } from './organization-stats-chart';
import { StatusDistributionChart } from '@/components/shared/status-distribution-chart';

interface SuperadminOverviewTabProps {
  metrics: {
    organizations: number;
    projects: number;
    vulnerabilities: number;
    slaBreached: number;
    resolvedToday?: number;
    avgMttr?: string;
  };
  trendData: { month: string; vulnerabilities: number; resolved: number; critical: number }[];
  severityData: { name: string; value: number; color: string }[];
  recentActivity: { id: number; type: string; message: string; time: string; severity: 'critical' | 'warning' | 'success' | 'info' }[];
  organizationStats: { name: string; projects: number; vulnerabilities: number; users: number }[];
  statusDistributionData: { name: string; value: number; color: string }[];
}

export function SuperadminOverviewTab({
  metrics,
  trendData,
  severityData,
  recentActivity,
  organizationStats,
  statusDistributionData,
}: SuperadminOverviewTabProps) {
  return (
    <div className="space-y-6">
      <SuperadminMetricsGrid metrics={metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VulnerabilityTrendsChart data={trendData} />
        </div>
        <SeverityPieChart data={severityData} title="Severity Distribution" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StatusDistributionChart data={statusDistributionData} title="Status Distribution" />
        <OrganizationStatsChart data={organizationStats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivityFeed activities={recentActivity} />
      </div>
    </div>
  );
}

