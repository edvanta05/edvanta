/**
 * ============================================================
 *  FelizSinTiroides.jsx — /feliz-sin-tiroides
 *
 *  Feliz Sin Tiroides es el programa de Edvanta para pacientes
 *  tiroideos: comunidad, ebooks, la guía gratis de levotiroxina y la
 *  atención farmacéutica. Lleva el encabezado y el pie de Edvanta con la
 *  barra del programa, y las piezas del rediseño (clases .pg).
 *
 *  El orden es el de una visita: quién es la comunidad y qué se puede
 *  leer (ebooks), cómo unirse, qué se lleva gratis (la guía), con quién
 *  hablar (la atención) y qué más hay en el programa.
 *
 *  Regla FST: venta solo por Hotmart (sin precio, sin carrito).
 * ============================================================
 */

import { useEffect, useState } from 'react';
import {
  BookOpen, ChartLine, GraduationCap, Leaf, MessageCircle, Pill, Sparkles, UserRound, Users,
} from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import FstLeadForm from '../components/fst/FstLeadForm';
import {
  Antetitulo, Aviso, Boton, BotonMas, Enlace, HeroFoto, Icono, ListaSi, Migas, Pg, SeccionFormulario,
} from '../components/contigo/PacientesPg';
import { ebooks } from '../data/fst';
import { rutaDeGuia } from '../data/guiasVenta';
import { InsigniaDescuento } from '../components/edvanta/promo';
import { FST_COMMUNITY_URL, FST_COLECCION_HOTMART, waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import { trackLeadEvent } from '../lib/leadEvents';
import { trackFstClick } from '../lib/fstClicks';
import { portadaChica } from '../data/portadas';

const WA_ATENCION = 'Hola Karla, quiero conocer la atención farmacéutica personalizada.';

const buyUrl = (e) => e.checkoutUrl || e.hotmartUrl || FST_COLECCION_HOTMART;

// Todo lo que tiene el programa, con su dirección real.
const EXPLORA = [
  { label: 'Guías y ebooks', href: '#ebooks', icon: BookOpen, desc: 'Descarga inmediata en PDF, escritas en lenguaje de paciente.' },
  { label: 'Atención farmacéutica', href: '#atencion', icon: Pill, desc: 'Acompañamiento uno a uno, 100 % virtual.' },
  { label: 'Comunidad', href: FST_COMMUNITY_URL, external: true, icon: Users, desc: 'Miles de pacientes que se cuidan en compañía.' },
  { label: 'Vida 360', to: '/vida-360', icon: ChartLine, desc: 'Organiza medicación, exámenes y síntomas en un solo lugar.' },
  { label: 'NutriFST', to: '/nutrifst', icon: Sparkles, desc: 'Resuelve tus dudas de alimentación tiroidea.' },
  { label: 'Recetas', to: '/recetas', icon: Leaf, desc: 'Recetas pensadas para tu tiroides.' },
  { label: 'Academia', to: '/academia', icon: GraduationCap, desc: 'Cursos y formación en salud tiroidea.' },
  { label: 'Mi espacio', to: '/fst-app?modo=registro', icon: UserRound, desc: 'Crea tu cuenta y entra a tu espacio personal.' },
];

const BENEFICIOS = [
  'Organiza tus medicamentos y suplementos y aprende cuándo y cómo tomarlos sin tantas dudas.',
  'Entiende qué comer y qué evitar, sin perderte entre consejos contradictorios de redes sociales.',
  'Comprende mejor tus síntomas y tus resultados, para saber qué observar y qué preguntar en tus controles.',
  'Convierte la información que consumes en un plan claro para ti, con acompañamiento profesional.',
];

const VALORACION = [
  ['Duración', '45 minutos'],
  ['Modalidad', 'Videollamada'],
  ['Incluye', 'Informe escrito'],
  ['Contacto', 'WhatsApp directo'],
];

const enHotmart = { target: '_blank', rel: 'noopener noreferrer sponsored' };

/** Las cuatro del diseño, con su tema; después, el resto del catálogo. */
const DESTACADOS = {
  'fst-recien-diagnosticados-hipotiroidismo': 'Hipotiroidismo',
  'fst-levotiroxina-sin-sorpresas': 'Tratamiento',
  'fst-nutrir-hashimoto': 'Alimentación',
  'fst-insomnio-tiroides': 'Descanso',
};
const A_LA_VENTA = ebooks.filter((e) => e.featured || e.checkoutUrl || e.hotmartUrl);
const CATALOGO = [
  ...Object.keys(DESTACADOS).map((id) => A_LA_VENTA.find((e) => e.id === id)).filter(Boolean),
  ...A_LA_VENTA.filter((e) => !DESTACADOS[e.id]).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))),
];
const VISTA_INICIAL = 4;

function Ebook({ e, oculto, onComprar }) {
  const guia = rutaDeGuia(e.id);
  const destino = guia ? { to: guia } : { href: buyUrl(e), ...enHotmart };
  return (
    <Enlace {...destino} className="ebook" hidden={oculto} onClick={() => onComprar(e)}>
      <span className="bk3">
        {guia && <InsigniaDescuento className="absolute right-3 top-3 z-10" />}
        <img
          src={portadaChica(e.cover?.image)}
          alt={`Portada de ${e.name}`}
          width="400"
          height="600"
          loading="lazy"
          decoding="async"
        />
      </span>
      <small>{DESTACADOS[e.id] || e.tag}</small>
      <h3>{e.name}</h3>
      <p>{e.description}</p>
      <span className="ul">Ver el ebook</span>
    </Enlace>
  );
}

export default function FelizSinTiroides() {
  const [todos, setTodos] = useState(false);

  useEffect(() => {
    updatePageSeo({
      title: 'Feliz Sin Tiroides | Comunidad, ebooks y atención farmacéutica para pacientes tiroideos',
      description: 'La comunidad de pacientes tiroideos de habla hispana. Ebooks prácticos y atención farmacéutica personalizada con enfoque biopsicosocial.',
      canonical: 'https://edvanta.co/feliz-sin-tiroides',
      jsonLdId: 'feliz-sin-tiroides',
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Feliz Sin Tiroides', url: 'https://edvanta.co/feliz-sin-tiroides' },
    });
  }, []);

  const onComprar = (e) => {
    trackEvent('fst_ebook_click', { id: e.id });
    trackLeadEvent('hotmart_clicked', { productId: e.id, resourceName: e.name });
    trackFstClick({ section: 'coleccion', element: `cta_${e.id}`, label: e.name, destination: buyUrl(e) });
  };

  const alUnirse = (origen) => () => {
    trackEvent('fst_hero_click', { cta: 'comunidad' });
    trackLeadEvent('community_clicked', { source: origen });
    trackFstClick({ section: 'comunidad', element: 'cta_unirme', label: 'Unirme a la comunidad', destination: FST_COMMUNITY_URL });
  };

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Para pacientes', to: '/contigo' }, { label: 'Feliz Sin Tiroides' }]} />
          <HeroFoto
            estrecho
            foto="comunidad-tiroidea-en-el-jardin"
            alt="Tres mujeres conversan y ríen mientras toman té en una mesa de jardín"
          >
            <Antetitulo icono={Users}>Feliz Sin Tiroides</Antetitulo>
            <h1 className="h1 sm">Únete a la comunidad de pacientes tiroideos <em>más grande de habla hispana</em></h1>
            <p className="ld">Información clara, ebooks prácticos y acompañamiento profesional para que entiendas tu tiroides y tomes decisiones con seguridad.</p>
            <div className="act">
              <Boton href={FST_COMMUNITY_URL} externo icono={MessageCircle} onClick={alUnirse('hero')}>Unirme a la comunidad</Boton>
              <Boton href="#ebooks" tono="s">Explorar contenido</Boton>
            </div>
            <Aviso icono={Users}>Más de 10.000 pacientes con FST Tiroides Care</Aviso>
          </HeroFoto>

          {/* Ebooks */}
          <section id="ebooks" className="s2 sh">
            <div className="wrap">
              <div className="s2h">
                <h2>Ebooks para cuidar tu tiroides</h2>
                <p>Descarga inmediata en PDF, escritos en lenguaje de paciente y con enfoque responsable. La compra se hace en Hotmart.</p>
              </div>
              <div className="shg">
                {CATALOGO.map((x, i) => (
                  <Ebook key={x.id} e={x} oculto={!todos && i >= VISTA_INICIAL} onComprar={onComprar} />
                ))}
              </div>
              <div className="act">
                {!todos && CATALOGO.length > VISTA_INICIAL && (
                  <BotonMas onClick={() => setTodos(true)}>{`Ver todo el catálogo (${CATALOGO.length})`}</BotonMas>
                )}
                <Boton
                  href={FST_COLECCION_HOTMART}
                  {...enHotmart}
                  tono="s"
                  onClick={() => {
                    trackEvent('fst_ebook_click', { id: 'coleccion' });
                    trackLeadEvent('hotmart_clicked', { productId: 'fst-coleccion-sana', resourceName: 'Colección Sana tu Tiroides' });
                    trackFstClick({ section: 'coleccion', element: 'cta_coleccion_completa', label: 'Ver la Colección completa', destination: FST_COLECCION_HOTMART });
                  }}
                >
                  Ver la Colección completa
                </Boton>
              </div>
            </div>
          </section>

          {/* La comunidad */}
          <section id="comunidad" className="s2 dk">
            <div className="wrap">
              <div className="s2h">
                <h2>Más de 10.000 pacientes cuidan su salud tiroidea con FST Tiroides Care</h2>
                <p>La comunidad se reúne por WhatsApp. Es un espacio para compartir experiencias, no para consultas clínicas.</p>
                <Boton href={FST_COMMUNITY_URL} externo tono="w" icono={MessageCircle} onClick={alUnirse('comunidad')}>Unirme a la comunidad</Boton>
              </div>
            </div>
          </section>
        </Pg>

        {/* Guía gratis (captación) */}
        <SeccionFormulario
          id="guia-gratis"
          texto={(
            <>
              <div className="s2h">
                <h2>Tu guía de levotiroxina, sin costo</h2>
                <p>Horarios, alimentos e interacciones en lenguaje claro, para que tu tratamiento por fin funcione. Escrita por una Química Farmacéutica que también vive sin tiroides.</p>
              </div>
              <ListaSi items={['Horarios', 'Alimentos', 'Interacciones', 'PDF gratis']} />
              <div className="act">
                <Boton to="/recurso/levotiroxina" tono="s">Conoce la guía por dentro</Boton>
              </div>
            </>
          )}
        >
          <FstLeadForm compact />
        </SeccionFormulario>

        <Pg>
          {/* Atención farmacéutica */}
          <section id="atencion" className="s2 sv">
            <div className="wrap">
              <div>
                <div className="s2h">
                  <h2>Atención farmacéutica personalizada</h2>
                  <p>Medicación, alimentación y bienestar emocional, en una sola conversación. Enfoque biopsicosocial y 100 % virtual.</p>
                </div>
                <ListaSi items={BENEFICIOS} />
              </div>
              <div className="svv">
                <div className="plv">
                  <b>Valoración inicial</b>
                  <p>Una videollamada conmigo para revisar tu caso completo.</p>
                  <dl className="pc-dl">
                    {VALORACION.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                  <Boton
                    href={waLink(WA_ATENCION)}
                    externo
                    icono={MessageCircle}
                    onClick={() => {
                      trackEvent('fst_atencion_click');
                      trackLeadEvent('pharmaceutical_service_clicked', { source: 'landing' });
                      trackFstClick({ section: 'servicios', element: 'cta_atencion', label: 'Conocer atención farmacéutica', destination: waLink(WA_ATENCION) });
                    }}
                  >
                    Conocer la atención
                  </Boton>
                  <p className="pc-nota">No sustituye la consulta con tu médico tratante.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Todo el programa */}
          <section className="s2 dr4 pc-cuatro">
            <div className="wrap">
              <div className="s2h">
                <h2>Explora Feliz Sin Tiroides</h2>
                <p>Guías, herramientas, comunidad y tu espacio personal para acompañar tu proceso.</p>
              </div>
              <ul className="pc-lis">
                {EXPLORA.map((item) => (
                  <li key={item.label}>
                    <Enlace to={item.to} href={item.href} externo={item.external} onClick={item.external ? alUnirse('explora') : undefined}>
                      <span className="ci"><Icono de={item.icon} /></span>
                      <b>{item.label}</b>
                      <em>{item.desc}</em>
                    </Enlace>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
