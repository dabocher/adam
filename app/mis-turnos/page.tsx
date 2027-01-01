import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';

export default function MisTurnosPage() {
  return (
    <div>
      <h1 className='mb-4 text-2xl font-bold text-foreground'>Mis Turnos</h1>
      <Card>
        <EmptyState
          title='No tienes turnos asignados'
          description='Apúntate a un turno desde la sección de Turnos.'
        />
      </Card>
    </div>
  );
}
