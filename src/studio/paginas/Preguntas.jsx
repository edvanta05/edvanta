/** Banco de preguntas: buscarlas, clasificarlas y editarlas. Se usan en las evaluaciones de su curso. */
import { useState } from 'react';
import { Archive, Copy, Eye, Pencil, Plus, Tags } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { ActionMenu } from '../../aula/ui/Menu';
import { PageHeader } from '../../aula/ui/Page';
import { useToast } from '../../aula/ui/Toast';
import { del, post } from '../api';
import { useStudio } from '../contexto';
import { Filtros, Tabla, useCursos, useEscuelas, useLista } from '../componentes/formacion';
import DialogoClasificar from '../evaluacion/Clasificacion';
import { BLOOM, DIFICULTAD, nombreDe, useAbierto } from '../evaluacion/comunes';
import EditorDePregunta, { TIPOS } from '../evaluacion/EditorDePregunta';
import { VentanaProbar } from '../evaluacion/ProbarPregunta';

function Lista({ abrir }) {
  const lista = useLista('/preguntas');
  const { puede } = useStudio();
  const toast = useToast();
  const cursos = useCursos();
  const [dialogo, setDialogo] = useState(null); // { que, id, enunciado }
  const edita = puede('preguntas.editar');
  const cerrar = () => setDialogo(null);
  const duplicar = async (p) => { try { const r = await post(`/preguntas/${p.id}/duplicar`); toast.success('Pregunta duplicada.'); abrir({ pregunta: r.id }); } catch (e) { toast.error(e.message); } };
  const columnas = [
    { key: 'enunciado', header: 'Pregunta', render: (p) => <span className="block min-w-[16rem] max-w-xl"><button type="button" className="line-clamp-2 text-left font-semibold hover:text-[var(--studio-morado)] hover:underline" onClick={() => abrir({ pregunta: p.id })}>{p.enunciado || 'Sin enunciado'}</button><span className="mt-0.5 block text-xs text-[var(--aula-muted)]">{p.curso}</span></span> },
    { key: 'tipo', header: 'Tipo', render: (p) => <span className="whitespace-nowrap">{nombreDe(TIPOS, p.tipo)}</span> },
    { key: 'clasificacion', header: 'Clasificación', render: (p) => (p.dificultad || p.bloom || p.tema ? <span className="block min-w-[9rem]">{[nombreDe(DIFICULTAD, p.dificultad), nombreDe(BLOOM, p.bloom)].filter(Boolean).join(', ')}{p.tema && <span className="line-clamp-2 block max-w-[14rem] text-xs text-[var(--aula-muted)]">{p.tema}</span>}</span> : <span className="text-[var(--aula-muted)]">Sin clasificar</span>) },
    { key: 'referencias', header: 'Fuentes', align: 'right', render: (p) => p.referencias || (p.fuente ? <span title={p.fuente}>Anotada</span> : '—') },
    { key: 'usos', header: 'Usos', align: 'right', render: (p) => p.usos },
    { key: 'acciones', header: <span className="sr-only">Acciones</span>, align: 'right', render: (p) => <ActionMenu flotante size="sm" label="Acciones de la pregunta" items={[
      { label: edita ? 'Editar' : 'Abrir', icon: Pencil, onSelect: () => abrir({ pregunta: p.id }) },
      { label: 'Vista previa', icon: Eye, onSelect: () => setDialogo({ que: 'ver', id: p.id }) },
      ...(edita ? [{ label: 'Clasificar', icon: Tags, onSelect: () => setDialogo({ que: 'clasificar', id: p.id }) }, { label: 'Duplicar', icon: Copy, onSelect: () => duplicar(p) }, 'separator',
        { label: 'Archivar', icon: Archive, disabled: p.usos > 0, hint: p.usos > 0 ? 'Está en una evaluación. Quítala de allí primero.' : undefined, onSelect: () => setDialogo({ que: 'archivar', id: p.id, enunciado: p.enunciado }) }] : [])]} /> },
  ];
  return (
    <>
      <PageHeader title="Banco de preguntas" description="Cada pregunta pertenece a un curso y se puede usar en varias de sus evaluaciones." actions={edita && <Button icon={Plus} onClick={() => abrir({ pregunta: 'nueva' })}>Nueva pregunta</Button>} />
      <Filtros lista={lista} buscar="Buscar por enunciado, tema…" filtros={[
        { clave: 'tipo', etiqueta: 'Tipo', opciones: TIPOS },
        { clave: 'curso', etiqueta: 'Curso', opciones: cursos.map((c) => ({ value: c.id, label: c.titulo })) },
        { clave: 'escuela', etiqueta: 'Escuela', opciones: useEscuelas(), todos: 'Todas' },
        { clave: 'dificultad', etiqueta: 'Dificultad', opciones: DIFICULTAD, todos: 'Todas' },
        { clave: 'bloom', etiqueta: 'Bloom', opciones: BLOOM },
        { clave: 'uso', etiqueta: 'Uso', opciones: [{ value: 'con', label: 'En una evaluación' }, { value: 'sin', label: 'Sin usar' }] },
        { clave: 'referencias', etiqueta: 'Fuentes', opciones: [{ value: 'sin', label: 'Sin fuentes' }], todos: 'Todas' }]} />
      <Tabla lista={lista} titulo="Preguntas" columnas={columnas} />
      {dialogo?.que === 'ver' && <VentanaProbar id={dialogo.id} onCerrar={cerrar} />}
      {dialogo?.que === 'clasificar' && <DialogoClasificar id={dialogo.id} onCerrar={cerrar} onListo={() => { cerrar(); lista.reload(); }} />}
      <ConfirmDialog open={dialogo?.que === 'archivar'} onClose={cerrar} title="Archivar la pregunta" description={`«${dialogo?.enunciado || ''}» sale del banco. Los intentos ya enviados conservan su copia.`} confirmLabel="Archivar" tone="danger" onConfirm={async () => { await del(`/preguntas/${dialogo.id}`); toast.success('Pregunta archivada.'); cerrar(); lista.reload(); }} />
    </>
  );
}

export default function Preguntas() {
  const { de, abrir } = useAbierto('pregunta');
  const id = de('pregunta');
  if (!id) return <Lista abrir={abrir} />;
  return <EditorDePregunta key={id} id={id} cursoInicial={de('curso') || ''} onVolver={() => abrir()} onCreada={(r) => abrir({ pregunta: r.id }, { reemplazar: true })} />;
}
