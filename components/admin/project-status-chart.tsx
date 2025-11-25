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

interface ProjectStatusData {
  name: string;
  started: number;
  inProgress: number;
  completed: number;
}

interface ProjectStatusChartProps {
  data: ProjectStatusData[];
}

export function ProjectStatusChart({ data }: ProjectStatusChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Project Status Trends (Monthly)</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          Track project lifecycle: New projects started, active testing, and completed projects each month
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="name"
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }} 
            />
            <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              labelStyle={{ color: 'var(--color-foreground)' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="started" 
              stroke="var(--color-chart-1)" 
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-chart-1)', r: 4 }} 
              activeDot={{ r: 6 }}
              name="Started"
            />
            <Line 
              type="monotone" 
              dataKey="inProgress" 
              stroke="var(--color-chart-2)" 
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-chart-2)', r: 4 }} 
              activeDot={{ r: 6 }}
              name="In Progress"
            />
            <Line 
              type="monotone" 
              dataKey="completed" 
              stroke="var(--color-chart-3)" 
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-chart-3)', r: 4 }} 
              activeDot={{ r: 6 }}
              name="Completed"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

