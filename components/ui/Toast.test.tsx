import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ToastContainer, showToast } from './Toast';

describe('Toast', () => {
  it('does not render when no toasts', () => {
    const { container } = render(<ToastContainer />);
    expect(container.querySelector('.fixed')).not.toBeInTheDocument();
  });

  it('renders success toast', () => {
    showToast('success', 'Operación correcta');
    render(<ToastContainer />);
    expect(screen.getByText('Operación correcta')).toBeInTheDocument();
  });

  it('renders error toast', () => {
    showToast('error', 'Algo salió mal');
    render(<ToastContainer />);
    expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
  });

  it('renders warning toast', () => {
    showToast('warning', 'Precaución');
    render(<ToastContainer />);
    expect(screen.getByText('Precaución')).toBeInTheDocument();
  });

  it('renders info toast', () => {
    showToast('info', 'Información');
    render(<ToastContainer />);
    expect(screen.getByText('Información')).toBeInTheDocument();
  });

  it('success toast has correct variant classes', () => {
    showToast('success', 'Éxito');
    render(<ToastContainer />);
    const toast = screen.getByText('Éxito').closest('div');
    expect(toast?.classList).toContain('border-green-500');
  });

  it('error toast has correct variant classes', () => {
    showToast('error', 'Error');
    render(<ToastContainer />);
    const toast = screen.getByText('Error').closest('div');
    expect(toast?.classList).toContain('border-red-500');
  });
});
