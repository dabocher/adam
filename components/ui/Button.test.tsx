import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole('button', { name: /click me/i }),
    ).toBeInTheDocument();
  });

  it('applies primary variant classes', () => {
    const { container } = render(<Button variant='primary'>Primary</Button>);
    const button = container.querySelector('button');
    expect(button?.classList).toContain('bg-primary');
    expect(button?.classList).toContain('text-white');
  });

  it('applies secondary variant classes', () => {
    const { container } = render(
      <Button variant='secondary'>Secondary</Button>,
    );
    const button = container.querySelector('button');
    expect(button?.classList).toContain('bg-card');
  });

  it('applies danger variant classes', () => {
    const { container } = render(<Button variant='danger'>Danger</Button>);
    const button = container.querySelector('button');
    expect(button?.classList).toContain('bg-danger');
  });

  it('applies ghost variant classes', () => {
    const { container } = render(<Button variant='ghost'>Ghost</Button>);
    const button = container.querySelector('button');
    expect(button?.classList).toContain('bg-transparent');
  });

  it('applies size classes', () => {
    const { container } = render(<Button size='lg'>Large</Button>);
    const button = container.querySelector('button');
    expect(button?.classList).toContain('px-6');
    expect(button?.classList).toContain('py-3');
  });

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button', { name: /disabled/i })).toBeDisabled();
  });

  it('shows spinner when isLoading is true', () => {
    render(<Button isLoading>Loading</Button>);
    const spinner = screen.getByRole('button').querySelector('svg');
    expect(spinner).toHaveClass('animate-spin');
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    screen.getByRole('button', { name: /click/i }).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Click
      </Button>,
    );
    screen.getByRole('button', { name: /click/i }).click();
    expect(onClick).not.toHaveBeenCalled();
  });
});
