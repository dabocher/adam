import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function PerrosPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Perros</h1>
      <Card>
        <EmptyState
          title='No hay perros registrados'
          description='Los perros aparecerán aquí cuando se registren.'
        />
      </Card>
    </div>
  );
}
