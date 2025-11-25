'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, Eye, Edit, Trash2, Users, FolderOpen, AlertCircle, Mail, Phone, Briefcase } from 'lucide-react';
import { Organization, OrganizationTableProps } from '@/types/organization';

export function OrganizationTable({
  organizations,
  onView,
  onEdit,
  onDelete,
  showVulnerabilities = false,
}: OrganizationTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Organization</TableHead>
          {showVulnerabilities && <TableHead>Vulnerabilities</TableHead>}
          <TableHead>Projects</TableHead>
          <TableHead>Users</TableHead>
          <TableHead>Industry</TableHead>
          <TableHead>Contact</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {organizations.map((org) => (
          <TableRow key={org.id} className="hover:bg-accent/5 transition-colors">
            <TableCell>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{org.name}</p>
                  <p className="text-xs text-muted-foreground">{org.slug}</p>
                </div>
              </div>
            </TableCell>
            {showVulnerabilities && (
              <TableCell>
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 text-destructive" />
                  <span>{org.vulnerabilities ?? 0}</span>
                </div>
              </TableCell>
            )}
            <TableCell>
              <div className="flex items-center gap-1">
                <FolderOpen className="w-4 h-4 text-muted-foreground" />
                <span>{org.projects}</span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>{org.users}</span>
              </div>
            </TableCell>
            <TableCell>
              {org.industry ? (
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{org.industry}</span>
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>
              {org.contact ? (
                <div className="space-y-1">
                  {org.contact.email && (
                    <div className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground truncate max-w-[120px]">{org.contact.email}</span>
                    </div>
                  )}
                  {org.contact.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{org.contact.phone}</span>
                    </div>
                  )}
                </div>
              ) : (
                <span className="text-sm text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell>
              <Badge variant={org.status === 'active' ? 'default' : 'secondary'}>{org.status}</Badge>
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {new Date(org.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-2">
                {onView && (
                  <Button variant="ghost" size="sm" onClick={() => onView(org)} title="View Details">
                    <Eye className="w-4 h-4" />
                  </Button>
                )}
                {onEdit && (
                  <Button variant="ghost" size="sm" onClick={() => onEdit(org)} title="Edit">
                    <Edit className="w-4 h-4" />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => onDelete(org)}
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

