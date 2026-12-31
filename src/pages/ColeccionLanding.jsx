/**
 * ============================================================
 *  ColeccionLanding.jsx — /coleccion · Landing de TikTok Ads
 *
 *  Una sola acción: comprar la Colección en Hotmart. Sin menú ni enlaces
 *  a otras páginas (solo los legales, que TikTok exige). Pensada para el
 *  navegador interno de TikTok: vertical, liviana y con el pago en la
 *  misma pestaña, porque allí las ventanas nuevas suelen bloquearse.
 *
 *  Los textos y datos están en data/coleccion.js. No se indexa: la
 *  página para buscadores es /guia/coleccion-bienestar-tiroideo.
 * ============================================================
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import {
  COLECCION, GRUPOS, GUIAS, INCLUYE, LIMITE, META_COLECCION, NECESIDADES, PASOS, PREGUNTAS, PRODUCTO_TIKTOK, enlaceDePago,
} from '../data/coleccion';
import { EMAIL, waLink } from '../config/links';
import { RUTA_COLECCION } from '../config/anuncios';
import { clicEnComprar } from '../lib/tiktokPixel';
import { URGENCIA_CORTA } from '../lib/salud/normasPacientes';
import { trackEvent } from '../utils/analytics';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const contenedor = 'mx-auto w-full max-w-5xl px-5 sm:px-8';
const titulo = 'font-display text-[1.65rem] font-extrabold leading-[1.15] tracking-[-0.015em] text-edvanta-deep [text-wrap:balance] sm:text-4xl';

function Comprar({ boton, children, className = '', estilo = 'ed-btn--gradient ed-btn--lg' }) {
  const { search } = useLocation();
  return (
    <a
      href={enlaceDePago(boton, search)}
      onClick={() => {
        clicEnComprar(PRODUCTO_TIKTOK, boton);
        trackEvent('guia_compra_click', { slug: COLECCION.slug, marca: 'fst', origen: `landing-${boton}` });
      }}
      className={`ed-btn ${estilo} ${className}`}
    >
      {children}
      <ArrowRight className="ed-btn__arrow" aria-hidden="true" />
    </a>
  );
}

function Portada({ clave, className = '', ...props }) {
  const g = GUIAS[clave];
  return <img src={`/img/portadas/${g.portada}-400.webp`} alt={`Portada de la guía ${g.titulo}`} width="400" height="600" decoding="async" className={`h-auto rounded-md shadow-[0_18px_34px_-16px_rgba(3,29,92,.55)] ${className}`} {...props} />;
}

function PorDondeEmpezar() {
  const [id, setId] = useState(NECESIDADES[0].id);
  const elegida = NECESIDADES.find((n) => n.id === id);
  return (
    <section className={`${contenedor} py-14 sm:py-20`}>
      <h2 className={titulo}>¿Qué necesitas resolver primero?</h2>
      <p className="mt-3 max-w-xl text-base leading-7 text-edvanta-muted">Elige y te decimos por cuál guía empezar. Tu respuesta no se guarda ni se envía.</p>
      <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:gap-10">
        <div role="group" aria-label="Qué necesitas resolver primero" className="flex flex-col gap-2">
          {NECESIDADES.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={n.id === id}
              onClick={() => setId(n.id)}
              className={`min-h-12 rounded-[var(--ds-r)] border px-4 text-left text-base font-semibold transition-colors ${n.id === id ? 'border-edvanta-tealdark bg-edvanta-tealdark text-white' : 'border-edvanta-border bg-white text-edvanta-deep hover:border-edvanta-tealdark'}`}
            >
              {n.texto}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="rounded-[var(--ds-r-lg)] bg-[#DDF3F2] p-5 sm:p-7">
          <p className="font-display text-lg font-bold text-edvanta-deep">Empieza por estas {elegida.guias.length}, en este orden</p>
          <ol className="mt-4 space-y-4">
            {elegida.guias.map((clave, i) => (
              <li key={clave} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-display text-2xl font-extrabold leading-7 text-edvanta-tealdark" aria-hidden="true">{i + 1}</span>
                <div>
                  <p className="font-semibold leading-7 text-edvanta-deep">{GUIAS[clave].titulo}</p>
                  <p className="text-[15px] leading-6 text-edvanta-muted">{GUIAS[clave].texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-edvanta-tealdark/25 pt-4 text-[15px] leading-6 text-edvanta-deep">{elegida.consejo}</p>
        </div>
      </div>
    </section>
  );
}

export default function ColeccionLanding() {
  const botonHero = useRef(null);
  const [barra, setBarra] = useState(false);

  useEffect(() => {
    trackEvent('guia_vista', { slug: COLECCION.slug, marca: 'fst', origen: 'landing' });
    return updatePageSeo({
      title: META_COLECCION.titulo,
      description: META_COLECCION.descripcion,
      canonical: `${SITIO}${RUTA_COLECCION}`,
      image: `${SITIO}${META_COLECCION.imagen}`,
      robots: 'noindex,follow',
    });
  }, []);

  // La barra de compra aparece cuando el botón del inicio ya no se ve.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || !botonHero.current) return undefined;
    const io = new IntersectionObserver(([e]) => setBarra(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(botonHero.current);
    return () => io.disconnect();
  }, []);

  return (
    <div data-sin-revelado className="min-h-screen bg-white pb-24 lg:pb-0">
      <main>
        {/* Promesa, precio y botón en la primera pantalla del celular */}
        <section className="overflow-hidden bg-[#DDF3F2]">
          <div className={`${contenedor} grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:items-end md:gap-8`}>
            <div className="pt-5 md:pb-16 md:pt-10">
              <p className="flex items-center gap-2.5 text-[15px] font-bold text-edvanta-deep">
                <img src="/img/port-logofelizsintiroides.jpg" alt="" width="36" height="33" className="h-9 w-9 rounded-lg bg-white object-contain" />
                Feliz Sin Tiroides
              </p>
              <h1 className="mt-5 font-display text-[2.05rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-edvanta-deep [text-wrap:balance] sm:text-5xl md:mt-9">Tu tiroides, explicada por una química farmacéutica que vive sin la suya</h1>
              <p className="mt-4 max-w-lg text-[17px] leading-7 text-edvanta-deep/80">11 guías digitales para entender tus exámenes, tomar bien tu medicamento y organizar lo que comes.</p>
              <div ref={botonHero} className="mt-6">
                <Comprar boton="hero" className="w-full sm:w-auto">Comprar las 11 guías por {COLECCION.precio}</Comprar>
              </div>
              <p className="mt-3 text-sm leading-6 text-edvanta-deep/80">Un solo pago en {COLECCION.moneda}. Tarjeta, Nequi y otros medios en Hotmart. {COLECCION.garantiaDias} días de garantía.</p>
            </div>
            <div className="relative mx-auto mt-6 w-full max-w-[23rem] md:mt-8 md:max-w-none">
              <img
                src="/img/coleccion/karla-hernandez.webp"
                srcSet="/img/coleccion/karla-hernandez-440.webp 440w, /img/coleccion/karla-hernandez.webp 720w"
                sizes="(min-width: 768px) 420px, 300px"
                alt="Karla Hernández, química farmacéutica y autora de las guías"
                width="720" height="927" fetchpriority="high"
                className="ml-auto h-auto w-[78%] md:w-[88%]"
              />
              <div className="absolute bottom-0 left-0 flex w-[68%] items-end md:w-[62%]">
                <Portada clave="sintomas" className="relative z-10 w-1/2 translate-y-3 -rotate-3" />
                <Portada clave="comer" className="relative z-20 -ml-[3%] w-1/2 translate-y-6 rotate-2" />
              </div>
            </div>
          </div>
        </section>

        <PorDondeEmpezar />

        {/* Las 11, una por una */}
        <section className="border-t border-edvanta-border bg-edvanta-bg">
          <div className={`${contenedor} py-14 sm:py-20`}>
            <h2 className={titulo}>Las 11 guías que recibes</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
              {GRUPOS.map((g) => (
                <div key={g.titulo}>
                  <h3 className="border-b-2 border-edvanta-tealdark pb-3 font-display text-lg font-bold text-edvanta-deep">{g.titulo}</h3>
                  <ul className="divide-y divide-edvanta-border">
                    {g.guias.map((clave) => (
                      <li key={clave} className="py-3.5">
                        <p className="font-semibold text-edvanta-deep">{GUIAS[clave].titulo}</p>
                        <p className="mt-0.5 text-[15px] leading-6 text-edvanta-muted">{GUIAS[clave].texto}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Comprar boton="lista" className="mt-9 w-full sm:w-auto">Quiero las 11 guías</Comprar>
          </div>
        </section>

        {/* Autora y límites */}
        <section className={`${contenedor} grid gap-10 py-14 sm:py-20 md:grid-cols-2 md:gap-14`}>
          <div>
            <h2 className={titulo}>Las escribió alguien que está de los dos lados</h2>
            <p className="mt-4 text-base leading-7 text-edvanta-muted">Karla Hernández es química farmacéutica clínica de la Universidad del Atlántico y vive sin tiroides. Conoce los medicamentos por su profesión y las dudas de paciente, por su propia historia.</p>
          </div>
          <div className="rounded-[var(--ds-r-lg)] bg-[#EEE8FC] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold leading-snug text-edvanta-deep">Lo que no prometemos</h2>
            <p className="mt-3 text-base leading-7 text-edvanta-deep/85">{LIMITE}</p>
          </div>
        </section>

        {/* Oferta */}
        <section className="bg-[#031D5C] text-white">
          <div className={`${contenedor} grid gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] md:items-center md:gap-14`}>
            <img src="/img/portadas/coleccion-bienestar-tiroideo-400.webp" alt={`Portada de la ${COLECCION.nombre}`} width="400" height="600" loading="lazy" decoding="async" className="mx-auto h-auto w-44 rounded-lg shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)] sm:w-56 md:w-full md:max-w-[17rem]" />
            <div>
              <h2 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">{COLECCION.nombre}</h2>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                <span className="font-display text-5xl font-extrabold tracking-[-0.03em] text-white">{COLECCION.precio}</span>
                <span className="text-base text-[#DDE7FB]">{COLECCION.moneda}, un solo pago</span>
              </p>
              <ul className="mt-6 space-y-2.5">
                {INCLUYE.map((t) => <li key={t} className="flex gap-3 text-base leading-7 text-white"><Check className="mt-1 h-5 w-5 shrink-0 text-[#5FD3DA]" aria-hidden="true" />{t}</li>)}
              </ul>
              <Comprar boton="oferta" estilo="ed-btn--white ed-btn--lg" className="mt-8 w-full sm:w-auto">Comprar ahora en Hotmart</Comprar>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[#DDE7FB]">{COLECCION.garantiaDias} días de garantía según las condiciones de Hotmart. Si compras desde otro país, ves el precio en tu moneda antes de pagar.</p>
            </div>
          </div>
        </section>

        {/* Qué pasa al comprar, y dudas */}
        <section className={`${contenedor} grid gap-12 py-14 sm:py-20 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-14`}>
          <div>
            <h2 className={titulo}>Así recibes las guías</h2>
            <ol className="mt-6 space-y-5">
              {PASOS.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="font-display text-2xl font-extrabold leading-7 text-edvanta-tealdark" aria-hidden="true">{i + 1}</span>
                  <div>
                    <p className="font-semibold leading-7 text-edvanta-deep">{t}</p>
                    <p className="text-[15px] leading-6 text-edvanta-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className={titulo}>Antes de comprar</h2>
            <div className="mt-4 divide-y divide-edvanta-border border-b border-edvanta-border">
              {PREGUNTAS.map(([q, a]) => (
                <details key={q} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold leading-6 text-edvanta-deep [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-edvanta-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-4 text-[15px] leading-7 text-edvanta-muted">{a}</p>
                </details>
              ))}
            </div>
            <a href={waLink('Hola, vi la colección de guías y tengo una pregunta antes de comprar.')} onClick={() => trackEvent('whatsapp_click', { location: 'landing_coleccion' })} className="ed-btn ed-btn--outline mt-6 w-full sm:w-auto">Tengo otra pregunta: WhatsApp</a>
          </div>
        </section>
      </main>

      {/* Quién vende y las políticas: TikTok las revisa. Enlaces normales
          (recargan la página) para que el píxel no siga en el resto del sitio. */}
      <footer className="border-t border-edvanta-border bg-edvanta-bg">
        <div className={`${contenedor} py-8 text-[13px] leading-6 text-edvanta-muted`}>
          <p>Feliz Sin Tiroides es un programa de Edvanta S.A.S., NIT 902.120.527-6, Medellín, Colombia. Contacto: <a href={`mailto:${EMAIL}`} className="font-semibold text-edvanta-deep underline">{EMAIL}</a>. El pago lo procesa Hotmart.</p>
          <p className="mt-2">Contenido educativo. No constituye diagnóstico ni tratamiento y no reemplaza a tu equipo de salud. Lo escribe y responde por él Karla Hernández, química farmacéutica clínica. {URGENCIA_CORTA}</p>
          <nav aria-label="Políticas" className="mt-3 flex flex-wrap gap-x-5">
            {[['/privacidad', 'Privacidad'], ['/tratamiento-de-datos', 'Tratamiento de datos'], ['/terminos', 'Términos'], ['/reembolsos', 'Reembolsos'], ['/descargo-medico', 'Aviso médico']].map(([href, t]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center font-semibold text-edvanta-deep underline underline-offset-4">{t}</a>
            ))}
          </nav>
        </div>
      </footer>

      {barra && (
        <div className="ed-barra-movil fixed inset-x-0 bottom-0 z-30 border-t border-edvanta-border bg-white px-4 pt-3 lg:hidden">
          <div className="mx-auto flex max-w-xl items-center gap-4">
            <p className="shrink-0 leading-tight text-edvanta-deep">
              <span className="block font-display text-xl font-extrabold">{COLECCION.precio}</span>
              <span className="block text-xs text-edvanta-muted">11 guías</span>
            </p>
            <Comprar boton="barra" estilo="ed-btn--gradient" className="flex-1">Comprar ahora</Comprar>
          </div>
        </div>
      )}
    </div>
  );
}
