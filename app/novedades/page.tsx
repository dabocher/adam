import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function NovedadesPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Novedades</h1>
      <Card>
        <EmptyState
          title='No hay novedades'
          description='Las novedades publicadas por los admins aparecerán aquí.'
        />
      </Card>
    </div>
  );
}
