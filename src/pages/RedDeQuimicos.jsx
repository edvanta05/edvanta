/**
 * ============================================================
 *  /red — La red de los químicos farmacéuticos
 *
 *  Diseño «Edvanta, rediseño de landings - Red de Químicos
 *  Farmacéuticos» (dic-2026), páginas 1 a 3. Presenta la red que ya vive
 *  en el aula (muro, perfil, Colegas y salas) y lleva a crear el perfil:
 *
 *    Héroe          la portada que eliges y la tarjeta «Así firmas en la
 *                   red», que se actualiza mientras escribes.
 *    Conversación   una pregunta y una publicación de ejemplo que
 *                   funcionan: «Me sirve», responder y pasar la ficha.
 *    Perfil         qué muestra un perfil, resaltado punto por punto.
 *    Áreas          una pregunta de cada área que lleva al muro.
 *    Valores        la franja azul con las tres reglas.
 *    Cierre         la franja con las seis portadas.
 *
 *  Nada de lo que se escribe aquí se envía: la portada elegida viaja en
 *  el enlace de «Crear mi perfil» y el perfil del aula la propone.
 * ============================================================
 */

import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Bookmark, ChevronLeft, ChevronRight, FileText, Maximize2, MessageSquare, Plus,
  Send, Share2, ShieldCheck, ThumbsUp, X, ChevronDown,
} from 'lucide-react';
import { Pagina, Pg } from '../components/edvanta/carrera';
import { Boton } from '../components/edvanta/instituciones';
import { PORTADAS_DE_LA_RED, imagenesDePortada } from '../data/edvanta/portadasDeLaRed';
import {
  AREAS_DE_LA_RED, FICHA_LOSARTAN, MIRAR_EL_MURO, PARTES_DEL_PERFIL, PERFIL_DE_EJEMPLO,
  PROFESIONES, PREGUNTA_DE_EJEMPLO, PUBLICACION_DE_EJEMPLO, RUTA_RED, VALORES_DE_LA_RED, crearPerfil,
} from '../data/edvanta/redDeQuimicos';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import '../styles/edvanta-red.css';

const SITIO = 'https://edvanta.co';
const TITULO = 'La red de los químicos farmacéuticos';
const DESCRIPCION = 'Pregunta lo que estás resolviendo hoy, comparte lo que te sirvió y arma un perfil que muestre tu trabajo. La red profesional de Edvanta para químicos farmacéuticos.';

const medir = (accion) => () => trackEvent('red_landing_click', { accion });

const iniciales = (nombre) => nombre.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

/* ── Héroe ───────────────────────────────────────────────── */

function SelectorDePortada({ portada, alElegir }) {
  return (
    <div className="rd-sel" role="radiogroup" aria-label="Elige una portada">
      <span className="rd-sel-t">Elige una portada</span>
      {PORTADAS_DE_LA_RED.map((p) => (
        <button
          key={p.clave} type="button" role="radio" aria-checked={portada === p.clave}
          aria-label={p.nombre} title={p.nombre} onClick={() => alElegir(p.clave)}
        >
          <img src={imagenesDePortada(p.clave).cuadro} alt="" width="40" height="40" />
        </button>
      ))}
    </div>
  );
}

function Firma({ nombre, profesion, area }) {
  const id = useId();
  const quien = nombre.trim() || 'Tu nombre';
  const titular = `${profesion[0].toUpperCase()}${profesion.slice(1)}, ${area}`;
  return (
    <div className="rd-firma" aria-labelledby={`${id}-t`}>
      <span className="rd-firma-t" id={`${id}-t`}>Así firmas en la red</span>
      <div className="rd-quien">
        <span className="rd-av" aria-hidden="true">{nombre.trim() ? iniciales(nombre) : 'Tú'}</span>
        <span><b>{quien}</b><small>{titular}</small></span>
      </div>
    </div>
  );
}

/** Un select que mide lo que dice: el texto visible marca el ancho y el
    select, transparente encima, recibe el clic y el teclado. */
function Opcion({ etiqueta, valor, alCambiar, opciones }) {
  return (
    <label className="rd-op">
      <span className="rd-op-v" aria-hidden="true">{valor}</span>
      <ChevronDown className="i" aria-hidden="true" />
      <select aria-label={etiqueta} value={valor} onChange={(e) => alCambiar(e.target.value)}>
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
}

function Heroe({ portada, alElegir }) {
  const [nombre, setNombre] = useState('');
  const [profesion, setProfesion] = useState(PROFESIONES[0]);
  const [area, setArea] = useState(AREAS_DE_LA_RED[0].firma);
  const img = imagenesDePortada(portada);
  const elegida = PORTADAS_DE_LA_RED.find((p) => p.clave === portada);
  return (
    <section className="rd-h" aria-labelledby="rd-h-t">
      <div className="rd-ban">
        <img
          key={portada} src={img.ancha} srcSet={img.srcSet} sizes="100vw" alt={elegida.alt}
          width="1600" height="400" fetchpriority="high"
        />
        <SelectorDePortada portada={portada} alElegir={alElegir} />
      </div>
      <div className="wrap rd-h-in">
        <form className="rd-tj" onSubmit={(e) => e.preventDefault()} aria-label="Prueba cómo firmas en la red">
          <div className="rd-tj-top">
            <span className="rd-av g" aria-hidden="true">Tú</span>
            <label className="rd-nom">
              <span className="sr-only">Tu nombre</span>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Escribe tu nombre" maxLength={40} autoComplete="name" />
            </label>
          </div>
          <p className="rd-soy">
            Soy <Opcion etiqueta="Profesión" valor={profesion} alCambiar={setProfesion} opciones={PROFESIONES.map((p) => [p, p])} />
          </p>
          <p className="rd-soy">
            y trabajo en <Opcion etiqueta="Área" valor={area} alCambiar={setArea} opciones={AREAS_DE_LA_RED.map((a) => [a.firma, a.firma])} />
          </p>
          <Firma nombre={nombre} profesion={profesion} area={area} />
        </form>
        <div className="rd-h-tx">
          <h1 id="rd-h-t">La red de los <em>químicos farmacéuticos</em></h1>
          <p className="rd-lead">Pregunta lo que estás resolviendo hoy, comparte lo que te sirvió y arma un perfil que muestre tu trabajo.</p>
          <div className="rd-acc">
            <Boton tono="p" to={crearPerfil(portada)} onClick={medir('crear_perfil_heroe')}>Crear mi perfil</Boton>
            <Boton tono="s" to={MIRAR_EL_MURO} onClick={medir('mirar_muro_heroe')}>Mirar el muro</Boton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Conversación de ejemplo ─────────────────────────────── */

function Autor({ autor, hace, area, chico = false }) {
  return (
    <div className={`rd-au${chico ? ' ch' : ''}`}>
      <img src={autor.foto} alt="" width={chico ? 40 : 52} height={chico ? 40 : 52} loading="lazy" />
      <span>
        <b>{autor.nombre}</b>
        <small>{autor.titular}</small>
        {hace && <small className="rd-hace">{hace}<i aria-hidden="true">·</i>{area}</small>}
      </span>
    </div>
  );
}

const colegas = (n) => `A ${n} ${n === 1 ? 'colega le sirve' : 'colegas les sirve'}`;
const respuestas = (n) => (n ? ` · ${n} ${n === 1 ? 'respuesta' : 'respuestas'}` : '');

/** «Me sirve» y «Guardar»: se encienden y se apagan; nada se envía. */
function Alternar({ Icono, texto, textoActivo = texto, activo, alCambiar }) {
  return (
    <button type="button" className={`rd-ac${activo ? ' on' : ''}`} aria-pressed={activo} onClick={alCambiar}>
      <Icono className="i" aria-hidden="true" />{activo ? textoActivo : texto}
    </button>
  );
}

function Compartir() {
  const [listo, setListo] = useState(false);
  const compartir = async () => {
    const url = `${SITIO}${RUTA_RED}`;
    try {
      if (navigator.share) await navigator.share({ title: TITULO, url });
      else await navigator.clipboard?.writeText(url);
      setListo(true);
    } catch { /* la persona cerró el menú de compartir */ }
  };
  return (
    <button type="button" className="rd-ac" onClick={compartir}>
      <Share2 className="i" aria-hidden="true" />{listo ? 'Enlace copiado' : 'Compartir'}
    </button>
  );
}

function Acciones({ sirve, respuestasTotales, segunda }) {
  const [meSirve, setMeSirve] = useState(false);
  const [guardada, setGuardada] = useState(false);
  return (
    <>
      <p className="rd-cuenta">{colegas(sirve + (meSirve ? 1 : 0))}{respuestas(respuestasTotales)}</p>
      <div className="rd-acs">
        <Alternar Icono={ThumbsUp} texto="Me sirve" activo={meSirve} alCambiar={() => setMeSirve((v) => !v)} />
        {segunda}
        <Compartir />
        <Alternar Icono={Bookmark} texto="Guardar" textoActivo="Guardada" activo={guardada} alCambiar={() => setGuardada((v) => !v)} />
      </div>
    </>
  );
}

function Respuesta({ r, alResponder }) {
  const [meSirve, setMeSirve] = useState(false);
  return (
    <li>
      <Autor autor={r.autor} chico />
      <p>{r.texto}</p>
      <div className="rd-mini">
        <button type="button" className={meSirve ? 'on' : ''} aria-pressed={meSirve} onClick={() => setMeSirve((v) => !v)}>
          Me sirve {r.sirve + (meSirve ? 1 : 0)}
        </button>
        <button type="button" onClick={() => alResponder(r.autor.nombre)}>Responder</button>
      </div>
    </li>
  );
}

function Pregunta() {
  const p = PREGUNTA_DE_EJEMPLO;
  const campo = useRef(null);
  const [texto, setTexto] = useState('');
  const [mias, setMias] = useState([]);
  const enfocar = (a) => {
    if (a) setTexto((t) => (t ? t : `${a.split(' ')[0]}, `));
    campo.current?.focus();
  };
  const enviar = (e) => {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setMias((m) => [...m, { id: `mia-${m.length}`, texto: t }]);
    setTexto('');
  };
  return (
    <article className="rd-post" aria-label={`Pregunta de ${p.autor.nombre}`}>
      <div className="rd-post-top">
        <Autor autor={p.autor} hace={p.hace} area={p.area} />
        <span className="rd-tag">Pregunta</span>
      </div>
      <p className="rd-txt">{p.texto}</p>
      <Acciones
        sirve={p.sirve} respuestasTotales={p.respuestas.length + mias.length}
        segunda={<button type="button" className="rd-ac" onClick={() => enfocar()}><MessageSquare className="i" aria-hidden="true" />Responder</button>}
      />
      <ul className="rd-resps" aria-label="Respuestas">
        {p.respuestas.map((r) => <Respuesta key={r.id} r={r} alResponder={enfocar} />)}
        {mias.map((r) => (
          <li key={r.id} className="mia">
            <div className="rd-au ch"><span className="rd-av" aria-hidden="true">Tú</span><span><b>Tu respuesta</b><small>Solo la ves tú: es un ejemplo</small></span></div>
            <p>{r.texto}</p>
          </li>
        ))}
      </ul>
      <form className="rd-resp" onSubmit={enviar}>
        <span className="rd-av" aria-hidden="true">Tú</span>
        <label htmlFor="rd-resp" className="sr-only">Escribe tu respuesta</label>
        <input id="rd-resp" ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe tu respuesta" maxLength={280} autoComplete="off" />
        <button type="submit" aria-label="Enviar respuesta" disabled={!texto.trim()}><Send className="i" aria-hidden="true" /></button>
      </form>
    </article>
  );
}

function Ficha() {
  const f = FICHA_LOSARTAN;
  const total = f.paginas.length + 1;
  const [n, setN] = useState(0);
  const ir = (d) => setN((v) => Math.min(total - 1, Math.max(0, v + d)));
  const pagina = n > 0 ? f.paginas[n - 1] : null;
  return (
    <figure className="rd-ficha" aria-roledescription="carrusel" aria-label={f.titulo}>
      <figcaption>
        <FileText className="i" aria-hidden="true" />
        <b>{f.titulo}</b>
        <span className="rd-cont" aria-live="polite">{n + 1} de {total}</span>
        <Link to={f.monografia} aria-label="Abrir la monografía completa de losartán" title="Abrir la monografía"><Maximize2 className="i" aria-hidden="true" /></Link>
      </figcaption>
      <div className="rd-ficha-p">
        <div className="rd-hoja-c">
          {pagina ? (
            <div className="rd-hoja">
              <span className="rd-hoja-n">Losartán · ATC C09CA01</span>
              <h4>{pagina.titulo}</h4>
              <ul>{pagina.puntos.map((t) => <li key={t}>{t}</li>)}</ul>
              <small>Fuente: {pagina.fuente}.</small>
            </div>
          ) : (
            <img src={f.portada.src} alt={f.portada.alt} width="758" height="984" loading="lazy" />
          )}
        </div>
        <button type="button" className="rd-fl a" onClick={() => ir(-1)} disabled={n === 0} aria-label="Página anterior"><ChevronLeft className="i" aria-hidden="true" /></button>
        <button type="button" className="rd-fl s" onClick={() => ir(1)} disabled={n === total - 1} aria-label="Página siguiente"><ChevronRight className="i" aria-hidden="true" /></button>
        <div className="rd-pts">
          {Array.from({ length: total }, (_, i) => (
            <button key={i} type="button" aria-label={`Página ${i + 1}`} aria-current={i === n ? 'true' : undefined} onClick={() => setN(i)} />
          ))}
        </div>
      </div>
    </figure>
  );
}

function Publicacion() {
  const p = PUBLICACION_DE_EJEMPLO;
  return (
    <article className="rd-post" aria-label={`Publicación de ${p.autor.nombre}`}>
      <Autor autor={p.autor} hace={p.hace} area={p.area} />
      <p className="rd-txt">{p.texto}</p>
      <Ficha />
      <Acciones
        sirve={p.sirve} respuestasTotales={p.respuestas}
        segunda={<Link className="rd-ac" to={MIRAR_EL_MURO} onClick={medir('comentar_ejemplo')}><MessageSquare className="i" aria-hidden="true" />Comentar</Link>}
      />
    </article>
  );
}

function Conversacion() {
  return (
    <section className="rd-sec rd-conv" aria-labelledby="rd-conv-t">
      <div className="wrap rd-conv-in">
        <div className="rd-conv-a">
          <header className="rd-cab">
            <h2 id="rd-conv-t">Pregunta como en el trabajo</h2>
            <p>Esta conversación funciona. Responde, marca lo que te sirve o pasa las páginas de la ficha.</p>
          </header>
          <Pregunta />
        </div>
        <div className="rd-conv-b">
          <Publicacion />
          <p className="rd-nota">Es un ejemplo: las personas son ilustrativas y lo que escribas aquí no se publica.</p>
        </div>
      </div>
    </section>
  );
}

/* ── Un perfil que se lee de un vistazo ──────────────────── */

function TarjetaDePerfil({ parte }) {
  const p = PERFIL_DE_EJEMPLO;
  const img = imagenesDePortada('moleculas');
  const luz = (clave) => (parte === clave ? ' luz' : '');
  return (
    <div className={`rd-pf p-${parte}`} aria-hidden="true">
      <div className={`rd-pf-ban${luz('portada')}`}>
        <img src={img.media} srcSet={img.srcSet} sizes="(min-width: 900px) 640px, 90vw" alt="" width="800" height="200" loading="lazy" />
        <img className="rd-pf-foto" src={p.foto} alt="" width="160" height="160" loading="lazy" />
      </div>
      <div className={`rd-pf-id${luz('titular')}`}>
        <b>{p.nombre}</b>
        <span>{p.titular}</span>
        <ul>{p.areas.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
      <div className="rd-pf-dos">
        <div className={`rd-pf-doc${luz('trabajo')}`}>
          <img src={p.documento.miniatura} alt="" width="84" height="109" loading="lazy" />
          <span><small>{p.documento.tipo}</small><b>{p.documento.titulo}</b></span>
        </div>
        <div className={`rd-pf-cert${luz('certificados')}`}>
          <ShieldCheck className="i" />
          <b>{p.certificado.curso}</b>
          <small>{p.certificado.detalle}</small>
        </div>
      </div>
    </div>
  );
}

function Perfil() {
  const [parte, setParte] = useState(PARTES_DEL_PERFIL[0].clave);
  return (
    <section className="rd-sec rd-perfil" aria-labelledby="rd-pf-t">
      <div className="wrap rd-perfil-in">
        <TarjetaDePerfil parte={parte} />
        <div className="rd-perfil-tx">
          <h2 id="rd-pf-t">Un perfil que se lee de un vistazo</h2>
          <ul className="rd-partes">
            {PARTES_DEL_PERFIL.map((p) => (
              <li key={p.clave}>
                <button
                  type="button" aria-expanded={parte === p.clave} aria-controls={`rd-pt-${p.clave}`}
                  onClick={() => setParte(p.clave)} onMouseEnter={() => setParte(p.clave)}
                >
                  <b>{p.titulo}</b>
                </button>
                <p id={`rd-pt-${p.clave}`} hidden={parte !== p.clave}>{p.texto}</p>
              </li>
            ))}
          </ul>
          <Link className="rd-mas" to={crearPerfil()} onClick={medir('abrir_perfil')}>Crear el mío<ArrowRight className="i" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ── Entra por tu área ───────────────────────────────────── */

function Areas() {
  const [abierta, setAbierta] = useState(AREAS_DE_LA_RED[0].clave);
  return (
    <section className="rd-sec rd-areas" aria-labelledby="rd-ar-t">
      <div className="wrap rd-areas-in">
        <h2 id="rd-ar-t">Entra por tu área</h2>
        <ul className="rd-acor">
          {AREAS_DE_LA_RED.map((a) => {
            const on = abierta === a.clave;
            return (
              <li key={a.clave} className={on ? 'on' : ''}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`rd-ar-${a.clave}`} onClick={() => setAbierta(on ? null : a.clave)}>
                    {a.nombre}{on ? <X className="i" aria-hidden="true" /> : <Plus className="i" aria-hidden="true" />}
                  </button>
                </h3>
                <div id={`rd-ar-${a.clave}`} hidden={!on}>
                  <p>{a.pregunta}</p>
                  <Link to={MIRAR_EL_MURO} onClick={medir(`area_${a.clave}`)}>Responder en el muro<ArrowRight className="i" aria-hidden="true" /></Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Valores y cierre ────────────────────────────────────── */

const Valores = () => (
  <section className="rd-val" aria-label="Las reglas de la red">
    <div className="wrap"><p>{VALORES_DE_LA_RED.map((v, i) => <span key={v} className={`c${i}`}>{v} </span>)}</p></div>
  </section>
);

function Cierre({ portada, alElegir }) {
  return (
    <section className="rd-cierre" aria-labelledby="rd-ci-t">
      <div className="wrap rd-ci-in">
        <h2 id="rd-ci-t">Empieza por tu portada</h2>
        <Boton tono="p" to={crearPerfil(portada)} onClick={medir('crear_perfil_cierre')}>Crear mi perfil</Boton>
      </div>
      <ul className="rd-franja">
        {PORTADAS_DE_LA_RED.map((p) => (
          <li key={p.clave}>
            <button type="button" aria-pressed={portada === p.clave} onClick={() => alElegir(p.clave)} aria-label={`Elegir la portada ${p.nombre}`}>
              <img src={imagenesDePortada(p.clave).alta} alt="" width="476" height="516" loading="lazy" />
              <span>{p.nombre}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function RedDeQuimicos() {
  const [portada, setPortada] = useState(PORTADAS_DE_LA_RED[0].clave);

  useEffect(() => {
    updatePageSeo({
      title: `${TITULO} | Edvanta`,
      description: DESCRIPCION,
      canonical: `${SITIO}${RUTA_RED}`,
      image: `${SITIO}${imagenesDePortada('moleculas').ancha}`,
    });
  }, []);

  const elegir = (clave) => {
    setPortada(clave);
    trackEvent('red_landing_portada', { portada: clave });
  };

  return (
    <Pagina>
      <Pg className="rd">
        <Heroe portada={portada} alElegir={elegir} />
        <Conversacion />
        <Perfil />
        <Areas />
        <Valores />
        <Cierre portada={portada} alElegir={elegir} />
      </Pg>
    </Pagina>
  );
}
