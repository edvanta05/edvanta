/**
 * Piezas pequeñas del estudio: insignias de estado, personas, fechas,
 * barras por estado y el título de la pestaña. Todo con los tokens del
 * Aula (src/aula/aula.css) y los componentes de src/aula/ui.
 */
import { useEffect } from 'react';
import { CalendarClock, PenLine } from 'lucide-react';
import { Badge } from '../aula/ui/Badge';
import { Link } from '../aula/navegacion';
import {
  ESTADO_DE_CLASE, ESTADO_DE_CURSO, PRIORIDAD, diasParaLaFecha, iniciales, numero, textoDeFecha,
} from './lib/estados';

/** Título de la pestaña: «Cursos · Edvanta Docs». */
export function useTitulo(texto) {
  useEffect(() => {
    document.title = texto ? `${texto} · Edvanta Docs` : 'Edvanta Docs';
  }, [texto]);
}

export function EstadoDeCurso({ estado, className }) {
  const e = ESTADO_DE_CURSO[estado];
  return <Badge tone={e?.tone || 'neutral'} className={className}>{e?.label || estado || '—'}</Badge>;
}

export function EstadoDeClase({ estado, className }) {
  const e = ESTADO_DE_CLASE[estado];
  return <Badge tone={e?.tone || 'neutral'} className={className}>{e?.label || estado || '—'}</Badge>;
}

export function Prioridad({ valor }) {
  const p = PRIORIDAD[Number(valor)];
  if (!p) return <span className="text-[var(--aula-subtle)]">—</span>;
  return <Badge tone={p.tone}>{p.label}</Badge>;
}

/** Fecha límite con aviso de vencida o cercana. */
export function FechaLimite({ fecha, completo = false, terminado = false }) {
  if (!fecha) return <span className="text-[var(--aula-subtle)]">Sin fecha</span>;
  const dias = diasParaLaFecha(fecha);
  const fechaTexto = new Date(`${String(fecha).slice(0, 10)}T12:00:00Z`).toLocaleDateString('es-CO', {
    day: 'numeric', month: 'short', ...(completo ? { year: 'numeric' } : {}), timeZone: 'UTC',
  });
  const tono = terminado ? 'text-[var(--aula-muted)]'
    : dias < 0 ? 'text-[var(--aula-danger)] font-semibold'
      : dias <= 3 ? 'text-[var(--aula-warning)] font-semibold' : 'text-[var(--aula-text)]';
  return (
    <span className={`inline-flex flex-col leading-tight ${tono}`}>
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{fechaTexto}
      </span>
      {!terminado && <span className="text-xs font-normal">{textoDeFecha(fecha)}</span>}
    </span>
  );
}

const COLORES_AVATAR = ['#E8EEFB:#082E86', '#DDF3F2:#0F7480', '#EEE8FC:#5E51A8', '#FFF1D6:#8A5300', '#F0F3F8:#4A5A73'];
function colorDe(id) {
  const [bg, fg] = COLORES_AVATAR[Math.abs(Number(id) || 0) % COLORES_AVATAR.length].split(':');
  return { background: bg, color: fg };
}

export function Avatar({ persona, size = 'md' }) {
  const dims = size === 'sm' ? 'h-6 w-6 text-[10px]' : size === 'lg' ? 'h-10 w-10 text-sm' : 'h-8 w-8 text-xs';
  return (
    <span aria-hidden="true" style={colorDe(persona?.id)} className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full font-bold ring-2 ring-white`}>
      {iniciales(persona?.nombre)}
    </span>
  );
}

/** «Ana Ruiz, Juan Gómez» con sus avatares; `vacio` si no hay nadie. */
export function Personas({ lista = [], vacio = 'Sin asignar', max = 3 }) {
  if (!lista.length) return <span className="text-[var(--aula-subtle)]">{vacio}</span>;
  const nombres = lista.map((p) => p.nombre).join(', ');
  return (
    <span className="inline-flex min-w-0 items-center gap-2" title={nombres}>
      <span className="flex -space-x-1.5">
        {lista.slice(0, max).map((p) => <Avatar key={p.id} persona={p} size="sm" />)}
      </span>
      <span className="truncate text-sm">
        {lista.length === 1 ? lista[0].nombre : `${lista[0].nombre} y ${lista.length - 1} más`}
      </span>
      <span className="sr-only">{nombres}</span>
    </span>
  );
}

/** Quién está editando una clase ahora mismo. */
export function Editando({ personas = [] }) {
  if (!personas.length) return null;
  const quien = personas.map((p) => p.nombre).join(', ');
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--aula-secondary-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--aula-secondary)]" title={`${quien} está editando`}>
      <PenLine className="h-3 w-3" aria-hidden="true" />
      <span className="max-w-[10rem] truncate">{personas.length === 1 ? personas[0].nombre.split(' ')[0] : `${personas.length} personas`}</span>
      <span className="sr-only">está editando</span>
    </span>
  );
}

/**
 * Barra con los cursos (o las clases) por estado y su leyenda. La barra
 * es decorativa: los números están en la leyenda, que es una lista con
 * enlaces cuando se pasa `enlace(estado)`.
 */
export function BarraDeEstados({ conteos = {}, orden, mapa, enlace, titulo }) {
  const total = orden.reduce((s, k) => s + (Number(conteos[k]) || 0), 0);
  return (
    <div>
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--aula-neutral-soft)]" aria-hidden="true">
        {total > 0 && orden.map((k) => {
          const n = Number(conteos[k]) || 0;
          if (!n) return null;
          return <span key={k} style={{ width: `${(n / total) * 100}%`, background: mapa[k].color }} className="h-full border-r-2 border-white last:border-r-0" />;
        })}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3" aria-label={titulo}>
        {orden.map((k) => {
          const n = Number(conteos[k]) || 0;
          const contenido = (
            <>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: mapa[k].color }} aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate text-[var(--aula-muted)]">{mapa[k].label}</span>
              <span className="font-bold tabular-nums text-[var(--aula-text)]">{numero(n)}</span>
            </>
          );
          return (
            <li key={k}>
              {enlace ? (
                <Link to={enlace(k)} className="flex items-center gap-2 rounded-[var(--aula-radius-sm)] px-1.5 py-1 text-sm hover:bg-[var(--aula-surface-muted)]">{contenido}</Link>
              ) : <span className="flex items-center gap-2 px-1.5 py-1 text-sm">{contenido}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Encabezado de sección dentro de una página. */
export function Titulo({ children, accion, id }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 id={id} className="text-base font-bold text-[var(--aula-text)]">{children}</h2>
      {accion}
    </div>
  );
}

/** Tarjeta simple (más liviana que Card, para listas del tablero). */
export function Panel({ children, className = '', as: Tag = 'section', ...rest }) {
  return (
    <Tag className={`rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-[var(--aula-surface)] p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
