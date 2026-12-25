import { useParams } from 'react-router-dom';
import { get } from '../../api';
import { useAsync } from '../../hooks';
import GrupoDeActividad, { rutaDelGrupo } from '../../entregas/GrupoDeActividad';
import { tituloDeActividad } from '../../entregas/consigna';
import '../../entregas/entregas.css';
import { PageHeader } from '../../ui/Page';
import { ErrorState, LoadingBlock } from '../../ui/States';

/** La conversación y las entregas compartidas de una actividad, para quien la enseña. */
export default function DocenteActividad() {
  const { courseId, activityId } = useParams();
  const grupo = useAsync(({ signal }) => get(rutaDelGrupo(courseId, activityId), { signal }), [courseId, activityId]);
  return (
    <div>
      <PageHeader
        title={grupo.data ? tituloDeActividad(grupo.data.actividad.titulo) : 'Actividad'}
        description="Responde dudas y comenta las entregas de tus estudiantes."
        back={{ to: `/aula/docente/curso/${courseId}`, label: 'Volver al curso' }}
      />
      {grupo.loading && !grupo.data && <LoadingBlock rows={4} label="Cargando la actividad" />}
      {grupo.error && !grupo.data && <ErrorState error={grupo.error} onRetry={grupo.reload} />}
      {grupo.data && <div className="ent ac c-raiz" style={{ minHeight: 0, maxWidth: 760, background: 'none' }}><GrupoDeActividad docente courseId={courseId} activityId={activityId} grupo={grupo} /></div>}
    </div>
  );
}
