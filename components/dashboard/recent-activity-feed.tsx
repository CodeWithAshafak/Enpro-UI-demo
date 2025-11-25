'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Clock, CheckCircle, Building2, FilePlus } from 'lucide-react';

interface Activity {
  id: number;
  type: string;
  message: string;
  time: string;
  severity: 'critical' | 'warning' | 'success' | 'info';
}

interface RecentActivityFeedProps {
  activities: Activity[];
}

export function RecentActivityFeed({ activities }: RecentActivityFeedProps) {
  const getIcon = (activity: Activity) => {
    // Check for specific activity types first
    if (activity.type === 'record') {
      return <FilePlus className="w-5 h-5 text-blue-500" />;
    }
    
    // Then check severity
    switch (activity.severity) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      case 'warning':
        return <Clock className="w-5 h-5 text-orange-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'info':
        return <Building2 className="w-5 h-5 text-accent" />;
      default:
        return null;
    }
  };

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
            >
              <div className="mt-1">{getIcon(activity)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

