'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from '@/components/ui/chart';

interface RemediationData {
  week: string;
  found: number;
  fixed: number;
  pending: number;
}

interface RemediationTimelineChartProps {
  data: RemediationData[];
}

export function RemediationTimelineChart({ data }: RemediationTimelineChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Remediation Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
            <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              labelStyle={{ color: 'var(--color-foreground)' }}
            />
            <Legend />
            <Line type="monotone" dataKey="fixed" stroke="var(--color-chart-3)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="pending" stroke="var(--color-destructive)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

