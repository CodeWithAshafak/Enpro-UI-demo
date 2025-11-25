'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from '@/components/ui/chart';
import { MetricCard } from '@/components/admin/metric-card';
import { TrendingDown, TrendingUp, Clock, CheckCircle } from 'lucide-react';

interface SuperadminAnalyticsTabProps {
  mttrData: { month: string; mttr: number; target: number }[];
  slaData: { week: string; breaches: number; compliant: number }[];
  reopenData: { month: string; reopens: number }[];
  avgMttr: string;
  slaCompliance: string;
  reopenRate: string;
  activeIssues: number;
}

export function SuperadminAnalyticsTab({
  mttrData,
  slaData,
  reopenData,
  avgMttr,
  slaCompliance,
  reopenRate,
  activeIssues,
}: SuperadminAnalyticsTabProps) {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg MTTR</p>
                <p className="text-2xl font-bold text-foreground mt-1">{avgMttr}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                  <TrendingDown className="w-3 h-3" /> 38% improvement
                </p>
              </div>
              <TrendingDown className="w-10 h-10 text-green-500 opacity-30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">SLA Compliance</p>
                <p className="text-2xl font-bold text-foreground mt-1">{slaCompliance}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3" /> +5% this month
                </p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500 opacity-30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Reopen Rate</p>
                <p className="text-2xl font-bold text-foreground mt-1">{reopenRate}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                  <TrendingDown className="w-3 h-3" /> 87% lower
                </p>
              </div>
              <TrendingDown className="w-10 h-10 text-purple-500 opacity-30" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Issues</p>
                <p className="text-2xl font-bold text-foreground mt-1">{activeIssues}</p>
                <p className="text-xs text-amber-600 flex items-center gap-1 mt-2">
                  <Clock className="w-3 h-3" /> 5 critical
                </p>
              </div>
              <Clock className="w-10 h-10 text-amber-500 opacity-30" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MTTR Trend Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Mean Time To Resolve (MTTR) Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mttrData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} dataKey="month" />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="mttr" stroke="var(--color-chart-1)" strokeWidth={2.5} name="Actual MTTR" dot={{ fill: 'var(--color-chart-1)', r: 4 }} />
                <Line type="monotone" dataKey="target" stroke="var(--color-chart-3)" strokeWidth={2} strokeDasharray="5 5" name="Target MTTR" dot={{ fill: 'var(--color-chart-3)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Reopen Rate Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Reopen Rate Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={reopenData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} dataKey="month" />
                <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="reopens" stroke="var(--color-chart-2)" strokeWidth={2.5} name="Reopened Issues" dot={{ fill: 'var(--color-chart-2)', r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">SLA Compliance Weekly</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={slaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} dataKey="week" />
              <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Legend />
              <Bar dataKey="compliant" fill="var(--color-chart-3)" name="SLA Compliant" radius={[8, 8, 0, 0]} />
              <Bar dataKey="breaches" fill="var(--color-destructive)" name="Breaches" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

