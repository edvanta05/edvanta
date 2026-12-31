/**
 * Muro, salas y proyectos, para quien administra: revisar propuestas, abrir
 * convocatorias, armar equipos y atender lo que la gente reporta.
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { get, patch, post, del, put } from '../../api';
import { useAsync } from '../../hooks';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/Dialog';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { COLOR, ComoTabla, Lineas } from '../../ui/Graficas';
import { entero } from '../../formato';
import { PenLine, Repeat, Timer, Users } from 'lucide-react';
import { useToast } from '../../ui/Toast';
import Concurso from './Concurso';
import Iniciativas from './Iniciativas';

const ESTADO = {
  propuesto: 'Propuesta por revisar', rechazado: 'No se abrió', proxima: 'Próxima convocatoria', convocatoria: 'Convocatoria abierta', borrador: 'En borrador',
  revision_pares: 'Revisión de pares', revision_clinica: 'Revisión clínica', publicado: 'Publicado', archivado: 'Archivado',
};
/** Los pasos que permite el servidor desde cada estado. */
const PASOS = {
  propuesto: [['proxima', 'Anunciar como próxima'], ['convocatoria', 'Abrir convocatoria'], ['rechazado', 'No abrir']],
  proxima: [['convocatoria', 'Abrir convocatoria'], ['archivado', 'Archivar']],
  convocatoria: [['borrador', 'Cerrar convocatoria y empezar'], ['archivado', 'Archivar']],
  borrador: [['archivado', 'Archivar']],
  rechazado: [['archivado', 'Archivar']],
  archivado: [['propuesto', 'Recuperar']],
};
const ROLES = [['lider', 'Líder'], ['autor', 'Autoría'], ['par', 'Par revisor'], ['clinica', 'Revisión clínica']];
const INTERES = { autoria: 'Quiere escribir', revision: 'Quiere revisar como par', lider: 'Quiere liderar' };
const ROL_POR_INTERES = { autoria: 'autor', revision: 'par', lider: 'lider' };
const TARJETA = 'rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4 sm:p-5';
const CAMPO = 'min-h-[44px] rounded-lg border border-[var(--aula-border)] bg-white px-3 text-sm';

function Rol({ valor, alCambiar, etiqueta, disabled }) {
  return <select className={CAMPO} aria-label={etiqueta} value={valor} disabled={disabled} onChange={(e) => alCambiar(e.target.value)}>{ROLES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select>;
}

/** Buscar a alguien por nombre o correo para sumarlo al equipo. */
function Sumar({ proyecto, hacer, ocupado }) {
  const [texto, setTexto] = useState('');
  const [rol, setRol] = useState('par');
  const [hallados, setHallados] = useState([]);
  useEffect(() => {
    const q = texto.trim();
    if (q.length < 3) { setHallados([]); return undefined; }
    const ctl = new AbortController();
    const id = setTimeout(() => get(`/admin/users?q=${encodeURIComponent(q)}&pageSize=6`, { signal: ctl.signal }).then((r) => setHallados(r.items || r.users || [])).catch(() => {}), 300);
    return () => { clearTimeout(id); ctl.abort(); };
  }, [texto]);
  const fuera = hallados.filter((u) => !proyecto.equipo.some((e) => e.userId === u.id)).slice(0, 6);
  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-2">
        <input className={`${CAMPO} min-w-0 flex-1`} aria-label="Buscar a una persona para el equipo" placeholder="Buscar por nombre o correo" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <Rol valor={rol} alCambiar={setRol} etiqueta="Rol de la persona que vas a sumar" />
      </div>
      {fuera.length > 0 && <ul className="mt-2 divide-y divide-[var(--aula-border)]">{fuera.map((u) => (
        <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm"><span className="min-w-0 break-words"><b>{u.firstName} {u.lastName}</b><br />{u.email}</span>
          <Button size="sm" variant="secondary" disabled={ocupado} onClick={() => hacer(() => put(`/admin/comunidad/proyectos/${proyecto.id}/equipo`, { userId: u.id, rol }), 'Agregamos a la persona y le avisamos.').then(() => setTexto(''))}>Sumar</Button></li>
      ))}</ul>}
    </div>
  );
}

function Proyecto({ p, hacer, ocupado }) {
  const [abierto, setAbierto] = useState(p.estado === 'propuesto');
  const [roles, setRoles] = useState({});
  const [archivar, setArchivar] = useState(null);
  const pendientes = p.inscripciones.filter((i) => i.estado === 'pendiente');
  const base = `/admin/comunidad/proyectos/${p.id}`;
  const conEquipo = ['convocatoria', 'borrador', 'revision_pares', 'revision_clinica'].includes(p.estado);
  const mover = (estado) => hacer(() => patch(base, { estado }), `Ahora está en: ${ESTADO[estado].toLowerCase()}.`);
  return (
    <li className={TARJETA}>
      <button type="button" className="flex min-h-[44px] w-full flex-wrap items-center justify-between gap-2 text-left" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
        <span><b className="block text-[var(--aula-text)]">{p.titulo}</b><span className="text-sm text-[var(--aula-text-soft)]">{p.tipoNombre}{p.propuestoPor ? ` · la propuso ${p.propuestoPor.nombre}` : ' · de Edvanta'}</span></span>
        <span className="text-sm font-bold">{ESTADO[p.estado]}{pendientes.length > 0 && ` · ${pendientes.length} por responder`}</span>
      </button>
      {abierto && (
        <div className="mt-3 grid gap-4 border-t border-[var(--aula-border)] pt-3 text-sm">
          <p>{p.objetivo}</p>
          {p.avisos > 0 && <p>{p.avisos === 1 ? 'Una persona pidió' : `${p.avisos} personas pidieron`} que le avisemos cuando abra.</p>}
          {PASOS[p.estado] && <div className="flex flex-wrap gap-2">{PASOS[p.estado].map(([a, t], i) => <Button key={a} size="sm" variant={i === 0 ? 'primary' : 'secondary'} disabled={ocupado} onClick={() => (['archivado', 'rechazado'].includes(a) ? setArchivar([a, t]) : mover(a))}>{t}</Button>)}</div>}
          {pendientes.length > 0 && (
            <section><h3 className="font-bold">Quieren participar</h3>
              <ul className="divide-y divide-[var(--aula-border)]">{pendientes.map((i) => {
                const rol = roles[i.id] || ROL_POR_INTERES[i.interes];
                return (
                  <li key={i.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><span className="min-w-0 break-words"><b>{i.nombre}</b> · {i.email}<br />{INTERES[i.interes]} · {i.area}{i.orcid && ` · ORCID ${i.orcid}`}</span>
                    <span className="flex flex-wrap gap-2"><Rol valor={rol} etiqueta={`Rol de ${i.nombre}`} alCambiar={(r) => setRoles({ ...roles, [i.id]: r })} />
                      <Button size="sm" disabled={ocupado} onClick={() => hacer(() => put(`${base}/equipo`, { userId: i.userId, rol }), 'Aceptamos la inscripción y le avisamos.')}>Aceptar</Button>
                      <Button size="sm" variant="secondary" disabled={ocupado} onClick={() => hacer(() => post(`${base}/inscripciones/${i.id}/rechazar`), 'Le avisamos que el equipo está completo.')}>No esta vez</Button></span></li>
                );
              })}</ul>
            </section>
          )}
          {(conEquipo || p.equipo.length > 0) && (
            <section><h3 className="font-bold">Equipo</h3>
              {!p.equipo.length && <p>Todavía no hay nadie. Un proyecto necesita quien escriba, dos pares y quien haga la revisión clínica (docente o administración).</p>}
              <ul className="divide-y divide-[var(--aula-border)]">{p.equipo.map((e) => (
                <li key={e.userId} className="flex flex-wrap items-center justify-between gap-2 py-2"><span className="min-w-0 break-words"><b>{e.nombre}</b> · {e.email}{['lider', 'autor'].includes(e.rol) && (e.acepto ? ' · aceptó el acuerdo' : ' · sin aceptar el acuerdo')}</span>
                  {p.estado === 'publicado' ? <span>{ROLES.find(([c]) => c === e.rol)[1]}</span> : <span className="flex flex-wrap gap-2"><Rol valor={e.rol} etiqueta={`Rol de ${e.nombre}`} disabled={ocupado || !conEquipo} alCambiar={(rol) => hacer(() => put(`${base}/equipo`, { userId: e.userId, rol }), 'Rol actualizado.')} /><Button size="sm" variant="secondary" disabled={ocupado} onClick={() => hacer(() => del(`${base}/equipo/${e.userId}`), 'La persona ya no está en el equipo.')}>Quitar</Button></span>}</li>
              ))}</ul>
              {conEquipo && <Sumar proyecto={p} hacer={hacer} ocupado={ocupado} />}
            </section>
          )}
        </div>
      )}
      <ConfirmDialog open={Boolean(archivar)} onClose={() => setArchivar(null)} title={archivar?.[1] || ''} confirmLabel={archivar?.[1] || 'Confirmar'} description={archivar?.[0] === 'rechazado' ? 'Le avisamos a quien lo propuso, con un mensaje amable.' : 'Deja de verse en el aula. Lo escrito se conserva.'} onConfirm={async () => { await mover(archivar[0]); }} />
    </li>
  );
}

const PARTES = [['proyectos', 'Proyectos'], ['iniciativas', 'En territorio'], ['concurso', 'Concurso'], ['reportes', 'Reportes'], ['actividad', 'Actividad y retención']];
const PROPIAS = ['actividad', 'concurso', 'iniciativas'];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const semanaCorta = (ymd) => `${Number(ymd.slice(8, 10))} ${MES[Number(ymd.slice(5, 7)) - 1]}`;
const porc = (x) => (x === null || x === undefined ? '—' : `${String(x).replace('.', ',')} %`);
const minutos = (m) => (m === null ? '—' : m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} d`);

/** Si la comunidad vuelve: activos, quién crea, cuánto tardan en responder y cohortes por semana. */
function Actividad() {
  const m = useAsync(({ signal }) => get('/admin/comunidad/metricas', { signal }), []);
  if (m.error) return <p role="alert" className={TARJETA}>{m.error.message} <button type="button" className="underline" onClick={m.reload}>Volver a intentar</button></p>;
  if (!m.data) return <p role="status" className={TARJETA}>Calculando…</p>;
  const { resumen: r, semanas, retencion } = m.data;
  const filas = semanas.map((x) => ({ ...x, corto: semanaCorta(x.semana) }));
  const titulo = (x) => `Semana del ${semanaCorta(x.semana)}`;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Activos en 7 días" value={entero(r.activos7)} icon={Users} tone="primary" hint={`${entero(r.activosHoy)} hoy · ${entero(r.activos28)} en 28 días`} />
        <StatCard label="Frecuencia de regreso" value={porc(r.pegajosidad)} icon={Repeat} hint="Activos promedio por día sobre los activos del mes" />
        <StatCard label="Crean contenido" value={porc(r.participacion)} icon={PenLine} hint={`${entero(r.creadores28)} personas publicaron en 28 días`} />
        <StatCard label="Primera respuesta" value={minutos(r.minutosPrimeraRespuesta)} icon={Timer} tone={r.preguntasSinRespuesta ? 'warning' : 'neutral'} hint={r.preguntasSinRespuesta ? `Mediana. ${r.preguntasSinRespuesta} ${r.preguntasSinRespuesta === 1 ? 'pregunta espera' : 'preguntas esperan'} respuesta hace más de un día` : 'Mediana en preguntas de 28 días'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Personas activas por semana" description="Entraron al muro, a una sala o a un proyecto al menos una vez.">
          <Lineas alto={240} datos={filas} series={[{ clave: 'activos', nombre: 'Personas activas', color: COLOR.certificados }]} formato={entero}
            formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} etiqueta="corto" titulo={titulo} descripcion="Personas activas por semana, últimas 8 semanas" />
          <ComoTabla columnas={['Semana', 'Activas', 'Crearon']} filas={semanas.map((x) => [semanaCorta(x.semana), entero(x.activos), entero(x.creadores)])} />
        </Card>
        <Card title="Lo que se crea cada semana" description="Publicaciones, respuestas y reacciones en el muro.">
          <Lineas alto={240} datos={filas} formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} etiqueta="corto" titulo={titulo} descripcion="Publicaciones, respuestas y reacciones por semana"
            series={[{ clave: 'publicaciones', nombre: 'Publicaciones', color: COLOR.certificados }, { clave: 'respuestas', nombre: 'Respuestas', color: COLOR.guias }, { clave: 'reacciones', nombre: 'Reacciones', color: COLOR.servicios }]} />
          <ComoTabla columnas={['Semana', 'Publicaciones', 'Respuestas', 'Reacciones']} filas={semanas.map((x) => [semanaCorta(x.semana), entero(x.publicaciones), entero(x.respuestas), entero(x.reacciones)])} />
        </Card>
      </div>
      <Card title="¿Vuelven?" description="Personas que llegaron a la comunidad cada semana y qué parte volvió 1, 2, 3 y 4 semanas después. Una semana que no ha terminado sale con raya.">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
              <tr><th className="px-3 py-2">Llegaron la semana del</th><th className="px-3 py-2 text-right">Personas</th>{[1, 2, 3, 4].map((k) => <th key={k} className="px-3 py-2 text-right">+{k} {k === 1 ? 'semana' : 'semanas'}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-[var(--aula-border)]">
              {retencion.map((c) => (
                <tr key={c.semana}><td className="px-3 py-2">{semanaCorta(c.semana)}</td><td className="px-3 py-2 text-right tabular-nums">{entero(c.personas)}</td>
                  {c.vuelven.map((v, k) => <td key={k} className="px-3 py-2 text-right tabular-nums">{c.personas ? porc(v) : '—'}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default function Comunidad() {
  const toast = useToast();
  const pedida = useSearchParams()[0].get('ver');
  const [parte, setParte] = useState(['concurso', 'iniciativas'].includes(pedida) ? pedida : 'proyectos');
  const [ocupado, setOcupado] = useState(false);
  const proyectos = useAsync(({ signal }) => get('/admin/comunidad/proyectos', { signal }), []);
  const reportes = useAsync(({ signal }) => get('/admin/comunidad/reportes', { signal }), []);
  const con = (estado) => async (fn, aviso) => {
    setOcupado(true);
    try { estado.setData(await fn()); if (aviso) toast.success(aviso); } catch (e) { toast.error(e.message); } finally { setOcupado(false); }
  };
  const actual = parte === 'proyectos' ? proyectos : reportes;
  const cola = reportes.data?.reportes || [];
  const resolver = (r, accion) => con(reportes)(() => post(`/admin/comunidad/reportes/${r.tipo}/${r.id}`, { accion }), accion === 'retirar' ? 'Retirado. Ya nadie lo ve.' : 'Reporte resuelto.');
  return (
    <div>
      <PageHeader title="Muro, salas y proyectos" description="Revisa propuestas, arma los equipos, abre las jornadas de Edvanta en territorio y atiende lo que la gente reporta." />
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Qué quieres ver">
        {PARTES.map(([c, n]) => <Button key={c} variant={parte === c ? 'primary' : 'secondary'} aria-pressed={parte === c} onClick={() => setParte(c)}>{n}{c === 'reportes' && cola.length > 0 && ` (${cola.length})`}</Button>)}
      </div>
      {parte === 'actividad' && <Actividad />}
      {parte === 'concurso' && <Concurso />}
      {parte === 'iniciativas' && <Iniciativas />}
      {!PROPIAS.includes(parte) && actual.error && <p role="alert" className={TARJETA}>{actual.error.message} <button type="button" className="underline" onClick={actual.reload}>Volver a intentar</button></p>}
      {!PROPIAS.includes(parte) && !actual.data && !actual.error && <p role="status" className={TARJETA}>Cargando…</p>}
      {parte === 'proyectos' && proyectos.data && <ul className="grid gap-3">{proyectos.data.proyectos.map((p) => <Proyecto key={p.id} p={p} ocupado={ocupado} hacer={con(proyectos)} />)}</ul>}
      {parte === 'reportes' && reportes.data && (cola.length ? (
        <ul className="grid gap-3">{cola.map((r) => (
          <li key={`${r.tipo}-${r.id}`} className={`${TARJETA} text-sm`}><p className="font-bold">{r.lugar} · {r.autor.nombre}</p><p className="my-2 whitespace-pre-wrap break-words">{r.cuerpo}</p>
            <p>{r.veces === 1 ? 'Un reporte' : `${r.veces} reportes`}{r.motivos.length > 0 && `: ${r.motivos.join(' · ')}`}</p>
            <div className="mt-3 flex flex-wrap gap-2"><Button size="sm" variant="secondary" disabled={ocupado} onClick={() => resolver(r, r.retirado ? 'restaurar' : 'dejar')}>{r.retirado ? 'Volver a mostrar' : 'Está bien, dejarlo'}</Button>{!r.retirado && <Button size="sm" variant="danger" disabled={ocupado} onClick={() => resolver(r, 'retirar')}>Retirar</Button>}</div></li>
        ))}</ul>
      ) : <p className={TARJETA}>No hay nada reportado.</p>)}
    </div>
  );
}
