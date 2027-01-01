import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className='w-full'>
      {label && (
        <label
          htmlFor={inputId}
          className='mb-1 block text-sm font-medium text-foreground-secondary'
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border border-border bg-card px-3 py-2 text-base placeholder-text-foreground-secondary/50 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-danger' : ''} ${className}`}
        {...props}
      />
      {error && <p className='mt-1 text-sm text-danger'>{error}</p>}
    </div>
  );
}
