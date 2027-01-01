import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SideNav from './SideNav';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from 'next/navigation';

describe('SideNav', () => {
  const mockUsePathname = usePathname as vi.MockedFunction<typeof usePathname>;

  beforeEach(() => {
    mockUsePathname.mockReturnValue('/turnos');
  });

  it('displays app title', () => {
    render(<SideNav isAdmin={false} />);
    expect(screen.getByText('Adam Gestión')).toBeInTheDocument();
  });

  it('renders main navigation items', () => {
    render(<SideNav isAdmin={false} />);
    expect(screen.getByText('Turnos')).toBeInTheDocument();
    expect(screen.getByText('Perros')).toBeInTheDocument();
    expect(screen.getByText('Incidencias')).toBeInTheDocument();
    expect(screen.getByText('Fotos')).toBeInTheDocument();
    expect(screen.getByText('Novedades')).toBeInTheDocument();
    expect(screen.getByText('Campañas')).toBeInTheDocument();
  });

  it('does not show admin section when isAdmin is false', () => {
    render(<SideNav isAdmin={false} />);
    expect(screen.queryByText('Administración')).not.toBeInTheDocument();
    expect(screen.queryByText('Usuarios')).not.toBeInTheDocument();
  });

  it('shows admin section when isAdmin is true', () => {
    render(<SideNav isAdmin={true} />);
    expect(screen.getByText('Administración')).toBeInTheDocument();
    expect(screen.getByText('Usuarios')).toBeInTheDocument();
    expect(screen.getByText('Plantillas')).toBeInTheDocument();
    expect(screen.getByText('Jaulas')).toBeInTheDocument();
  });

  it('displays Mis Turnos link', () => {
    render(<SideNav isAdmin={false} />);
    expect(screen.getByText('Mis Turnos')).toBeInTheDocument();
  });
});
