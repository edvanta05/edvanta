/**
 * ============================================================
 *  SeccionesDeCurso.jsx — Las secciones de la ficha de curso
 *  (diseño «Curso y clase», diciembre de 2026)
 *
 *  Cada una recibe la ficha que declara el servidor (/api/ficha) y se
 *  calla cuando el dato no está: ni cifras supuestas ni recuadros vacíos.
 * ============================================================
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, ChevronRight, Play, Plus, Share2 } from 'lucide-react';
import { apiUrl } from '../../../config/api';
import { waLink } from '../../../config/links';
import { AUTORA_PERFIL } from '../../../data/edvanta/eeat';
import { esPortadaFinal, portadaChica } from '../../../data/portadas';
import { guiasParaCurso } from '../../../data/guiaParaCurso';
import { SIZES_TARJETA } from '../../../data/edvanta/presentacionDeCurso';
import { MARCAS } from '../../../data/guiasVenta';
import { EMISOR, FIRMA, textoDeHoras } from '../../../lib/certificado/formato';
import { apartadosDeDescripcion, esCaso, nombreCorto, partesDeUnidad, partirComoPortada, partirTitulo, publicoEnLista } from '../../../lib/textosDeFicha';
import { nombreDeCurso } from '../../../lib/slug';
import { trackEvent } from '../../../utils/analytics';
import { formatPrice } from '../../../utils/format';
import { cleanHtml } from '../../../aula/ui/RichText';
import { Boton } from '../../edvanta/instituciones';
import { PortadaGenerada } from '../../edvanta/catalogo';
import MuestraCertificado from '../../edvanta/MuestraCertificado';
import { Estrella, Estrellas, conComa, plural } from './piezas';

/** El enlace a WhatsApp con el curso ya escrito en el mensaje. */
function PreguntarPorWhatsApp({ curso, origen, children, ...mas }) {
  return (
    <a href={waLink(`Hola, Karla. Estoy viendo el curso «${curso}» en Edvanta y tengo una duda: `)} {...AFUERA} {...mas}
      onClick={() => trackEvent('whatsapp_click', { origen: `ficha-${origen}`, curso })}>
      {children}
    </a>
  );
}

const AFUERA = { target: '_blank', rel: 'noopener noreferrer' };

/* ── Héroe ─────────────────────────────────────────────────── */

/**
 * La foto del héroe: ancha (con recorte para el celular), la de la escuela
 * o, en tarjeta, la portada oficial de un curso de otra plataforma. La
 * portada lleva su título y su gráfico pintados: se enseña entera, sin
 * recortes ni máscaras, con su crédito debajo.
 */
export function FotoDeCurso({ foto }) {
  if (foto.tarjeta) {
    return (
      <figure className="u-pz">
        <img
          src={foto.src}
          srcSet={foto.grande ? `${foto.src} ${foto.ancho}w, ${foto.grande} ${foto.anchoGrande}w` : undefined}
          sizes={foto.grande ? SIZES_TARJETA : undefined}
          width={foto.ancho}
          height={foto.alto}
          alt={foto.alt}
          decoding="async"
          fetchpriority="high"
        />
        {foto.credito && <figcaption>{foto.credito}</figcaption>}
      </figure>
    );
  }
  if (foto.ancha) {
    return (
      <picture>
        <source media="(max-width: 900px)" srcSet={foto.movil} />
        <img className="ph" src={`${foto.src}.webp`} srcSet={`${foto.src}-1280.webp 1280w, ${foto.src}.webp 1920w`} sizes="100vw" width="1920" height={foto.alto || 815} alt={foto.alt} decoding="async" fetchpriority="high" />
      </picture>
    );
  }
  return (
    <img className="ph" src={foto.src} srcSet={`${foto.chica} 640w, ${foto.src} ${foto.ancho}w`} sizes="(max-width: 900px) 100vw, 60vw" width={foto.ancho} height="815" alt={foto.alt} decoding="async" fetchpriority="high" />
  );
}

/**
 * Las clases y los colores del héroe según su foto. Con la portada del
 * curso (foto.portada) el héroe toma su fondo: la persona a la izquierda y
 * el texto a la derecha, donde la portada tenía el título pintado.
 */
export function marcoDeHeroe(foto) {
  if (foto.portada) {
    return {
      className: 'ha l u-h u-po',
      style: { '--po-fondo': foto.fondo, '--po-a1': foto.arriba?.[0] || foto.fondo, '--po-a2': foto.arriba?.[1] || foto.fondo },
    };
  }
  if (foto.tarjeta) return { className: 'ha l u-h u-tj' };
  return { className: `ha l u-h${foto.ancha ? '' : ' u-fe'}` };
}

/**
 * El título del héroe. Con la portada, como ella lo escribe: «Curso de» en
 * una línea chica y el nombre en negrilla (antesDe: «Inscríbete en el» →
 * «Inscríbete en el curso de»). El texto del H1 es el mismo de siempre.
 */
export function TituloDeHeroe({ nombre, portada, antesDe = '' }) {
  const largo = nombre.length > 90 ? ' u-xl' : nombre.length > 58 ? ' u-lg' : '';
  if (portada) {
    const [entrada, resto] = partirComoPortada(nombre);
    const conEntrada = antesDe ? `${antesDe} ${(entrada || '').toLowerCase()}`.trim() : entrada;
    return (
      <h1 className={`h1 md${largo}`}>
        {conEntrada && <><span className="u-po-ey">{conEntrada}</span>{' '}</>}{resto}
      </h1>
    );
  }
  const [antes, despues] = partirTitulo(nombre);
  return <h1 className={`h1 md${largo}`}>{antes} <em>{despues}</em></h1>;
}

export function HeroeDeCurso({ ficha, nombre, escuela, foto, lead, opiniones, acciones, nota, claseAbierta }) {
  const propio = ficha.capacidades.inscribirse;
  const mensaje = `${nombre}, en Edvanta: https://edvanta.co${ficha.url}`;
  return (
    <section {...marcoDeHeroe(foto)}>
      <FotoDeCurso foto={foto} />
      <div className="wrap">
        <div className="tx">
          <nav className="u-mg" aria-label="Ruta de navegación">
            <Link to="/cursos">Cursos</Link>
            {escuela && <><ChevronRight className="i" aria-hidden="true" /><Link to={`/escuelas/${escuela.slug}`}>{escuela.corto}</Link></>}
            {!escuela && ficha.categoria && <><ChevronRight className="i" aria-hidden="true" /><Link to={`/cursos?category=${encodeURIComponent(ficha.categoria)}`}>{ficha.categoria}</Link></>}
          </nav>
          <TituloDeHeroe nombre={nombre} portada={foto.portada} />
          <p className="u-by">
            {propio
              ? `${FIRMA.cargo}: ${AUTORA_PERFIL.nombreCorto}, química farmacéutica`
              : `Lo imparte ${ficha.proveedor.imparte}${ficha.institucion && !ficha.proveedor.imparte.includes(ficha.institucion) ? `, con ${ficha.institucion}` : ''}`}
          </p>
          {lead && <p className="ld">{lead}</p>}
          {opiniones?.total > 0 && (
            <div className="u-ra">
              <a href="#opiniones" aria-label={`Calificación ${conComa(opiniones.promedio)} de 5, ${plural(opiniones.total, 'opinión', 'opiniones')}. Ver las opiniones`}>
                <b>{conComa(opiniones.promedio)}</b>
                <span><Estrellas valor={opiniones.promedio} /><small>{plural(opiniones.total, 'opinión', 'opiniones')}</small></span>
              </a>
            </div>
          )}
          <div className="act">{acciones}</div>
          <p className="u-nt">{nota}</p>
          <div className="u-lk">
            {claseAbierta && <Link to={claseAbierta.ruta}><Play className="i" aria-hidden="true" />Ver una clase abierta</Link>}
            <a href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`} {...AFUERA} onClick={() => trackEvent('curso_compartir', { canal: 'whatsapp', curso: ficha.url })}>
              <Share2 className="i u-sh" aria-hidden="true" />Enviar a un colega
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Tira de datos ─────────────────────────────────────────── */

export function DatosDelCurso({ ficha, horas }) {
  const propio = ficha.capacidades.inscribirse;
  const lecciones = (ficha.temario || []).flatMap((u) => u.lessons || []);
  const conVideo = lecciones.some((l) => l.hasVideo);
  const casos = lecciones.filter((l) => esCaso(l.title)).length;
  const unidadesDeClase = (ficha.temario || []).filter((u, i) => !/^anexo/i.test(partesDeUnidad(u.title, i).etiqueta)).length;
  const idioma = ficha.idioma ? `en ${ficha.idioma.toLowerCase()}` : 'nivel del curso';
  const certificado = {
    available: ['Certificado', 'verificable con código y QR'],
    pending_confirmation: ['Certificado', `según ${ficha.proveedor?.nombre}`],
    not_offered: ['Sin certificado', 'el curso no lo expide'],
  }[ficha.certificado.estado];
  const datos = [
    ficha.clases
      ? [plural(ficha.clases, 'clase', 'clases'), lecciones.length ? (conVideo ? 'en video y en texto' : 'en texto, con ejemplos aplicados') : 'en el curso completo']
      : ficha.unidades ? [plural(ficha.unidades, 'unidad', 'unidades'), 'en el curso completo'] : null,
    horas ? [horas, propio ? 'a tu ritmo, desde el celular o el computador' : (ficha.modalidad ? ficha.modalidad.toLowerCase() : 'de duración')] : null,
    casos ? [plural(casos, 'caso', 'casos'), casos > 1 && casos === unidadesDeClase ? 'uno al cierre de cada unidad' : 'para aplicar lo que estudias'] : null,
    !propio ? ['En línea', `se estudia en ${ficha.proveedor.nombre}`] : null,
    ficha.nivel ? [ficha.nivel, idioma] : (ficha.idioma ? [ficha.idioma, 'idioma del curso'] : null),
    certificado,
  ].filter(Boolean);
  return (
    <div className="wrap u-dw">
      <ul className={`u-d u-d${datos.length}`} aria-label="Datos del curso">
        {datos.map(([b, s]) => <li key={b}><b>{b}</b><span>{s}</span></li>)}
      </ul>
    </div>
  );
}

/* ── Barra pegajosa con las secciones ──────────────────────── */

export function BarraDeSecciones({ nombre, opiniones, secciones, accion }) {
  return (
    <div className="u-b">
      <div className="wrap">
        <div className="u-bt">
          <b>{nombre}</b>
          {opiniones?.total > 0 && (
            <span><i aria-hidden="true"><Estrella /></i>{conComa(opiniones.promedio)}<small>{plural(opiniones.total, 'opinión', 'opiniones')}</small></span>
          )}
        </div>
        <nav aria-label="Secciones del curso">
          {secciones.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        {accion}
      </div>
    </div>
  );
}

/* ── Qué aprenderás ────────────────────────────────────────── */

export function QueAprenderas({ ficha, destacado, onUnidad }) {
  const propio = ficha.capacidades.inscribirse;
  const items = destacado?.aprenderas || ficha.queAprenderas.map((t) => [null, t]);
  if (!items.length && !ficha.objetivo) return null;
  // En farmacoterapia hay un objetivo por unidad, con su caso de cierre.
  const unidades = (ficha.temario || []).filter((u, i) => !/^anexo/i.test(partesDeUnidad(u.title, i).etiqueta));
  const enlazan = /^farmacoterapia/i.test(ficha.categoria || '') && items.length === unidades.length
    && unidades.every((u) => (u.lessons || []).some((l) => esCaso(l.title)));
  const intro = enlazan
    ? 'Cada unidad cierra con un caso para aplicar lo que estudiaste. Toca una para ver sus clases.'
    : items.length
      ? (propio ? 'Al terminar el curso vas a poder:' : `Según ${ficha.proveedor.nombre}, en este curso aprenderás a:`)
      : (propio ? 'Con este curso se busca:' : 'El objetivo del curso:');
  return (
    <section className="u-s u-a" id="aprenderas">
      <div className="wrap">
        <div className="u-ah">
          <h2>Qué aprenderás</h2>
          <p>{intro}</p>
          {destacado?.practicas && (
            <>
              <h3>Lo que practicas</h3>
              <ul>{destacado.practicas.map((t) => <li key={t}>{t}</li>)}</ul>
            </>
          )}
        </div>
        {items.length ? (
          <ol>
            {items.map(([fuerte, resto], i) => {
              const dentro = <><b aria-hidden="true">{i + 1}</b><p>{fuerte && <><strong>{fuerte}</strong> </>}{resto}</p></>;
              return (
                <li key={resto}>
                  {enlazan
                    ? <a href="#programa" onClick={() => onUnidad(i)}>{dentro}<span className="ra" aria-hidden="true"><ArrowDown className="i" /></span></a>
                    : <div>{dentro}</div>}
                </li>
              );
            })}
          </ol>
        ) : <p className="u-ob">{ficha.objetivo}</p>}
      </div>
    </section>
  );
}

/* ── Guía editorial de un curso de otra plataforma ─────────── */

/**
 * Para qué sirve el tema en el trabajo farmacéutico. La escribe Edvanta
 * (api/lib/guias-de-cursos-curados.js); no describe el temario del proveedor.
 */
export function GuiaEditorial({ guia }) {
  return (
    <section className="u-s u-a u-gu" id="para-tu-trabajo">
      <div className="wrap">
        <div className="u-ah">
          <h2>Para qué te sirve en el trabajo farmacéutico</h2>
          <p>{guia.porQue}</p>
        </div>
        <div>
          <h3 className="u-h3">Cómo lo aplicas</h3>
          <ol>
            {guia.aplicaciones.map((t, i) => <li key={t}><div><b aria-hidden="true">{i + 1}</b><p>{t}</p></div></li>)}
          </ol>
          <h3 className="u-h3">Compleméntalo en Edvanta</h3>
          <ul className="u-co">
            {guia.complementa.map(([t, u]) => <li key={u}><Link to={u}>{t}<ArrowRight className="i" aria-hidden="true" /></Link></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Quién lo dirige y para quién es ───────────────────────── */

export function QuienYParaQuien({ ficha, destacado }) {
  const propio = ficha.capacidades.inscribirse;
  const publico = destacado?.publico || (ficha.publico ? publicoEnLista(ficha.publico) : (ficha.guia?.paraQuien || []));
  const esEquipo = !ficha.autoria || /edvanta/i.test(ficha.autoria);
  return (
    <section className="u-s u-q" id="quien">
      <div className="wrap">
        <div className="u-fi">
          {propio ? (
            <>
              <h2>Quién lo dirige</h2>
              <img src={FIRMA.imagen} width="345" height="110" alt="" loading="lazy" />
              <h3><Link to={`/autores/${AUTORA_PERFIL.slug}`}>{AUTORA_PERFIL.nombreCorto}</Link></h3>
              <p>{AUTORA_PERFIL.resumen}</p>
              {!esEquipo && <p>Autoría de los contenidos: {ficha.autoria}.</p>}
            </>
          ) : (
            <>
              <h2>Quién lo imparte</h2>
              <h3 className="u-pv">{ficha.proveedor.imparte}</h3>
              <p>Edvanta lo seleccionó para su catálogo: la selección es nuestra, el contenido y la enseñanza son del proveedor.</p>
            </>
          )}
        </div>
        <div className="u-pa">
          <h2>{publico.length ? 'Para quién es' : 'Antes de empezar'}</h2>
          {publico.length === 1 && <p className="u-p1">{publico[0]}.</p>}
          {publico.length > 1 && <ul>{publico.map((t) => <li key={t}>{t}</li>)}</ul>}
          {ficha.requisitos && <><h3>Qué necesitas antes</h3><p>{ficha.requisitos}</p></>}
          {!publico.length && !ficha.requisitos && <p>El curso no declara requisitos ni un público específico. Si tienes dudas, <PreguntarPorWhatsApp curso={nombreDeCurso(ficha.titulo)} origen="requisitos">escríbenos por WhatsApp</PreguntarPorWhatsApp>.</p>}
        </div>
      </div>
    </section>
  );
}

/* ── Certificado ───────────────────────────────────────────── */

/** El precio con sus condiciones, tal como lo dice el servidor. */
function Precio({ oferta }) {
  const vence = oferta.conDescuento && oferta.venceEl
    ? new Date(oferta.venceEl).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' })
    : null;
  return (
    <>
      {formatPrice(oferta.precio)} COP, pago único
      <small>
        {oferta.conDescuento && oferta.lista ? `Oferta de lanzamiento. Precio de lista: ${formatPrice(oferta.lista)}. ` : ''}
        {vence ? `El descuento rige 7 días desde tu inscripción, hasta el ${vence}. ` : ''}
        Incluye todas las clases, las evaluaciones, la revisión docente y el certificado. Pagas con Mercado Pago{oferta.paypal?.activo ? ' o PayPal' : ''}.
        {oferta.equivalente ? ` Cerca de ${oferta.equivalente.moneda} ${Number(oferta.equivalente.valor).toLocaleString('es-CO')}.` : ''}
        {oferta.pais && oferta.pais !== 'CO' ? ' Se cobra en pesos colombianos; tu banco hace la conversión.' : ''}
      </small>
    </>
  );
}

export function CertificadoDelCurso({ ficha, nombre, oferta, accion }) {
  const c = ficha.certificado;
  if (c.estado === 'available') {
    const horas = textoDeHoras(c.horas);
    return (
      <section className="u-s u-e" id="certificado">
        <div className="wrap">
          <div className="u-cd"><MuestraCertificado curso={nombre} horas={c.horas} /></div>
          <div>
            <h2>Un certificado que se puede comprobar</h2>
            <p>Lo emites al completar el curso, con tu nombre{horas ? ` y sus ${horas}` : ''}.</p>
            <dl>
              {Number(oferta?.precio) > 0 && <div><dt>Quién te acompaña</dt><dd>Un docente revisa tus actividades y resuelve tus dudas por WhatsApp en 48 horas hábiles</dd></div>}
              <div><dt>Quién lo expide</dt><dd>{EMISOR.nombre}, NIT {EMISOR.nit}</dd></div>
              <div><dt>Cómo se verifica</dt><dd>Con su código o su QR en edvanta.co/certificados</dd></div>
              <div><dt>Cómo lo recibes</dt><dd>En PDF desde tu aula, y lo agregas a LinkedIn</dd></div>
              {Number(oferta?.precio) > 0 && <div><dt>Cuánto cuesta el curso completo</dt><dd><Precio oferta={oferta} /></dd></div>}
            </dl>
            <div className="act">
              {accion}
              <Link className="ul" to="/certificados">Verificar un certificado</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }
  const sin = c.estado === 'not_offered';
  return (
    <section className="u-s u-e u-ex" id="certificado">
      <div className="wrap">
        <div>
          <h2>{sin ? 'Este curso no incluye certificado' : `Certificado de ${ficha.proveedor.nombre}`}</h2>
          <p>{c.nota || (sin ? 'Al terminar el curso no se expide certificado.' : `Las condiciones las define ${ficha.proveedor.nombre}.`)}</p>
          {(c.emisor || c.condiciones) && (
            <dl>
              {c.emisor && <div><dt>Quién lo expide</dt><dd>{c.emisor}, no Edvanta</dd></div>}
              {c.condiciones && <div><dt>Condiciones</dt><dd>{c.condiciones}</dd></div>}
            </dl>
          )}
          {!sin && ficha.proveedor?.enlace && <div className="act"><Boton href={ficha.proveedor.enlace} externo tono="s">Ver condiciones en {ficha.proveedor.nombre}</Boton></div>}
        </div>
      </div>
    </section>
  );
}

/* ── Guía práctica del tema ────────────────────────────────── */

const TONO_GUIA = { edvanta: 0, atenfarma: 1, fst: 2 };

export function GuiaPractica({ ficha }) {
  const guia = guiasParaCurso(ficha, 1)[0];
  if (!guia) return null;
  const final = esPortadaFinal(guia.portada);
  return (
    <section className="u-g" aria-label="Guía práctica del tema">
      <div className="wrap">
        {guia.portada
          ? <img src={portadaChica(guia.portada)} width={final ? 400 : 300} height={final ? 600 : 300} alt={`Portada de la guía ${guia.titulo}`} loading="lazy" decoding="async" />
          : <div className="u-pt"><PortadaGenerada titulo={guia.titulo} sello={MARCAS[guia.marca].sello} tono={TONO_GUIA[guia.marca]} /></div>}
        <div>
          <h2>Llévalo a tu trabajo con la guía práctica</h2>
          <p><strong>{guia.titulo}.</strong> {guia.bajada}</p>
          <Boton to={`/guia/${guia.slug}`} tono="w" onClick={() => trackEvent('guia_ver_click', { slug: guia.slug, origen: 'ficha-curso' })}>Ver la guía</Boton>
        </div>
      </div>
    </section>
  );
}

/* ── Preguntas frecuentes ──────────────────────────────────── */

/** `propias`: false donde no hay formulario de preguntas (inscripción). */
export function PreguntasFrecuentes({ items, curso, propias = true, children }) {
  return (
    <section className="u-s u-f" id="preguntas">
      <span id="preguntas-frecuentes" className="u-anc" />
      <div className="wrap">
        <div>
          <h2>Preguntas frecuentes</h2>
          <p>¿Tienes otra duda? <PreguntarPorWhatsApp curso={curso} origen="preguntas">Escríbeme por WhatsApp</PreguntarPorWhatsApp>{propias ? ' o pregunta aquí. Se lee en público, así que no pongas datos personales.' : '.'}</p>
          {children}
        </div>
        <div>
          {items.map((x, i) => (
            <details key={x.q} open={i === 0}>
              <summary>{x.q}<i aria-hidden="true"><Plus className="i" /></i></summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Acerca del curso ──────────────────────────────────────── */

function Plegable({ titulo, children, abierto = false }) {
  return (
    <details open={abierto}>
      <summary>{titulo}<i aria-hidden="true"><Plus className="i" /></i></summary>
      <div className="u-tx">{children}</div>
    </details>
  );
}

/** Lo que ya dicen otras secciones de la página no se repite aquí. */
const YA_ESTA = /^(para qui[eé]n es|a qui[eé]n va dirigido|¿?a qui[eé]n est[aá] dirigido)/i;
const ES_OBJETIVO = /^objetivo/i;

/**
 * La descripción completa del curso, por sus propios apartados: objetivo,
 * organización, vigencia, fuentes. Es texto largo y útil para quien
 * compara, así que se pliega sin salir de la página.
 */
export function AcercaDelCurso({ ficha, incluye }) {
  const propio = ficha.capacidades.inscribirse;
  const partes = apartadosDeDescripcion(ficha.descripcionHtml);
  const [primera] = partes.filter((p) => !p.titulo);
  const objetivoVisible = !ficha.queAprenderas.length;
  const apartados = partes.filter((p) => p.titulo
    && !(ficha.publico && YA_ESTA.test(p.titulo))
    && !(ficha.objetivo && ES_OBJETIVO.test(p.titulo)));
  return (
    <section className="u-s u-f u-ac0" id="acerca">
      <div className="wrap">
        <div>
          <h2>Acerca del curso</h2>
          <p>{propio ? 'Cómo está organizado, qué incluye y con qué fuentes se preparó.' : 'Dónde se estudia y qué hace Edvanta en este curso.'}</p>
        </div>
        <div>
          {(primera || ficha.resumen || !propio) && (
            <Plegable titulo="De qué trata" abierto>
              {primera
                // eslint-disable-next-line react/no-danger
                ? <div dangerouslySetInnerHTML={{ __html: cleanHtml(primera.html) }} />
                : ficha.resumen && <p>{ficha.resumen}</p>}
              {!propio && <p>Este curso se estudia en {ficha.proveedor.nombre}. Edvanta lo seleccionó para su catálogo; la inscripción y las clases ocurren en su plataforma.</p>}
            </Plegable>
          )}
          {ficha.objetivo && !objetivoVisible && <Plegable titulo="Objetivo del curso"><p>{ficha.objetivo}</p></Plegable>}
          {incluye.length > 0 && (
            <Plegable titulo="Este curso incluye">
              <ul className="u-in">{incluye.map((t) => <li key={t}><Check className="i" aria-hidden="true" />{t}</li>)}</ul>
            </Plegable>
          )}
          {apartados.map((p) => (
            <Plegable key={p.titulo} titulo={p.titulo}>
              {/* eslint-disable-next-line react/no-danger */}
              <div dangerouslySetInnerHTML={{ __html: cleanHtml(p.html) }} />
            </Plegable>
          ))}
          {propio && (
            <Plegable titulo="Cómo se preparó">
              <p>Edvanta organiza este curso como una ruta de aprendizaje con recursos seleccionados: videos, documentos oficiales de las entidades que los publican y textos de apoyo escritos para el curso. Cada recurso mantiene a su autor; Edvanta hace la selección y el orden.</p>
            </Plegable>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Cursos relacionados ───────────────────────────────────── */

const NIVELES = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado', beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado', mixed: 'Todos los niveles' };

/** Para los cursos sin portada propia: fotos del sitio, sin repetir. */
const SIN_PORTADA = ['/img/inicio/estudia-online-1280.webp', '/img/recursos/estudiantes-800.webp', '/img/recursos/carreras-640.webp', '/img/inicio/aprende-a-tu-ritmo-1280.webp'];

function Relacionado({ curso, respaldo }) {
  const [rota, setRota] = useState(false);
  const portada = curso.portada && !rota ? (curso.portada.startsWith('/api') ? apiUrl(curso.portada) : curso.portada) : null;
  const nivel = NIVELES[String(curso.nivel || '').toLowerCase()] || null;
  return (
    <Link to={curso.url}>
      <img src={portada || respaldo} width="1440" height="810" alt="" loading="lazy" decoding="async" onError={() => setRota(true)} />
      <b>{nombreCorto(curso.titulo)}</b>
      <small>{[curso.procedencia === 'Edvanta' ? null : curso.procedencia, nivel && `Nivel ${nivel.toLowerCase()}`].filter(Boolean).join(', ')}</small>
    </Link>
  );
}

export function CursosRelacionados({ cursos, titulo }) {
  if (!cursos.length) return null;
  const ver = cursos.slice(0, 4);
  return (
    <section className="u-s u-r">
      <div className="wrap">
        <div className="u-rh"><h2>{titulo}</h2><Link className="ul" to="/cursos">Ver todos los cursos</Link></div>
        <div className={`u-rl u-rl${ver.length}`}>{ver.map((r, i) => <Relacionado key={r.url} curso={r} respaldo={SIN_PORTADA[i]} />)}</div>
      </div>
    </section>
  );
}

