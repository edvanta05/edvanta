/**
 * El tablero: cuánto falta para la meta, en qué estado están los cursos y
 * las clases, cuánto se escribió hoy y en la semana, qué vence y quién
 * hizo qué. Para la administración, el ritmo del equipo; para quien
 * redacta, dónde quedó y su cola. Todas las cifras vienen de la API.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlarmClock, ArrowRight, BookOpen, CalendarClock, FilePlus2, FileSpreadsheet, FileUp, PenLine, Plus, Target, Type,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Link } from '../../aula/navegacion';
import { Button } from '../../aula/ui/Button';
import { PageHeader, ProgressBar, StatCard } from '../../aula/ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { listarCursos, tablero } from '../api';
import ElegirCurso from '../curso/ElegirCurso';
import { ruta } from '../base';
import {
  ESTADO_DE_CLASE, ESTADO_DE_CURSO, ESTADOS_DE_CLASE, ESTADOS_DE_CURSO, META_DE_CURSOS, hace, numero, verboDeActividad,
} from '../lib/estados';
import {
  Avatar, BarraDeEstados, EstadoDeClase, EstadoDeCurso, FechaLimite, Panel, Titulo, useTitulo,
} from '../piezas';
import { useDocsSession } from '../session';

const enlaceClase = (courseId, lessonId) => ruta(`/cursos/${courseId}/clases/${lessonId}`);

function Meta({ cursos }) {
  const publicados = Number(cursos?.publicado) || 0;
  const pct = Math.min(100, (publicados / META_DE_CURSOS) * 100);
  const enProduccion = Math.max(0, (Number(cursos?.total) || 0) - publicados);
  return (
    <section aria-labelledby="meta-titulo" className="relative overflow-hidden rounded-[var(--aula-radius-lg)] p-6 text-white sm:p-7" style={{ background: 'linear-gradient(135deg, #031D5C 0%, #082E86 55%, #12509F 100%)' }}>
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9FE0E3]">
            <Target className="h-4 w-4" aria-hidden="true" /> Meta del estudio
          </p>
          <h2 id="meta-titulo" className="mt-2 font-[family-name:var(--aula-font-display)] text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">
            <span className="tabular-nums">{numero(publicados)}</span>
            <span className="text-xl font-bold text-[#C7D4F3] sm:text-2xl"> de {numero(META_DE_CURSOS)} cursos publicados</span>
          </h2>
          <p className="mt-1 text-sm text-[#C7D4F3]">
            {numero(enProduccion)} {enProduccion === 1 ? 'curso más está' : 'cursos más están'} en el estudio, entre por asignar y aprobados.
          </p>
        </div>
        <p className="font-[family-name:var(--aula-font-display)] text-5xl font-extrabold tabular-nums text-white/95">
          {pct < 10 ? pct.toFixed(1).replace('.', ',') : Math.round(pct)}<span className="text-2xl"> %</span>
        </p>
      </div>
      <div className="relative mt-5 h-2.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Avance hacia la meta de cursos publicados">
        <div className="h-full rounded-full" style={{ width: `${Math.max(pct, publicados ? 0.6 : 0)}%`, background: 'linear-gradient(90deg, #8179C9 0%, #65A7C1 50%, #28A8AF 100%)' }} />
      </div>
    </section>
  );
}

function Actividad({ items = [] }) {
  if (!items.length) {
    return <p className="text-sm text-[var(--aula-muted)]">Aún no hay actividad. Cuando el equipo guarde, envíe o apruebe clases, aparecerá aquí.</p>;
  }
  return (
    <ol className="flex flex-col">
      {items.slice(0, 12).map((a, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={`${a.en}-${i}`} className="flex gap-3 border-b border-[var(--aula-border)] py-2.5 last:border-0">
          <Avatar persona={a.quien} />
          <p className="min-w-0 flex-1 text-sm leading-snug">
            <span className="font-semibold">{a.quien?.nombre || 'Alguien'}</span>{' '}
            <span className="text-[var(--aula-muted)]">{verboDeActividad(a.tipo)}</span>{' '}
            {a.lessonId ? (
              <Link to={enlaceClase(a.courseId, a.lessonId)} className="font-medium text-[var(--aula-primary)] hover:underline">{a.lessonTitle}</Link>
            ) : a.courseId ? (
              <Link to={ruta(`/cursos/${a.courseId}`)} className="font-medium text-[var(--aula-primary)] hover:underline">{a.courseTitle}</Link>
            ) : null}
            {a.lessonId && a.courseTitle && <span className="block truncate text-xs text-[var(--aula-muted)]">{a.courseTitle}</span>}
          </p>
          <time dateTime={a.en} className="shrink-0 text-xs text-[var(--aula-subtle)]">{hace(a.en)}</time>
        </li>
      ))}
    </ol>
  );
}

function Proximos({ items = [], vencidos = 0 }) {
  return (
    <>
      {vencidos > 0 && (
        <Link to={`${ruta('/cursos')}?vencidos=1`} className="mb-3 flex items-center gap-3 rounded-[var(--aula-radius)] border border-[#F9C9C4] bg-[var(--aula-danger-soft)] px-4 py-3 text-sm font-semibold text-[var(--aula-danger)] hover:brightness-[.98]">
          <AlarmClock className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="flex-1">{vencidos === 1 ? '1 curso pasó su fecha límite' : `${numero(vencidos)} cursos pasaron su fecha límite`}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
      {items.length ? (
        <ul className="flex flex-col">
          {items.slice(0, 8).map((p) => (
            <li key={p.courseId} className="flex items-center gap-3 border-b border-[var(--aula-border)] py-2.5 last:border-0">
              <Link to={ruta(`/cursos/${p.courseId}`)} className="min-w-0 flex-1 truncate text-sm font-medium hover:text-[var(--aula-primary)]">{p.title}</Link>
              <FechaLimite fecha={p.fechaLimite} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[var(--aula-muted)]">No hay fechas límite en los próximos días.</p>
      )}
    </>
  );
}

function Equipo({ equipo = [] }) {
  if (!equipo.length) {
    return <EmptyState icon={PenLine} title="Todavía no hay redactores" description="Crea las cuentas del equipo para empezar a repartir cursos." action={<Button to={ruta('/equipo')} icon={Plus}>Crear cuentas</Button>} />;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm">
        <caption className="sr-only">Rendimiento del equipo en los últimos siete días</caption>
        <thead>
          <tr className="border-b border-[var(--aula-border)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">
            <th scope="col" className="py-2 pr-3">Persona</th>
            <th scope="col" className="px-3 py-2 text-right">Cursos</th>
            <th scope="col" className="px-3 py-2 text-right">Clases en la semana</th>
            <th scope="col" className="px-3 py-2 text-right">Palabras en la semana</th>
            <th scope="col" className="py-2 pl-3 text-right">Último acceso</th>
          </tr>
        </thead>
        <tbody>
          {equipo.map((p) => (
            <tr key={p.id} className="border-b border-[var(--aula-border)] last:border-0">
              <td className="py-2.5 pr-3">
                <Link to={`${ruta('/cursos')}?redactor=${p.id}`} className="inline-flex items-center gap-2 font-medium hover:text-[var(--aula-primary)]">
                  <Avatar persona={p} size="sm" />{p.nombre}
                </Link>
              </td>
              <td className="px-3 py-2.5 text-right tabular-nums">{numero(p.cursos)}</td>
              <td className="px-3 py-2.5 text-right tabular-nums">{numero(p.clasesSemana)}</td>
              <td className="px-3 py-2.5 text-right tabular-nums">{numero(p.palabrasSemana)}</td>
              <td className="py-2.5 pl-3 text-right text-[var(--aula-muted)]">{p.ultimoAcceso ? hace(p.ultimoAcceso) : 'Nunca'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Continuar({ items = [] }) {
  if (!items.length) return <p className="text-sm text-[var(--aula-muted)]">Cuando empieces a escribir, aquí verás las últimas clases que tocaste.</p>;
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.slice(0, 4).map((c) => (
        <li key={c.lessonId}>
          <Link to={enlaceClase(c.courseId, c.lessonId)} className="group flex h-full flex-col gap-2 rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4 transition-colors hover:border-[var(--aula-primary)]">
            <span className="flex items-center justify-between gap-2">
              <EstadoDeClase estado={c.estado} />
              <span className="text-xs text-[var(--aula-subtle)]">{hace(c.actualizadoEn)}</span>
            </span>
            <span className="text-sm font-bold leading-snug text-[var(--aula-text)] group-hover:text-[var(--aula-primary)]">{c.lessonTitle}</span>
            <span className="truncate text-xs text-[var(--aula-muted)]">{c.courseTitle}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[var(--aula-primary)]">Seguir escribiendo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Cola() {
  const { data, error, loading, reload } = useAsync(() => listarCursos({ orden: 'fecha_limite', pageSize: 6 }), []);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={3} />;
  const items = data?.items || [];
  if (!items.length) return <p className="text-sm text-[var(--aula-muted)]">Todavía no tienes cursos asignados. Cuando la administración te asigne uno, aparecerá aquí.</p>;
  return (
    <ul className="flex flex-col">
      {items.map((c) => (
        <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-[var(--aula-border)] py-3 last:border-0">
          <Link to={ruta(`/cursos/${c.id}`)} className="min-w-0 flex-1 basis-60 text-sm font-semibold hover:text-[var(--aula-primary)]">{c.title}</Link>
          <EstadoDeCurso estado={c.estado} />
          <span className="w-28"><ProgressBar value={c.avance} size="sm" label={`Avance de ${c.title}`} /></span>
          <FechaLimite fecha={c.fechaLimite} terminado={c.estado === 'publicado' || c.estado === 'aprobado'} />
        </li>
      ))}
    </ul>
  );
}

function Acceso({
  icon: Icon, titulo, texto, to, onClick,
}) {
  const cls = 'group flex h-full items-start gap-4 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5 text-left transition-colors hover:border-[var(--aula-primary)] hover:bg-[#F7F9FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7480] focus-visible:ring-offset-2';
  const cuerpo = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--aula-radius)] bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-base font-bold text-[var(--aula-text)] group-hover:text-[var(--aula-primary)]">
          {titulo} <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-[var(--aula-muted)]">{texto}</span>
      </span>
    </>
  );
  return to
    ? <Link to={to} className={cls}>{cuerpo}</Link>
    : <button type="button" onClick={onClick} className={cls}>{cuerpo}</button>;
}

/** Lo primero para la administración: llegar a sus cursos y subir o crear clases. */
function Accesos() {
  const navigate = useNavigate();
  const [eligiendo, setEligiendo] = useState(false);
  return (
    <section aria-label="Accesos directos" className="grid gap-4 md:grid-cols-3">
      <Acceso icon={BookOpen} titulo="Mis cursos" to={ruta('/cursos')}
        texto="Todos los cursos del Aula, publicados y en borrador. Búscalos por título y abre cualquier clase en el editor." />
      <Acceso icon={FileUp} titulo="Subir clases desde Word" onClick={() => setEligiendo(true)}
        texto="Elige el curso y sube uno o varios .docx: cada documento se vuelve una clase, con su texto, tablas e imágenes." />
      <Acceso icon={FilePlus2} titulo="Crear un curso" to={`${ruta('/cursos')}?crear=1`}
        texto="Con su escuela, nivel y el temario de unidades y clases, en blanco o con plantilla." />
      <ElegirCurso
        open={eligiendo}
        onClose={() => setEligiendo(false)}
        titulo="Subir clases desde Word"
        descripcion="¿En qué curso van las clases? Después eliges la unidad y los documentos."
        onElegir={(c) => { setEligiendo(false); navigate(`${ruta(`/cursos/${c.id}`)}?subir=word`); }}
        accionCrear={<Button variant="secondary" icon={Plus} to={`${ruta('/cursos')}?crear=1`}>Crear un curso nuevo</Button>}
      />
    </section>
  );
}

export default function Tablero() {
  const { user, esAdmin, permisos } = useDocsSession();
  useTitulo('Tablero');
  const { data, error, loading, reload } = useAsync(() => tablero(), []);

  const acciones = esAdmin ? (
    permisos.importar ? <Button variant="secondary" icon={FileSpreadsheet} to={ruta('/importar')}>Importar cursos por CSV</Button> : null
  ) : <Button icon={BookOpen} to={ruta('/cursos')}>Mis cursos</Button>;

  return (
    <>
      <PageHeader
        eyebrow="Edvanta Docs"
        title={`Hola, ${user?.firstName || 'equipo'}`}
        description={esAdmin ? 'Tus cursos del Aula y cómo va la producción.' : 'Esto es lo que tienes en marcha.'}
        actions={acciones}
      />
      {esAdmin && <div className="mb-6"><Accesos /></div>}
      {error && <ErrorState error={error} onRetry={reload} />}
      {loading && !data && <LoadingBlock rows={5} label="Cargando el tablero" />}
      {data && (
        <div className="flex flex-col gap-6">
          {(!esAdmin || data.continuar?.length > 0) && (
            <Panel>
              <Titulo>Continuar donde quedaste</Titulo>
              <Continuar items={data.continuar} />
            </Panel>
          )}

          {esAdmin && <Meta cursos={data.cursos} />}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Palabras hoy" value={numero(data.palabras?.hoy)} icon={Type} tone="primary" />
            <StatCard label="Palabras en la semana" value={numero(data.palabras?.semana)} icon={PenLine} />
            <StatCard label="Palabras en total" value={numero(data.palabras?.total)} icon={BookOpen} />
            <StatCard label="Cursos vencidos" value={numero(data.vencidos)} icon={AlarmClock} tone={data.vencidos ? 'danger' : 'neutral'} to={data.vencidos ? `${ruta('/cursos')}?vencidos=1` : undefined}
              hint={data.vencidos ? 'Pasaron su fecha límite sin aprobarse' : 'Nada vencido'} />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Panel aria-labelledby="t-cursos">
              <Titulo id="t-cursos" accion={<span className="text-sm text-[var(--aula-muted)]">{numero(data.cursos?.total)} en total</span>}>Cursos por estado</Titulo>
              <BarraDeEstados titulo="Cursos por estado" conteos={data.cursos} orden={ESTADOS_DE_CURSO} mapa={ESTADO_DE_CURSO} enlace={(k) => `${ruta('/cursos')}?estado=${k}`} />
            </Panel>
            <Panel aria-labelledby="t-clases">
              <Titulo id="t-clases" accion={<span className="text-sm text-[var(--aula-muted)]">{numero(data.clases?.total)} en total</span>}>Clases por estado</Titulo>
              <BarraDeEstados titulo="Clases por estado" conteos={data.clases} orden={ESTADOS_DE_CLASE} mapa={ESTADO_DE_CLASE} />
            </Panel>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <Panel aria-labelledby="t-fechas">
              <Titulo id="t-fechas" accion={<CalendarClock className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" />}>Próximas fechas límite</Titulo>
              <Proximos items={data.proximos} vencidos={data.vencidos} />
            </Panel>
            <Panel aria-labelledby="t-actividad">
              <Titulo id="t-actividad">Actividad reciente</Titulo>
              <Actividad items={data.actividad} />
            </Panel>
          </div>

          {esAdmin && Array.isArray(data.equipo) && (
            <Panel aria-labelledby="t-equipo">
              <Titulo id="t-equipo" accion={<Link to={ruta('/equipo')} className="text-sm font-semibold text-[var(--aula-primary)] hover:underline">Ver el equipo</Link>}>Rendimiento del equipo · últimos 7 días</Titulo>
              <Equipo equipo={data.equipo} />
            </Panel>
          )}

          {!esAdmin && (
            <Panel aria-labelledby="t-cola">
              <Titulo id="t-cola" accion={<Link to={ruta('/cursos')} className="text-sm font-semibold text-[var(--aula-primary)] hover:underline">Ver todos</Link>}>Tu cola, por fecha límite</Titulo>
              <Cola />
            </Panel>
          )}
        </div>
      )}
    </>
  );
}
