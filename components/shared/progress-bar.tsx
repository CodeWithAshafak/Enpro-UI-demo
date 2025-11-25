'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  labelClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  showLabel = true,
  labelClassName,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn('space-y-2', className)}>
      {showLabel && (
        <div className="flex justify-between text-sm">
          <span className="text-foreground font-medium">Progress</span>
          <span className={cn('text-accent font-bold', labelClassName)}>{percentage.toFixed(0)}%</span>
        </div>
      )}
      <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent/50 transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

