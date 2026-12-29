/** Todas las clases: qué falta en cada una y abrirla en el editor. */
import { Link } from 'react-router-dom';
import { PageHeader } from '../../aula/ui/Page';
import { Button } from '../../aula/ui/Button';
import { fmtDate } from '../../aula/labels';
import Estado from '../componentes/Estado';
import { useAbrirClase } from '../componentes/abrirClase';
import { Filtros, Tabla, tiempo, useCursos, useEscuelas, useLista } from '../componentes/formacion';
import { useStudio } from '../contexto';

export default function Clases() {
  const lista = useLista('/clases');
  const { estados, puede } = useStudio();
  const { abrir, abriendo } = useAbrirClase();
  const cursos = useCursos();
  const columnas = [
    { key: 'titulo', header: 'Clase', render: (c) => <span className="block min-w-[15rem]"><button type="button" className="text-left font-semibold hover:text-[var(--studio-morado)] hover:underline" onClick={() => abrir(c)}>{c.titulo}</button><span className="block text-xs text-[var(--aula-muted)]">{c.unidad}</span></span> },
    { key: 'curso', header: 'Curso', render: (c) => <span className="block min-w-[12rem]"><Link to={`/studio/cursos/${c.cursoId}`} className="hover:text-[var(--studio-morado)] hover:underline">{c.curso}</Link><span className="block text-xs text-[var(--aula-muted)]">{c.escuela || 'Sin escuela'}</span></span> },
    { key: 'estado', header: 'Estado', render: (c) => (c.estado ? <Estado estado={c.estado} /> : <span className="whitespace-nowrap text-xs text-[var(--aula-muted)]">Sin abrir en Studio</span>) },
    { key: 'conFuentes', header: 'Fuentes', render: (c) => (c.conFuentes ? 'Sí' : <span className="whitespace-nowrap font-semibold text-[var(--aula-warning)]">Sin fuentes</span>) },
    { key: 'minutos', header: 'Duración', align: 'right', render: (c) => <span className="whitespace-nowrap">{tiempo(c.minutos)}</span> },
    { key: 'actualizadaEn', header: 'Último cambio', render: (c) => <span className="whitespace-nowrap">{fmtDate(c.actualizadaEn)}</span> },
    { key: 'abrir', header: <span className="sr-only">Abrir</span>, align: 'right', render: (c) => <Button size="sm" variant="secondary" loading={abriendo === c.id} onClick={() => abrir(c)}>{puede('contenido.editar') ? 'Editar' : 'Abrir'}</Button> },
  ];
  return (
    <>
      <PageHeader title="Clases" description="Editar una clase aquí no cambia lo que ven los estudiantes hasta que se publica." />
      <Filtros lista={lista} buscar="Buscar una clase" filtros={[
        { clave: 'escuela', etiqueta: 'Escuela', opciones: useEscuelas(), todos: 'Todas' },
        { clave: 'curso', etiqueta: 'Curso', opciones: cursos.map((c) => ({ value: c.id, label: c.titulo })) },
        { clave: 'estado', etiqueta: 'Estado', opciones: [{ value: 'sin_abrir', label: 'Sin abrir en Studio' }, ...Object.entries(estados).filter(([k]) => k !== 'archivado').map(([value, label]) => ({ value, label }))] },
        { clave: 'fuentes', etiqueta: 'Fuentes', opciones: [{ value: 'sin', label: 'Sin fuentes' }], todos: 'Todas' }]} />
      <Tabla lista={lista} titulo="Clases" columnas={columnas} />
    </>
  );
}
