/**
 * Filas de cursos que se deslizan, una por área (inicio y /escuelas).
 *
 * El orden y los textos están en src/data/edvanta/filasDeCursos.js. El build
 * escribe las primeras tarjetas de cada fila en el HTML del inicio
 * (filaDelInicio, en scripts/lib/enlaces-del-inicio.mjs) y una prueba las
 * compara: si cambias la estructura aquí, cámbiala allá. Los estilos van en
 * edvanta-encabezado.css, que se carga con la página.
 */
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Clock, MonitorPlay } from 'lucide-react';
import { SIZES_DE_DESLIZABLE, srcsetDe } from '../../data/imagenesResponsivas';
import { temaDePortada, textoDePortada } from '../../lib/portadaDeTexto';
import { useFilaDeslizable } from '../../lib/useFilaDeslizable';
import { trackEvent } from '../../utils/analytics';

/** Sin imagen todavía: el nombre sobre el color de su tema, como en el aula. */
function PortadaDeTexto({ curso }) {
  const [, Icono, a, b] = temaDePortada(curso.categoria);
  const { entrada, nombre } = textoDePortada(curso.tituloCompleto || curso.titulo);
  return (
    <span className="ptx" style={{ '--pt-a': a, '--pt-b': b }} aria-hidden="true">
      <Icono className="i" />
      <span>{entrada && <small>{entrada}</small>}<b>{nombre}</b></span>
    </span>
  );
}

/** `prioridad`: 'alta' (la primera tarjeta del inicio), 'normal' (se ve al abrir) o nada. */
export function TarjetaDeFila({ curso, fila, prioridad }) {
  const srcSet = srcsetDe(curso.portada);
  return (
    <Link className="cd tl" to={curso.to} onClick={() => trackEvent('catalogo_click', { fila, curso: curso.id })}>
      {curso.portada ? (
        <img
          src={curso.portada} srcSet={srcSet} sizes={srcSet ? SIZES_DE_DESLIZABLE : undefined} width="640" height="360"
          loading={prioridad ? undefined : 'lazy'} fetchpriority={prioridad === 'alta' ? 'high' : undefined} decoding="async" alt=""
        />
      ) : <PortadaDeTexto curso={curso} />}
      <div>
        <h3>{curso.titulo}</h3>
        <ul className="mt">
          {curso.horas > 0 && <li><Clock className="i" aria-hidden="true" />{curso.horas} h</li>}
          {curso.clases > 0 && <li><MonitorPlay className="i" aria-hidden="true" />{curso.clases} clases</li>}
          {curso.certificado && <li><Award className="i" aria-hidden="true" />Certificado</li>}
          {curso.detalle && <li><Clock className="i" aria-hidden="true" />{curso.detalle}</li>}
          {curso.origen === 'edutin' && <li><MonitorPlay className="i" aria-hidden="true" />Curso en Edutin</li>}
        </ul>
        <span className="lk">
          {curso.origen === 'en-vivo' ? 'Registrar mi interés' : curso.origen === 'edutin' ? 'Estudiar gratis' : 'Ver el curso'}
          <ArrowRight className="i" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function FilaDeCursos({ fila, alAbrir = false }) {
  const { pista, puede, medir, mover } = useFilaDeslizable(fila.cursos.length);
  return (
    <div className="fdc" id={`cursos-${fila.id}`}>
      <div className="hd">
        <div>
          <h2>{fila.titulo}</h2>
          <p>{fila.texto}</p>
        </div>
        <div className="fdc-a">
          <Link className="lk" to={fila.to}>Ver todos<ArrowRight className="i" aria-hidden="true" /></Link>
          <button type="button" aria-label={`Ver cursos anteriores: ${fila.titulo}`} disabled={!puede.atras} onClick={() => mover(-1)}><ArrowLeft className="i" aria-hidden="true" /></button>
          <button type="button" aria-label={`Ver más cursos: ${fila.titulo}`} disabled={!puede.adelante} onClick={() => mover(1)}><ArrowRight className="i" aria-hidden="true" /></button>
        </div>
      </div>
      <div className="fdc-p" ref={pista} onScroll={medir}>
        {fila.cursos.map((c, i) => (
          <TarjetaDeFila key={c.id} curso={c} fila={`cursos-${fila.id}`} prioridad={alAbrir && i < 4 ? (i ? 'normal' : 'alta') : undefined} />
        ))}
      </div>
    </div>
  );
}

/** Mientras llegan los cursos: la forma de una fila, sin saltos. */
export function FilaDeCursosCargando({ fila }) {
  return (
    <div className="fdc" aria-busy="true">
      <div className="hd"><div><h2>{fila.titulo}</h2><p>{fila.texto}</p></div></div>
      <div className="fdc-p">
        {[0, 1, 2, 3].map((i) => <div key={i} className="cd tl cargando" aria-hidden="true"><i /><div /></div>)}
      </div>
    </div>
  );
}
