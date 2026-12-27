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
import { Link } from 'react-router-dom';
import {
  BadgeCheck, BarChart3, Clock, Download, FolderOpen, Inbox, Users,
} from 'lucide-react';
import { downloadFrom, get, patch } from '../api';
import { useAsync } from '../hooks';
import { fmtDate, fmtPct, plural } from '../labels';
import {
  AbrirMaterial, Canales, ESTADOS_PEDIDO, FORMATOS_PEDIDO, ResponderPedido, TIPOS_MATERIAL,
} from '../empresas-piezas';
import { Pestanas } from '../comunidad/piezas';
import { Button } from '../ui/Button';


function Dato({ icono: Icono, etiqueta, valor, pie }) {
  return (
    <div className="cd emp-dato">
      <span><Icono aria-hidden="true" />{etiqueta}</span>
      <strong>{valor}</strong>
      <small>{pie}</small>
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

  if (panel.loading && !panel.data) return <main className="bd"><p role="status">Cargando el panel de tu empresa…</p></main>;
  if (panel.error) return <main className="bd"><p role="alert">No pudimos cargar el panel. {panel.error.message}</p></main>;

  const { empresa, resumen, cursos, personas } = panel.data;
  const pendientes = (solicitudes.data?.items || []).filter((s) => s.status === 'nueva');
  const publicados = (materiales.data?.items || []).filter((m) => m.status === 'publicado');

  const responder = async (solicitud, cuerpo) => {
    await patch(`/empresa/solicitudes/${solicitud.id}`, cuerpo);
    solicitudes.reload();
  };

  const pestanas = [
    ['equipo', `Equipo (${personas.length})`],
    ['cursos', `Cursos (${cursos.length})`],
    ['materiales', `Materiales (${publicados.length})`],
    ['solicitudes', `Solicitudes${pendientes.length ? ` (${pendientes.length})` : ''}`],
  ];

  return (
    <main className="bd emp">
      <header>
        <h1>{empresa.name}</h1>
        <p className="mt-1 text-[var(--aula-muted)]">
          El avance de tu equipo en los cursos que le asignaste, su material y sus pedidos.
        </p>
      </header>

      <div className="emp-datos">
        <Dato icono={Users} etiqueta="Personas" valor={personas.length} pie={plural(resumen?.inscripciones || 0, 'inscripción', 'inscripciones')} />
        <Dato icono={BarChart3} etiqueta="Avance" valor={fmtPct(resumen?.avance || 0)} pie={plural(resumen?.completados || 0, 'completado')} />
        <Dato icono={Clock} etiqueta="Atrasados" valor={resumen?.atrasados || 0} pie="Pasaron su fecha límite" />
        <Dato icono={BadgeCheck} etiqueta="Certificados" valor={resumen?.certificados || 0} pie="Emitidos a tu equipo" />
      </div>

      <Pestanas etiqueta="Secciones del panel" items={pestanas} activa={tab} alCambiar={setTab} />

      {tab === 'equipo' && (
        <section className="cd">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Tu equipo</h2>
            <Button variant="secondary" size="sm" icon={Download} onClick={() => downloadFrom('/empresa/equipo.csv', `equipo-${empresa.name}.csv`)}>Descargar para Excel</Button>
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
                    {p.atrasados > 0 && <span className="rounded-full bg-[#FFFAEB] px-2 py-0.5 text-xs font-bold text-[#B54708]">{plural(p.atrasados, 'atrasado')}</span>}
                    <Barra valor={p.avance} etiqueta={`Avance de ${p.first_name}`} />
                  </span>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-[var(--aula-muted)]">Todavía no hay personas inscritas. Escríbenos y las agregamos.</p>}
        </section>
      )}

      {tab === 'cursos' && (
        <section className="cd">
          <h2 className="mb-3 text-lg font-bold">Cursos de tu equipo</h2>
          {cursos.length ? (
            <ul className="divide-y divide-[var(--aula-border)]">
              {cursos.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">{c.title}</span>
                    <span className="block text-xs text-[var(--aula-muted)]">
                      {c.kind === 'empresa' ? 'Privado de tu empresa' : 'Del catálogo de Edvanta'} · {plural(c.inscripciones, 'inscrito')} · {plural(c.completados, 'completado')}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <Barra valor={c.avance} etiqueta={`Avance en ${c.title}`} />
                    {/* Quien administra puede tomar el curso privado para saber qué estudia su equipo. */}
                    {c.kind === 'empresa' && c.status === 'publicado' && (
                      <Link className="text-sm font-semibold text-[var(--aula-primary)] underline" to={`/aula/curso/${c.id}`}>Ver el curso</Link>
                    )}
                  </span>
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
            <article key={m.id} className="cd">
              <p className="text-sm font-semibold text-[var(--aula-muted)]">
                {[m.product, TIPOS_MATERIAL[m.kind]].filter(Boolean).join(' · ')}
              </p>
              <h3 className="mt-1 font-bold">{m.title}</h3>
              {m.summary && <p className="mt-1 text-sm text-[var(--aula-muted)]">{m.summary}</p>}
              <div className="my-3"><Canales canales={m.canales} /></div>
              <AbrirMaterial material={m} />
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
            <article key={s.id} className="cd">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{s.userName || 'Alguien del equipo'} <span className="font-normal text-[var(--aula-muted)]">· {fmtDate(s.createdAt)}</span></p>
                <span className="rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 text-xs font-bold">{ESTADOS_PEDIDO[s.status]}</span>
              </div>
              <p className="mt-1 text-xs text-[var(--aula-muted)]">
                {[s.product, FORMATOS_PEDIDO[s.format], s.quantity ? plural(s.quantity, 'unidad', 'unidades') : null,
                  s.neededBy ? `para el ${fmtDate(s.neededBy)}` : null].filter(Boolean).join(' · ')}
              </p>
              <p className="mt-2 text-sm">{s.details}</p>
              {s.response && ['entregada', 'rechazada'].includes(s.status) && <p className="mt-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2 text-sm">{s.response}</p>}
              <ResponderPedido pedido={s} onResponder={responder} />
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
    </main>
  );
}
