import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function FotosPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Fotos</h1>
      <Card>
        <EmptyState
          title='No hay fotos'
          description='Las fotos subidas aparecerán aquí.'
        />
      </Card>
    </div>
  );
}
