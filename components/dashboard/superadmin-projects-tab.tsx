'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FolderOpen, Eye, Building2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Project {
  id: string;
  name: string;
  organization: string;
  status: 'active' | 'completed' | 'on-hold';
  vulnerabilities: number;
  critical: number;
  progress: number;
  lastUpdated: string;
}

interface SuperadminProjectsTabProps {
  projects: Project[];
  onViewProject?: (projectId: string) => void;
}

export function SuperadminProjectsTab({ projects, onViewProject }: SuperadminProjectsTabProps) {
  const router = useRouter();

  const handleView = (projectId: string) => {
    if (onViewProject) {
      onViewProject(projectId);
    } else {
      router.push(`/projects/${projectId}`);
    }
  };

  const statusColors = {
    active: 'bg-green-500/10 text-green-600 dark:text-green-400',
    completed: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    'on-hold': 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
  };

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>All Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Vulnerabilities</TableHead>
                <TableHead>Critical</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id} className="hover:bg-accent/5 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <FolderOpen className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{project.name}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{project.organization}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[project.status]}>{project.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-muted-foreground" />
                      <span>{project.vulnerabilities}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="destructive">{project.critical}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{project.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{project.lastUpdated}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleView(project.id)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

