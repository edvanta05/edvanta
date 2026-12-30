/**
 * ============================================================
 *  GuiaVenta.jsx — /guia/:slug · La página de cada guía
 *
 *  En el orden en que decide una persona:
 *   1. Promesa, portada, precio y compra en Hotmart.
 *   2. Para quién es, lo que logra y lo que incluye.
 *   3. Quién la escribió y artículos gratis del tema.
 *   4. Si aún duda, deja sus datos y seguimos por WhatsApp.
 *   5. Preguntas frecuentes y otras guías.
 *
 *  Los datos salen de data/guiasVenta.js. El precio sale de Hotmart
 *  (data/preciosGuias.js, con fecha de verificación); aquí no se escribe.
 *  Diseño: .pg (edvanta-sitio.css) y .bp-* (edvanta-biblioteca.css).
 * ============================================================
 */

import { useEffect, useId, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { PortadaGenerada } from '../components/edvanta/catalogo';
import { BotonWhatsApp, enlaceWhatsApp, irAWhatsApp, prepararVentana } from '../components/edvanta/embudo';
import { Boton, CajaFormulario, Migas } from '../components/edvanta/instituciones';
import { Dos, Pg, Plegables } from '../components/edvanta/biblioteca';
import { CuentaRegresiva, CuponCopiable } from '../components/edvanta/promo';
import { PROMOCION, conCupon, promoActiva } from '../data/promocion';
import { MARCAS, datosDeGuia, esCurso, faqDeGuia, guiaPorSlug, guiasRelacionadas, metaDeGuia, preguntasDeGuia } from '../data/guiasVenta';
import { seoDeGuia } from '../data/seoGuias';
import { PRECIOS_GUIAS } from '../data/preciosGuias';
import { enviarSolicitud } from '../lib/solicitudes';
import { trackEvent } from '../utils/analytics';
import { conOrigen } from '../lib/hotmart';
import { guiaEsDePacientes } from '../lib/salud/paginasDeSalud';
import AvisoDeSalud from '../components/salud/AvisoDeSalud';
import { updatePageSeo } from '../utils/seo';
import PortadaStudio from '../components/PortadaStudio';
import { useFicha } from '../lib/contenidoStudio';
import { esPortadaFinal, portadaChica, portadaVisible } from '../data/portadas';

const SITIO = 'https://edvanta.co';
const TONO_PORTADA = { edvanta: 0, atenfarma: 1, fst: 2 };

function Portada({ guia, principal = false }) {
  if (!guia.portada) {
    return <span className="bk3 bp-gen"><PortadaGenerada titulo={guia.titulo} sello={MARCAS[guia.marca].sello} tono={TONO_PORTADA[guia.marca]} /></span>;
  }
  const Imagen = principal ? 'img' : PortadaStudio;
  const vertical = esPortadaFinal(guia.portada);
  return (
    <span className="bk3">
      <Imagen
        src={principal ? portadaVisible(guia.portada) : portadaChica(guia.portada)}
        alt={principal ? `Portada de «${guia.titulo}»` : ''}
        width={vertical ? 800 : 900}
        height={vertical ? 1200 : 900}
        decoding="async"
        {...(principal ? { fetchpriority: 'high' } : { loading: 'lazy' })}
      />
    </span>
  );
}

// Enlace de Hotmart con `src` (de qué página y botón vino la venta). Vive
// en lib/hotmart.js para que la ficha de curso lo use sin cargar esta página.
export { conOrigen };

function BotonComprar({ guia, origen, children, ...resto }) {
  const oferta = promoActiva();
  const url = conCupon(conOrigen(guia.pago || guia.venta, guia.slug, origen));
  return (
    <Boton
      href={url}
      externo
      onClick={() => trackEvent('guia_compra_click', { slug: guia.slug, marca: guia.marca, origen, cupon: oferta ? PROMOCION.codigo : null })}
      {...resto}
    >
      {children || (oferta ? `Comprar con ${PROMOCION.porcentaje} % OFF` : 'Comprar en Hotmart')}
    </Boton>
  );
}

/** Quien todavía duda deja sus datos y la conversación sigue en WhatsApp. */
function FormularioDuda({ guia }) {
  const base = useId();
  const [datos, setDatos] = useState({ nombre: '', whatsapp: '', correo: '', aceptaTratamiento: false, aceptaNovedades: false, sitioWeb: '' });
  const [estado, setEstado] = useState('editando');
  const [error, setError] = useState(null);
  const poner = (c, v) => setDatos((d) => ({ ...d, [c]: v }));
  const mensaje = () => `Hola, soy ${datos.nombre.trim()}. Estoy viendo «${guia.titulo}» y quiero saber si es para mí.`;

  const enviar = async (e) => {
    e.preventDefault();
    setEstado('enviando');
    setError(null);
    const ventana = prepararVentana();
    const r = await enviarSolicitud({
      tipo: 'interes',
      referencia: `guia-${guia.slug}`.slice(0, 80),
      nombre: datos.nombre,
      correo: datos.correo,
      whatsapp: datos.whatsapp,
      areas: [guia.titulo.slice(0, 120)],
      mensaje: `Tiene dudas sobre «${guia.titulo}» (${MARCAS[guia.marca].nombre}).`,
      aceptaTratamiento: datos.aceptaTratamiento,
      aceptaNovedades: datos.aceptaNovedades,
      origen: `/guia/${guia.slug}`,
      sitioWeb: datos.sitioWeb,
    });
    if (!r.ok) {
      ventana?.close();
      setEstado('editando');
      setError(r.error);
      return;
    }
    trackEvent('lead_enviado', { origen: 'guia', slug: guia.slug, marca: guia.marca });
    irAWhatsApp(ventana, enlaceWhatsApp(mensaje()));
    setEstado('listo');
  };

  if (estado === 'listo') {
    return (
      <div className="ds-desplegado text-center">
        <p className="font-display text-xl font-bold text-edvanta-deep">¡Listo, {datos.nombre.split(' ')[0]}!</p>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-edvanta-muted">Abrimos WhatsApp para resolver tus dudas. Si no se abrió, toca el botón.</p>
        <BotonWhatsApp mensaje={mensaje()} origen="guia-listo" className="mt-5" tamano="ed-btn--block">Abrir WhatsApp</BotonWhatsApp>
      </div>
    );
  }

  const campo = 'mt-1 min-h-11 w-full rounded-[var(--ds-r-sm)] border border-edvanta-border bg-white px-3 text-[15px] font-normal text-edvanta-deep outline-none transition focus:border-edvanta-teal focus:ring-2 focus:ring-edvanta-teal/25';
  return (
    <form onSubmit={enviar} className="space-y-3">
      <label className="block text-sm font-semibold text-edvanta-deep" htmlFor={`${base}-n`}>
        Tu nombre
        <input id={`${base}-n`} required maxLength={120} autoComplete="name" value={datos.nombre} onChange={(e) => poner('nombre', e.target.value)} className={campo} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-edvanta-deep" htmlFor={`${base}-w`}>
          Tu WhatsApp
          <input id={`${base}-w`} type="tel" required inputMode="tel" pattern="[+\d\s().-]{7,40}" maxLength={40} autoComplete="tel" placeholder="300 123 4567" value={datos.whatsapp} onChange={(e) => poner('whatsapp', e.target.value)} className={campo} />
        </label>
        <label className="block text-sm font-semibold text-edvanta-deep" htmlFor={`${base}-c`}>
          Tu correo
          <input id={`${base}-c`} type="email" required maxLength={160} autoComplete="email" value={datos.correo} onChange={(e) => poner('correo', e.target.value)} className={campo} />
        </label>
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={datos.sitioWeb} onChange={(e) => poner('sitioWeb', e.target.value)} className="hidden" />
      <label className="flex items-start gap-2.5 text-[13px] leading-5 text-edvanta-muted">
        <input type="checkbox" required checked={datos.aceptaTratamiento} onChange={(e) => poner('aceptaTratamiento', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#0F7480]" />
        <span>Autorizo a Edvanta a usar estos datos para responderme, según la <Link to="/tratamiento-de-datos" className="font-semibold text-edvanta-blue underline">política de tratamiento de datos</Link>.</span>
      </label>
      <label className="flex items-start gap-2.5 text-[13px] leading-5 text-edvanta-muted">
        <input type="checkbox" checked={datos.aceptaNovedades} onChange={(e) => poner('aceptaNovedades', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#0F7480]" />
        <span>Quiero recibir guías y novedades por correo.</span>
      </label>
      {error && <p role="alert" className="rounded-[var(--ds-r-sm)] bg-[#FEF3F2] px-3 py-2 text-sm font-semibold text-[#B42318]">{error}</p>}
      <button type="submit" disabled={estado === 'enviando'} aria-busy={estado === 'enviando' || undefined} className="ed-btn ed-btn--whatsapp ed-btn--block">
        {estado === 'enviando' ? 'Guardando…' : 'Resolver mis dudas por WhatsApp'}
      </button>
    </form>
  );
}

/**
 * La respuesta corta («¿qué es esta guía?») y los artículos del blog que
 * tratan lo mismo. Los artículos se cargan aparte para no traer todo el
 * índice del blog con la página de venta; el HTML prerenderizado ya los enlaza.
 */
function LecturasDeGuia({ guia }) {
  const [lecturas, setLecturas] = useState([]);
  useEffect(() => {
    let vivo = true;
    setLecturas([]);
    import('../data/articulosDeGuia').then((m) => { if (vivo) setLecturas(m.articulosDeGuia(guia.slug, 6)); }).catch(() => {});
    return () => { vivo = false; };
  }, [guia.slug]);
  const seo = seoDeGuia(guia.slug);
  if (!seo && !lecturas.length) return null;
  return (
    <section className="s2 te">
      <Dos titulo={`${esCurso(guia) ? 'El curso' : 'La guía'}, en pocas palabras`} desc={seo?.respuesta}>
        {lecturas.length > 0 && (
          <>
            <h3 className="bp-h3 bp-h3--cero">Empieza gratis: artículos sobre este tema</h3>
            <ul className="bp-filas">
              {lecturas.map((a) => (
                <li key={a.slug}>
                  <Link to={`/articulos/${a.slug}`} onClick={() => trackEvent('guia_articulo_click', { guia: guia.slug, articulo: a.slug })}>
                    {a.title}
                    <ArrowRight className="i" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </Dos>
    </section>
  );
}

export default function GuiaVenta() {
  const { slug } = useParams();
  const guia = useFicha('guia', `guia/${slug}`, guiaPorSlug(slug));

  useEffect(() => {
    if (!guia) return;
    const meta = metaDeGuia(guia);
    const url = `${SITIO}/guia/${guia.slug}`;
    updatePageSeo({
      title: meta.titulo,
      description: meta.descripcion,
      canonical: url,
      image: guia.portada ? new URL(guia.portada, SITIO).href : `${SITIO}/img/og-edvanta.png`,
      imageAlt: `Portada de ${guia.titulo}`,
      type: 'product',
      keywords: meta.keywords,
      jsonLdId: 'guia',
      // Lo mismo que el HTML prerenderizado, con el precio verificado de Hotmart.
      jsonLd: [datosDeGuia(guia, { canonical: url, sitio: SITIO }), faqDeGuia(guia)],
    });
    trackEvent('guia_vista', { slug: guia.slug, marca: guia.marca });
  }, [guia]);

  if (!guia) return <Navigate to="/" replace />;
  const marca = MARCAS[guia.marca];
  const oferta = promoActiva();
  // Precio real en Hotmart (el mismo que va en el JSON-LD).
  const precioGuia = PRECIOS_GUIAS[guia.slug] || null;
  const relacionadas = guiasRelacionadas(guia);
  const recibes = [guia.formato, ...(guia.datos || []).map(([n, texto]) => `${n} ${texto}`)].slice(0, 4);
  const corte = guia.h1.indexOf(': ');

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="bp-guia">
        <Pg>
          <section className="hb in-h bp-hart bp-hgui">
            <Migas items={[{ label: marca.nombre, to: marca.inicio }, { label: 'Guías', to: '/ofertas' }, { label: guia.antetitulo }]} />
            <div className="wrap">
              <div className="tx">
                <h1 className={guia.h1.length > 72 ? 'largo' : undefined}>
                  {corte > 0 ? <>{guia.h1.slice(0, corte + 1)} <em>{guia.h1.slice(corte + 2)}</em></> : guia.h1}
                </h1>
                <p className="ld">{guia.bajada}</p>
                <ul className="bp-pun bp-recibes">{recibes.map((r) => <li key={r}>{r}</li>)}</ul>
                {precioGuia && (
                  <p className="bp-precio">
                    <strong>${precioGuia.valor.toLocaleString('es-CO')}</strong>{' '}
                    <span>{precioGuia.moneda} · precio en Hotmart para Colombia{oferta ? `, antes del cupón ${PROMOCION.codigo}` : ''}</span>
                  </p>
                )}
                <div className="act">
                  <BotonComprar guia={guia} origen="hero" />
                  <Boton tono="s" href="#dudas">Tengo una pregunta</Boton>
                </div>
                <ul className="pf">
                  <li><Lock className="i" aria-hidden="true" />Pago seguro en Hotmart</li>
                  <li><ShieldCheck className="i" aria-hidden="true" />Con la garantía de reembolso de Hotmart</li>
                </ul>
                {guia.aviso && <p className="bp-nota">{guia.aviso}</p>}
              </div>
              <div className={`bp-tapa${esPortadaFinal(guia.portada) ? '' : ' cuadrada'}`}><Portada guia={guia} principal /></div>
            </div>
          </section>
        </Pg>

        {oferta && (
          <section className="in-sec in-sec--lila">
            <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
              <div className="in-tit in-tit--sin">
                <h2>{PROMOCION.porcentaje} % de descuento con el cupón {PROMOCION.codigo}</h2>
                <p>Válido hasta el {PROMOCION.fechaTexto}. Úsalo al pagar en Hotmart.</p>
              </div>
              <div className="in-form">
                <CuponCopiable origen={`guia-${guia.slug}`} />
                <p className="bp-termina">Termina en</p>
                <CuentaRegresiva />
              </div>
            </div>
          </section>
        )}

        <Pg>
          <section className="s2">
            <div className="wrap">
              <div className="s2h"><h2>¿Te pasa esto?</h2></div>
              <ul className="bp-dol">{guia.dolores.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </section>

          <section className="s2 pl">
            <div className={`wrap bp-dos${guia.incluye ? '' : ' bp-dos--par'}`}>
              <div>
                <div className="s2h"><h2>Al terminar podrás</h2></div>
                <ul className="bp-log">
                  {guia.logros.map((l) => <li key={l}><Check className="i" aria-hidden="true" />{l}</li>)}
                </ul>
                {guia.incluye && <ParaQuien guia={guia} />}
              </div>
              {guia.incluye ? (
                <div>
                  <h2 className="bp-h2">Así está organizada por dentro</h2>
                  <Plegables
                    items={guia.incluye.map(([bloque, items], i) => ({
                      titulo: bloque,
                      abierto: i === 0,
                      cuerpo: <ul className="bp-pun">{items.map((it) => <li key={it}>{it}</li>)}</ul>,
                    }))}
                  />
                </div>
              ) : <ParaQuien guia={guia} />}
            </div>
          </section>

          <section className="s2">
            <div className="wrap bp-autora">
              <img src="/img/karla-real.jpg" alt="Karla Hernández, química farmacéutica clínica" width="180" height="180" loading="lazy" />
              <div>
                <h2>Quién la escribió</h2>
                <p>{marca.autora}</p>
                <p className="bp-txt"><Link to="/autores/karla-hernandez">Conoce a la autora</Link></p>
              </div>
              {guia.prueba && (
                <dl aria-label="Resultados reales de la autora">
                  {guia.prueba.map(([n, texto]) => <div key={texto}><dt>{n}</dt><dd>{texto}</dd></div>)}
                </dl>
              )}
            </div>
          </section>

          {/* En pocas palabras, y los artículos gratis del mismo tema (grupo temático). */}
          <LecturasDeGuia guia={guia} />
        </Pg>

        <section className="in-sec" id="dudas">
          <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
            <div>
              <div className="in-tit in-tit--sin">
                <h2>¿Es para ti? Pregúntanos</h2>
                <p>Déjanos tus datos y seguimos por WhatsApp. Te respondemos lo que necesitas saber antes de comprar.</p>
              </div>
              <div className="pg bp in-pg bp-compra">
                <BotonComprar guia={guia} origen="oferta" />
                <Boton tono="s" href={guia.venta} externo onClick={() => trackEvent('guia_venta_click', { slug: guia.slug })}>Ver en Hotmart</Boton>
                <p className="bp-nota">El precio en tu moneda y los medios de pago aparecen en Hotmart antes de pagar.</p>
              </div>
            </div>
            <CajaFormulario titulo="Resuelve tus dudas"><FormularioDuda guia={guia} /></CajaFormulario>
          </div>
        </section>

        <Pg>
          <section className="s2 pl" id="preguntas">
            <Dos titulo="Preguntas frecuentes">
              <Plegables items={preguntasDeGuia(guia).map(([q, a]) => ({ titulo: q, cuerpo: <p>{a}</p> }))} />
            </Dos>
          </section>

          {relacionadas.length > 0 && (
            <section className="s2">
              <div className="wrap">
                <div className="s2h"><h2>Otras guías de {marca.nombre}</h2></div>
                <ul className="bp-est bp-est--tres">
                  {relacionadas.map((g) => (
                    <li key={g.slug}>
                      <Link to={`/guia/${g.slug}`} onClick={() => trackEvent('guia_relacionada_click', { desde: guia.slug, hacia: g.slug })}>
                        <Portada guia={g} />
                        <small>{g.antetitulo}</small>
                        <h3>{g.titulo}</h3>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </Pg>
      </main>
      {guiaEsDePacientes(guia) && <AvisoDeSalud siempre />}
      <SiteFooter />

      {/* En el celular, la compra siempre a mano. */}
      <div className="ed-barra-movil bp-barra">
        <p>
          <span>{guia.titulo}</span>
          {oferta && <b>{PROMOCION.porcentaje} % OFF · {PROMOCION.codigo}</b>}
        </p>
        <div className="pg bp in-pg"><BotonComprar guia={guia} origen="barra-movil">{oferta ? `Comprar −${PROMOCION.porcentaje} %` : 'Comprar'}</BotonComprar></div>
      </div>
    </div>
  );
}

function ParaQuien({ guia }) {
  return (
    <div className="bp-quien">
      <h3>Para quién es</h3>
      <ul className="bp-pun">{guia.paraQuien.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}
