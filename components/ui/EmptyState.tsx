import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className='flex flex-col items-center justify-center py-12 text-center'>
      {icon && <div className='mb-4 text-foreground-secondary/50'>{icon}</div>}
      <h3 className='text-lg font-medium text-foreground'>{title}</h3>
      {description && (
        <p className='mt-1 text-sm text-foreground-secondary'>{description}</p>
      )}
      {action && <div className='mt-4'>{action}</div>}
    </div>
  );
}
