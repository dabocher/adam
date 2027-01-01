'use client';

import { useState } from 'react';
import { useSendEmailMagicLink } from '@convex-dev/auth/methods/email-magic-link/react';
import { api } from '@/convex/_generated/api';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const { sendMagicLink, pending } = useSendEmailMagicLink(api.auth);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (sentTo !== null) {
    return (
      <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
        <h1 className='text-2xl font-bold text-foreground'>Revisa tu correo</h1>
        <p className='mt-3 max-w-sm text-sm text-foreground-secondary'>
          Hemos enviado un enlace de acceso a{' '}
          <strong className='text-foreground'>{sentTo}</strong>. Funciona
          durante 10 minutos.
        </p>
        <p className='mt-2 max-w-sm text-xs text-foreground-secondary'>
          Abre el enlace en <strong>este navegador</strong>: el enlace solo
          funciona en el navegador desde el que lo pediste.
        </p>
        <Button
          variant='secondary'
          className='mt-6'
          onClick={() => setSentTo(null)}
        >
          Usar otra dirección
        </Button>
      </div>
    );
  }

  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <h1 className='text-2xl font-bold text-foreground'>Iniciar sesión</h1>
      <p className='mt-2 max-w-sm text-sm text-foreground-secondary'>
        Introduce tu email para recibir un enlace de acceso.
      </p>
      <form
        className='mt-6 w-full max-w-sm'
        onSubmit={async (e) => {
          e.preventDefault();
          setError(null);
          const result = await sendMagicLink({ email });
          if (result.success) {
            setSentTo(email);
            return;
          }
          setError(() => {
            switch (result.userError.error) {
              case 'INVALID_EMAIL':
                return 'Esa dirección de email no parece válida.';
              case 'RATE_LIMITED':
                return `Demasiados intentos. Inténtalo de nuevo en ${Math.ceil(result.userError.retryAfterMs / 60_000)} minutos.`;
              case 'OTHER_ERROR':
                console.error(
                  'Error de inicio de sesión:',
                  result.userError.cause,
                );
                return 'Algo salió mal. Inténtalo de nuevo.';
              default:
                return 'Algo salió mal. Inténtalo de nuevo.';
            }
          });
        }}
      >
        <Input
          label='Email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='tu@email.com'
          required
          disabled={pending}
          className='mb-3'
        />
        {error && (
          <p className='mb-3 text-sm text-danger' role='alert'>
            <strong>{error}</strong>
          </p>
        )}
        <Button type='submit' disabled={pending} className='w-full'>
          {pending ? 'Enviando…' : 'Continuar con email'}
        </Button>
      </form>
    </div>
  );
}
