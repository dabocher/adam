import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dialog } from './Dialog';

describe('Dialog', () => {
  it('does not render when isOpen is false', () => {
    const { container } = render(<Dialog isOpen={false} onClose={vi.fn()} />);
    expect(container.querySelector('[role="dialog"]')).not.toBeInTheDocument();
  });

  it('renders when isOpen is true', () => {
    render(
      <Dialog isOpen={true} onClose={vi.fn()} title='Test Dialog'>
        <p>Dialog content</p>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('displays title', () => {
    render(
      <Dialog isOpen={true} onClose={vi.fn()} title='Mi Título'>
        Content
      </Dialog>,
    );
    expect(screen.getByText('Mi Título')).toBeInTheDocument();
  });

  it('displays children', () => {
    render(
      <Dialog isOpen={true} onClose={vi.fn()} title='Test'>
        <p>Hijo del diálogo</p>
      </Dialog>,
    );
    expect(screen.getByText('Hijo del diálogo')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <Dialog isOpen={true} onClose={onClose} title='Test'>
        Content
      </Dialog>,
    );
    fireEvent.click(screen.getByLabelText('Cerrar'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked', () => {
    const onClose = vi.fn();
    render(
      <Dialog isOpen={true} onClose={onClose} title='Test'>
        Content
      </Dialog>,
    );
    fireEvent.click(document.querySelector('.fixed')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
