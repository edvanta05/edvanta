/**
 * ============================================================
 *  Empresa.jsx — El panel de la empresa cliente
 *
 *  Lo que ve quien dirige la capacitación en un laboratorio: cómo va su
 *  equipo, qué cursos tiene, qué material de campo está publicado y qué
 *  está pidiendo su gente.
 *
 *  Solo su empresa. Las consultas del servidor salen de su cuenta, no de
 *  la dirección: aquí no hay forma de mirar otra empresa.
 * ============================================================
 */
import { useState } from 'react';
import {
  BadgeCheck, BarChart3, Clock, Download, FolderOpen, Inbox, Users,
} from 'lucide-react';
import { downloadFrom, get, patch } from '../api';
import { useAsync } from '../hooks';
import { fmtDate, fmtPct, plural } from '../labels';
import { Canales } from './admin/Empresarial';

const ESTADOS = { nueva: 'Nueva', en_proceso: 'En proceso', entregada: 'Entregada', rechazada: 'Rechazada' };
const TIPOS = {
  lamina: 'Lámina', ficha: 'Ficha', triptico: 'Tríptico', guia: 'Guía',
  video: 'Video', formato: 'Formato', otro: 'Material',
};

function Dato({ icono: Icono, etiqueta, valor, pie }) {
  return (
    <div className="cd p-4">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">
        <Icono className="h-4 w-4" aria-hidden="true" />{etiqueta}
      </p>
      <p className="mt-1 text-2xl font-extrabold">{valor}</p>
      {pie && <p className="text-xs text-[var(--aula-muted)]">{pie}</p>}
    </div>
  );
}

function Barra({ valor, etiqueta }) {
  const pct = Math.round(Number(valor) || 0);
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-28 rounded-full bg-[var(--aula-neutral-soft)]" role="img" aria-label={`${etiqueta}: ${pct} %`}>
        <div className="h-2 rounded-full bg-[var(--aula-secondary)]" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-bold tabular-nums text-[var(--aula-muted)]">{pct} %</span>
    </div>
  );
}

export default function Empresa() {
  const [tab, setTab] = useState('equipo');
  const panel = useAsync(({ signal }) => get('/empresa', { signal }), []);
  const materiales = useAsync(({ signal }) => get('/empresa/materiales', { signal }), []);
  const solicitudes = useAsync(({ signal }) => get('/empresa/solicitudes', { signal }), []);

  if (panel.loading && !panel.data) return <p>Cargando el panel de tu empresa…</p>;
  if (panel.error) return <p role="alert">No pudimos cargar el panel. {panel.error.message}</p>;

  const { empresa, resumen, cursos, personas } = panel.data;
  const pendientes = (solicitudes.data?.items || []).filter((s) => s.status === 'nueva');
  const publicados = (materiales.data?.items || []).filter((m) => m.status === 'publicado');

  const responder = async (solicitud, status) => {
    await patch(`/empresa/solicitudes/${solicitud.id}`, { status });
    solicitudes.reload();
  };

  const pestanas = [
    ['equipo', `Equipo (${personas.length})`],
    ['cursos', `Cursos (${cursos.length})`],
    ['materiales', `Materiales (${publicados.length})`],
    ['solicitudes', `Solicitudes${pendientes.length ? ` (${pendientes.length})` : ''}`],
  ];

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">Capacitación de tu equipo</p>
        <h1 className="text-2xl font-bold">{empresa.name}</h1>
        <p className="mt-1 text-[var(--aula-muted)]">
          Cómo va tu gente, qué material tiene publicado y qué está pidiendo para la calle.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-4">
        <Dato icono={Users} etiqueta="Personas" valor={personas.length} pie={plural(resumen?.inscripciones || 0, 'inscripción', 'inscripciones')} />
        <Dato icono={BarChart3} etiqueta="Avance" valor={fmtPct(resumen?.avance || 0)} pie={`${resumen?.completados || 0} completados`} />
        <Dato icono={Clock} etiqueta="Atrasados" valor={resumen?.atrasados || 0} pie="Pasaron su fecha límite" />
        <Dato icono={BadgeCheck} etiqueta="Certificados" valor={resumen?.certificados || 0} pie="Emitidos a tu equipo" />
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Secciones del panel">
        {pestanas.map(([clave, texto]) => (
          <button
            key={clave}
            type="button"
            role="tab"
            aria-selected={tab === clave}
            onClick={() => setTab(clave)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              tab === clave ? 'bg-[var(--aula-primary)] text-white' : 'bg-[var(--aula-neutral-soft)] text-[var(--aula-text)]'
            }`}
          >
            {texto}
          </button>
        ))}
      </div>

      {tab === 'equipo' && (
        <section className="cd p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Tu equipo</h2>
            <button type="button" className="btn s" onClick={() => downloadFrom('/empresa/equipo.csv', `equipo-${empresa.name}.csv`)}>
              <Download className="i" aria-hidden="true" /> Descargar en Excel
            </button>
          </div>
          {personas.length ? (
            <ul className="divide-y divide-[var(--aula-border)]">
              {personas.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">{p.first_name} {p.last_name}</span>
                    <span className="block truncate text-xs text-[var(--aula-muted)]">
                      {[p.email, p.job_title, p.grupos].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-xs text-[var(--aula-muted)]">{p.completados} de {plural(p.inscripciones, 'curso')}</span>
                    {p.atrasados > 0 && <span className="rounded-full bg-[#FFFAEB] px-2 py-0.5 text-xs font-bold text-[#B54708]">{p.atrasados} atrasado</span>}
                    <Barra valor={p.avance} etiqueta={`Avance de ${p.first_name}`} />
                  </span>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-[var(--aula-muted)]">Todavía no hay personas inscritas. Escríbenos y las agregamos.</p>}
        </section>
      )}

      {tab === 'cursos' && (
        <section className="cd p-4">
          <h2 className="mb-3 text-lg font-bold">Cursos de tu equipo</h2>
          {cursos.length ? (
            <ul className="divide-y divide-[var(--aula-border)]">
              {cursos.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">{c.title}</span>
                    <span className="block text-xs text-[var(--aula-muted)]">
                      {c.kind === 'empresa' ? 'Privado de tu empresa' : 'Del catálogo de Edvanta'} · {c.inscripciones} inscritos · {c.completados} completados
                    </span>
                  </span>
                  <Barra valor={c.avance} etiqueta={`Avance en ${c.title}`} />
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-[var(--aula-muted)]">Aún no hay cursos asignados a tu equipo.</p>}
        </section>
      )}

      {tab === 'materiales' && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">Material de campo</h2>
          <p className="text-sm text-[var(--aula-muted)]">
            Lo que tu equipo ve en el aula. Los sellos dicen qué puede hacer con cada pieza; lo tachado, no.
          </p>
          {publicados.length ? publicados.map((m) => (
            <article key={m.id} className="cd p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--aula-muted)]">
                {[m.product, TIPOS[m.kind]].filter(Boolean).join(' · ')}
              </p>
              <h3 className="mt-1 font-bold">{m.title}</h3>
              {m.summary && <p className="mt-1 text-sm text-[var(--aula-muted)]">{m.summary}</p>}
              <div className="mt-3"><Canales canales={m.canales} /></div>
              {m.channelNote && <p className="mt-2 text-xs text-[var(--aula-muted)]">{m.channelNote}</p>}
              <p className="mt-2 text-xs text-[var(--aula-muted)]">
                {[m.code, m.version, m.validUntil ? `Vigente hasta el ${fmtDate(m.validUntil)}` : null].filter(Boolean).join(' · ')}
              </p>
            </article>
          )) : (
            <div className="cd p-6 text-center">
              <FolderOpen className="mx-auto h-8 w-8 text-[var(--aula-muted)]" aria-hidden="true" />
              <p className="mt-2 font-semibold">Todavía no hay material publicado</p>
              <p className="text-sm text-[var(--aula-muted)]">Cuando Edvanta publique tus piezas, tu equipo las verá aquí.</p>
            </div>
          )}
        </section>
      )}

      {tab === 'solicitudes' && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">Lo que pide tu equipo</h2>
          {(solicitudes.data?.items || []).length ? solicitudes.data.items.map((s) => (
            <article key={s.id} className="cd p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{s.userName || 'Alguien del equipo'} <span className="font-normal text-[var(--aula-muted)]">· {fmtDate(s.createdAt)}</span></p>
                <span className="rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 text-xs font-bold">{ESTADOS[s.status]}</span>
              </div>
              <p className="mt-1 text-xs text-[var(--aula-muted)]">
                {[s.product, s.format, s.quantity ? plural(s.quantity, 'unidad', 'unidades') : null,
                  s.neededBy ? `para el ${fmtDate(s.neededBy)}` : null].filter(Boolean).join(' · ')}
              </p>
              <p className="mt-2 text-sm">{s.details}</p>
              {s.response && <p className="mt-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2 text-sm">{s.response}</p>}
              {s.status !== 'entregada' && (
                <div className="mt-3 flex gap-2">
                  <button type="button" className="btn s" onClick={() => responder(s, 'en_proceso')}>Marcar en proceso</button>
                  <button type="button" className="btn" onClick={() => responder(s, 'entregada')}>Marcar entregada</button>
                </div>
              )}
            </article>
          )) : (
            <div className="cd p-6 text-center">
              <Inbox className="mx-auto h-8 w-8 text-[var(--aula-muted)]" aria-hidden="true" />
              <p className="mt-2 font-semibold">Sin solicitudes</p>
              <p className="text-sm text-[var(--aula-muted)]">Cuando tu equipo pida material desde el aula, aparecerá aquí.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
