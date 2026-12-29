/** Estado editorial, discreto: punto de color y nombre. */
import { useStudio } from '../contexto';

const COLOR = {
  borrador: '#65718A', en_investigacion: '#3B5BA9', pendiente_revision: '#B7791F', en_revision_cientifica: '#7A63C7', en_revision_regulatoria: '#7A63C7',
  aprobado: '#0F7480', programado: '#3B5BA9', publicado: '#1F7A4D', archivado: '#98A2B3', requiere_actualizacion: '#B42318',
};
export default function Estado({ estado, className = '' }) {
  const { estados } = useStudio();
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--aula-muted)] ${className}`}>
      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: COLOR[estado] || '#65718A' }} />{estados[estado] || estado}
    </span>
  );
}
