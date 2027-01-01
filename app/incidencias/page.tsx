import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function IncidenciasPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Incidencias</h1>
      <Card>
        <EmptyState
          title='No hay incidencias'
          description='Las incidencias se registrarán aquí.'
        />
      </Card>
    </div>
  );
}
