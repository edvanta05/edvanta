/** Estado y revisión: dónde va el contenido, qué falta y sus datos de clasificación. */
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../aula/ui/Button';
import { errorsFrom, Select, TextInput } from '../../../aula/ui/Form';
import { Alert } from '../../../aula/ui/States';
import { useToast } from '../../../aula/ui/Toast';
import { fmtDate, fmtDateTime } from '../../../aula/labels';
import { post } from '../../api';
import { useStudio } from '../../contexto';
import Estado from '../../componentes/Estado';
import { pasoDe, textoDeProgramado } from '../Flujo';

const AUDIENCIAS = [{ value: 'profesional', label: 'Profesionales de la salud' }, { value: 'paciente', label: 'Pacientes' }, { value: 'general', label: 'Público general' }];
const Dato = ({ nombre, children }) => <div className="flex justify-between gap-3 py-1 text-sm"><dt className="text-[var(--aula-muted)]">{nombre}</dt><dd className="min-w-0 text-right font-medium">{children}</dd></div>;

function Etiquetas({ valor, onChange, soloLectura }) {
  const [t, setT] = useState('');
  const agregar = () => { const n = t.split(',').map((x) => x.trim().slice(0, 60)).filter(Boolean); if (n.length) onChange([...new Set([...valor, ...n])].slice(0, 30)); setT(''); };
  return (
    <div className="flex flex-col gap-1.5">
      <TextInput label="Etiquetas" value={t} readOnly={soloLectura} onChange={(e) => setT(e.target.value)} onBlur={agregar} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); agregar(); } }} hint="Escribe y presiona Enter." />
      {valor.length > 0 && <ul className="flex flex-wrap gap-1.5">{valor.map((x) => <li key={x} className="flex items-center gap-1 rounded-full bg-[var(--studio-suave)] px-2.5 py-0.5 text-xs font-semibold text-[var(--studio-morado-hover)]">{x}{!soloLectura && <button type="button" aria-label={`Quitar ${x}`} onClick={() => onChange(valor.filter((y) => y !== x))}>×</button>}</li>)}</ul>}
    </div>
  );
}
function Direccion({ contenido, onCambio }) {
  const toast = useToast();
  const [slug, setSlug] = useState(contenido.slug);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e) => { e.preventDefault(); setOcupado(true); setError(null); try { await post(`/contenidos/${contenido.id}/direccion`, { slug }); toast.success('Dirección cambiada.'); await onCambio(); } catch (err) { setError(err); } setOcupado(false); };
  const { fields, general } = errorsFrom(error, ['slug']);
  return (
    <form onSubmit={enviar} className="flex flex-col gap-2" noValidate>
      <TextInput label="Dirección en el sitio" value={slug} error={fields.slug || general} onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))} hint={contenido.publicado ? 'La anterior redirige sola a la nueva.' : contenido.ruta} />
      {slug !== contenido.slug && <Button type="submit" size="sm" variant="secondary" loading={ocupado} className="self-start">Cambiar la dirección</Button>}
    </form>
  );
}

export default function PanelEstado({ contenido, local, cambiar, soloLectura, problemas, irA, abrirPaso, recargar }) {
  const { puede } = useStudio();
  const revisa = !soloLectura || (puede('contenido.aprobar_cientifica') && contenido.estado !== 'archivado');
  return (
    <div className="flex flex-col gap-5">
      <section>
        <Estado estado={contenido.estado} className="!text-sm" />
        {textoDeProgramado(contenido) && <p className="mt-1 text-sm">{textoDeProgramado(contenido)}</p>}
        {contenido.errorPublicacion && <Alert tone="danger" className="mt-2" title="No se pudo publicar a la hora programada">{contenido.errorPublicacion}</Alert>}
        {contenido.aula?.cambioFuera && <Alert tone="warning" className="mt-2">Esta clase cambió en el aula después de traerla. Al publicar podrás traer esa versión o reemplazarla.</Alert>}
        <dl className="mt-2">
          <Dato nombre="Publicado">{contenido.versionPublicada ? `Versión ${contenido.versionPublicada.numero}, ${fmtDate(contenido.versionPublicada.fecha)}` : 'No'}</Dato>
          {contenido.versionPublicada && <Dato nombre="Sin publicar">{contenido.cambiosSinPublicar ? 'Hay cambios' : 'Al día'}</Dato>}
          <Dato nombre="Aprobación">{contenido.aprobacion ? (contenido.aprobacion.vigente ? `Vigente, ${fmtDate(contenido.aprobacion.en)}` : 'Se editó después') : 'Pendiente'}</Dato>
          {contenido.revisionCientifica && <Dato nombre="Revisión científica">{fmtDate(contenido.revisionCientifica)}</Dato>}
          {contenido.revisionRegulatoria && <Dato nombre="Revisión regulatoria">{fmtDate(contenido.revisionRegulatoria)}</Dato>}
          <Dato nombre="Última edición">{[contenido.editadoPor, fmtDateTime(contenido.actualizadoEn)].filter(Boolean).join(', ')}</Dato>
          {contenido.aula && <Dato nombre="Curso">{contenido.aula.curso}</Dato>}
        </dl>
        {contenido.siguientes.filter((a) => !(a === 'archivado' && contenido.formato === 'clase')).length > 0 && (
          <ul className="mt-2 flex flex-col">
            {contenido.siguientes.filter((a) => !(a === 'archivado' && contenido.formato === 'clase')).map((a) => { const [t, I] = pasoDe(contenido.estado, a); return <li key={a}><button type="button" onClick={() => abrirPaso(a)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm font-semibold hover:bg-[var(--studio-suave)]"><I className="h-4 w-4 text-[var(--studio-morado)]" aria-hidden="true" />{t}</button></li>; })}
          </ul>
        )}
      </section>

      <section aria-label="Lo que falta para publicar">
        <h2 className="text-sm font-bold">{problemas.length ? `Falta para publicar (${problemas.length})` : 'Listo para publicar'}</h2>
        {problemas.length > 0 ? (
          <ul className="mt-1.5 flex flex-col">
            {problemas.slice(0, 40).map((p) => <li key={`${p.ruta}${p.mensaje}`}><button type="button" onClick={() => irA(p.ruta)} className="group flex w-full items-start justify-between gap-2 border-b border-[var(--aula-border)] py-2 text-left text-sm hover:text-[var(--studio-morado)]"><span>{p.mensaje}</span><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100" aria-label="Ir" /></button></li>)}
          </ul>
        ) : <p className="mt-1 text-sm text-[var(--aula-muted)]">No falta ningún dato obligatorio.</p>}
        {contenido.avisos?.length > 0 && <ul className="mt-2 list-disc pl-4 text-sm text-[var(--aula-warning)]">{contenido.avisos.map((a) => <li key={a.mensaje}>{a.mensaje}</li>)}</ul>}
      </section>

      <section className="flex flex-col gap-4 border-t border-[var(--aula-border)] pt-4">
        <h2 className="text-sm font-bold">Clasificación</h2>
        <TextInput label="Categoría" maxLength={120} readOnly={soloLectura} value={local.categoria || ''} onChange={(e) => cambiar('categoria', e.target.value)} />
        <Etiquetas valor={local.etiquetas || []} soloLectura={soloLectura} onChange={(v) => cambiar('etiquetas', v)} />
        <Select label="Para quién" disabled={soloLectura} value={local.audiencia || 'profesional'} options={AUDIENCIAS} onChange={(e) => cambiar('audiencia', e.target.value)} />
        <TextInput label="Próxima revisión" type="date" readOnly={!revisa} value={local.proximaRevision ? String(local.proximaRevision).slice(0, 10) : ''} onChange={(e) => cambiar('proximaRevision', e.target.value || null)} hint="Ese día aparece como vencido en el tablero." />
        {contenido.origen === 'studio' && contenido.formato !== 'clase' && contenido.estado !== 'archivado' && puede('seo.editar') && <Direccion key={contenido.slug} contenido={contenido} onCambio={recargar} />}
      </section>
    </div>
  );
}
