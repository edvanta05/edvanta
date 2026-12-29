/** Qué exige hoy cada curso para dar el certificado, y dónde se cambia. */
import { Link } from 'react-router-dom';
import { PageHeader } from '../../aula/ui/Page';
import { EnAula, Filtros, pesos, Tabla, useAdminDelAula, useEscuelas, useLista } from '../componentes/formacion';

const cuantas = (n, uno, varios) => (n ? `${n} ${n === 1 ? uno : varios}` : null);

export default function Certificaciones() {
  const lista = useLista('/certificaciones');
  const admin = useAdminDelAula();
  const columnas = [
    { key: 'titulo', header: 'Curso', render: (c) => <span className="block min-w-[14rem]"><span className="block font-semibold">{c.titulo}</span><span className="text-xs text-[var(--aula-muted)]">{c.escuela || 'Sin escuela'}{c.tipo === 'empresa' ? ' · De empresa' : ''}</span> <EnAula estado={c.estado} /></span> },
    { key: 'pide', header: 'Para certificarse', render: (c) => (
      <span className="block min-w-[14rem]">
        {['clases', 'evaluaciones', 'actividades', 'foros'].some((k) => c[k]) ? `Completar ${[cuantas(c.clases, 'clase', 'clases'), cuantas(c.evaluaciones, 'evaluación', 'evaluaciones'), cuantas(c.actividades, 'actividad', 'actividades'), cuantas(c.foros, 'foro', 'foros')].filter(Boolean).join(', ')}` : <span className="text-[var(--aula-warning)]">Nada obligatorio</span>}
        {c.enOrden && <span className="block text-xs text-[var(--aula-muted)]">En orden, una después de otra</span>}
      </span>
    ) },
    { key: 'nota', header: 'Nota mínima', render: (c) => (c.exigeNota ? `${c.notaMinima} %` : <span className="text-[var(--aula-muted)]">No se exige</span>) },
    { key: 'horas', header: 'Horas', align: 'right', render: (c) => c.horas || '—' },
    { key: 'precio', header: 'Certificado', render: (c) => <span className="whitespace-nowrap">{c.tipo === 'empresa' ? 'Incluido' : pesos(c.precio)}</span> },
    ...(admin ? [{ key: 'cambiar', header: 'Cambiar', render: (c) => <span className="flex flex-col whitespace-nowrap text-sm font-semibold text-[var(--studio-morado)]"><Link className="hover:underline" to={`/aula/admin/cursos/${c.id}/calificaciones`}>Pesos y nota</Link><Link className="hover:underline" to={`/aula/admin/cursos/${c.id}/reglas`}>Reglas</Link></span> }] : []),
  ];
  return (
    <>
      <PageHeader title="Certificaciones" description={`Los requisitos vigentes de cada curso.${admin ? ' Se cambian en el aula.' : ' Los cambia quien administra el aula.'}`} />
      <Filtros lista={lista} buscar="Buscar un curso" filtros={[
        { clave: 'escuela', etiqueta: 'Escuela', opciones: useEscuelas(), todos: 'Todas' },
        { clave: 'tipo', etiqueta: 'Tipo', opciones: [{ value: 'edvanta', label: 'Propios' }, { value: 'empresa', label: 'De empresa' }] }]} />
      <Tabla lista={lista} titulo="Requisitos de certificación" columnas={columnas} rowHref={(c) => `/studio/cursos/${c.id}`} />
    </>
  );
}
