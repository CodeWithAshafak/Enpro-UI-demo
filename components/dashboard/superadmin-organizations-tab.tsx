'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { OrganizationTable } from '@/components/organization';
import { Organization } from '@/types/organization';

interface SuperadminOrganizationsTabProps {
  organizations: Organization[];
  onViewOrganization?: (organization: Organization) => void;
}

export function SuperadminOrganizationsTab({
  organizations,
  onViewOrganization,
}: SuperadminOrganizationsTabProps) {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>All Organizations</CardTitle>
        </CardHeader>
        <CardContent>
          <OrganizationTable
            organizations={organizations}
            onView={onViewOrganization}
            showVulnerabilities={true}
          />
        </CardContent>
      </Card>
    </div>
  );
}

