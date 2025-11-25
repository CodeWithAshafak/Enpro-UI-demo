'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from '@/components/ui/chart';
import { Building2 } from 'lucide-react';

interface OrganizationStat {
  name: string;
  projects: number;
  vulnerabilities: number;
  users: number;
}

interface OrganizationStatsChartProps {
  data: OrganizationStat[];
}

export function OrganizationStatsChart({ data }: OrganizationStatsChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-accent" />
          <CardTitle>Organization Statistics</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="name"
              stroke="var(--color-muted-foreground)"
              style={{ fontSize: '12px' }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              labelStyle={{ color: 'var(--color-foreground)' }}
            />
            <Legend />
            <Bar dataKey="projects" fill="var(--color-chart-1)" name="Projects" radius={[4, 4, 0, 0]} />
            <Bar dataKey="vulnerabilities" fill="var(--color-destructive)" name="Vulnerabilities" radius={[4, 4, 0, 0]} />
            <Bar dataKey="users" fill="var(--color-chart-3)" name="Users" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

