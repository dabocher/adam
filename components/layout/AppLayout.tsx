import React from 'react';
import BottomNav from './BottomNav';
import SideNav from './SideNav';

interface AppLayoutProps {
  children: React.ReactNode;
  isAdmin?: boolean;
}

export default function AppLayout({
  children,
  isAdmin = false,
}: AppLayoutProps) {
  return (
    <div className='flex min-h-screen'>
      <SideNav isAdmin={isAdmin} />
      <main className='flex-1 pb-20 md:pb-8 md:pl-56'>
        <div className='mx-auto max-w-4xl p-4'>{children}</div>
      </main>
      <BottomNav />
    </div>
  );
}
