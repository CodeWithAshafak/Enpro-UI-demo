'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProgressBar } from '@/components/shared/progress-bar';

interface ProjectInfo {
  name: string;
  status: string;
  progress: number;
  totalIssues: number;
  resolved: number;
  pending: number;
}

interface ProjectInfoCardProps {
  project: ProjectInfo;
}

export function ProjectInfoCard({ project }: ProjectInfoCardProps) {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl">{project.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Penetration testing in progress</p>
          </div>
          <Badge className="bg-accent/20 text-accent">{project.status.replace('-', ' ')}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <ProgressBar value={project.progress} />
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{project.totalIssues}</p>
              <p className="text-sm text-muted-foreground">Total Issues</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">{project.resolved}</p>
              <p className="text-sm text-muted-foreground">Resolved</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{project.pending}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

