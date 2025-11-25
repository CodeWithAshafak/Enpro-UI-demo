export type ProjectType = 'WAPT' | 'MAPT' | 'WSPT' | 'NTPT' | 'SCR' | 'SCA';
export type ProjectStatus = 'not-started' | 'in-progress' | 'completed';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  progress: number;
  issues: number;
  testers: number;
  startDate: string;
  endDate: string;
  assignedTesterIds: string[];
  organizationId?: string;
  organizationName?: string;
  targetUrl?: string;
  reviewerId?: string;
  projectManagerId?: string;
  description?: string;
  createdAt?: string;
}

export interface ProjectFormData {
  name: string;
  type: ProjectType | '';
  targetUrl: string;
  organizationId: string;
  assignedTesterId: string;
  reviewerId: string;
  projectManagerId: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectTableProps {
  projects: Project[];
  onView?: (project: Project) => void;
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  showOrganization?: boolean;
}

