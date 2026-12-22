/**
 * «Una clase por dentro»: una clase abierta de verdad del curso, con la
 * miniatura de su video y la situación con la que empieza. Todo sale de
 * /api/clase-publica; si la clase no trae video ni situación, no se pinta.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { apiUrl } from '../../../config/api';
import { Boton } from '../../edvanta/instituciones';

/** Qué trae la clase escrita, según lo que esta clase tiene. */
function recorrido(x) {
  const pasos = [
    x?.conceptos?.length ? 'lees los conceptos' : null,
    x?.proceso?.pasos?.length ? 'sigues la técnica paso a paso' : null,
    x?.caso?.opciones?.length ? 'decides en un caso' : null,
    x?.comprueba?.length ? 'compruebas lo que aprendiste' : null,
  ].filter(Boolean);
  if (pasos.length < 2) return '';
  const frase = `${pasos.slice(0, -1).join(', ')} y ${pasos.at(-1)}.`;
  return ` ${frase.charAt(0).toUpperCase()}${frase.slice(1)}`;
}

export default function ClasePorDentro({ clase, destacada, onHay }) {
  const [datos, setDatos] = useState(null);
  const [sinFoto, setSinFoto] = useState(false);
  const ruta = clase?.ruta;

  useEffect(() => {
    const m = /^\/([^/]+)\/clase\/([^/]+)$/.exec(ruta || '');
    setDatos(null);
    setSinFoto(false);
    if (!m) return undefined;
    let vivo = true;
    fetch(apiUrl(`/api/clase-publica/${m[1]}/${m[2]}`))
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (vivo) setDatos(j?.data?.clase || null); })
      .catch(() => {});
    return () => { vivo = false; };
  }, [ruta]);

  const x = datos?.experiencia || null;
  const video = datos?.videos?.[0] || null;
  const gancho = x?.gancho?.titulo && x?.gancho?.texto ? x.gancho : null;
  const hay = Boolean(video || gancho);
  useEffect(() => { onHay(hay); }, [hay, onHay]);
  if (!hay) return null;
  const foto = destacada?.foto || video?.miniatura;
  // La tarjeta es texto simple: sin las marcas de negrilla de la clase.
  const texto = (destacada?.texto || gancho?.texto || '').replace(/\*\*/g, '');

  return (
    <section className="u-s u-c" id="porclase">
      <div className="wrap">
        <div className={`u-cv${gancho ? '' : ' u-solo'}`}>
          <Link className="u-vd" to={ruta} aria-label={`Abrir la clase ${datos.titulo}`}>
            {foto && !sinFoto
              ? <img src={foto} width="1280" height="720" loading="lazy" decoding="async" alt="" onError={() => setSinFoto(true)} />
              : <span className="u-sf" />}
            {video && <span className="k-pl"><Play className="i" aria-hidden="true" /></span>}
          </Link>
          {gancho && (
            <div className="u-hj">
              <b>{gancho.titulo}</b>
              <p>{texto}</p>
              {destacada?.cambio && (
                <div>
                  <span>{destacada.cambio[0]}</span>
                  <ArrowRight className="i" role="img" aria-label="pasa a" />
                  <span>{destacada.cambio[1]}</span>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="u-ct">
          <h2>Una clase por dentro</h2>
          {video && x ? (
            <>
              <p>Arriba está el video y debajo, la clase escrita.{recorrido(x)}</p>
              <p>Si no puedes oír el video, estudias igual con el texto.</p>
            </>
          ) : (
            <p>{video ? 'Mírala completa antes de inscribirte.' : `Es una clase escrita.${recorrido(x)}`}</p>
          )}
          {!destacada && <p className="u-cn">{datos.titulo}</p>}
          <Boton to={ruta} tono="s">Abrir esta clase</Boton>
          {video?.canal && (
            <small>
              Video de {video.canalUrl ? <a href={video.canalUrl} target="_blank" rel="noopener noreferrer">{video.canal}</a> : video.canal} en YouTube
            </small>
          )}
        </div>
      </div>
    </section>
  );
}
