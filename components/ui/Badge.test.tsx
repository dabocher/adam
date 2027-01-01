import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders text content', () => {
    render(<Badge>Badge text</Badge>);
    expect(screen.getByText('Badge text')).toBeInTheDocument();
  });

  it('applies success variant classes', () => {
    const { container } = render(<Badge variant='success'>Success</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('bg-green-100');
    expect(badge?.classList).toContain('text-green-800');
  });

  it('applies warning variant classes', () => {
    const { container } = render(<Badge variant='warning'>Warning</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('bg-amber-100');
  });

  it('applies danger variant classes', () => {
    const { container } = render(<Badge variant='danger'>Danger</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('bg-red-100');
  });

  it('applies info variant classes', () => {
    const { container } = render(<Badge variant='info'>Info</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('bg-blue-100');
  });

  it('applies neutral variant by default', () => {
    const { container } = render(<Badge>Neutral</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('bg-gray-100');
  });

  it('applies custom className', () => {
    const { container } = render(<Badge className='custom'>Text</Badge>);
    const badge = container.querySelector('span');
    expect(badge?.classList).toContain('custom');
  });
});
