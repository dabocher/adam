export default function LoginPage() {
  return (
    <div className='flex min-h-[60vh] flex-col items-center justify-center text-center'>
      <h1 className='text-2xl font-bold text-foreground'>Iniciar sesión</h1>
      <p className='mt-2 text-sm text-foreground-secondary'>
        Introduce tu email para recibir un enlace de acceso.
      </p>
    </div>
  );
}
