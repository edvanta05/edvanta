/** Ficha completa: verificarla, corregirla, comprobar su enlace, ver dónde se usa y archivarla. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fmtDateTime } from '../../aula/labels';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { TextArea } from '../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { post, useStudioGet } from '../api';
import Estado from '../componentes/Estado';
import { useStudio } from '../contexto';
import FormularioReferencia from './FormularioReferencia';
import { EstadoRef, FichaRef } from './piezas';

const TONO = { coincide: 'success', no_coincide: 'warning', no_encontrada: 'danger', retractada: 'danger', sin_datos: 'warning' };
const ENLACE = { bien: 'El enlace abre', roto: 'El enlace no abre', no_comprobable: 'El sitio no deja comprobar el enlace desde aquí. Ábrelo tú' };
const NOMBRE = { pubmed: 'PubMed', europepmc: 'Europe PMC', crossref: 'Crossref', clinicaltrials: 'ClinicalTrials.gov' };

function Constancia({ r }) {
  const v = r.verificacion;
  if (!v?.en && !v?.enlace) return <p className="text-sm text-[var(--aula-muted)]">Nadie la ha verificado todavía.</p>;
  return (
    <div className="flex flex-col gap-1 text-sm leading-relaxed">
      {v.en && <p>{v.metodo === 'persona' || v.nota ? `La declaró verificada ${r.verificadaPor || 'una persona del equipo'}` : `Contrastada con ${NOMBRE[v.fuente] || v.fuente}${v.id ? ` (${v.id})` : ''}`}. <span className="text-[var(--aula-muted)]">{fmtDateTime(v.en)}</span></p>}
      {v.nota && <p className="text-[var(--aula-muted)]">«{v.nota}»</p>}
      {(v.avisos || []).map((a) => <p key={a} className="font-semibold text-[var(--aula-warning)]">{a}</p>)}
      {v.enlace && <p className={v.enlace.estado === 'roto' ? 'font-semibold text-[var(--aula-danger)]' : 'text-[var(--aula-muted)]'}>{ENLACE[v.enlace.estado]}{v.enlace.codigo ? ` (${v.enlace.codigo})` : ''}.{v.enlace.titulo ? ` La página se titula «${v.enlace.titulo}».` : ''} {fmtDateTime(v.enlace.en)}</p>}
    </div>
  );
}

export default function DetalleReferencia({ id, onCerrar, onCambio, onAbrir }) {
  const { puede } = useStudio();
  const { data: r, error, reload, setData } = useStudioGet(`/referencias/${id}`);
  const [editar, setEditar] = useState(false);
  const [declarar, setDeclarar] = useState(false);
  const [nota, setNota] = useState('');
  const [ocupado, setOcupado] = useState(null);
  const [aviso, setAviso] = useState(null); // { tono, texto, resultado?, duplicadaDe? }
  const edita = puede('referencias.editar');
  const hacer = async (que, f) => {
    setOcupado(que); setAviso(null);
    try { const x = await f(); setData((a) => ({ ...a, ...(x.referencia || x) })); onCambio(); return x; } catch (e) { setAviso({ tono: 'danger', texto: e.message }); return null; } finally { setOcupado(null); }
  };
  const verificar = async (aceptar) => { const x = await hacer(aceptar ? 'aceptar' : 'verificar', () => post(`/referencias/${id}/verificar`, { aceptar })); if (x) setAviso({ tono: TONO[x.resultado], texto: x.mensaje, resultado: x.resultado, duplicadaDe: x.duplicadaDe }); };
  const total = r ? r.uso.contenidos.length + r.uso.otros + r.uso.preguntas : 0;
  return (
    <Modal open size="lg" onClose={onCerrar} title={editar ? 'Corregir la referencia' : 'Referencia'}>
      {error ? <ErrorState error={error} onRetry={reload} /> : !r ? <LoadingBlock rows={4} /> : editar ? (
        <FormularioReferencia inicial={r} onCancelar={() => setEditar(false)} onGuardada={(x) => { setData((a) => ({ ...a, ...x })); setEditar(false); setAviso({ tono: 'success', texto: x.estado !== r.estado ? 'Guardada. Cambiaron sus datos: vuelve a verificarla.' : 'Guardada.' }); onCambio(); }} />
      ) : (
        <div className="flex flex-col gap-5">
          <FichaRef refe={r}>{r.organismoOficial && <span>Dominio oficial: {r.organismoOficial}</span>}{r.archivada && <span className="font-bold">Archivada</span>}</FichaRef>
          {aviso && (
            <Alert tone={aviso.tono} action={aviso.resultado === 'no_coincide' && r.verificacion?.encontrado ? <Button size="sm" variant="secondary" loading={ocupado === 'aceptar'} onClick={() => verificar(true)}>Usar los datos de la base</Button> : aviso.duplicadaDe ? <Button size="sm" variant="secondary" onClick={() => onAbrir(aviso.duplicadaDe)}>Ver la otra ficha</Button> : undefined}>
              {aviso.texto}{aviso.duplicadaDe ? ' Hay otra ficha de la misma obra: únelas en «Repetidas».' : ''}
            </Alert>
          )}
          {edita && !r.fusionadaEn && (
            <div className="flex flex-wrap gap-2">
              {(r.doi || r.pmid || r.nct) && <Button size="sm" loading={ocupado === 'verificar'} onClick={() => verificar(false)}>Verificar en la base</Button>}
              {puede('referencias.verificar') && r.estado !== 'verificada' && r.estado !== 'retractada' && <Button size="sm" variant="secondary" onClick={() => setDeclarar(true)}>Declarar verificada</Button>}
              {r.url && <Button size="sm" variant="secondary" loading={ocupado === 'enlace'} onClick={() => hacer('enlace', () => post(`/referencias/${id}/enlace`))}>Comprobar el enlace</Button>}
              <Button size="sm" variant="secondary" onClick={() => { setAviso(null); setEditar(true); }}>Corregir</Button>
              <Button size="sm" variant="ghost" loading={ocupado === 'archivar'} disabled={!r.archivada && total > 0} title={!r.archivada && total > 0 ? 'Quita antes las citas que la usan' : undefined} onClick={() => hacer('archivar', () => post(`/referencias/${id}/archivar`, { archivar: !r.archivada }))}>{r.archivada ? 'Restaurar' : 'Archivar'}</Button>
            </div>
          )}
          {declarar && (
            <form className="flex flex-col gap-3 rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4" onSubmit={async (e) => { e.preventDefault(); if (await hacer('declarar', () => post(`/referencias/${id}/declarar`, { nota }))) { setDeclarar(false); setNota(''); } }}>
              <TextArea label="¿Qué comprobaste?" rows={2} value={nota} onChange={(e) => setNota(e.target.value)} hint="Queda registrado con tu nombre. Por ejemplo: abrí el PDF en la página de la entidad y coinciden título, número y fecha." />
              <div className="flex justify-end gap-2"><Button size="sm" variant="ghost" onClick={() => setDeclarar(false)}>Cancelar</Button><Button size="sm" type="submit" loading={ocupado === 'declarar'} disabled={nota.trim().length < 10}>Declarar verificada</Button></div>
            </form>
          )}
          <section><h3 className="mb-1 flex items-center gap-3 text-sm font-bold">Verificación <EstadoRef refe={r} /></h3><Constancia r={r} /></section>
          <section>
            <h3 className="mb-1 text-sm font-bold">Dónde se usa</h3>
            {!total && <p className="text-sm text-[var(--aula-muted)]">Ningún contenido de Studio la cita.</p>}
            <ul>{r.uso.contenidos.map((c) => <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--aula-border)] py-2 text-sm last:border-0"><Link to={`/studio/contenido/${c.id}`} className="min-w-0 break-words font-semibold hover:text-[var(--studio-morado)]">{c.titulo}</Link><Estado estado={c.estado} /></li>)}</ul>
            {(r.uso.otros > 0 || r.uso.preguntas > 0) && <p className="mt-1 text-sm text-[var(--aula-muted)]">{[r.uso.otros && `${r.uso.otros} en contenidos fuera de tus cursos`, r.uso.preguntas && `${r.uso.preguntas} en el banco de preguntas`].filter(Boolean).join(' y ').replace(/^./, (c) => c.toUpperCase())}.</p>}
          </section>
          {r.citaLibre && <section><h3 className="mb-1 text-sm font-bold">Como venía escrita</h3><p className="break-words text-sm text-[var(--aula-muted)]">{r.citaLibre}</p></section>}
          {r.notas && <section><h3 className="mb-1 text-sm font-bold">Notas internas</h3><p className="whitespace-pre-line text-sm">{r.notas}</p></section>}
          {r.resumen && <details><summary className="cursor-pointer text-sm font-bold">Resumen</summary><p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[var(--aula-muted)]">{r.resumen}</p></details>}
        </div>
      )}
    </Modal>
  );
}
