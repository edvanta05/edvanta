/** Sobre qué trabaja el agente. Devuelve el alcance listo, o null si falta elegir algo. */
import { useEffect, useMemo, useState } from 'react';
import { useDebounced } from '../../aula/hooks';
import { Select, TextInput } from '../../aula/ui/Form';
import { ErrorState } from '../../aula/ui/States';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';

const SIN_ESCUELA = '(sin escuela)';
const CLASES = [
  ['contenido', 'Un contenido abierto en Studio'], ['clase', 'Una clase'], ['unidad', 'Una unidad'], ['cursos', 'Todas las clases de uno o varios cursos'], ['escuela', 'Una escuela completa'], ['monografias', 'Todas las monografías abiertas en Studio'],
  ['articulos', 'Artículos por categoría'], ['sin_fuentes', 'Contenidos con referencias incompletas'], ['pendientes', 'Contenidos pendientes de revisión'], ['enlaces_rotos', 'Contenidos con enlaces rotos'], ['desactualizados', 'Contenidos posiblemente desactualizados'],
];
const AYUDA = {
  sin_fuentes: 'No citan ninguna fuente, o citan alguna sin verificar.', enlaces_rotos: 'Según la última comprobación de enlaces.', desactualizados: 'Pasó su fecha de revisión, están marcados para actualizar o nadie los toca hace un año.',
  monografias: 'Las del sitio que aún no se han abierto en Studio no entran.', cursos: 'Incluye las clases que nadie ha abierto en Studio.', escuela: 'Incluye las clases que nadie ha abierto en Studio.', unidad: 'Incluye las clases que nadie ha abierto en Studio.',
};

function UnContenido({ onAlcance }) {
  const { tipos } = useStudio();
  const [q, setQ] = useState('');
  const buscado = useDebounced(q, 300);
  const { data, error, reload } = useStudioGet(`/contenidos?q=${encodeURIComponent(buscado)}&pageSize=8`);
  const [id, setId] = useState(null);
  const nombre = (t) => tipos?.[t]?.nombre || tipos?.[t] || t;
  useEffect(() => { onAlcance(id ? { clase: 'contenido', contenidoId: id } : null); }, [id, onAlcance]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <div>
      <TextInput label="Buscar" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Título" />
      <ul className="mt-2 max-h-60 overflow-y-auto" role="radiogroup" aria-label="Contenido">
        {(data?.items || []).map((c) => <li key={c.id}><label className="flex cursor-pointer items-start gap-2.5 border-b border-[var(--aula-border)] py-2 text-sm"><input type="radio" name="contenido" className="mt-0.5 h-4 w-4 accent-[var(--studio-morado,#5E51A8)]" checked={id === c.id} onChange={() => setId(c.id)} /><span className="min-w-0 break-words">{c.titulo}<span className="ml-2 text-xs text-[var(--aula-muted)]">{typeof nombre(c.tipo) === 'string' ? nombre(c.tipo) : c.tipo}</span></span></label></li>)}
      </ul>
      {data && !data.items.length && <p className="mt-2 text-sm text-[var(--aula-muted)]">Nada con ese título. Si aún no se ha abierto en Studio, ábrelo primero desde su sección.</p>}
    </div>
  );
}

function DeCurso({ que, cursos, onAlcance }) {
  const [curso, setCurso] = useState('');
  const [valor, setValor] = useState('');
  const { data, error } = useStudioGet(curso ? `/cursos/${curso}` : null);
  useEffect(() => { onAlcance(!valor ? null : que === 'unidad' ? { clase: 'unidad', moduleId: Number(valor) } : { clase: 'contenido', lessonId: Number(valor) }); }, [valor, que, onAlcance]);
  const opciones = que === 'unidad' ? (data?.unidades || []).map((u) => ({ value: u.id, label: `${u.titulo} (${u.clases.length})` })) : (data?.unidades || []).flatMap((u) => u.clases.map((l) => ({ value: l.id, label: l.titulo })));
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Select label="Curso" value={curso} placeholder="Elige el curso" options={cursos.map((c) => ({ value: c.id, label: c.titulo }))} onChange={(e) => { setCurso(e.target.value); setValor(''); }} />
      <Select label={que === 'unidad' ? 'Unidad' : 'Clase'} value={valor} placeholder={curso && !data && !error ? 'Cargando…' : 'Elige'} disabled={!curso || !data} error={error?.message} options={opciones} onChange={(e) => setValor(e.target.value)} />
    </div>
  );
}

function VariosCursos({ cursos, onAlcance }) {
  const [q, setQ] = useState('');
  const [ids, setIds] = useState([]);
  useEffect(() => { onAlcance(ids.length ? { clase: 'cursos', courseIds: ids } : null); }, [ids, onAlcance]);
  const plano = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const visibles = cursos.filter((c) => plano(c.titulo).includes(plano(q)));
  return (
    <div>
      <TextInput label="Filtrar cursos" value={q} onChange={(e) => setQ(e.target.value)} hint={ids.length ? `${ids.length} ${ids.length === 1 ? 'curso elegido' : 'cursos elegidos'}` : undefined} />
      <ul className="mt-2 max-h-64 overflow-y-auto">
        {visibles.slice(0, 200).map((c) => <li key={c.id}><label className="flex cursor-pointer items-start gap-2.5 border-b border-[var(--aula-border)] py-2 text-sm"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--studio-morado,#5E51A8)]" checked={ids.includes(c.id)} onChange={(e) => setIds((l) => (e.target.checked ? [...l, c.id] : l.filter((x) => x !== c.id)))} /><span className="min-w-0 break-words">{c.titulo}<span className="ml-2 whitespace-nowrap text-xs text-[var(--aula-muted)]">{c.clases} clases</span></span></label></li>)}
      </ul>
    </div>
  );
}

export default function ElegirAlcance({ agente, categorias, onAlcance }) {
  const { puede, cursos: asignados } = useStudio();
  const masivo = puede('ia.masivo');
  const [clase, setClase] = useState('');
  const [valor, setValor] = useState('');
  const { data, error, reload } = useStudioGet('/cursos');
  const cursos = useMemo(() => data?.cursos || [], [data]);
  const escuelas = useMemo(() => { const m = new Map(); cursos.forEach((c) => { const e = c.escuela?.trim(); if (e) m.set(c.escuela, (m.get(c.escuela) || 0) + c.clases); }); return [...m].sort((a, b) => a[0].localeCompare(b[0], 'es')); }, [cursos]);
  const f = agente.formatos;
  const opciones = CLASES.filter(([k]) => {
    if (!['contenido', 'clase'].includes(k) && !masivo) return false;
    if (['clase', 'unidad', 'cursos', 'escuela'].includes(k)) return f.includes('clase');
    if (k === 'monografias') return f.includes('monografia') && !asignados;
    if (k === 'articulos') return f.includes('documento') && !asignados;
    return true;
  });
  useEffect(() => { setValor(''); onAlcance(['monografias', 'articulos', 'sin_fuentes', 'pendientes', 'enlaces_rotos', 'desactualizados'].includes(clase) ? { clase } : null); }, [clase, onAlcance]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <div className="flex flex-col gap-4">
      <Select label="Sobre qué trabaja" value={clase} placeholder="Elige el alcance" options={opciones.map(([value, label]) => ({ value, label }))} onChange={(e) => setClase(e.target.value)} hint={AYUDA[clase]} />
      {clase === 'contenido' && <UnContenido onAlcance={onAlcance} />}
      {['clase', 'unidad'].includes(clase) && <DeCurso key={clase} que={clase} cursos={cursos} onAlcance={onAlcance} />}
      {clase === 'cursos' && <VariosCursos cursos={cursos} onAlcance={onAlcance} />}
      {clase === 'escuela' && <Select label="Escuela" value={valor} placeholder="Elige la escuela" options={escuelas.filter(([e]) => e !== SIN_ESCUELA).map(([e, n]) => ({ value: e, label: `${e} (${n} clases)` }))} onChange={(e) => { setValor(e.target.value); onAlcance(e.target.value ? { clase, escuela: e.target.value } : null); }} />}
      {clase === 'articulos' && <Select label="Categoría" value={valor} placeholder="Todas" options={categorias.map((c) => ({ value: c.nombre, label: `${c.nombre} (${c.n})` }))} onChange={(e) => { setValor(e.target.value); onAlcance(e.target.value ? { clase, categoria: e.target.value } : { clase }); }} />}
    </div>
  );
}
