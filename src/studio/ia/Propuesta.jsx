/**
 * Lo que propuso un agente para un contenido: cada cambio con su antes y
 * su después, lo que hay que mirar con cuidado y lo que se descartó. Nada
 * entra al borrador sin que alguien lo apruebe aquí.
 */
import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Pencil } from 'lucide-react';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import DocumentoStudio from '../../components/studio/DocumentoStudio';
import { BLOCK_META } from '../../aula/blocks/meta';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { post, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import CampoRico from '../editor/CampoRico';
import { useCitas } from '../editor/citas';
import { legible, porPalabras } from '../editor/diferencia';
import { Candidato, nombreDeFuente } from '../referencias/BuscarEnBases';
import '../editor/editor.css';
import './ia.css';

const SEO = { titulo: 'Título para buscadores', descripcion: 'Descripción para buscadores', palabraClave: 'Palabra clave' };
const RUTA = { titulo: 'Título', title: 'Título', subtitle: 'Subtítulo', resumen: 'Resumen' };
function dondeEs(x) {
  if (x.tipo === 'seo') return SEO[x.ruta];
  if (x.tipo === 'orden') return 'Orden de las referencias';
  if (x.tipo === 'bloque') return `Bloque nuevo: ${BLOQUES[x.bloque.tipo]?.etiqueta || x.bloque.tipo}`;
  const l = x.lugar;
  if (!l) return RUTA[x.ruta] || String(x.ruta).split('.')[0].replace(/^./, (c) => c.toUpperCase());
  if (l.parte === 'secciones') return `Sección ${l.n}${l.titulo ? `: ${l.titulo}` : ''}`;
  return `Bloque ${l.n} · ${BLOQUES[l.tipo]?.etiqueta || BLOCK_META[l.tipo]?.label || 'Contenido'}${l.detalle ? ` (${l.detalle})` : ''}`;
}

function Diferencia({ antes, despues, numeros, compacto }) {
  const partes = useMemo(() => porPalabras(legible(antes, numeros), legible(despues, numeros)), [antes, despues, numeros]);
  const pintar = (sin) => partes.filter((p) => p.t !== sin).map((p, i) => (p.t === 'mas' ? <ins key={i}>{p.texto}</ins> : p.t === 'menos' ? <del key={i}>{p.texto}</del> : <span key={i}>{p.texto}</span>));
  if (compacto) return <p className="dif whitespace-pre-wrap break-words text-sm leading-relaxed">{pintar()}</p>;
  return (
    <div className="ia-lados dif">
      <div><p className="ia-lado-t">Antes</p><p className="whitespace-pre-wrap break-words">{antes ? pintar('mas') : <em className="text-[var(--aula-muted)]">Vacío</em>}</p></div>
      <div><p className="ia-lado-t">Después</p><p className="whitespace-pre-wrap break-words">{pintar('menos')}</p></div>
    </div>
  );
}

function Cambio({ x, abierta, elegido, onElegir, texto, onEditar, numeros, compacto }) {
  const [editando, setEditando] = useState(false);
  const vigente = x.vigente !== false;
  const nombre = dondeEs(x);
  const editable = abierta && vigente && ['texto', 'seo'].includes(x.tipo);
  return (
    <li className={`ia-cambio ${x.alertas?.length ? 'es-senalado' : ''}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {abierta
          ? <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-sm font-bold"><input type="checkbox" className="h-[18px] w-[18px] shrink-0 accent-[var(--studio-morado,#5E51A8)]" checked={elegido} disabled={!vigente} onChange={(e) => onElegir(e.target.checked)} /><span className="min-w-0 break-words">{nombre}</span></label>
          : <p className="min-w-0 flex-1 break-words text-sm font-bold">{nombre}</p>}
        {!abierta && x.decision && <span className={`text-xs font-bold ${x.decision === 'aprobado' ? 'text-[var(--aula-success)]' : 'text-[var(--aula-muted)]'}`}>{x.decision === 'aprobado' ? (x.editado ? 'Aprobado con correcciones' : 'Aprobado') : 'Rechazado'}</span>}
        {editable && <button type="button" className="inline-flex items-center gap-1 text-xs font-bold text-[var(--studio-morado,#5E51A8)]" aria-expanded={editando} onClick={() => setEditando((v) => !v)}><Pencil className="h-3.5 w-3.5" aria-hidden="true" />{editando ? 'Ver la comparación' : 'Editar'}</button>}
      </div>
      {x.motivo && <p className="mt-1 text-sm leading-relaxed text-[var(--aula-muted)]">{x.motivo}</p>}
      {!vigente && <p className="mt-1 text-xs font-semibold text-[var(--aula-warning)]">El borrador cambió en esta parte: ya no se puede aplicar.</p>}
      {(x.alertas || []).map((a, i) => <p key={i} className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold leading-relaxed text-[var(--aula-warning)]"><AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />{a.mensaje}</p>)}
      <div className="mt-2.5">
        {editando ? <CampoRico etiqueta={`Corregir ${nombre}`} sinEtiqueta plano={!x.html} filas={4} valor={texto ?? x.despues} onChange={onEditar} />
          : x.tipo === 'bloque' ? <DocumentoStudio doc={{ bloques: [x.bloque] }} conReferencias={false} />
            : <Diferencia antes={x.antes} despues={texto ?? x.despues} numeros={numeros} compacto={compacto} />}
        {texto !== undefined && !editando && <p className="mt-1 text-xs text-[var(--aula-muted)]">Con tus correcciones. <button type="button" className="font-bold underline" onClick={() => onEditar(undefined)}>Volver a lo propuesto</button></p>}
      </div>
    </li>
  );
}

function Busquedas({ lista }) {
  const { puede } = useStudio();
  if (!lista?.length) return null;
  return (
    <section>
      <h3 className="text-sm font-bold">Fuentes por revisar</h3>
      <p className="text-xs leading-relaxed text-[var(--aula-muted)]">El agente propone qué buscar; los resultados vienen de cada base. Léelos antes de citarlos.</p>
      {lista.map((b, i) => (
        <details key={i} className="mt-2 rounded-[var(--aula-radius)] border border-[var(--aula-border)] px-4 py-2.5">
          <summary className="cursor-pointer text-sm"><span className="font-semibold">{b.para || b.consulta}</span><span className="mt-0.5 block break-words text-xs text-[var(--aula-muted)]">{nombreDeFuente(b.fuente)}: {b.consulta}{b.candidatos ? ` (${b.candidatos.length})` : ''}</span></summary>
          {b.candidatos === null || b.candidatos === undefined ? <p className="mt-2 text-sm text-[var(--aula-muted)]">La base no respondió en ese momento. Puedes repetir la búsqueda en Referencias.</p>
            : b.candidatos.length ? <ul>{b.candidatos.map((r) => <Candidato key={r.id} r={r} puedeImportar={puede('referencias.editar')} />)}</ul> : <p className="mt-2 text-sm text-[var(--aula-muted)]">No hubo resultados con esas palabras.</p>}
        </details>
      ))}
    </section>
  );
}

/** El contenido en pantalla; `numeros` da el número de cada cita. */
export function VistaPropuesta({ item, compacto = false, soloLectura = false, antes, onResuelto, onRecargar }) {
  const { puede } = useStudio();
  const toast = useToast();
  const { numeros } = useCitas();
  const p = item.propuesta;
  const abierta = item.estado === 'propuesto';
  const deSeo = p?.cambios.every((x) => x.tipo === 'seo');
  const decide = abierta && !soloLectura && (puede('contenido.editar') || (deSeo && puede('seo.editar')));
  // Lo señalado empieza sin marcar: se aprueba después de leerlo.
  const inicial = () => new Set((p?.cambios || []).filter((x) => x.vigente !== false && !x.alertas?.length).map((x) => x.id));
  const [elegidos, setElegidos] = useState(inicial);
  const [textos, setTextos] = useState({});
  const [ocupado, setOcupado] = useState(null);
  const [error, setError] = useState(null);
  const [rechazar, setRechazar] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { setElegidos(inicial()); setTextos({}); setError(null); }, [item.id]);
  // Lo que dejó de estar vigente sale de la selección.
  useEffect(() => { setElegidos((s) => new Set([...s].filter((id) => p?.cambios.some((x) => x.id === id && x.vigente !== false)))); }, [p]);
  if (!p) return <p className="text-sm text-[var(--aula-muted)]">{item.error || item.estadoNombre}</p>;

  const enviar = async (aprobar) => {
    setOcupado(aprobar.length ? 'aplicar' : 'rechazar'); setError(null);
    try {
      await antes?.();
      const r = await post(`/ia/items/${item.id}/resolver`, { aprobar, editados: Object.fromEntries(Object.entries(textos).filter(([id, t]) => t !== undefined && aprobar.includes(id))) });
      toast.success(r.estado === 'aplicado' ? `${r.aplicados === 1 ? 'Un cambio pasó' : `${r.aplicados} cambios pasaron`} al borrador. No se ha publicado nada.` : 'Propuesta rechazada.');
      await onResuelto?.(r);
    } catch (e) { setError(e.message); if (['borrador_cambio', 'no_vigente', 'ya_resuelta'].includes(e.code)) onRecargar?.(); } finally { setOcupado(null); }
  };
  const vigentes = p.cambios.filter((x) => x.vigente !== false);
  const senalados = vigentes.filter((x) => x.alertas?.length).length;
  return (
    <div className="flex flex-col gap-5">
      {decide && senalados > 0 && <Alert tone="warning">{senalados === 1 ? 'Hay un cambio señalado. Está sin marcar: léelo antes de aprobarlo.' : `Hay ${senalados} cambios señalados. Están sin marcar: léelos antes de aprobarlos.`}</Alert>}
      {p.cambios.length > 0 ? (
        <>
          {decide && p.cambios.length > 1 && <div className="flex flex-wrap gap-3 text-xs font-bold text-[var(--studio-morado,#5E51A8)]"><button type="button" onClick={() => setElegidos(new Set(vigentes.map((x) => x.id)))}>Marcar todos</button><button type="button" onClick={() => setElegidos(new Set())}>Quitar todos</button></div>}
          <ul className="flex flex-col gap-3">
            {p.cambios.map((x) => <Cambio key={x.id} x={x} abierta={decide} compacto={compacto} numeros={numeros} elegido={elegidos.has(x.id)} texto={textos[x.id]} onEditar={(t) => { setTextos((a) => ({ ...a, [x.id]: t })); if (t !== undefined) setElegidos((s) => new Set(s).add(x.id)); }} onElegir={(si) => setElegidos((s) => { const n = new Set(s); if (si) n.add(x.id); else n.delete(x.id); return n; })} />)}
          </ul>
        </>
      ) : <p className="text-sm text-[var(--aula-muted)]">El agente no propuso cambios en el texto.</p>}
      {p.advertencias?.length > 0 && <section><h3 className="mb-1 text-sm font-bold">Advertencias</h3><ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed">{p.advertencias.map((a, i) => <li key={i} className="break-words">{a.mensaje}</li>)}</ul></section>}
      <Busquedas lista={p.busquedas} />
      {p.descartados?.length > 0 && (
        <details className="text-sm"><summary className="cursor-pointer font-bold">Descartado por el sistema ({p.descartados.length})</summary>
          <ul className="mt-2 flex flex-col gap-2">{p.descartados.map((d, i) => <li key={i} className="border-l-2 border-[var(--aula-border-strong)] pl-3"><p className="font-semibold">{d.motivo}</p>{d.propuesto && <p className="mt-0.5 break-words text-[var(--aula-muted)]">{legible(d.propuesto, numeros).slice(0, 400)}</p>}</li>)}</ul>
        </details>
      )}
      {error && <Alert tone="danger">{error}</Alert>}
      {decide && p.cambios.length > 0 && (
        <div className="ia-pie">
          <Button size="sm" loading={ocupado === 'aplicar'} disabled={!elegidos.size || Boolean(ocupado)} onClick={() => enviar([...elegidos])}>{!elegidos.size ? 'Aplicar los marcados' : elegidos.size === 1 ? 'Aplicar 1 cambio' : `Aplicar ${elegidos.size} cambios`}</Button>
          <Button size="sm" variant="secondary" disabled={Boolean(ocupado)} loading={ocupado === 'rechazar'} onClick={() => setRechazar(true)}>Rechazar todo</Button>
        </div>
      )}
      {abierta && !decide && !soloLectura && <p className="text-sm text-[var(--aula-muted)]">Tu rol puede ver esta propuesta, no aplicarla.</p>}
      <ConfirmDialog open={rechazar} onClose={() => setRechazar(false)} title="¿Rechazar toda la propuesta?" description="El borrador queda como está. La propuesta se conserva en el historial del trabajo." confirmLabel="Rechazar" onConfirm={() => enviar([])} />
    </div>
  );
}

/** Con su propia carga. */
export default function Propuesta({ id, envolver, onResuelto, ...resto }) {
  const { data, error, reload } = useStudioGet(`/ia/items/${id}`);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return <LoadingBlock rows={4} label="Abriendo la propuesta" />;
  const vista = <VistaPropuesta item={data} onRecargar={reload} onResuelto={async (r) => { await onResuelto?.(r); reload(); }} {...resto} />;
  return envolver ? envolver(data, vista) : vista;
}
