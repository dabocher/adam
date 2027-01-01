import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('renders children', () => {
    render(
      <Card>
        <span>Card content</span>
      </Card>,
    );
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('has rounded-xl border by default', () => {
    const { container } = render(<Card>Content</Card>);
    const card = container.querySelector('div');
    expect(card?.classList).toContain('rounded-xl');
    expect(card?.classList).toContain('border');
  });

  it('has padding by default', () => {
    const { container } = render(<Card>Content</Card>);
    const card = container.querySelector('div');
    expect(card?.classList).toContain('p-4');
  });

  it('has no padding when padded is false', () => {
    const { container } = render(<Card padded={false}>Content</Card>);
    const card = container.querySelector('div');
    expect(card?.classList).not.toContain('p-4');
  });

  it('applies custom className', () => {
    const { container } = render(<Card className='custom-class'>Content</Card>);
    const card = container.querySelector('div');
    expect(card?.classList).toContain('custom-class');
  });
});
