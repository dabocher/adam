import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <h1 className='text-2xl font-bold text-foreground'>
        Bienvenido a Adam Gestión
      </h1>
      <p className='mt-2 max-w-sm text-sm text-foreground-secondary'>
        Gestión de turnos, perros e incidencias para la protectora canina ADAM
        de El Masnou.
      </p>
      <div className='mt-6'>
        <Link href='/turnos'>
          <Button size='lg'>Ver turnos</Button>
        </Link>
      </div>
    </div>
  );
}
