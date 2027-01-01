'use client';

import React, { useEffect, useRef } from 'react';

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Dialog({ isOpen, onClose, title, children }: DialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role='dialog'
      aria-modal='true'
      aria-labelledby='dialog-title'
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className='w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-lg'
      >
        {title && (
          <h2
            id='dialog-title'
            className='text-lg font-semibold text-foreground'
          >
            {title}
          </h2>
        )}
        <div className='mt-4'>{children}</div>
        <button
          onClick={onClose}
          className='absolute right-4 top-4 text-foreground-secondary hover:text-foreground'
          aria-label='Cerrar'
        >
          <svg
            className='h-5 w-5'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
