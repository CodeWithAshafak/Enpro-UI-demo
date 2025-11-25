'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from '@/components/ui/chart';

interface TesterActivityData {
  name: string;
  tasks: number;
  completed: number;
  findings: number;
}

interface TesterActivityChartProps {
  data: TesterActivityData[];
}

export function TesterActivityChart({ data }: TesterActivityChartProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Tester Activity (Monthly)</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          Monthly task assignments, completion rates, and vulnerability findings discovered
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="name"
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }} 
            />
            <YAxis 
              yAxisId="left"
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }} 
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              stroke="var(--color-muted-foreground)" 
              style={{ fontSize: '12px' }} 
            />
            <Tooltip
              contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              labelStyle={{ color: 'var(--color-foreground)' }}
            />
            <Legend />
            <Bar 
              yAxisId="left"
              dataKey="tasks" 
              fill="var(--color-chart-1)" 
              name="Tasks"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              yAxisId="left"
              dataKey="completed" 
              fill="var(--color-chart-3)" 
              name="Completed"
              radius={[4, 4, 0, 0]}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="findings" 
              stroke="var(--color-destructive)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-destructive)', r: 5 }}
              activeDot={{ r: 7 }}
              name="Findings"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

