/**
 * /comunidades — Grupos de apoyo para pacientes, uno por enfermedad.
 *
 * Es el hub que reúne las comunidades de pacientes y cuidadores.
 * Cada grupo lleva a su página, a su inscripción y a su WhatsApp (el
 * grupo o, si no hay enlace, el WhatsApp de Karla, +57 300 633 2244).
 * El diseño nuevo usa las clases .pg (components/contigo/PacientesPg).
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowRight, Bone, Brain, Droplet, Droplets, Flower2, Gem, Heart, HeartPulse, MessageCircle, Moon, Scale,
  ShieldCheck, Smile, Users, Utensils, Wind,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import {
  Antetitulo, Boton, BotonMas, BuscadorHero, Flotante, FotoHero, Icono, Migas, Pg, Preguntas,
} from '../components/contigo/PacientesPg';
import { COMUNIDADES, META_COMUNIDADES, PREGUNTAS_COMUNIDADES } from '../data/comunidadesSalud';
import { faqJsonLd } from '../lib/comunidades/seo';
import { HUBS_DE_LA_TANDA, TITULO_HUBS } from '../lib/articulosRelacionados';
import { trackEvent } from '../utils/analytics';
import { waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';

const ORIENTACION = waLink('Hola Karla, vengo de las comunidades de pacientes de edvanta.co. No sé qué comunidad elegir y quiero orientación.');

/** Sin tildes ni mayúsculas, para buscar «diabetes», «presion alta» o «tiroides». */
const plano = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const TEXTO_DE = new Map(COMUNIDADES.map((c) => [c.slug, plano([c.nombre, c.titulo, c.resumen, c.apoyo?.corto, ...(c.keywords || []), ...(c.paraQuien || [])].join(' '))]));

const ICONOS = {
  tiroides: Heart,
  'hipertension-arterial': HeartPulse,
  'diabetes-tipo-2': Droplet,
  'colesterol-alto': HeartPulse,
  'insuficiencia-cardiaca': HeartPulse,
  asma: Wind,
  epoc: Wind,
  obesidad: Scale,
  'gastritis-y-reflujo': Utensils,
  'colon-irritable': Utensils,
  'infeccion-urinaria': Droplets,
  'artrosis-y-dolor-cronico': Bone,
  migrana: Brain,
  'ansiedad-e-insomnio': Moon,
  'enfermedad-renal-cronica': Droplets,
  'fibrilacion-auricular': Activity,
  'salud-mental': Smile,
  'osteoporosis-y-menopausia': Flower2,
  'calculos-renales': Gem,
};

const PASOS = [
  ['Eliges tu grupo', 'Busca tu enfermedad en la lista. Puedes inscribirte con la encuesta de un minuto o entrar de una vez.'],
  ['Entras al grupo de WhatsApp', '«Entrar al grupo» te lleva directo al grupo de esa enfermedad. Lee las reglas al llegar; dentro del grupo no se vende nada.'],
  ['Sigues con contenido', 'Artículos revisados, herramientas interactivas y cursos con certificado cuando quieras profundizar.'],
];

const VISTA_INICIAL = 12;

export default function ComunidadesIndex() {
  const [q, setQ] = useState('');
  const [todos, setTodos] = useState(false);
  const visibles = useMemo(() => {
    const palabras = plano(q).split(/\s+/).filter((w) => w.length >= 2);
    if (!palabras.length) return COMUNIDADES;
    return COMUNIDADES.filter((c) => palabras.every((w) => TEXTO_DE.get(c.slug).includes(w)));
  }, [q]);
  useEffect(() => {
    if (q.trim().length < 3) return undefined;
    const t = setTimeout(() => trackEvent('community_search', { q: plano(q).slice(0, 40), resultados: visibles.length }), 900);
    return () => clearTimeout(t);
  }, [q, visibles.length]);
  useEffect(() => updatePageSeo({
    title: META_COMUNIDADES.titulo,
    description: META_COMUNIDADES.descripcion,
    canonical: 'https://edvanta.co/comunidades',
    type: 'website',
    jsonLdId: 'comunidades',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: META_COMUNIDADES.h1,
          description: META_COMUNIDADES.descripcion,
          url: 'https://edvanta.co/comunidades',
          inLanguage: 'es-CO',
          isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: 'https://edvanta.co' },
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@type': 'ItemList',
          itemListElement: COMUNIDADES.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.titulo,
            url: `https://edvanta.co${c.ruta}`,
          })),
        },
        faqJsonLd(PREGUNTAS_COMUNIDADES),
      ],
    },
  }), []);

  // El título publicado, con la segunda parte destacada como en el diseño.
  const [antes, despues] = META_COMUNIDADES.h1.split(/(?<=,) /);
  const buscando = Boolean(q.trim());
  const abierta = todos || buscando;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Comunidades' }]} />
          <section className="hc" data-sin-revelado>
            <div className="wrap">
              <div className="tx">
                <Antetitulo icono={Users}>Grupos de apoyo Edvanta</Antetitulo>
                <h1 className="h1 sm">{antes} {despues && <em>{despues}</em>}</h1>
                <p className="ld">
                  En línea, gratis y por WhatsApp. Experiencias, preguntas y educación clara, con Karla Hernández, química farmacéutica, como puerta de entrada. No son consultorios ni servicios de urgencias.
                </p>
                <BuscadorHero
                  id="buscar-grupo"
                  etiqueta="Escribe la enfermedad que tienes o que cuidas"
                  marcador="Escribe la enfermedad: diabetes, presión alta, tiroides…"
                  valor={q}
                  onCambio={setQ}
                  sugerencias={['Tiroides', 'Diabetes', 'Ansiedad']}
                  lista="lista"
                />
              </div>
              <div className="arc">
                <FotoHero
                  foto="grupos-de-apoyo"
                  alt="Una química farmacéutica con bata conversa con una paciente en un sofá y le toma la mano"
                  ancho={935}
                  alto={815}
                />
                <Flotante icono={MessageCircle} arriba="Gratis y por WhatsApp" texto={`${COMUNIDADES.length} grupos de apoyo`} />
              </div>
            </div>
          </section>

          <section className="s2 dr7" id="lista">
            <div className="wrap">
              <div className="pc-cab">
                <div className="s2h"><h2>Encuentra tu grupo de apoyo</h2></div>
                <a href={ORIENTACION} target="_blank" rel="noopener noreferrer" className="lk">
                  Pedir orientación por WhatsApp <Icono de={ArrowRight} />
                </a>
              </div>
              <p className="pc-nota"><Icono de={ShieldCheck} /><span>Acceso gratuito. No se comparten dosis ni datos clínicos.</span></p>
              <p className={buscando ? 'pc-cta' : 'pc-fuera'} aria-live="polite">
                {buscando ? `${visibles.length} ${visibles.length === 1 ? 'grupo' : 'grupos'} para «${q.trim()}»` : `${COMUNIDADES.length} grupos de apoyo, gratis y por WhatsApp`}
              </p>
              {visibles.length === 0 && (
                <div className="no0 pc-cta">
                  <h3>Aún no hay un grupo con ese nombre</h3>
                  <p>Escríbenos por WhatsApp: te orientamos y anotamos la enfermedad para abrir nuevos grupos.</p>
                  <Boton href={ORIENTACION} externo icono={MessageCircle}>Pedir orientación por WhatsApp</Boton>
                </div>
              )}
              <ul>
                {visibles.map((c, i) => (
                  <li key={c.slug} hidden={!abierta && i >= VISTA_INICIAL}>
                    <Link to={c.ruta}>
                      <span className="ci"><Icono de={ICONOS[c.slug] || Users} /></span>
                      <b>{c.nombre}</b>
                      <em><strong>{c.titulo}</strong>{c.resumen}</em>
                      <span className="ra"><Icono de={ArrowRight} /></span>
                    </Link>
                    <div className="pc-acc">
                      <Link to={`${c.ruta}#inscripcion`} aria-label={`Inscribirme gratis en ${c.nombre}`}>Inscribirme gratis</Link>
                      <a href={c.entrar} target="_blank" rel="nofollow noopener noreferrer" aria-label={`${c.entraAlGrupo ? 'Entrar al grupo de WhatsApp' : 'Escribir por WhatsApp'}: ${c.nombre}`}>
                        <Icono de={MessageCircle} />{c.entraAlGrupo ? 'Entrar al grupo' : 'WhatsApp'}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
              {!abierta && COMUNIDADES.length > VISTA_INICIAL && <BotonMas onClick={() => setTodos(true)} />}
            </div>
          </section>

          <section className="s2 pt dk" id="como-funciona">
            <div className="wrap">
              <div className="s2h"><h2>Cómo funciona</h2></div>
              <ol style={{ '--n': PASOS.length }}>
                {PASOS.map(([t, d], i) => (
                  <li key={t}><div><i aria-hidden="true">{i + 1}</i><h3>{t}</h3><p>{d}</p></div></li>
                ))}
              </ol>
            </div>
          </section>

          <section className="s2" id="preguntas">
            <div className="wrap">
              <div className="s2h"><h2>Preguntas sobre los grupos de apoyo</h2></div>
              <Preguntas items={PREGUNTAS_COMUNIDADES.map(([pregunta, a]) => ({ q: pregunta, a }))} />
            </div>
          </section>

          <section className="s2 te dr2">
            <div className="wrap">
              <div className="s2h"><h2>{TITULO_HUBS}</h2></div>
              <ul className="pc-temas">
                {HUBS_DE_LA_TANDA.map((a) => (
                  <li key={a.slug}><Link to={`/articulos/${a.slug}`}><b>{a.titulo}</b><Icono de={ArrowRight} /></Link></li>
                ))}
              </ul>
            </div>
          </section>

          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h">
                <h2>La información no alcanza; el acompañamiento ayuda</h2>
                <p>Si no sabes cuál elegir, escríbenos y te orientamos. Los grupos de apoyo son gratuitos y no reemplazan tu tratamiento.</p>
              </div>
              <div className="act">
                <Boton href={ORIENTACION} externo icono={MessageCircle}>Hablar con Karla por WhatsApp</Boton>
                <Boton to="/contigo" tono="s">Conocer Edvanta Contigo</Boton>
              </div>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
