/**
 * ============================================================
 *  Unete.jsx — /unete/:publico · Registro rápido para LinkedIn
 *
 *  Página corta, rápida y sin distracciones (sin menú ni pie largo):
 *  una promesa, una persona, cinco datos y un botón. El área llega en
 *  el enlace (?area=calidad) y la publicación que trajo a la persona
 *  en los utm (?utm_source=linkedin&utm_campaign=…).
 *
 *  Al enviar: se guarda en el CRM (se clasifica sola), la persona ve su
 *  enlace gratis en pantalla y lo recibe por correo. En asesorías se
 *  abre WhatsApp para agendar.
 * ============================================================
 */

import { useEffect, useId, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, Check, Lock, Mail } from 'lucide-react';
import { Icono, Pg } from '../components/programas/Piezas';
import { BotonWhatsApp, enlaceWhatsApp, irAWhatsApp, prepararVentana } from '../components/edvanta/embudo';
import { CuentaRegresiva, CuponCopiable } from '../components/edvanta/promo';
import { promoActiva } from '../data/promocion';
import { AREAS_PROFESIONALES, PAISES, PROFESIONES, QUIEN_ERES, UNETE, areasDelEnlace } from '../data/embudoLinkedin';
import { GUIAS_VENTA } from '../data/guiasVenta';
import { enviarSolicitud } from '../lib/solicitudes';
import { trackEvent } from '../utils/analytics';
import { updatePageSeo } from '../utils/seo';
import { portadaChica } from '../data/portadas';

const PAIS_POR_REGION = {
  CO: 'Colombia', MX: 'México', PE: 'Perú', EC: 'Ecuador', CL: 'Chile', AR: 'Argentina', VE: 'Venezuela', BO: 'Bolivia',
  PY: 'Paraguay', UY: 'Uruguay', CR: 'Costa Rica', PA: 'Panamá', GT: 'Guatemala', HN: 'Honduras', SV: 'El Salvador',
  NI: 'Nicaragua', DO: 'República Dominicana', PR: 'Puerto Rico', CU: 'Cuba', ES: 'España', US: 'Estados Unidos', BR: 'Brasil',
};
const paisProbable = () => {
  try {
    const region = (navigator.languages || [navigator.language]).map((l) => String(l).split('-')[1]).find(Boolean);
    return PAIS_POR_REGION[String(region || '').toUpperCase()] || '';
  } catch { return ''; }
};

const GUIA = Object.fromEntries(GUIAS_VENTA.map((g) => [g.slug, g]));

function Chip({ activo, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={activo} className="pru-chip">
      {activo && <Check aria-hidden="true" />}
      {children}
    </button>
  );
}

/** Lo que la persona ve al terminar: su enlace, sin esperar el correo. */
function Resultado({ publico, conf, datos }) {
  const nombre = datos.nombre.trim().split(/\s+/)[0];
  const area = AREAS_PROFESIONALES.find((a) => a.nombre === datos.areas[0]);
  const guias = (area?.guias || []).map((s) => GUIA[s]).filter(Boolean);
  const msgWa = `Hola, equipo Edvanta. Soy ${nombre}. Me registré en ${conf.antetitulo.split('·')[0].trim().toLowerCase()}${datos.areas.length ? ` (${datos.areas.join(', ')})` : ''}.`;

  const tarjetaGuia = (g) => (
    <Link key={g.slug} to={`/guia/${g.slug}`} onClick={() => trackEvent('unete_resultado_click', { publico, destino: g.slug })} className="pru-guia">
      {g.portada && <img src={portadaChica(g.portada)} alt="" width="56" height="84" loading="lazy" decoding="async" />}
      <span>{g.titulo}</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  );

  let principal = null;
  let extra = null;
  if (publico === 'guias') {
    principal = guias.length
      ? <>{promoActiva() && <CuponCopiable origen="unete-guias-listo" />}{guias.map(tarjetaGuia)}</>
      : <Link to="/guias" className="prf-bt">Ver las guías <ArrowRight aria-hidden="true" /></Link>;
  } else if (publico === 'pacientes') {
    principal = <Link to="/contigo#gratis" className="prf-bt">Ver mis recursos gratis <ArrowRight aria-hidden="true" /></Link>;
    extra = <Link to="/recurso/levotiroxina" className="prf-bt prf-bt--s">Guía gratis de levotiroxina</Link>;
  } else if (publico === 'instituciones' || publico === 'asesorias') {
    principal = <BotonWhatsApp mensaje={msgWa} origen={`unete-${publico}-listo`} tamano="ed-btn--lg ed-btn--block">{publico === 'asesorias' ? 'Agendar por WhatsApp' : 'Avanzar por WhatsApp'}</BotonWhatsApp>;
  } else {
    const destino = area?.escuela ? `/escuelas/${area.escuela}` : '/cursos';
    principal = <Link to={destino} onClick={() => trackEvent('unete_resultado_click', { publico, destino })} className="prf-bt">{area ? `Ver los cursos de ${area.nombre}` : 'Ver los cursos'} <ArrowRight aria-hidden="true" /></Link>;
    if (publico === 'profesionales' && guias.length) extra = <><p>Y la guía para tu área</p>{tarjetaGuia(guias[0])}</>;
  }

  return (
    <div className="pru-listo" role="status">
      <span className="pru-ok"><Check aria-hidden="true" /></span>
      <h2>¡Listo, {nombre}!</h2>
      <p>
        {publico === 'instituciones' ? 'Recibimos tu solicitud. Te contactaremos para armar la propuesta.'
          : publico === 'asesorias' ? 'Abrimos WhatsApp para agendar tu asesoría. Si no se abrió, toca el botón.'
            : 'Aquí tienes tu enlace. También te lo enviamos al correo.'}
      </p>
      <div className="pru-pasos">{principal}{extra}</div>
      {publico !== 'instituciones' && publico !== 'asesorias' && (
        <BotonWhatsApp mensaje={msgWa} origen={`unete-${publico}-listo`} className="mt-3" tamano="ed-btn--block">¿Dudas? Escríbenos</BotonWhatsApp>
      )}
      <p className="pru-nota"><Mail aria-hidden="true" />Revisa también tu correo, incluida la carpeta de promociones.</p>
    </div>
  );
}

export default function Unete() {
  const { publico } = useParams();
  const conf = UNETE[publico];
  const { search } = useLocation();
  const base = useId();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const [datos, setDatos] = useState(() => ({
    nombre: '', correo: '', pais: paisProbable(), profesion: '', rol: '', institucion: '', cargo: '', whatsapp: '',
    areas: conf ? areasDelEnlace(params.get('area'), conf.areas) : [],
    aceptaTratamiento: false, aceptaNovedades: false, sitioWeb: '',
  }));
  const [estado, setEstado] = useState('editando');
  const [error, setError] = useState(null);
  const poner = (c, v) => setDatos((d) => ({ ...d, [c]: v }));

  useEffect(() => {
    if (!conf) return;
    updatePageSeo({
      title: `${conf.titulo} | Edvanta`,
      description: conf.bajada,
      canonical: `https://edvanta.co/unete/${publico}`,
      image: `https://edvanta.co${conf.og}`,
      robots: 'noindex,follow',
    });
    trackEvent('unete_vista', { publico, campana: params.get('utm_campaign') || null });
  }, [conf, publico, params]);

  if (!conf) return <Navigate to="/unete/profesionales" replace />;

  const alternarArea = (nombre) => setDatos((d) => {
    if (conf.unaSola) return { ...d, areas: d.areas[0] === nombre ? [] : [nombre] };
    return { ...d, areas: d.areas.includes(nombre) ? d.areas.filter((x) => x !== nombre) : [...d.areas, nombre] };
  });

  const enviar = async (e) => {
    e.preventDefault();
    if (!datos.areas.length) { setError(`Elige al menos una opción en «${conf.pregunta || '¿Qué área te interesa?'}».`); return; }
    setEstado('enviando');
    setError(null);
    const ventana = conf.abrirWhatsApp ? prepararVentana() : null;
    const utm = (k) => params.get(`utm_${k}`) || null;
    const r = await enviarSolicitud({
      tipo: conf.tipo,
      referencia: conf.referencia,
      nombre: datos.nombre,
      correo: datos.correo,
      pais: datos.pais || null,
      profesion: datos.profesion || null,
      rol: datos.rol || null,
      institucion: datos.institucion || null,
      cargo: datos.cargo || null,
      whatsapp: datos.whatsapp || null,
      areas: datos.areas,
      aceptaTratamiento: datos.aceptaTratamiento,
      aceptaNovedades: datos.aceptaNovedades,
      origen: `/unete/${publico}`,
      utmSource: utm('source') || (/linkedin/i.test(document.referrer) ? 'linkedin' : null),
      utmMedium: utm('medium'),
      utmCampaign: utm('campaign'),
      utmContent: utm('content') || params.get('post'),
      sitioWeb: datos.sitioWeb,
    });
    if (!r.ok) {
      ventana?.close();
      setEstado('editando');
      setError(r.error);
      return;
    }
    trackEvent('lead_enviado', { origen: 'unete', publico, area: datos.areas[0] || null, campana: params.get('utm_campaign') || null });
    if (ventana) irAWhatsApp(ventana, enlaceWhatsApp(`Hola, equipo Edvanta. Soy ${datos.nombre.trim()} y quiero agendar: ${datos.areas.join(', ')}.`));
    setEstado('listo');
  };

  const pide = (c) => conf.campos.includes(c);

  return (
    <div className="min-h-screen bg-white">
      <header className="prb-cab">
        <div className="prb-cab__in pru-cab">
          <Link to="/" className="prb-marca" aria-label="Edvanta, inicio"><img src="/img/logo-edvanta.png" alt="" width="931" height="512" /></Link>
          <a className="prb-es" href={enlaceWhatsApp(`Hola, equipo Edvanta. Tengo una pregunta sobre ${conf.antetitulo.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { origen: `unete-${publico}-cabecera` })}>¿Dudas? WhatsApp</a>
        </div>
      </header>

      <main className="pru">
        <div>
          <Pg className="pru-tx">
            <span className="hp">{conf.antetitulo}</span>
            <h1 className="h1">{conf.titulo}</h1>
            <p>{conf.bajada}</p>
            <ul className="pr-si">
              {conf.beneficios.map((b) => <li key={b}><Icono de={Check} />{b}</li>)}
            </ul>
          </Pg>
          <div className="pru-foto">
            <img src={conf.imagen} alt="" width="640" height="800" fetchpriority="high" decoding="async" />
          </div>
        </div>

        <div className="in-form prf-form pru-form">
            {conf.conOferta && promoActiva() && estado !== 'listo' && (
              <div className="pru-oferta">
                <CuponCopiable origen={`unete-${publico}`} />
                <div><p>Termina en</p><CuentaRegresiva /></div>
              </div>
            )}
            {estado === 'listo' ? <Resultado publico={publico} conf={conf} datos={datos} /> : (
              <form onSubmit={enviar}>
                <h2>Tus datos</h2>
                <div className="pru-campos">
                  <label htmlFor={`${base}-n`}>Nombre
                    <input id={`${base}-n`} required maxLength={120} autoComplete="name" value={datos.nombre} onChange={(e) => poner('nombre', e.target.value)} placeholder="Tu nombre" />
                  </label>
                  <label htmlFor={`${base}-c`}>Correo
                    <input id={`${base}-c`} type="email" required maxLength={160} autoComplete="email" value={datos.correo} onChange={(e) => poner('correo', e.target.value)} placeholder="tu@correo.com" />
                  </label>
                  <label htmlFor={`${base}-p`}>País
                    <select id={`${base}-p`} required value={datos.pais} onChange={(e) => poner('pais', e.target.value)}>
                      <option value="" disabled>Elige tu país</option>
                      {PAISES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </label>
                  {pide('profesion') && (
                    <label htmlFor={`${base}-pr`}>Profesión
                      <select id={`${base}-pr`} required value={datos.profesion} onChange={(e) => { const p = PROFESIONES.find(([t]) => t === e.target.value); setDatos((d) => ({ ...d, profesion: p[0], rol: p[1] })); }}>
                        <option value="" disabled>Elige tu profesión</option>
                        {PROFESIONES.map(([t]) => <option key={t}>{t}</option>)}
                      </select>
                    </label>
                  )}
                  {(pide('quienEres') || pide('profesionOPaciente')) && (
                    <label htmlFor={`${base}-q`}>{pide('quienEres') ? 'Soy' : 'Profesión'}
                      <select id={`${base}-q`} required value={datos.profesion} onChange={(e) => { const p = [...(pide('quienEres') ? [] : PROFESIONES), ...QUIEN_ERES].find(([t]) => t === e.target.value); setDatos((d) => ({ ...d, profesion: p[0], rol: p[1] })); }}>
                        <option value="" disabled>Elige una opción</option>
                        {(pide('quienEres') ? QUIEN_ERES : [...PROFESIONES, ...QUIEN_ERES.slice(0, 2)]).map(([t]) => <option key={t}>{t}</option>)}
                      </select>
                    </label>
                  )}
                  {pide('institucion') && (
                    <label htmlFor={`${base}-i`}>Institución
                      <input id={`${base}-i`} required maxLength={160} autoComplete="organization" value={datos.institucion} onChange={(e) => poner('institucion', e.target.value)} placeholder="Nombre de la institución" />
                    </label>
                  )}
                  {pide('cargo') && (
                    <label htmlFor={`${base}-g`}>Cargo
                      <input id={`${base}-g`} maxLength={120} autoComplete="organization-title" value={datos.cargo} onChange={(e) => poner('cargo', e.target.value)} placeholder="Tu cargo" />
                    </label>
                  )}
                  {(pide('whatsapp') || pide('whatsappOpcional')) && (
                    <label className={pide('institucion') ? undefined : 'pru-ancho'} htmlFor={`${base}-w`}>
                      WhatsApp {pide('whatsappOpcional') && <span className="pru-opc">(opcional)</span>}
                      <input id={`${base}-w`} type="tel" required={pide('whatsapp')} inputMode="tel" pattern="[+\d\s().-]{7,40}" maxLength={40} autoComplete="tel" value={datos.whatsapp} onChange={(e) => poner('whatsapp', e.target.value)} placeholder="+57 300 123 4567" />
                    </label>
                  )}
                </div>

                <fieldset>
                  <legend>{conf.pregunta || '¿Qué área te interesa?'} {!conf.unaSola && <span className="pru-opc">· elige las que quieras</span>}</legend>
                  <div className="pru-chips">
                    {conf.areas.map((a) => <Chip key={a.clave} activo={datos.areas.includes(a.nombre)} onClick={() => alternarArea(a.nombre)}>{a.nombre}</Chip>)}
                  </div>
                </fieldset>

                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={datos.sitioWeb} onChange={(e) => poner('sitioWeb', e.target.value)} className="hidden" />
                <div>
                  <label className="prf-acepto">
                    <input type="checkbox" required checked={datos.aceptaTratamiento} onChange={(e) => poner('aceptaTratamiento', e.target.checked)} />
                    <span>Autorizo a Edvanta a usar mis datos para enviarme lo que pedí, según la <Link to="/tratamiento-de-datos">política de tratamiento de datos</Link>.</span>
                  </label>
                  <label className="prf-acepto">
                    <input type="checkbox" checked={datos.aceptaNovedades} onChange={(e) => poner('aceptaNovedades', e.target.checked)} />
                    <span>Quiero recibir cursos, guías y novedades por correo.</span>
                  </label>
                </div>
                {error && <p role="alert" className="prf-error">{error}</p>}
                <button type="submit" disabled={estado === 'enviando'} aria-busy={estado === 'enviando' || undefined} className="prf-bt">
                  {estado === 'enviando' ? 'Enviando…' : conf.boton} <ArrowRight aria-hidden="true" />
                </button>
                <p className="pru-nota"><Lock aria-hidden="true" />Tus datos están protegidos. Sin spam: te das de baja cuando quieras.</p>
              </form>
            )}
        </div>
      </main>

      <footer className="prb-pie">
        <div className="pru-pie">
          <span>© {new Date().getFullYear()} Edvanta · Educación farmacéutica</span>
          <ul>
            <li><Link to="/privacidad">Privacidad</Link></li>
            <li><Link to="/tratamiento-de-datos">Tratamiento de datos</Link></li>
            <li><Link to="/">edvanta.co</Link></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
