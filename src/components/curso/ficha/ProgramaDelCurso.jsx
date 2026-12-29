/**
 * El programa: a un lado las unidades y al otro las clases de la que se
 * elige. Todas las clases están siempre en la página (las que no se ven,
 * con `hidden`): sus enlaces son los que llevan a cada clase abierta.
 */
import { Link } from 'react-router-dom';
import { duracion, esCaso, partesDeUnidad, sinPrefijoDeCaso } from '../../../lib/textosDeFicha';
import { plural } from './piezas';

function Clase({ clase, n, abierta, clinico }) {
  const caso = esCaso(clase.title);
  const etiqueta = abierta ? 'Clase abierta' : caso ? (clinico ? 'Caso clínico' : 'Caso') : null;
  const clases = abierta ? 'ab' : caso ? 'ca' : undefined;
  const tiempo = duracion(clase.durationMinutes);
  const dentro = (
    <>
      <i>{n}</i>
      <span>
        {etiqueta && <small>{etiqueta}</small>}
        <b>{caso ? sinPrefijoDeCaso(clase.title) : clase.title}</b>
      </span>
      {tiempo && <time>{tiempo}</time>}
    </>
  );
  return <li>{clase.ruta ? <Link className={clases} to={clase.ruta}>{dentro}</Link> : <div className={clases}>{dentro}</div>}</li>;
}

/**
 * fuente: el proveedor que publica el programa, en los cursos de otra
 * plataforma. El temario es suyo y se dice.
 */
export default function ProgramaDelCurso({ temario, unidad, onUnidad, claseAbierta, notaPrimera, clinico = false, fuente = null }) {
  const unidades = temario.map((u, i) => ({ ...u, ...partesDeUnidad(u.title, i) }));
  const varias = unidades.length > 1;
  return (
    <section className="u-s u-p" id="programa">
      <span id="contenido" className="u-anc" />
      <div className="wrap">
        <h2>Programa del curso</h2>
        {fuente && <p className="u-pfu">Programa publicado por {fuente}. Las clases se estudian en su plataforma.</p>}
        <div className={`u-pg${varias ? '' : ' u-una'}`}>
          {varias && (
            <div className="u-un" role="group" aria-label="Unidades">
              {unidades.map((u, i) => (
                <button key={u.id ?? i} type="button" className={i === unidad ? 'on' : undefined} aria-pressed={i === unidad} onClick={() => onUnidad(i)}>
                  <small>{u.etiqueta}</small>
                  <b>{u.titulo}</b>
                </button>
              ))}
            </div>
          )}
          <div className="u-cl" aria-live="polite">
            {unidades.map((u, i) => (
              <div key={u.id ?? i} hidden={varias && i !== unidad}>
                <div className="u-ch">
                  <h3>{varias ? u.etiqueta : u.titulo}</h3>
                  {u.lessons.length > 0 && <span>{plural(u.lessons.length, 'clase', 'clases')}</span>}
                  {i === 0 && notaPrimera && <em>{notaPrimera}</em>}
                </div>
                <ol>
                  {u.lessons.map((l, n) => <Clase key={l.id ?? n} clase={l} n={n + 1} clinico={clinico} abierta={Boolean(claseAbierta && l.ruta === claseAbierta.ruta)} />)}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
