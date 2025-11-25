export interface OrganizationContact {
  email?: string;
  phone?: string;
  website?: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  industry?: string;
  contact?: OrganizationContact;
  projects: number;
  users: number;
  vulnerabilities?: number;
  status: 'active' | 'inactive';
  createdAt: string;
  description?: string;
  address?: string;
}

export interface OrganizationTableProps {
  organizations: Organization[];
  onView?: (organization: Organization) => void;
  onEdit?: (organization: Organization) => void;
  onDelete?: (organization: Organization) => void;
  showVulnerabilities?: boolean;
}

