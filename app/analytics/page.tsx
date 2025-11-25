'use client';

import { DashboardLayout } from '@/components/dashboard-layout';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from '@/components/ui/chart';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingDown, TrendingUp, CheckCircle } from 'lucide-react';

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

const severityData = [
  { name: 'Critical', value: 5 },
  { name: 'High', value: 12 },
  { name: 'Medium', value: 28 },
  { name: 'Low', value: 45 },
];

const SEVERITY_COLORS = ['#d32f2f', '#f57c00', '#fbc02d', '#388e3c'];

const reopenData = [
  { month: 'Jan', reopens: 8 },
  { month: 'Feb', reopens: 6 },
  { month: 'Mar', reopens: 4 },
  { month: 'Apr', reopens: 3 },
  { month: 'May', reopens: 2 },
  { month: 'Jun', reopens: 1 },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Breadcrumb */}
        <Breadcrumb />
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2"
        >
          <h1 className="text-3xl font-bold text-foreground">Security Analytics</h1>
          <p className="text-muted-foreground">Monitor vulnerability management metrics and SLA compliance in real-time</p>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg MTTR</p>
                  <p className="text-2xl font-bold text-foreground mt-1">3.0 days</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <TrendingDown className="w-3 h-3" /> 38% improvement
                  </p>
                </div>
                <TrendingDown className="w-10 h-10 text-green-500 opacity-30" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">SLA Compliance</p>
                  <p className="text-2xl font-bold text-foreground mt-1">94%</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3 h-3" /> +5% this month
                  </p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-500 opacity-30" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Reopen Rate</p>
                  <p className="text-2xl font-bold text-foreground mt-1">2.1%</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <TrendingDown className="w-3 h-3" /> 87% lower
                  </p>
                </div>
                <TrendingDown className="w-10 h-10 text-purple-500 opacity-30" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Issues</p>
                  <p className="text-2xl font-bold text-foreground mt-1">47</p>
                  <p className="text-xs text-amber-600 flex items-center gap-1 mt-2">
                    <AlertCircle className="w-3 h-3" /> 5 critical
                  </p>
                </div>
                <AlertCircle className="w-10 h-10 text-amber-500 opacity-30" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Row 1 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* MTTR Trend Chart */}
          <Card className="lg:col-span-2 hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Mean Time To Resolve (MTTR) Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={mttrData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMttr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} label={{ value: 'Days', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    labelStyle={{ color: '#1f2937' }}
                    formatter={(value) => [`${value} days`, '']}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="mttr" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorMttr)" name="Actual MTTR" />
                  <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Target MTTR" dot={{ fill: '#10b981', r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Severity Distribution Pie Chart */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Severity Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, value, percent = 0 }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} issues`, 'Count']} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Row 2 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* SLA Compliance Bar Chart */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">SLA Compliance Weekly</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={slaBreachData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="week" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    labelStyle={{ color: '#1f2937' }}
                  />
                  <Legend />
                  <Bar dataKey="compliant" fill="#10b981" name="SLA Compliant" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="breaches" fill="#ef4444" name="Breaches" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Reopen Rate Trend Chart */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Reopen Rate Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={reopenData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} label={{ value: 'Reopens', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    labelStyle={{ color: '#1f2937' }}
                    formatter={(value) => [`${value} issues`, 'Reopened']}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="reopens" stroke="#f59e0b" strokeWidth={2.5} name="Reopened Issues" dot={{ fill: '#f59e0b', r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
