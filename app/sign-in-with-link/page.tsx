'use client';

import { useSignInWithEmailMagicLink } from '@convex-dev/auth/methods/email-magic-link/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/convex/_generated/api';

export default function SignInWithLinkPage() {
  const router = useRouter();
  const params = useSearchParams();
  const emailCode = params.get('code');

  if (emailCode === null) {
    return (
      <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
        <h1 className='text-xl font-bold text-foreground'>Enlace incompleto</h1>
        <p className='mt-2 text-sm text-foreground-secondary'>
          Este enlace no es válido. Pide uno nuevo desde la página de inicio de
          sesión.
        </p>
        <a href='/login' className='mt-4 text-sm text-primary hover:underline'>
          Ir a inicio de sesión
        </a>
      </div>
    );
  }

  return <SignInWithCode emailCode={emailCode} router={router} />;
}

function SignInWithCode({
  emailCode,
  router,
}: {
  emailCode: string;
  router: ReturnType<typeof useRouter>;
}) {
  const state = useSignInWithEmailMagicLink(api.auth, { emailCode });

  if (state.status === 'loading') {
    return (
      <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
        <h1 className='text-xl font-bold text-foreground'>Iniciando sesión…</h1>
      </div>
    );
  }

  if (state.status === 'complete') {
    router.replace('/turnos');
    return null;
  }

  switch (state.userError.error) {
    case 'MISSING_SECRET':
      return (
        <SignInError title='Enlace no válido'>
          Este enlace no funciona aquí. Por seguridad, un enlace de acceso solo
          funciona una vez, en el navegador desde el que se pidió.
        </SignInError>
      );
    case 'INVALID_CHALLENGE':
      return (
        <SignInError title='Enlace expirado'>
          Este enlace ya no es válido. Puede haber expirado o haber sido usado.
        </SignInError>
      );
    case 'INCORRECT_CODE':
      return (
        <SignInError title='Enlace antiguo'>
          Este no es el último enlace que te enviamos. Abre el email más
          reciente que te hayamos enviado.
        </SignInError>
      );
    case 'OTHER_ERROR':
    default:
      console.error('Error de inicio de sesión:', state.userError.cause);
      return (
        <SignInError>
          Algo salió mal. Recarga la página para intentarlo de nuevo.
        </SignInError>
      );
  }
}

function SignInError({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <h1 className='text-xl font-bold text-foreground'>{title}</h1>
      <p className='mt-2 max-w-sm text-sm text-foreground-secondary'>
        <strong>{children}</strong>
      </p>
      <a href='/login' className='mt-4 text-sm text-primary hover:underline'>
        Pedir un nuevo enlace
      </a>
    </div>
  );
}
