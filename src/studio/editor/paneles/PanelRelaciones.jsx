/**
 * Con qué otras páginas se relaciona. Se muestran en la página pública al
 * publicar. `onCambio` avisa que guardar pudo devolver el contenido a borrador.
 */
import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { useAsync, useDebounced } from '../../../aula/hooks';
import { Button, IconButton } from '../../../aula/ui/Button';
import { errorsFrom, Select, TextInput } from '../../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock } from '../../../aula/ui/States';
import { useToast } from '../../../aula/ui/Toast';
import { put, useStudioGet } from '../../api';
import { useStudio } from '../../contexto';
import { cursosPublicos, usePaginas } from '../../seo/paginas';

const DE_PAGINA = { articulo: 'articulo', monografia: 'medicamento', guia: 'guia', caso_clinico: 'caso_clinico', comunidad: 'comunidad', herramienta: 'herramienta' };
/** Qué relación le corresponde a cada página del catálogo. */
export const relacionDe = (p) => (p.esGrupo ? 'grupo_terapeutico' : p.tipo === 'contigo' && /^\/enfermedades\//.test(p.ruta) ? 'patologia' : p.tipo === 'contigo' && /^\/medicamentos\//.test(p.ruta) ? 'medicamento' : DE_PAGINA[p.tipo]);
const normal = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const mover = (l, a, b) => { const n = [...l]; const [x] = n.splice(a, 1); n.splice(b, 0, x); return n; };

export default function PanelRelaciones({ contenido, soloLectura = false, onCambio }) {
  const toast = useToast();
  const { estados } = useStudio();
  const { data, error, reload } = useStudioGet(`/seo/relaciones/${contenido.id}`);
  const paginas = usePaginas();
  const cursos = useAsync(cursosPublicos, []);
  const [lista, setLista] = useState(null);
  const [q, setQ] = useState('');
  const buscar = useDebounced(q, 200);
  const [mano, setMano] = useState(null);
  const [fallo, setFallo] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { if (data) setLista(data.relaciones); }, [data]);

  const candidatas = useMemo(() => {
    const p = normal(buscar).split(/\s+/).filter(Boolean);
    if (!p.length || !lista) return [];
    const todas = [...(paginas.data || []).filter((x) => x.origen === 'sitio' || x.publicado).map((x) => ({ relacion: relacionDe(x), etiqueta: x.nombre || x.titulo, destino: x.ruta })), ...(cursos.data || []).map((c) => ({ relacion: 'curso', ...c }))].filter((x) => x.relacion && x.destino !== contenido.ruta && !lista.some((y) => y.destino === x.destino));
    const nota = (x) => (normal(x.etiqueta).startsWith(p[0]) ? 0 : 1);
    return todas.filter((x) => p.every((w) => normal(x.etiqueta).includes(w))).sort((a, b) => nota(a) - nota(b) || a.etiqueta.length - b.etiqueta.length).slice(0, 10);
  }, [buscar, paginas.data, cursos.data, lista, contenido.ruta]);

  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!lista) return <LoadingBlock rows={3} label="Cargando las relaciones" />;
  const { tipos, desde } = data;
  const cambio = JSON.stringify(lista) !== JSON.stringify(data.relaciones);
  const agregar = (x) => { setLista((l) => [...l, x]); setQ(''); };
  const guardar = async () => {
    setOcupado(true); setFallo(null);
    try {
      const r = await put(`/seo/relaciones/${contenido.id}`, { relaciones: lista });
      toast.success(r.estado !== contenido.estado ? `Relaciones guardadas. El contenido volvió a «${estados[r.estado]}» y hay que aprobarlo de nuevo.` : 'Relaciones guardadas. Se verán en la página al publicar.');
      reload(); onCambio?.();
    } catch (e) { setFallo(e); }
    setOcupado(false);
  };
  const { fields } = errorsFrom(mano?.error, ['etiqueta', 'destino']);
  const deMano = (e) => {
    e.preventDefault();
    const destino = mano.destino.trim().replace(/^https:\/\/(www\.)?edvanta\.co(?=\/)/i, '');
    if (!mano.etiqueta.trim()) setMano({ ...mano, error: { field: 'etiqueta', message: 'Escribe el nombre que se verá.' } });
    else if (!/^\/(?!\/)[^\s<>"'\\]*$/.test(destino)) setMano({ ...mano, error: { field: 'destino', message: 'Escribe una página de Edvanta que empiece por «/».' } });
    else { agregar({ relacion: mano.relacion, etiqueta: mano.etiqueta.trim(), destino }); setMano(null); }
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--aula-muted)]">Se muestran en la página como lecturas relacionadas.</p>
      {['aprobado', 'programado', 'publicado', 'requiere_actualizacion'].includes(contenido.estado) && !soloLectura && <Alert tone="info">Al guardar un cambio aquí, el contenido vuelve a borrador. Lo publicado sigue igual hasta que publiques de nuevo.</Alert>}
      {!lista.length && <p className="text-sm">Todavía no tiene relaciones.</p>}
      <ul className="flex flex-col">
        {lista.map((r, i) => (
          <li key={`${r.relacion}${r.destino}`} className="flex items-start gap-2 border-b border-[var(--aula-border)] py-2 last:border-0">
            <div className="min-w-0 flex-1"><p className="text-xs text-[var(--aula-muted)]">{tipos[r.relacion]}</p><p className="text-sm font-semibold leading-snug">{r.etiqueta}</p><a href={r.destino} target="_blank" rel="noopener" className="break-all text-xs text-[var(--aula-muted)] hover:underline">{r.destino}</a></div>
            {!soloLectura && <span className="flex shrink-0"><IconButton size="sm" icon={ArrowUp} label={`Subir ${r.etiqueta}`} disabled={i === 0} onClick={() => setLista((l) => mover(l, i, i - 1))} /><IconButton size="sm" icon={ArrowDown} label={`Bajar ${r.etiqueta}`} disabled={i === lista.length - 1} onClick={() => setLista((l) => mover(l, i, i + 1))} /><IconButton size="sm" icon={Trash2} label={`Quitar ${r.etiqueta}`} onClick={() => setLista((l) => l.filter((_, k) => k !== i))} /></span>}
          </li>
        ))}
      </ul>
      {!soloLectura && lista.length < 60 && (
        <div>
          <TextInput label="Agregar una página" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nombre del medicamento, artículo, curso…" hint={paginas.loading && !paginas.data ? 'Cargando las páginas del sitio…' : null} error={paginas.error ? 'No se pudo leer la lista de páginas. Puedes escribir la dirección.' : null} />
          {buscar.trim() && paginas.data && (
            candidatas.length ? <ul className="mt-1.5 rounded-xl border border-[var(--aula-border)] bg-white">{candidatas.map((x) => <li key={x.destino} className="border-b border-[var(--aula-border)] last:border-0"><button type="button" onClick={() => agregar(x)} className="block w-full px-3 py-2 text-left text-sm hover:bg-[var(--studio-suave)]"><span className="block font-semibold leading-snug">{x.etiqueta}</span><span className="text-xs text-[var(--aula-muted)]">{tipos[x.relacion]}</span></button></li>)}</ul>
              : <p role="status" className="mt-1.5 text-sm text-[var(--aula-muted)]">Ninguna página coincide.</p>
          )}
          {mano ? (
            <form onSubmit={deMano} noValidate className="mt-3 flex flex-col gap-3 rounded-xl border border-[var(--aula-border)] p-3">
              <Select label="Qué es" value={mano.relacion} onChange={(e) => setMano({ ...mano, relacion: e.target.value })} options={Object.entries(tipos).map(([value, label]) => ({ value, label }))} />
              <TextInput label="Nombre" maxLength={200} value={mano.etiqueta} error={fields.etiqueta} onChange={(e) => setMano({ ...mano, etiqueta: e.target.value })} />
              <TextInput label="Dirección" maxLength={300} placeholder="/cursos/…" value={mano.destino} error={fields.destino} onChange={(e) => setMano({ ...mano, destino: e.target.value })} />
              <div className="flex gap-2"><Button type="submit" size="sm">Agregar</Button><Button size="sm" variant="ghost" onClick={() => setMano(null)}>Cancelar</Button></div>
            </form>
          ) : <Button size="sm" variant="ghost" icon={Plus} className="mt-1" onClick={() => setMano({ relacion: 'curso', etiqueta: '', destino: '' })}>Escribir la dirección</Button>}
        </div>
      )}
      {fallo && <Alert tone="danger">{fallo.message}</Alert>}
      {cambio && <div className="flex gap-2"><Button size="sm" loading={ocupado} onClick={guardar}>Guardar las relaciones</Button><Button size="sm" variant="ghost" disabled={ocupado} onClick={() => setLista(data.relaciones)}>Deshacer</Button></div>}
      {desde.length > 0 && <section className="border-t border-[var(--aula-border)] pt-4"><h2 className="text-sm font-bold">La enlazan</h2><ul className="mt-1.5 flex flex-col gap-1.5 text-sm">{desde.map((d) => <li key={d.destino}><a href={d.destino} target="_blank" rel="noopener" className="hover:underline">{d.etiqueta}</a> <span className="text-xs text-[var(--aula-muted)]">{tipos[d.relacion]}</span></li>)}</ul></section>}
    </div>
  );
}
