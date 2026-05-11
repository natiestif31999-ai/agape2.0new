import * as React from 'react';
import { cn } from '@/utils/cn';

const variants = {
  default: 'border-slate-200 bg-slate-100 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100',
  destructive: 'border-danger-200 bg-danger-50 text-danger-900 dark:border-danger-900/30 dark:bg-danger-950 dark:text-danger-100'
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof variants;
}

export function Alert({ className, variant = 'default', ...props }: AlertProps) {
  return <div className={cn('rounded-2xl border p-4 text-sm', variants[variant], className)} {...props} />;
}
