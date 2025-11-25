'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { showToast } from '@/lib/toast';

interface AdminDashboardHeaderProps {
  onExportReport?: () => void;
}

export function AdminDashboardHeader({ onExportReport }: AdminDashboardHeaderProps) {
  const handleExport = async () => {
    let loadingToastId: string | number | undefined
    try {
      loadingToastId = showToast.loading('Generating report...');
      await new Promise((resolve) => setTimeout(resolve, 2000));
      showToast.dismiss(loadingToastId);
      showToast.success('Report generated', 'Your report is ready for download');
      onExportReport?.();
    } catch (err) {
      if (loadingToastId) {
        showToast.dismiss(loadingToastId);
      }
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate report';
      showToast.error('Report generation failed', errorMessage);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Organization overview and project management</p>
      </div>
      <Button onClick={handleExport} className="gap-2">
        <Download className="w-4 h-4" />
        Export Report
      </Button>
    </div>
  );
}

