/** Todas las unidades, con su curso. Se ordenan y se editan dentro del curso. */
import { Link } from 'react-router-dom';
import { PageHeader } from '../../aula/ui/Page';
import { EnAula, Filtros, Tabla, tiempo, useCursos, useEscuelas, useLista } from '../componentes/formacion';

const COLUMNAS = [
  { key: 'titulo', header: 'Unidad', render: (u) => <span className="block min-w-[14rem]"><span className="block font-semibold">{u.titulo}</span><span className="text-xs text-[var(--aula-muted)]">Unidad {u.posicion}</span></span> },
  { key: 'curso', header: 'Curso', render: (u) => <span className="block min-w-[12rem]">{u.curso}<span className="block text-xs text-[var(--aula-muted)]">{u.escuela || 'Sin escuela'}{u.tipo === 'empresa' ? ' · De empresa' : ''}</span></span> },
  { key: 'clases', header: 'Clases', align: 'right', render: (u) => (u.clases ? <Link className="font-semibold text-[var(--studio-morado)] hover:underline" to={`/studio/clases?curso=${u.cursoId}`}>{u.clases}</Link> : <span className="text-[var(--aula-warning)]">Vacía</span>) },
  { key: 'minutos', header: 'Duración', align: 'right', render: (u) => <span className="whitespace-nowrap">{tiempo(u.minutos)}</span> },
  { key: 'evaluaciones', header: 'Evaluaciones', align: 'right' },
  { key: 'estado', header: 'Curso en el aula', render: (u) => <EnAula estado={u.estado} /> },
];

export default function Unidades() {
  const lista = useLista('/unidades');
  const cursos = useCursos();
  return (
    <>
      <PageHeader title="Unidades y módulos" description="Abre una unidad para ordenar sus clases dentro del curso." />
      <Filtros lista={lista} buscar="Buscar una unidad" filtros={[
        { clave: 'escuela', etiqueta: 'Escuela', opciones: useEscuelas(), todos: 'Todas' },
        { clave: 'curso', etiqueta: 'Curso', opciones: cursos.map((c) => ({ value: c.id, label: c.titulo })) },
        { clave: 'vacias', etiqueta: 'Contenido', opciones: [{ value: 'si', label: 'Sin clases' }] }]} />
      <Tabla lista={lista} titulo="Unidades" columnas={COLUMNAS} rowHref={(u) => `/studio/cursos/${u.cursoId}#unidad-${u.id}`} />
    </>
  );
}
