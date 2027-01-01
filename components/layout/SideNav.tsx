'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/turnos', label: 'Turnos', icon: '📅' },
  { href: '/perros', label: 'Perros', icon: '🐕' },
  { href: '/incidencias', label: 'Incidencias', icon: '⚠️' },
  { href: '/fotos', label: 'Fotos', icon: '📷' },
  { href: '/novedades', label: 'Novedades', icon: '📢' },
  { href: '/campanas', label: 'Campañas', icon: '🎯' },
];

const adminItems = [
  { href: '/admin/users', label: 'Usuarios', icon: '👥' },
  { href: '/admin/templates', label: 'Plantillas', icon: '📋' },
  { href: '/admin/cages', label: 'Jaulas', icon: '🔑' },
];

interface SideNavProps {
  isAdmin: boolean;
}

export default function SideNav({ isAdmin }: SideNavProps) {
  const pathname = usePathname();

  return (
    <nav className='hidden w-56 flex-shrink-0 flex-col border-r border-border bg-card p-4 md:flex'>
      <div className='mb-6 px-2'>
        <h1 className='text-lg font-bold text-foreground'>Adam Gestión</h1>
        <p className='text-xs text-foreground-secondary'>Protectora Canina</p>
      </div>

      <div className='flex-1 space-y-1'>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname?.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-foreground-secondary hover:bg-border/30 hover:text-foreground'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className='my-3 border-t border-border' />
            <p className='px-3 pb-1 text-xs font-semibold uppercase text-foreground-secondary'>
              Administración
            </p>
            {adminItems.map((item) => {
              const isActive =
                pathname === item.href || pathname?.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-foreground-secondary hover:bg-border/30 hover:text-foreground'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </>
        )}
      </div>

      <div className='mt-auto pt-4'>
        <Link
          href='/mis-turnos'
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
            pathname === '/mis-turnos'
              ? 'bg-primary/10 text-primary font-medium'
              : 'text-foreground-secondary hover:bg-border/30 hover:text-foreground'
          }`}
        >
          <span>📋</span>
          <span>Mis Turnos</span>
        </Link>
      </div>
    </nav>
  );
}
