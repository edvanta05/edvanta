import { portadaVisible } from '../../data/portadas';
import PortadaStudio from '../../components/PortadaStudio';
/**
 * ============================================================
 *  EbookVenta.jsx — /ebooks/:slug · La página de cada ebook
 *
 *  En el orden en que decide una persona:
 *   1. Qué es, para quién, cuánto cuesta y comprar (Mercado Pago, por el
 *      carrito; el PDF llega al correo al aprobarse el pago).
 *   2. Qué trae: descripción, cifras e índice completo.
 *   3. Páginas de muestra.
 *   4. Quién lo hizo y su aprobación.
 *   5. Los otros volúmenes de la colección y preguntas frecuentes.
 *
 *  Datos: src/data/ebooks/catalogo.js y muestras.js (los genera la
 *  fábrica de ebooks). Los PDF propios (flashcards, fichas) traen en el
 *  catálogo sus cifras, créditos y formato, que reemplazan los textos
 *  pensados para los ebooks de la fábrica. El servidor cobra el precio de
 *  api/lib/ebooks-a-la-venta.js, que sale del mismo plan.
 * ============================================================
 */
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Check, FileText, Lock, Mail, ShoppingCart } from 'lucide-react';
import { Boton, Migas } from '../../components/edvanta/instituciones';
import { Pagina, Pg, Plegables } from '../../components/edvanta/biblioteca';
import AvisoDeSalud from '../../components/salud/AvisoDeSalud';
import { useCart } from '../../context/CartContext';
import { COLECCIONES_EBOOKS, EBOOKS, PUBLICOS_EBOOKS } from '../../data/ebooks/catalogo';
import { MUESTRAS } from '../../data/ebooks/muestras';
import {
  PUBLICO_CORTO, SITIO, WHATSAPP, ebookParaCarrito, ebooksDisponibles, nombreDeEbook, pesos,
} from '../../lib/ebooks';
import { trackEvent } from '../../utils/analytics';
import { descripcionSeoDeEbook, tituloSeoDeEbook } from '../../lib/nombreDeEbook';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';
import '../../styles/edvanta-ebooks.css';

const seVende = (e) => Boolean(e && ['aprobado', 'revisado'].includes(e.estado) && e.precio);
const fecha = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

/** Datos estructurados del producto: los mismos que el HTML prerenderizado. */
export function datosDeEbook(e, col) {
  const url = `${SITIO}/ebooks/${e.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: nombreDeEbook(e, col),
    description: e.descripcion,
    image: new URL(portadaVisible(e.portada), SITIO).href,
    url,
    inLanguage: 'es',
    bookFormat: 'https://schema.org/EBook',
    numberOfPages: e.paginas || undefined,
    author: { '@type': 'Organization', name: 'Edvanta · Biblioteca Profesional KH', url: SITIO },
    editor: { '@type': 'Person', name: 'Karla Hernández' },
    publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
    isPartOf: col ? { '@type': 'BookSeries', name: col.nombre, url: `${SITIO}/ebooks?coleccion=${col.slug}` } : undefined,
    audience: { '@type': 'Audience', audienceType: PUBLICO_CORTO[e.publico] },
    offers: seVende(e) ? {
      '@type': 'Offer', price: String(e.precio), priceCurrency: e.moneda || 'COP',
      availability: 'https://schema.org/InStock', url, seller: { '@type': 'Organization', name: 'Edvanta' },
    } : undefined,
  };
}

function Cifras({ e }) {
  // Los PDF propios traen sus cifras (medicamentos, tarjetas...) en el plan.
  const filas = e.cifras ? [e.paginas && [e.paginas, 'páginas'], ...e.cifras].filter(Boolean) : [
    e.paginas && [e.paginas, 'páginas'],
    [e.capitulos, e.preguntas ? 'exámenes' : 'capítulos'],
    e.preguntas && [e.preguntas, 'preguntas con solucionario'],
    e.monografias && [e.monografias, 'monografías'],
    e.figuras && [e.figuras, 'figuras y tablas'],
    e.imagenes && [e.imagenes, 'imágenes de revistas científicas'],
    e.referencias && [e.referencias, 'referencias'],
  ].filter(Boolean);
  return (
    <dl className="eb-cifras">
      {filas.map(([n, t]) => <div key={t}><dt>{Number(n).toLocaleString('es-CO')}</dt><dd>{t}</dd></div>)}
    </dl>
  );
}

function Comprar({ e, col, disponible, origen }) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  if (disponible === false) {
    return (
      <Boton href={`${WHATSAPP}?text=${encodeURIComponent(`Hola, quiero comprar el ebook «${nombreDeEbook(e, col)}».`)}`} externo>
        Pedirlo por WhatsApp
      </Boton>
    );
  }
  const comprar = (ir) => {
    addItem(ebookParaCarrito(e, col));
    trackEvent('ebook_al_carrito', { slug: e.slug, origen, ir });
    if (ir) navigate('/carrito/pago');
  };
  return (
    <>
      <Boton onClick={() => comprar(true)}>Comprar ahora</Boton>
      <button type="button" className="bt s eb-carrito" onClick={() => comprar(false)}>
        <ShoppingCart className="i" aria-hidden="true" /> Agregar al carrito
      </button>
    </>
  );
}

export default function EbookVenta() {
  const { slug } = useParams();
  const e = useFicha('guia', `ebooks/${slug}`, EBOOKS.find((x) => x.slug === slug));
  const col = e ? COLECCIONES_EBOOKS.find((c) => c.slug === e.coleccion) : null;
  const [disponible, setDisponible] = useState(null);

  useEffect(() => {
    if (!e) return;
    const url = `${SITIO}/ebooks/${e.slug}`;
    updatePageSeo({
      title: tituloSeoDeEbook(e, col),
      description: descripcionSeoDeEbook(e),
      canonical: url,
      image: new URL(portadaVisible(e.portada), SITIO).href,
      imageAlt: `Portada de ${e.titulo}`,
      type: 'product',
      jsonLdId: 'ebook',
      jsonLd: [datosDeEbook(e, col)],
    });
    trackEvent('ebook_vista', { slug: e.slug, coleccion: e.coleccion });
    let vivo = true;
    ebooksDisponibles().then((ids) => { if (vivo) setDisponible(ids ? ids.has(e.id) : null); });
    return () => { vivo = false; };
  }, [e, col]);

  if (!e) return <Navigate to="/ebooks" replace />;
  const publico = PUBLICOS_EBOOKS[e.publico];
  const hermanos = col ? col.ebooks.map((s) => EBOOKS.find((x) => x.slug === s)).filter(Boolean) : [];
  const muestras = MUESTRAS[e.slug] || [];
  const venta = seVende(e);
  const aprobado = e.aprobacion || e.revision;

  return (
    <Pagina>
      <Pg className="eb">
        <section className="hb in-h bp-hart bp-hgui eb-heroe">
          <Migas items={[{ label: 'Ebooks', to: '/ebooks' }, ...(col ? [{ label: col.nombre, to: `/ebooks?coleccion=${col.slug}` }] : []), { label: e.volumen ? `Volumen ${e.volumen.n}` : e.edicion }]} />
          <div className="wrap">
            <div className="tx">
              <h1 className={e.titulo.length > 72 ? 'largo' : undefined}>{e.titulo}</h1>
              {e.subtitulo && <p className="ld">{e.subtitulo}</p>}
              <p className="eb-publico">Para {PUBLICO_CORTO[e.publico].charAt(0).toLowerCase()}{PUBLICO_CORTO[e.publico].slice(1)} · {col && e.volumen ? `Volumen ${e.volumen.n} de ${e.volumen.de} de ${col.nombre}` : e.edicion}</p>
              {venta && (
                <p className="bp-precio">
                  <strong>{pesos(e.precio)}</strong> <span>{e.moneda || 'COP'} · ebook en PDF, pago único</span>
                </p>
              )}
              {venta && <div className="act"><Comprar e={e} col={col} disponible={disponible} origen="heroe" /></div>}
              <ul className="pf">
                <li><Lock className="i" aria-hidden="true" />Pago seguro con Mercado Pago: tarjeta, PSE o Nequi</li>
                <li><Mail className="i" aria-hidden="true" />El PDF llega a tu correo apenas se aprueba el pago</li>
              </ul>
            </div>
            <div className="bp-tapa eb-tapa">
              <span className="bk3"><img src={portadaVisible(e.portada)} alt={`Portada de «${e.titulo}»`} width="640" height="904" decoding="async" fetchpriority="high" /></span>
            </div>
          </div>
        </section>

        <section className="s2">
          <div className="wrap eb-dos">
            <div>
              <div className="s2h"><h2>Qué vas a encontrar</h2></div>
              <p className="eb-desc">{e.descripcion}</p>
              <Cifras e={e} />
              {e.paraQuien
                ? <p className="eb-para">{e.paraQuien}</p>
                : publico && <p className="eb-para"><strong>{publico.nombre}.</strong> {publico.descripcion}</p>}
              {e.publico === 'pacientes' && (
                <p className="bp-nota">{e.nota || 'Es información educativa: no reemplaza la consulta. No trae dosis ni cambios de tratamiento; cualquier ajuste lo decide tu médico.'}</p>
              )}
            </div>
            <div>
              <h2 className="bp-h2">Índice</h2>
              {e.indice?.length > 1 ? (
                <Plegables
                  items={e.indice.map((p, i) => ({
                    titulo: p.unidad || `Parte ${i + 1}`,
                    abierto: i === 0,
                    cuerpo: <ol className="eb-caps">{p.capitulos.map((c) => <li key={c}>{c}</li>)}</ol>,
                  }))}
                />
              ) : (
                <ol className="eb-caps eb-caps--solo">{(e.indice?.[0]?.capitulos || []).map((c) => <li key={c}>{c}</li>)}</ol>
              )}
            </div>
          </div>
        </section>

        {muestras.length > 0 && (
          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h"><h2>Páginas de muestra</h2></div>
              <p className="eb-nota-muestra">{e.formato?.muestras || 'Así se ven por dentro: diseño para leer en pantalla o imprimir en tamaño 17 × 24 cm.'}</p>
              <ul className="eb-muestras">
                {muestras.map((p, i) => (
                  <li key={p}>
                    <img src={`/img/ebooks/muestras/${e.slug}-${i + 1}.webp`} alt={`Página ${p} de «${e.titulo}»`} width="560" height={e.formato ? 724 : 791} loading="lazy" decoding="async" />
                    <span>{i === 0 && !e.propio ? 'Índice' : `Página ${p}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="s2">
          <div className="wrap bp-autora">
            <img src="/img/karla-real.jpg" alt="Karla Hernández, química farmacéutica clínica" width="180" height="180" loading="lazy" />
            <div>
              <h2>Quién lo hizo</h2>
              <p>{e.creditos || 'Dirección editorial de Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico y cofundadora de Edvanta. Cada imagen viene de revistas científicas de acceso abierto, con su crédito; cada dato, con su referencia.'}</p>
              {aprobado && <p className="eb-aprobado"><Check className="i" aria-hidden="true" />{e.aprobacion ? `Aprobado para publicación por ${e.aprobacion.nombre} el ${fecha(e.aprobacion.fecha)}.` : `Revisado por ${e.revision.nombre} el ${fecha(e.revision.fecha)}.`}</p>}
              <p className="bp-txt"><Link to="/autores/karla-hernandez">Conoce a la autora</Link></p>
            </div>
          </div>
        </section>

        {hermanos.length > 1 && (
          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h"><h2>{col.nombre}: los {hermanos.length} volúmenes</h2></div>
              <ul className="bp-est eb-serie">
                {hermanos.map((h) => (
                  <li key={h.slug} className={h.slug === e.slug ? 'eb-actual' : undefined}>
                    <Link to={`/ebooks/${h.slug}`} aria-current={h.slug === e.slug ? 'page' : undefined}>
                      <span className="bk3"><PortadaStudio src={h.portada} alt="" width="640" height="904" loading="lazy" decoding="async" /></span>
                      <small>{h.volumen ? `Volumen ${h.volumen.n}` : h.edicion}</small>
                      <h3>{h.titulo}</h3>
                      {seVende(h) && <span className="ul">{pesos(h.precio)}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="s2">
          <div className="wrap eb-dos">
            <div>
              <div className="s2h"><h2>Preguntas frecuentes</h2></div>
              <Plegables
                items={[
                  { titulo: '¿Cómo lo recibo?', abierto: true, cuerpo: <p>Pagas con Mercado Pago (tarjeta, PSE, Nequi o efectivo) y, apenas se aprueba el pago, te llega al correo que escribiste un enlace para descargar el PDF. Guarda ese correo: el enlace sirve para volver a descargarlo.</p> },
                  { titulo: '¿Lo puedo imprimir?', cuerpo: <p>{e.formato?.imprimir || 'Sí, para tu uso personal. Está diseñado en tamaño 17 × 24 cm, con márgenes para impresión. No se permite revenderlo ni compartir el archivo.'}</p> },
                  { titulo: '¿Y si no me llega?', cuerpo: <p>Revisa la carpeta de spam o promociones. Si no está, <a href={`${WHATSAPP}?text=${encodeURIComponent(`Hola, compré el ebook «${e.titulo}» y no me llegó.`)}`} target="_blank" rel="noopener noreferrer">escríbenos por WhatsApp</a> con tu número de pago y te lo enviamos.</p> },
                ]}
              />
            </div>
            <div className="eb-cierre">
              <FileText className="eb-icono" aria-hidden="true" />
              <h2 className="bp-h2">{e.titulo}</h2>
              {venta && <p className="bp-precio"><strong>{pesos(e.precio)}</strong> <span>{e.moneda || 'COP'}</span></p>}
              {venta && <div className="act"><Comprar e={e} col={col} disponible={disponible} origen="cierre" /></div>}
              {e.cursoRelacionado && <p className="bp-txt"><Link to={e.cursoRelacionado}>Ver el curso del que sale este ebook</Link></p>}
              <p className="bp-txt"><Link to="/ebooks">Ver todos los ebooks</Link></p>
            </div>
          </div>
        </section>
      </Pg>
      {e.publico === 'pacientes' && <AvisoDeSalud siempre />}
    </Pagina>
  );
}
