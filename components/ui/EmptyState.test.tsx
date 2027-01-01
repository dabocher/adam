import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('displays title', () => {
    render(<EmptyState title='Sin datos' />);
    expect(screen.getByText('Sin datos')).toBeInTheDocument();
  });

  it('displays description when provided', () => {
    render(<EmptyState title='Sin datos' description='No hay nada aquí' />);
    expect(screen.getByText('No hay nada aquí')).toBeInTheDocument();
  });

  it('does not display description when not provided', () => {
    render(<EmptyState title='Sin datos' />);
    expect(screen.queryByText('No hay nada aquí')).not.toBeInTheDocument();
  });

  it('renders icon when provided', () => {
    const { container } = render(
      <EmptyState title='Sin datos' icon={<span>📭</span>} />,
    );
    expect(container.querySelector('span')).toHaveTextContent('📭');
  });

  it('renders action when provided', () => {
    render(<EmptyState title='Sin datos' action={<button>Acción</button>} />);
    expect(screen.getByRole('button', { name: /acción/i })).toBeInTheDocument();
  });
});
