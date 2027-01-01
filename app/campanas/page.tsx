import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function CampanasPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Campañas</h1>
      <Card>
        <EmptyState
          title='No hay campañas activas'
          description='Las campañas solidarias aparecerán aquí.'
        />
      </Card>
    </div>
  );
}
