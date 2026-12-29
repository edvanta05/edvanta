/** Evaluaciones con preguntas del banco y actividades con rúbrica, de todos los cursos. */
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { PageHeader } from '../../aula/ui/Page';
import { Segmented } from '../../aula/ui/Tabs';
import { useToast } from '../../aula/ui/Toast';
import { get, put } from '../api';
import { useStudio } from '../contexto';
import { EnAula, Filtros, Tabla, useAdminDelAula, useCursos, useLista } from '../componentes/formacion';
import { conComa, useAbierto } from '../evaluacion/comunes';
import EditorDeActividad from '../evaluacion/EditorDeActividad';
import EditorDeEvaluacion from '../evaluacion/EditorDeEvaluacion';
import EditorDePregunta from '../evaluacion/EditorDePregunta';

function Lista({ abrir }) {
  const lista = useLista('/preguntas/evaluaciones', { clase: 'quiz' });
  const { puede } = useStudio();
  const cursos = useCursos();
  const quiz = lista.state.clase !== 'actividad';
  const columnas = [
    { key: 'titulo', header: quiz ? 'Evaluación' : 'Actividad', render: (e) => <span className="block min-w-[15rem]"><button type="button" onClick={() => abrir({ [e.clase]: e.id })} className="text-left font-semibold hover:text-[var(--studio-morado)] hover:underline">{e.titulo}</button><span className="block text-xs text-[var(--aula-muted)]">{e.unidad || 'Sin unidad'}</span></span> },
    { key: 'curso', header: 'Curso', render: (e) => <Link to={`/studio/cursos/${e.cursoId}`} className="block min-w-[12rem] hover:text-[var(--studio-morado)] hover:underline">{e.curso}</Link> },
    ...(quiz ? [{ key: 'preguntas', header: 'Preguntas', align: 'right', render: (e) => (e.preguntas ? e.preguntas : <span className="font-semibold text-[var(--aula-warning)]">0</span>) }, { key: 'intentos', header: 'Intentos', align: 'right', render: (e) => e.intentos }]
      : [{ key: 'criterios', header: 'Rúbrica', render: (e) => <span className="whitespace-nowrap">{e.criterios ? `${e.criterios} criterios` : 'Nota directa'}</span> }]),
    { key: 'peso', header: 'Peso', align: 'right', render: (e) => <span className="whitespace-nowrap">{e.peso ? `${conComa(e.peso)} %` : '—'}</span> },
    { key: 'estado', header: 'En el aula', render: (e) => <EnAula estado={e.estado} /> },
  ];
  return (
    <>
      <PageHeader title="Evaluaciones" description={quiz ? 'Se arman con el banco de preguntas de cada curso.' : 'Trabajos que un docente califica con una rúbrica.'} actions={puede('preguntas.editar') && <Button icon={Plus} onClick={() => abrir(quiz ? { quiz: 'nueva' } : { actividad: 'nueva' })}>{quiz ? 'Nueva evaluación' : 'Nueva actividad'}</Button>} />
      <div className="mb-5"><Segmented label="Qué ver" value={quiz ? 'quiz' : 'actividad'} onChange={(clase) => lista.update({ clase })} options={[{ value: 'quiz', label: 'Evaluaciones' }, { value: 'actividad', label: 'Actividades' }]} /></div>
      <Filtros lista={lista} buscar="Buscar por título o curso" filtros={[
        { clave: 'curso', etiqueta: 'Curso', opciones: cursos.map((c) => ({ value: c.id, label: c.titulo })) },
        { clave: 'estado', etiqueta: 'Estado', opciones: [{ value: 'borrador', label: 'Borrador' }, { value: 'publicado', label: 'Publicada' }, { value: 'archivado', label: 'Archivada' }] }]} />
      <Tabla lista={lista} titulo={quiz ? 'Evaluaciones' : 'Actividades'} columnas={columnas} />
    </>
  );
}

export default function Evaluaciones() {
  const { de, abrir } = useAbierto('quiz', 'actividad', 'pregunta');
  const admin = useAdminDelAula();
  const toast = useToast();
  const [quiz, actividad, pregunta] = [de('quiz'), de('actividad'), de('pregunta')];
  const comun = { cursoInicial: de('curso') || '', abrir, admin, onVolver: () => abrir(actividad ? { clase: 'actividad' } : {}) };
  /** Una pregunta creada desde la evaluación entra al final de ella. */
  const agregar = async (r) => {
    try {
      const e = await get(`/preguntas/evaluaciones/${quiz}`);
      await put(`/preguntas/evaluaciones/${quiz}`, { preguntas: [...e.preguntas.map((p) => ({ id: p.id, puntos: p.puntos })), { id: r.id, puntos: r.puntos }] });
      toast.success('Quedó al final de la evaluación.');
      abrir({ quiz });
    } catch (e) {
      toast.error(`La pregunta está en el banco, pero no entró en la evaluación. ${e.message}`);
      abrir({ quiz, pregunta: r.id }, { reemplazar: true });
    }
  };
  if (quiz && pregunta) {
    return (
      <EditorDePregunta key={pregunta} id={pregunta} cursoInicial={de('curso') || ''} volver="Volver a la evaluación" onVolver={() => abrir({ quiz })}
        onCreada={agregar} />
    );
  }
  if (quiz) return <EditorDeEvaluacion key={quiz} id={quiz} {...comun} />;
  if (actividad) return <EditorDeActividad key={actividad} id={actividad} {...comun} />;
  return <Lista abrir={abrir} />;
}
