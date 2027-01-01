import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function TurnosPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Turnos</h1>
      <Card>
        <EmptyState
          title='Selecciona una semana'
          description='Navega entre semanas para ver los turnos disponibles.'
        />
      </Card>
    </div>
  );
}
