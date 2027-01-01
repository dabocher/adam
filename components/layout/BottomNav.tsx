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

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className='fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card px-2 py-1 shadow-lg md:hidden'>
      <div className='flex items-center justify-around'>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname?.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs transition-colors ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-foreground-secondary hover:text-foreground'
              }`}
            >
              <span className='text-lg'>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
