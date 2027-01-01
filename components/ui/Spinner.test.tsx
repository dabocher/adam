import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders svg element', () => {
    const { container } = render(<Spinner />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('has animate-spin class', () => {
    const { container } = render(<Spinner />);
    const svg = container.querySelector('svg');
    expect(svg?.classList).toContain('animate-spin');
  });

  it('has sm size', () => {
    const { container } = render(<Spinner size='sm' />);
    const svg = container.querySelector('svg');
    expect(svg?.classList).toContain('h-4');
    expect(svg?.classList).toContain('w-4');
  });

  it('has md size by default', () => {
    const { container } = render(<Spinner />);
    const svg = container.querySelector('svg');
    expect(svg?.classList).toContain('h-6');
    expect(svg?.classList).toContain('w-6');
  });

  it('has lg size', () => {
    const { container } = render(<Spinner size='lg' />);
    const svg = container.querySelector('svg');
    expect(svg?.classList).toContain('h-8');
    expect(svg?.classList).toContain('w-8');
  });
});
