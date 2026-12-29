import { LockKeyhole } from 'lucide-react';
import { useAulaSession, homeFor } from '../../aula/session';
import { EmptyState } from '../../aula/ui/States';
import { Button } from '../../aula/ui/Button';

export default function SinAcceso() {
  const { user } = useAulaSession();
  return (
    <main className="aula-root studio flex min-h-screen items-center justify-center p-6">
      <EmptyState icon={LockKeyhole} title="Tu cuenta no tiene acceso a Edvanta Studio"
        description="Pide a quien administra Edvanta que te asigne un rol editorial en Studio, en Usuarios y permisos."
        action={<Button to={homeFor(user)}>Volver a mi espacio</Button>} />
    </main>
  );
}
