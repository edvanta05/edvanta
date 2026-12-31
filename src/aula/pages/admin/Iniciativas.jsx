/**
 * Edvanta en territorio visto por quien administra: quién levantó la mano
 * en cada línea, las iniciativas con su convocatoria y lo que dejaron.
 *
 * Una iniciativa nace en preparación. Para convocar necesita fecha futura,
 * cupos, el químico farmacéutico responsable y el municipio (o ser
 * virtual): el servidor lo exige. Al convocar, el envío automático
 * «Convocatorias de Edvanta en territorio» avisa a la lista de su línea,
 * si está encendido en Correos.
 *
 * Arriba van los seis proyectos del portafolio (ProyectosTerritorio): cada
 * línea es un proyecto con su acta, su plan y su estrategia de marketing.
 */
import { useState } from 'react';
import { CalendarCheck, Clock, HeartHandshake, Users } from 'lucide-react';
import { get, patch, post, put } from '../../api';
import { useAsync } from '../../hooks';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/Dialog';
import { Card, StatCard } from '../../ui/Page';
import { useToast } from '../../ui/Toast';
import { entero } from '../../formato';
import { jornadaPiloto } from '../../../../api/lib/aula/territorio/index.js';
import ProyectosTerritorio from './ProyectosTerritorio';

const TARJETA = 'rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4 sm:p-5';
const CAJA = 'min-h-[44px] rounded-lg border border-[var(--aula-border)] bg-white px-3 text-sm';
const BASE = '/admin/comunidad/iniciativas';
export const VACIA = {
  linea: 'salidas-de-campo', titulo: '', descripcion: '', modalidad: 'presencial', lugar: '', municipio: '', departamento: '',
  fecha: '', horas: '', cupos: '', requisitos: '', aliado: '', responsable: '',
};

// La hora se escribe en hora de Colombia (UTC−5, sin horario de verano).
export const aIso = (local) => (local ? `${local}:00-05:00` : null);
export const aLocal = (iso) => (iso ? new Date(new Date(iso).getTime() - 5 * 3600_000).toISOString().slice(0, 16) : '');
const fecha = (iso) => (iso ? new Date(iso).toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Bogota' }) : 'Sin fecha');

export function Formulario({ inicial, lineas, ocupado, alGuardar, alCancelar }) {
  const [f, setF] = useState(inicial);
  const campo = (k) => ({ value: f[k] ?? '', onChange: (e) => setF({ ...f, [k]: e.target.value }) });
  const enviar = (e) => {
    e.preventDefault();
    alGuardar({
      ...f, iniciaEl: aIso(f.fecha), cupos: f.cupos === '' ? null : Number(f.cupos), horas: f.horas === '' ? null : Number(String(f.horas).replace(',', '.')),
    });
  };
  const linea = lineas.find((l) => l.clave === f.linea);
  return (
    <form className="grid gap-3 text-sm" onSubmit={enviar}>
      <label className="grid gap-1 font-bold">Línea
        <select className={CAJA} {...campo('linea')}>{lineas.map((l) => <option key={l.clave} value={l.clave}>{l.nombre}</option>)}</select>
      </label>
      {linea && <p className="text-[var(--aula-muted)]">{linea.cuidado}</p>}
      <label className="grid gap-1 font-bold">Título<input className={CAJA} required minLength={5} maxLength={140} {...campo('titulo')} /></label>
      <label className="grid gap-1 font-bold">Qué se hará y para quién<textarea className={`${CAJA} py-2`} required minLength={20} maxLength={1200} rows={4} {...campo('descripcion')} /></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 font-bold">Modalidad
          <select className={CAJA} {...campo('modalidad')}><option value="presencial">Presencial</option><option value="virtual">Virtual</option></select>
        </label>
        <label className="grid gap-1 font-bold">Fecha y hora de inicio (hora de Colombia)<input type="datetime-local" className={CAJA} {...campo('fecha')} /></label>
        {f.modalidad === 'presencial' && <>
          <label className="grid gap-1 font-bold">Municipio<input className={CAJA} maxLength={80} {...campo('municipio')} /></label>
          <label className="grid gap-1 font-bold">Departamento<input className={CAJA} maxLength={80} {...campo('departamento')} /></label>
          <label className="grid gap-1 font-bold sm:col-span-2">Lugar (institución o dirección de encuentro)<input className={CAJA} maxLength={160} {...campo('lugar')} /></label>
        </>}
        <label className="grid gap-1 font-bold">Cupos<input className={CAJA} inputMode="numeric" {...campo('cupos')} onChange={(e) => setF({ ...f, cupos: e.target.value.replace(/\D/g, '') })} /></label>
        <label className="grid gap-1 font-bold">Duración en horas<input className={CAJA} inputMode="decimal" {...campo('horas')} /></label>
        <label className="grid gap-1 font-bold">Químico farmacéutico responsable<input className={CAJA} maxLength={120} {...campo('responsable')} /></label>
        <label className="grid gap-1 font-bold">Institución aliada (opcional)<input className={CAJA} maxLength={160} {...campo('aliado')} /></label>
      </div>
      <label className="grid gap-1 font-bold">Requisitos para participar<textarea className={`${CAJA} py-2`} maxLength={600} rows={2} {...campo('requisitos')} /></label>
      <p className="text-[var(--aula-muted)]">Sin nombres, documentos ni teléfonos de pacientes. Para convocar hacen falta la fecha, los cupos, el responsable y el municipio (o que sea virtual).</p>
      <div className="flex flex-wrap gap-2"><Button type="submit" disabled={ocupado}>Guardar</Button>{alCancelar && <Button variant="secondary" onClick={alCancelar}>Cancelar</Button>}</div>
    </form>
  );
}

function Iniciativa({ i, lineas, interesados, ocupado, hacer }) {
  const [editando, setEditando] = useState(false);
  const [paso, setPaso] = useState(null);
  const [cifras, setCifras] = useState({ participantes: '', beneficiados: '' });
  const mover = (estado, extra = {}) => hacer(() => patch(`${BASE}/${i.id}`, { estado, ...extra }), 'Estado actualizado.');
  const donde = i.modalidad === 'virtual' ? 'Virtual' : [i.lugar, i.municipio, i.departamento].filter(Boolean).join(', ') || 'Sin lugar';
  const PASOS = {
    convocatoria: ['Abrir la convocatoria', `Queda abierta y, si el envío de convocatorias está encendido en Correos, se avisa a las ${entero(interesados)} personas de la lista de «${i.lineaNombre}». Revisa la fecha, el lugar y los cupos: es lo que leerán.`],
    cerrada: ['Cerrar los cupos', 'Deja de enviarse la convocatoria a quien aún no la recibió.'],
    cancelada: ['Cancelar la iniciativa', 'Ya no se puede volver a abrir. Si ya hay personas confirmadas, avísales tú por WhatsApp.'],
    realizada: ['Marcar como realizada', 'Guarda lo que dejó la jornada, solo en cifras.'],
  };
  if (editando) {
    return (
      <li className={TARJETA}>
        <Formulario inicial={{ ...VACIA, ...i, fecha: aLocal(i.iniciaEl), horas: i.horas ?? '', cupos: i.cupos ?? '' }} lineas={lineas} ocupado={ocupado}
          alGuardar={(datos) => hacer(() => put(`${BASE}/${i.id}`, datos), 'Cambios guardados.').then((ok) => ok && setEditando(false))} alCancelar={() => setEditando(false)} />
      </li>
    );
  }
  const acciones = {
    preparacion: ['convocatoria', 'cancelada'], convocatoria: ['cerrada', 'cancelada'], cerrada: ['convocatoria', 'realizada', 'cancelada'], realizada: [], cancelada: [],
  }[i.estado];
  return (
    <li className={`${TARJETA} grid gap-2 text-sm`}>
      <p className="font-bold">{i.lineaNombre} · {i.estadoNombre}</p>
      <h3 className="text-base font-bold">{i.titulo}</h3>
      <p>{fecha(i.iniciaEl)} · {donde}{i.cupos ? ` · ${i.cupos} cupos` : ''}{i.responsable ? ` · Responsable: ${i.responsable}` : ''}</p>
      {i.estado !== 'preparacion' && <p className="text-[var(--aula-muted)]">Convocatoria enviada a {entero(i.avisados)} {i.avisados === 1 ? 'persona' : 'personas'} · {entero(i.clics)} con clic</p>}
      {i.estado === 'realizada' && <p>Participaron {entero(i.participantes)} personas de la comunidad y se beneficiaron {entero(i.beneficiados)}.</p>}
      <div className="flex flex-wrap gap-2">
        {!['realizada', 'cancelada'].includes(i.estado) && <Button size="sm" variant="secondary" disabled={ocupado} onClick={() => setEditando(true)}>Editar</Button>}
        {acciones.map((e) => <Button key={e} size="sm" variant={e === 'cancelada' ? 'danger' : 'primary'} disabled={ocupado} onClick={() => setPaso(e)}>{e === 'convocatoria' && i.estado === 'cerrada' ? 'Reabrir la convocatoria' : PASOS[e][0]}</Button>)}
      </div>
      <ConfirmDialog open={Boolean(paso)} onClose={() => setPaso(null)} title={paso ? PASOS[paso][0] : ''} confirmLabel={paso ? PASOS[paso][0] : 'Confirmar'}
        tone={paso === 'cancelada' ? 'danger' : 'primary'} description={paso ? PASOS[paso][1] : ''}
        onConfirm={() => mover(paso, paso === 'realizada' ? { participantes: Number(cifras.participantes), beneficiados: Number(cifras.beneficiados) } : {})}>
        {paso === 'realizada' && (
          <div className="grid gap-3 text-sm">
            <label className="grid gap-1 font-bold">Personas de la comunidad que participaron<input className={CAJA} inputMode="numeric" value={cifras.participantes} onChange={(e) => setCifras({ ...cifras, participantes: e.target.value.replace(/\D/g, '') })} /></label>
            <label className="grid gap-1 font-bold">Personas que se beneficiaron<input className={CAJA} inputMode="numeric" value={cifras.beneficiados} onChange={(e) => setCifras({ ...cifras, beneficiados: e.target.value.replace(/\D/g, '') })} /></label>
          </div>
        )}
      </ConfirmDialog>
    </li>
  );
}

export default function Iniciativas() {
  const estado = useAsync(({ signal }) => get(BASE, { signal }), []);
  const toast = useToast();
  const [ocupado, setOcupado] = useState(false);
  // null, o los valores con que se abre el formulario (vacío o la jornada piloto de un proyecto).
  const [nueva, setNueva] = useState(null);
  const hacer = async (fn, aviso) => {
    setOcupado(true);
    try { estado.setData(await fn()); toast.success(aviso); return true; } catch (e) { toast.error(e.message); return false; } finally { setOcupado(false); }
  };
  if (estado.error && !estado.data) return <p role="alert" className={TARJETA}>{estado.error.message} <button type="button" className="underline" onClick={estado.reload}>Volver a intentar</button></p>;
  if (!estado.data) return <p role="status" className={TARJETA}>Cargando…</p>;
  const { iniciativas, interes, impacto, lineas } = estado.data;
  const porLinea = Object.fromEntries(interes.map((x) => [x.linea, x.activos]));
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Iniciativas realizadas" value={entero(impacto.realizadas)} icon={CalendarCheck} tone="primary" />
        <StatCard label="Participaron de la comunidad" value={entero(impacto.participantes)} icon={Users} />
        <StatCard label="Personas beneficiadas" value={entero(impacto.beneficiados)} icon={HeartHandshake} />
        <StatCard label="Horas de voluntariado" value={entero(impacto.horasVoluntarias)} icon={Clock} hint="Horas de cada jornada por sus participantes" />
      </div>
      <ProyectosTerritorio
        iniciativas={iniciativas}
        ocupado={ocupado}
        alCrearPiloto={(p) => {
          setNueva({ ...VACIA, ...jornadaPiloto(p), clave: p.codigo });
          if (typeof document !== 'undefined') setTimeout(() => document.getElementById('nueva-iniciativa')?.scrollIntoView({ behavior: 'smooth' }), 0);
        }}
      />
      <Card title="Quién quiere participar" description="Personas que pidieron las convocatorias de cada línea desde un correo de su sala o su grupo. Sin nombres: el correo los avisa.">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]"><tr><th className="px-3 py-2">Línea</th><th className="px-3 py-2 text-right">En la lista</th><th className="px-3 py-2 text-right">Nuevas en 30 días</th></tr></thead>
          <tbody className="divide-y divide-[var(--aula-border)]">{interes.map((x) => <tr key={x.linea}><td className="px-3 py-2">{x.nombre}</td><td className="px-3 py-2 text-right tabular-nums">{entero(x.activos)}</td><td className="px-3 py-2 text-right tabular-nums">{entero(x.nuevos30)}</td></tr>)}</tbody>
        </table>
      </Card>
      <section className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Iniciativas</h2>
          {!nueva && <Button onClick={() => setNueva({ ...VACIA, clave: 'nueva' })}>Nueva iniciativa</Button>}
        </div>
        {nueva && (
          <div id="nueva-iniciativa" className={TARJETA}>
            {nueva.clave !== 'nueva' && <p className="mb-3 text-sm text-[var(--aula-muted)]">Jornada piloto del proyecto {nueva.clave}. Completa fecha, lugar, aliado y responsable cuando los tengas: se guarda en preparación y nadie recibe nada hasta que la convoques.</p>}
            <Formulario key={nueva.clave} inicial={nueva} lineas={lineas} ocupado={ocupado} alGuardar={({ clave, ...datos }) => hacer(() => post(BASE, datos), 'Iniciativa guardada en preparación.').then((ok) => ok && setNueva(null))} alCancelar={() => setNueva(null)} />
          </div>
        )}
        {iniciativas.length
          ? <ul className="grid gap-3">{iniciativas.map((i) => <Iniciativa key={i.id} i={i} lineas={lineas} interesados={porLinea[i.linea] || 0} ocupado={ocupado} hacer={hacer} />)}</ul>
          : <p className={TARJETA}>Todavía no hay iniciativas. Cuando tengas una institución aliada y un responsable, créala aquí: queda en preparación hasta que la convoques.</p>}
      </section>
    </div>
  );
}
