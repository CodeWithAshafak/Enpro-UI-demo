'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface Project {
  id: string;
  name: string;
  issues: number;
  critical: number;
  status: 'in-progress' | 'completed' | 'not-started';
}

interface ProjectsListProps {
  projects: Project[];
  onViewAll?: () => void;
  onViewProject?: (projectId: string) => void;
}

export function ProjectsList({ projects, onViewAll, onViewProject }: ProjectsListProps) {
  const router = useRouter();

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
    } else {
      router.push('/projects');
    }
  };

  const handleProjectClick = (projectId: string) => {
    if (onViewProject) {
      onViewProject(projectId);
    } else {
      router.push(`/projects/${projectId}`);
    }
  };

  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Your Projects</CardTitle>
        <Button variant="outline" size="sm" onClick={handleViewAll}>
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-4 border border-border/50 rounded-lg hover:bg-card/50 transition-colors cursor-pointer"
              onClick={() => handleProjectClick(project.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{project.name}</h3>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="text-muted-foreground">{project.issues} issues</span>
                    {project.critical > 0 && (
                      <span className="text-destructive font-medium">{project.critical} critical</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={project.status === 'completed' ? 'default' : 'secondary'}>
                    {project.status.replace('-', ' ')}
                  </Badge>
                  <Button variant="ghost" size="sm">→</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

