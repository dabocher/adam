import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AppLayout from './AppLayout';

// Mock child components
vi.mock('./BottomNav', () => ({
  default: () => <div data-testid='bottom-nav'>Bottom Nav</div>,
}));
vi.mock('./SideNav', () => ({
  default: ({ isAdmin }: { isAdmin: boolean }) => (
    <div data-testid='side-nav'>Side Nav admin:{isAdmin}</div>
  ),
}));

describe('AppLayout', () => {
  it('renders children', () => {
    render(
      <AppLayout isAdmin={false}>
        <main>Content</main>
      </AppLayout>,
    );
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders side nav with isAdmin prop', () => {
    render(
      <AppLayout isAdmin={true}>
        <div>Test</div>
      </AppLayout>,
    );
    expect(screen.getByTestId('side-nav')).toHaveTextContent('admin');
  });

  it('renders bottom nav', () => {
    render(
      <AppLayout isAdmin={false}>
        <div>Test</div>
      </AppLayout>,
    );
    expect(screen.getByTestId('bottom-nav')).toBeInTheDocument();
  });
});
