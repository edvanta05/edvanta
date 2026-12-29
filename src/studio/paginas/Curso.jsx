/** Un curso: su árbol de unidades y clases, su información y la publicación de la estructura. */
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Eye, Rocket, ScrollText, SlidersHorizontal, Users, Award, ListTree } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { ActionMenu } from '../../aula/ui/Menu';
import { PageHeader } from '../../aula/ui/Page';
import { ErrorState, LoadingBlock } from '../../aula/ui/States';
import { Segmented } from '../../aula/ui/Tabs';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { EnAula, nivelDe, pesos, tiempo, useAdminDelAula } from '../componentes/formacion';
import ArbolDeCurso from '../componentes/ArbolDeCurso';
import InformacionDeCurso from '../componentes/InformacionDeCurso';
import PublicarCurso from '../componentes/PublicarCurso';
import { useTableState } from '../../aula/hooks';

export default function Curso() {
  const { id } = useParams();
  const { data, error, loading, reload, setData } = useStudioGet(`/cursos/${id}`);
  const { puede } = useStudio();
  const admin = useAdminDelAula();
  const vista = useTableState();
  const [publicar, setPublicar] = useState(false);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={6} label="Abriendo el curso" />;
  const { curso } = data;
  const aula = `/aula/admin/cursos/${curso.id}`;
  const clases = data.unidades.reduce((n, u) => n + u.clases.length, 0);
  const info = vista.state.ver === 'informacion';
  return (
    <>
      <PageHeader back={{ to: curso.tipo === 'empresa' ? '/studio/cursos?ver=empresa' : '/studio/cursos', label: 'Cursos' }} title={curso.titulo}
        actions={(
          <>
            {admin && <Button variant="secondary" icon={Eye} to={`${aula}/vista-previa`}>Ver como estudiante</Button>}
            {puede('contenido.publicar') && <Button icon={Rocket} onClick={() => setPublicar(true)}>Publicar el curso</Button>}
            {admin && <ActionMenu label="Pantallas del aula" items={[
              { label: 'Inscripciones', icon: Users, onSelect: () => window.location.assign(`${aula}/participantes`) },
              { label: 'Reglas', icon: SlidersHorizontal, onSelect: () => window.location.assign(`${aula}/reglas`) },
              { label: 'Nota y certificado', icon: Award, onSelect: () => window.location.assign(`${aula}/calificaciones`) },
              { label: 'Docentes', icon: Users, onSelect: () => window.location.assign(`${aula}/docentes`) },
              { label: 'Versiones publicadas', icon: ScrollText, onSelect: () => window.location.assign(`${aula}/versiones`) },
              'separator',
              { label: 'Quitar unidades o clases', icon: ListTree, hint: 'Se hace en el contenido del aula.', onSelect: () => window.location.assign(aula) }]} />}
          </>
        )} />
      <p className="-mt-3 mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--aula-muted)]">
        <EnAula estado={curso.estado} />
        <span>{curso.tipo === 'empresa' ? `De empresa: ${curso.empresa || 'sin empresa'}` : curso.escuela || 'Sin escuela'}</span>
        <span>{curso.version ? `Versión ${curso.version}` : 'Sin versión publicada'}</span>
        <span>{data.unidades.length} {data.unidades.length === 1 ? 'unidad' : 'unidades'}, {clases} {clases === 1 ? 'clase' : 'clases'}</span>
        {curso.minutos ? <span>{tiempo(curso.minutos)}</span> : null}
        {nivelDe(curso.nivel) && <span>{nivelDe(curso.nivel)}</span>}
        <span>{curso.tipo === 'empresa' ? 'Certificado incluido' : `Certificado: ${pesos(curso.precio)}`}</span>
        {curso.publicado && curso.ruta && <Link to={curso.ruta} target="_blank" className="inline-flex items-center gap-1 font-semibold text-[var(--studio-morado)] hover:underline">Ver en el aula <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>}
      </p>
      <div className="mb-5"><Segmented label="Partes del curso" value={info ? 'informacion' : 'contenido'} onChange={(v) => vista.update({ ver: v === 'informacion' ? v : '' })} options={[{ value: 'contenido', label: 'Contenido' }, { value: 'informacion', label: 'Información' }]} /></div>
      {info ? <InformacionDeCurso key={curso.actualizadoEn} datos={data} onGuardado={setData} admin={admin} /> : <ArbolDeCurso datos={data} recargar={reload} admin={admin} />}
      {publicar && <PublicarCurso curso={curso} onCerrar={() => setPublicar(false)} onListo={() => { setPublicar(false); reload(); }} />}
    </>
  );
}
