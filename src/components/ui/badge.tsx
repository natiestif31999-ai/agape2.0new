import * as React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  success: 'bg-success-100 text-success-800 dark:bg-success-950 dark:text-success-200',
  warning: 'bg-warning-100 text-warning-900 dark:bg-warning-950 dark:text-warning-200',
  danger: 'bg-danger-100 text-danger-900 dark:bg-danger-950 dark:text-danger-200'
};

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold', variantStyles[variant], className)} {...props} />;
}
