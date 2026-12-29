/** Quién eres en Studio y qué puedes hacer. El servidor vuelve a comprobarlo todo. */
import { createContext, useContext, useMemo } from 'react';
import { PageLoader, ErrorState } from '../aula/ui/States';
import { useStudioGet } from './api';
import SinAcceso from './componentes/SinAcceso';

const Contexto = createContext(null);

export function StudioProvider({ children }) {
  const { data, error, loading, reload } = useStudioGet('/yo');
  const valor = useMemo(() => (data ? { ...data, puede: (permiso) => data.permisos.includes(permiso) } : null), [data]);
  if (loading && !data) return <PageLoader label="Abriendo Edvanta Studio…" />;
  if (error?.status === 403) return <SinAcceso />;
  if (error) return <div className="aula-root p-6"><ErrorState error={error} onRetry={reload} /></div>;
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

/** { roles, permisos, cursos, estados, tipos, puede(permiso) } */
export function useStudio() {
  const v = useContext(Contexto);
  if (!v) throw new Error('useStudio debe usarse dentro de StudioProvider');
  return v;
}
