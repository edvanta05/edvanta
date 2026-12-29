/** Buscar en PubMed, Europe PMC, Crossref y ClinicalTrials.gov, e importar los datos desde la base. */
import { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { Select, TextInput } from '../../aula/ui/Form';
import { Alert, LoadingBlock } from '../../aula/ui/States';
import { get, post } from '../api';
import { EnlaceFuente, FUENTES } from './piezas';

export const nombreDeFuente = (f) => FUENTES.find((x) => x.value === f)?.label || f;

/** Un resultado de fuera, con su botón para traerlo a la biblioteca. */
export function Candidato({ r, accion = 'Importar', yaEsta = 'Ya está en la biblioteca', onLista, puedeImportar = true }) {
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);
  const [ref, setRef] = useState(null);
  const traer = async () => {
    setOcupado(true); setError(null);
    try { const x = await post('/referencias/importar', { fuente: r.fuente, id: r.id }); setRef(x); onLista?.(x); } catch (e) { setError(e.message); } finally { setOcupado(false); }
  };
  const lista = ref || r.enBiblioteca;
  return (
    <li className="border-b border-[var(--aula-border)] py-3 last:border-0">
      <p className="break-words text-sm leading-relaxed">{r.cita}</p>
      {r.retractada && <p className="mt-1 text-xs font-bold text-[var(--aula-danger)]">Retractada. No la uses como fuente.</p>}
      {(r.avisos || []).map((a) => <p key={a} className="mt-1 text-xs font-semibold text-[var(--aula-warning)]">{a}</p>)}
      <div className="mt-2 flex flex-wrap items-center gap-3">
        {puedeImportar && !(lista && accion === 'Importar') && <Button size="sm" variant="secondary" loading={ocupado} onClick={traer}>{accion}</Button>}
        <EnlaceFuente url={r.url}>Ver en {nombreDeFuente(r.fuente)}</EnlaceFuente>
        {lista && <span className="text-xs text-[var(--aula-muted)]">{yaEsta}</span>}
        {r.accesoAbierto && <span className="text-xs text-[var(--aula-muted)]">Acceso abierto</span>}
      </div>
      {r.resumen && <details className="mt-2 text-sm"><summary className="cursor-pointer text-xs font-bold text-[var(--aula-muted)]">Resumen</summary><p className="mt-1 whitespace-pre-line leading-relaxed text-[var(--aula-muted)]">{r.resumen}</p></details>}
      {error && <p role="alert" className="mt-2 text-xs font-semibold text-[var(--aula-danger)]">{error}</p>}
    </li>
  );
}

export default function BuscarEnBases({ accion, onLista }) {
  const [fuente, setFuente] = useState('pubmed');
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState({ resultados: null, error: null, cargando: false });
  const turno = useRef(0);
  const buscar = async (e) => {
    e.preventDefault(); e.stopPropagation();
    if (q.trim().length < 2) return;
    turno.current += 1; const mio = turno.current;
    setEstado({ resultados: null, error: null, cargando: true });
    try { const r = await get(`/referencias/buscar?fuente=${fuente}&q=${encodeURIComponent(q.trim())}`); if (mio === turno.current) setEstado({ resultados: r.resultados, error: null, cargando: false }); } catch (err) { if (mio === turno.current) setEstado({ resultados: null, error: err.message, cargando: false }); }
  };
  return (
    <div>
      <form onSubmit={buscar} className="grid items-end gap-3 sm:grid-cols-[12rem_minmax(0,1fr)_auto]">
        <Select label="Base" value={fuente} options={FUENTES} onChange={(e) => setFuente(e.target.value)} />
        <TextInput label="Buscar" value={q} maxLength={300} onChange={(e) => setQ(e.target.value)} placeholder={fuente === 'clinicaltrials' ? 'Tema o NCT01234567' : 'Palabras en inglés, DOI o PMID'} />
        <Button type="submit" icon={Search} loading={estado.cargando} disabled={q.trim().length < 2}>Buscar</Button>
      </form>
      <div className="mt-4" aria-live="polite">
        {estado.cargando && <LoadingBlock rows={3} label="Consultando la base" />}
        {estado.error && <Alert tone="warning">{estado.error}</Alert>}
        {estado.resultados?.length === 0 && <p className="text-sm text-[var(--aula-muted)]">{nombreDeFuente(fuente)} no devolvió resultados. Prueba con menos palabras o en inglés.</p>}
        {estado.resultados?.length > 0 && <ul>{estado.resultados.map((r) => <Candidato key={`${r.fuente}${r.id}`} r={r} accion={accion} onLista={onLista} />)}</ul>}
      </div>
    </div>
  );
}
