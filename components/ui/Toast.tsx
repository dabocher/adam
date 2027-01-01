'use client';

import React, { useEffect, useState } from 'react';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

interface ToastData {
  id: string;
  variant: ToastVariant;
  message: string;
}

const toasts = new Map<string, ToastData>();

const listeners: Set<() => void> = new Set();

export function showToast(
  variant: ToastVariant,
  message: string,
  duration = 4000,
) {
  const id = Math.random().toString(36).slice(2);
  toasts.set(id, { id, variant, message });

  listeners.forEach((fn) => fn());

  setTimeout(() => {
    toasts.delete(id);
    listeners.forEach((fn) => fn());
  }, duration);
}

function getVariantClasses(variant: ToastVariant): string {
  switch (variant) {
    case 'success':
      return 'border-green-500 bg-green-50 text-green-800';
    case 'error':
      return 'border-red-500 bg-red-50 text-red-800';
    case 'warning':
      return 'border-amber-500 bg-amber-50 text-amber-800';
    case 'info':
    default:
      return 'border-blue-500 bg-blue-50 text-blue-800';
  }
}

function ToastItem({ toast }: { toast: ToastData }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border-l-4 px-4 py-3 shadow-sm ${getVariantClasses(toast.variant)}`}
      role='alert'
    >
      <span className='text-sm font-medium'>{toast.message}</span>
    </div>
  );
}

export function ToastContainer() {
  const [localToasts, setLocalToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const update = () => {
      setLocalToasts(Array.from(toasts.values()));
    };

    listeners.add(update);
    update();

    return () => {
      listeners.delete(update);
    };
  }, []);

  if (localToasts.length === 0) return null;

  return (
    <div className='fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2'>
      {localToasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
