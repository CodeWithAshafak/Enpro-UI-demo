'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from '@/components/ui/chart';
import { motion } from 'framer-motion';

const mttrData = [
  { month: 'Jan', mttr: 5.2, target: 3 },
  { month: 'Feb', mttr: 4.8, target: 3 },
  { month: 'Mar', mttr: 4.1, target: 3 },
  { month: 'Apr', mttr: 3.5, target: 3 },
  { month: 'May', mttr: 3.2, target: 3 },
  { month: 'Jun', mttr: 3.0, target: 3 },
];

const slaBreachData = [
  { week: 'W1', breaches: 8, compliant: 32 },
  { week: 'W2', breaches: 6, compliant: 34 },
  { week: 'W3', breaches: 4, compliant: 36 },
  { week: 'W4', breaches: 2, compliant: 38 },
];

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
      >
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Mean Time To Resolve (MTTR) Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mttrData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" label={{ value: 'Days', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="mttr" stroke="var(--color-chart-1)" strokeWidth={2} name="Actual MTTR" />
                <Line type="monotone" dataKey="target" stroke="var(--color-chart-3)" strokeWidth={2} strokeDasharray="5 5" name="Target MTTR" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>SLA Compliance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={slaBreachData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}
                  labelStyle={{ color: 'var(--color-foreground)' }}
                />
                <Legend />
                <Bar dataKey="compliant" fill="var(--color-chart-3)" name="SLA Compliant" />
                <Bar dataKey="breaches" fill="var(--color-destructive)" name="Breaches" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
