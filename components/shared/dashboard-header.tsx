'use client';

import { Button } from '@/components/ui/button';
import { LucideIcon } from 'lucide-react';

interface DashboardHeaderProps {
  title: string;
  description: string;
  actionButton?: {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
  };
}

export function DashboardHeader({ title, description, actionButton }: DashboardHeaderProps) {
  const Icon = actionButton?.icon;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>
      {actionButton && (
        <Button onClick={actionButton.onClick} className="gap-2">
          {Icon && <Icon className="w-4 h-4" />}
          {actionButton.label}
        </Button>
      )}
    </div>
  );
}

