import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BottomNav from './BottomNav';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from 'next/navigation';

describe('BottomNav', () => {
  const mockUsePathname = usePathname as vi.MockedFunction<typeof usePathname>;

  beforeEach(() => {
    mockUsePathname.mockReturnValue('/turnos');
  });

  it('renders navigation links', () => {
    render(<BottomNav />);
    expect(screen.getByText('Turnos')).toBeInTheDocument();
    expect(screen.getByText('Perros')).toBeInTheDocument();
    expect(screen.getByText('Incidencias')).toBeInTheDocument();
  });

  it('renders all main sections', () => {
    render(<BottomNav />);
    expect(screen.getByText('Turnos')).toBeInTheDocument();
    expect(screen.getByText('Perros')).toBeInTheDocument();
    expect(screen.getByText('Incidencias')).toBeInTheDocument();
    expect(screen.getByText('Fotos')).toBeInTheDocument();
    expect(screen.getByText('Novedades')).toBeInTheDocument();
    expect(screen.getByText('Campañas')).toBeInTheDocument();
  });

  it('highlights active section', () => {
    mockUsePathname.mockReturnValue('/turnos');
    render(<BottomNav />);
    const turnosLink = screen.getByText('Turnos').closest('a');
    expect(turnosLink?.classList).toContain('text-primary');
  });
});
