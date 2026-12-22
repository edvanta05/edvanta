/**
 * El panel de estudio de la clase: el contenido del curso, lo que hay por
 * hacer en la clase y los apuntes de quien estudia. Queda junto al video y,
 * en el teléfono, justo debajo.
 *
 * Las piezas son las de la página de clase (components/clase); aquí solo
 * se traducen los datos del aula.
 */
import { Link } from 'react-router-dom';
import { ClipboardCheck, FileText, MessageSquare } from 'lucide-react';
import { Actividades, PanelDeEstudio, Temario } from '../../components/clase/piezas';
import ApuntesDelAula from '../../components/clase/ApuntesDelAula';
import { actividadesDeExperiencia } from '../../components/experiencia/indice';

const ICONO = { quiz: ClipboardCheck, activity: FileText, forum: MessageSquare };
const TIPO = { quiz: 'Quiz', activity: 'Actividad', forum: 'Foro' };
const ESTADO = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  aprobado: 'Aprobado',
  finalizado: 'Finalizado',
  borrador: 'Borrador',
  pendiente_revision: 'Pendiente de revisión',
  calificado: 'Calificado',
  sin_entregar: 'Sin entregar',
};
const HECHO = new Set(['aprobado', 'calificado', 'finalizado']);

const detalle = (r) => [
  TIPO[r.type] || 'Foro',
  r.weight ? `${r.weight} %` : 'formativo',
  ESTADO[r.state] || ESTADO.pendiente,
].join(', ');

/** Quizzes, actividades y foros de una unidad, debajo de sus clases. */
function Recursos({ items = [], resourceHref }) {
  if (!items.length) return null;
  return (
    <ul className="er">
      {items.map((r) => {
        const Icono = ICONO[r.type] || FileText;
        const href = resourceHref?.(r.type, r.id);
        const dentro = <><i aria-hidden="true"><Icono className="i" /></i><span>{r.title}<small>{detalle(r)}</small></span></>;
        return <li key={`${r.type}-${r.id}`}>{href ? <Link to={href}>{dentro}</Link> : <span>{dentro}</span>}</li>;
      })}
    </ul>
  );
}

export default function PanelDelCurso({ snapshot, lesson, lessonHref, lessonState, courseId, resourceHref = null, avance }) {
  let n = 0;
  const unidades = snapshot.modules.map((m, i) => ({
    clave: m.id,
    numero: i + 1,
    titulo: m.title,
    etiqueta: m.requierePago ? 'Curso completo' : null,
    actual: m.lessons.some((l) => l.id === lesson.id),
    clases: m.lessons.map((l) => {
      n += 1;
      const s = lessonState(l.id);
      return {
        clave: l.id,
        ruta: lessonHref(l.id),
        numero: n,
        titulo: l.title,
        minutos: l.durationMinutes,
        estado: s.status,
        motivo: s.reason,
        actual: l.id === lesson.id,
        nota: [s.status === 'en_progreso' && l.id !== lesson.id && 'En progreso', !l.isRequired && 'Opcional'].filter(Boolean).join(', '),
      };
    }),
    extra: <Recursos items={m.resources} resourceHref={resourceHref} />,
  }));

  const recursos = (snapshot.modules[lesson.moduleIndex]?.resources || [])
    .map((r) => ({ clave: `${r.type}-${r.id}`, titulo: r.title, ruta: resourceHref?.(r.type, r.id), estado: detalle(r), hecha: HECHO.has(r.state) }))
    .filter((r) => r.ruta);
  const items = lesson.blocks
    .filter((b) => b.type === 'experiencia')
    .flatMap((b) => actividadesDeExperiencia(b.data, `clase-${b.id}`, avance));

  return (
    <PanelDeEstudio
      clave={lesson.id}
      contenido={<Temario unidades={unidades} />}
      actividades={<Actividades items={items} titulo="De esta unidad" recursos={recursos} />}
      apuntes={courseId
        // Con key: cada clase guarda lo suyo antes de abrir la siguiente.
        ? <ApuntesDelAula key={lesson.id} courseId={courseId} lessonId={lesson.id} />
        : <p className="va">Los apuntes están disponibles cuando cursas, no en la vista previa.</p>}
    />
  );
}
