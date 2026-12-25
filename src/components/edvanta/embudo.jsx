/**
 * ============================================================
 *  embudo.jsx — El embudo de ventas de edvanta.co
 *
 *  Cada página pública termina en una acción, y todas las acciones
 *  llevan a WhatsApp con lo que ya sabemos de la persona escrito en
 *  el mensaje. Antes de abrir el chat se guardan sus datos como
 *  solicitud de interés, para que nadie se pierda si no escribe.
 *
 *   seccionDeRuta          a qué público le habla la página.
 *   enlaceWhatsApp         wa.me con el mensaje armado.
 *   prepararVentana /      abren WhatsApp sin que el navegador lo
 *   irAWhatsApp            bloquee después de guardar los datos.
 *   BotonWhatsApp          el botón verde, igual en todo el sitio.
 *   BotonWhatsAppFlotante  siempre a mano, con el mensaje de la página.
 *   CierreDeVenta          el cierre de artículos y fichas, que no traen
 *                          una acción propia: oferta real, botón
 *                          principal y un formulario corto que guarda y
 *                          abre el chat. Las portadas no lo llevan: en el
 *                          diseño de dic-2026 su acción está en el héroe.
 *
 *  Las ofertas dicen solo lo que es cierto hoy: los cursos propios se
 *  estudian gratis y el certificado cuesta COP 60.000 por curso.
 * ============================================================
 */

import { useEffect, useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { waLink } from '../../config/links';
import { enviarSolicitud } from '../../lib/solicitudes';
import { trackEvent } from '../../utils/analytics';
import { PROMOCION, promoActiva } from '../../data/promocion';
import { Boton, CajaFormulario } from './instituciones';
import LogoWhatsApp from './LogoWhatsApp';

/* ── A quién le habla cada página ──────────────────────────── */

/** Rutas sin embudo: herramientas internas, pagos, textos legales y los programas con su propio canal de venta. */
const SIN_EMBUDO = [
  /^\/admin/, /^\/aula/, /^\/cuenta/, /^\/carrito/, /^\/pago/, /^\/checkout/, /^\/operacion/,
  /^\/feliz-sin-tiroides/, /^\/fst-app/, /^\/atenfarmaclinic/, /^\/vida-360/, /^\/mi-espacio/, /^\/mi-cuidado/,
  /^\/app\//, /^\/nutrifst/, /^\/levotiroxina/, /^\/recurso\/levotiroxina/,
  // Las páginas de venta y las encuestas por área ya traen su propio cierre.
  /^\/guia\//, /^\/encuesta\//, /^\/unete/,
  /^\/(terminos|privacidad|tratamiento-de-datos|reembolsos|descargo-medico)\/?$/,
];

export function seccionDeRuta(pathname = '/') {
  if (SIN_EMBUDO.some((r) => r.test(pathname))) return null;
  if (/^\/(instituciones|empresas|alianzas|afiliados)/.test(pathname)) return 'instituciones';
  if (/^\/(contigo|recurso|recetas|enfermedades|nutricion-tiroidea|medicamentos|salud|comunidades)(\/|$)/.test(pathname)) return 'contigo';
  if (/^\/(empleo|hoja-de-vida|practicas|linkedin|carreras|oportunidades|vitrina-de-talento|emprendimiento|orientacion-vocacional)/.test(pathname)) return 'carrera';
  return 'profesionales';
}

/** Páginas de lectura: se llega por el buscador y terminan sin otra acción. */
const CON_CIERRE = [
  /^\/(articulos|salud|medicamentos|vademecum|casos-clinicos|examenes|enfermedades|competencias)\/(?!categoria\/)[^/]+\/?$/,
  /^\/comunidad\/temas\/[^/]+\/[^/]+\/?$/,
];
export const llevaCierre = (pathname = '/') => seccionDeRuta(pathname) !== null && CON_CIERRE.some((r) => r.test(pathname));

export const OFERTAS = {
  profesionales: {
    antetitulo: 'Empieza hoy',
    titulo: 'Prueba la primera unidad. Certifícate con el curso completo.',
    texto: 'En cada curso de Edvanta la primera unidad es abierta. El curso completo, con certificado verificable, cuesta COP 60.000 si lo compras en tus primeros 7 días, en un solo pago.',
    puntos: ['Primera unidad abierta en cada curso', 'Curso completo con certificado: COP 60.000', 'Casos reales y quices en el aula'],
    principal: { to: '/cursos', texto: 'Ver los cursos' },
    whatsapp: 'Hola, equipo Edvanta. Quiero que me recomienden un curso para empezar.',
    formulario: 'Te recomendamos por dónde empezar',
  },
  instituciones: {
    antetitulo: 'Para tu equipo',
    titulo: 'Capacita a tu equipo con una propuesta a la medida.',
    texto: 'Conversamos antes de cotizar: nos cuentas las áreas, los perfiles y cuántas personas, y armamos la propuesta.',
    puntos: ['Propuesta según tus áreas y perfiles', 'Aula virtual, en vivo o combinada', 'Regentes, auxiliares, técnicos y dirección'],
    principal: { to: '/instituciones#solicitar-propuesta', texto: 'Solicitar propuesta' },
    whatsapp: 'Hola, equipo Edvanta. Quiero una propuesta de capacitación para mi organización.',
    formulario: 'Te llamamos para armar tu propuesta',
  },
  contigo: {
    antetitulo: 'Edvanta Contigo',
    titulo: 'Aprende a cuidarte, gratis y a tu ritmo.',
    texto: 'Guía, curso, retos y recetas sin costo para pacientes y cuidadores, con información clara sobre tus medicamentos.',
    puntos: ['Guía, curso, retos y recetas gratis', 'Comunidad gratuita', 'Educativo: no reemplaza a tu equipo de salud'],
    principal: { to: '/contigo#gratis', texto: 'Empezar gratis' },
    whatsapp: 'Hola, equipo Edvanta Contigo. Quiero orientación sobre las guías y cursos para pacientes.',
    formulario: 'Te orientamos por WhatsApp',
  },
  carrera: {
    antetitulo: 'Tu carrera',
    titulo: 'Prepárate para tu próximo empleo farmacéutico.',
    texto: 'Arma tu hoja de vida, mejora tu perfil y demuestra lo que sabes con cursos con certificado verificable.',
    puntos: ['Hoja de vida con diseños listos', 'Cursos con certificado verificable', 'Guías de empleo, prácticas y LinkedIn'],
    principal: { to: '/hoja-de-vida/crear', texto: 'Crear mi hoja de vida' },
    whatsapp: 'Hola, equipo Edvanta. Quiero orientación para mi carrera farmacéutica.',
    formulario: 'Te orientamos por WhatsApp',
  },
};

/* ── WhatsApp ───────────────────────────────────────────────── */

export const enlaceWhatsApp = (mensaje) => waLink(mensaje);

/**
 * Los navegadores bloquean las ventanas que se abren después de esperar
 * al servidor. Por eso la ventana se abre en el clic, vacía, y se lleva a
 * WhatsApp cuando los datos ya quedaron guardados.
 */
export function prepararVentana() {
  try { return window.open('', '_blank'); } catch { return null; }
}

/** Devuelve false si no se pudo abrir: la página muestra entonces el botón. */
export function irAWhatsApp(ventana, url) {
  if (!ventana || ventana.closed) return false;
  try {
    ventana.opener = null;
    ventana.location.href = url;
    return true;
  } catch {
    return false;
  }
}

/** El botón de WhatsApp de todo el sitio: verde, reconocible, con el mensaje armado. */
export function BotonWhatsApp({ mensaje, origen, children = 'Escribir por WhatsApp', className = '', tamano = '' }) {
  const { pathname } = useLocation();
  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { origen, ruta: pathname })}
      className={`ed-btn ed-btn--whatsapp ${tamano} ${className}`}
    >
      <LogoWhatsApp />
      {children}
    </a>
  );
}

/* ── Botón flotante ─────────────────────────────────────────── */

export function BotonWhatsAppFlotante() {
  const { pathname } = useLocation();
  const seccion = seccionDeRuta(pathname);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!seccion) return undefined;
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, [seccion]);

  if (!seccion || !visible) return null;
  const titulo = typeof document !== 'undefined' ? document.title.split('|')[0].split('·')[0].trim() : '';
  const mensaje = titulo
    ? `Hola, equipo Edvanta. Estoy viendo «${titulo}» y tengo una pregunta.`
    : OFERTAS[seccion].whatsapp;

  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { origen: 'flotante', ruta: pathname })}
      className="ed-wa-flotante"
    >
      <LogoWhatsApp className="h-6 w-6" />
      <span className="ed-wa-flotante__texto">¿Te ayudamos?</span>
    </a>
  );
}

/* ── Cierre de venta ────────────────────────────────────────── */

/** Formularios propios de la página: si existe uno, el cierre no repite otro. */
const FORMULARIOS_DE_PAGINA = ['encuesta', 'solicitar-propuesta'];

function FormularioCorto({ seccion, oferta }) {
  const { pathname } = useLocation();
  const base = useId();
  const [datos, setDatos] = useState({ nombre: '', whatsapp: '', correo: '', aceptaTratamiento: false, aceptaNovedades: false, sitioWeb: '' });
  const [estado, setEstado] = useState('editando');
  const [error, setError] = useState(null);
  const poner = (c, v) => setDatos((d) => ({ ...d, [c]: v }));

  const mensaje = () => `${oferta.whatsapp.replace(/\.$/, '')}. Soy ${datos.nombre.trim()}.`;

  const enviar = async (e) => {
    e.preventDefault();
    setEstado('enviando');
    setError(null);
    const ventana = prepararVentana();
    const r = await enviarSolicitud({
      tipo: 'interes',
      referencia: `cierre-${seccion}`,
      nombre: datos.nombre,
      correo: datos.correo,
      whatsapp: datos.whatsapp,
      mensaje: `Pidió orientación por WhatsApp desde ${pathname}`,
      aceptaTratamiento: datos.aceptaTratamiento,
      aceptaNovedades: datos.aceptaNovedades,
      origen: pathname,
      sitioWeb: datos.sitioWeb,
    });
    if (!r.ok) {
      ventana?.close();
      setEstado('editando');
      setError(r.error);
      return;
    }
    trackEvent('lead_enviado', { origen: 'cierre', seccion, ruta: pathname });
    irAWhatsApp(ventana, enlaceWhatsApp(mensaje()));
    setEstado('listo');
  };

  if (estado === 'listo') {
    return (
      <div className="ds-desplegado text-center">
        <p className="font-display text-xl font-bold text-edvanta-deep">¡Listo, {datos.nombre.split(' ')[0]}!</p>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-edvanta-muted">
          Guardamos tus datos y abrimos WhatsApp. Si no se abrió, toca el botón.
        </p>
        <BotonWhatsApp mensaje={mensaje()} origen="cierre-listo" className="mt-5" tamano="ed-btn--block">Abrir WhatsApp</BotonWhatsApp>
      </div>
    );
  }

  const campo = 'mt-1 min-h-11 w-full rounded-[var(--ds-r-sm)] border border-edvanta-border bg-white px-3 text-[15px] font-normal text-edvanta-deep outline-none transition focus:border-edvanta-teal focus:ring-2 focus:ring-edvanta-teal/25';
  return (
    <form onSubmit={enviar}>
      <p className="font-display text-lg font-bold text-edvanta-deep">{oferta.formulario}</p>
      <p className="mt-1 text-sm text-edvanta-muted">Déjanos tus datos y seguimos la conversación en WhatsApp.</p>
      <div className="mt-4 space-y-3">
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
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={datos.sitioWeb} onChange={(e) => poner('sitioWeb', e.target.value)} className="hidden" />
      <label className="mt-4 flex items-start gap-2.5 text-[13px] leading-5 text-edvanta-muted">
        <input type="checkbox" required checked={datos.aceptaTratamiento} onChange={(e) => poner('aceptaTratamiento', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#0F7480]" />
        <span>Autorizo a Edvanta a usar estos datos para responderme, según la <Link to="/tratamiento-de-datos" className="font-semibold text-edvanta-blue underline">política de tratamiento de datos</Link>.</span>
      </label>
      <label className="mt-2 flex items-start gap-2.5 text-[13px] leading-5 text-edvanta-muted">
        <input type="checkbox" checked={datos.aceptaNovedades} onChange={(e) => poner('aceptaNovedades', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#0F7480]" />
        <span>Quiero recibir avisos de cursos nuevos.</span>
      </label>
      {error && <p role="alert" className="mt-3 rounded-[var(--ds-r-sm)] bg-[#FEF3F2] px-3 py-2 text-sm font-semibold text-[#B42318]">{error}</p>}
      <button type="submit" disabled={estado === 'enviando'} aria-busy={estado === 'enviando' || undefined} className="ed-btn ed-btn--whatsapp ed-btn--block mt-5">
        <LogoWhatsApp />
        {estado === 'enviando' ? 'Guardando…' : 'Seguir por WhatsApp'}
      </button>
    </form>
  );
}

/**
 * El cierre de las páginas de lectura. Va justo antes del pie de página.
 * Si la página ya tiene su propio formulario (la encuesta o la solicitud
 * de propuesta), el cierre muestra solo las acciones, sin repetirlo.
 */
export function CierreDeVenta() {
  const { pathname, hash } = useLocation();
  const seccion = seccionDeRuta(pathname);
  const [conFormulario, setConFormulario] = useState(false);

  useEffect(() => {
    setConFormulario(!FORMULARIOS_DE_PAGINA.some((id) => document.getElementById(id)));
  }, [pathname, hash]);

  if (!llevaCierre(pathname)) return null;
  const oferta = OFERTAS[seccion];
  const principalEnLaPagina = oferta.principal.to.split('#')[0] === pathname && oferta.principal.to.includes('#');
  const destino = principalEnLaPagina ? `#${oferta.principal.to.split('#')[1]}` : oferta.principal.to;

  return (
    <section aria-labelledby="cierre-de-venta" className="in-sec in-sec--claro cierre">
      <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
        <div>
          <div className="in-tit in-tit--sin">
            <h2 id="cierre-de-venta">{oferta.titulo}</h2>
            <p>{oferta.texto}</p>
          </div>
          <ul className="in-lista">
            {oferta.puntos.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}
          </ul>
          {promoActiva() && seccion !== 'instituciones' && (
            <p className="in-nota">
              <Link to="/ofertas" onClick={() => trackEvent('cierre_promo_click', { seccion })}>
                −{PROMOCION.porcentaje} % en guías con el cupón <strong>{PROMOCION.codigo}</strong> hasta el {PROMOCION.fechaTexto}
              </Link>
            </p>
          )}
          <div className="pg in-pg cierre-acc">
            <Boton
              {...(destino.startsWith('#') ? { href: destino } : { to: destino })}
              onClick={() => trackEvent('cierre_click', { seccion, destino })}
            >
              {oferta.principal.texto}
            </Boton>
          </div>
          {!conFormulario && <BotonWhatsApp mensaje={oferta.whatsapp} origen={`cierre-${seccion}`} tamano="ed-btn--lg" />}
        </div>
        {conFormulario && (
          <CajaFormulario>
            <FormularioCorto seccion={seccion} oferta={oferta} />
          </CajaFormulario>
        )}
      </div>
    </section>
  );
}
