import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ConvexClientProvider } from './providers/ConvexClientProvider';
import { ToastContainer } from '@/components/ui/Toast';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Adam Gestión — Protectora Canina',
  description:
    'Gestión de turnos, perros e incidencias para la protectora ADAM de El Masnou',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='es'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>
        <ConvexClientProvider>{children}</ConvexClientProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
