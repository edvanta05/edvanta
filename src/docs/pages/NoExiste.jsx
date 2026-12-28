/** Una dirección del estudio que no existe. */
import { FileQuestion } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { EmptyState } from '../../aula/ui/States';
import { ruta } from '../base';
import { useTitulo } from '../piezas';

export default function NoExiste() {
  useTitulo('Página no encontrada');
  return (
    <EmptyState
      icon={FileQuestion}
      title="Esta página no existe"
      description="Puede que el enlace esté incompleto o que el curso o la clase ya no estén. Vuelve al tablero o busca arriba lo que necesitas."
      action={<Button to={ruta('/')}>Ir al tablero</Button>}
      className="mt-10"
    />
  );
}
