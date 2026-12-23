/**
 * ============================================================
 *  ContigoHome.jsx — /contigo (inicio de pacientes)
 *
 *  El héroe de Edvanta Contigo y las rutas por condición (diseño nuevo,
 *  .pg); enseguida el catálogo de guías: lo más nuevo, lo gratis, las
 *  guías de Feliz Sin Tiroides por tema y artículos.
 *  Mi cuidado, la atención farmacéutica, la red profesional, los
 *  planes y las preguntas quedan en botones que abren su contenido. Al
 *  final, una encuesta corta.
 *
 *  Regla de Feliz Sin Tiroides: la venta es solo por Hotmart, sin
 *  precio ni carrito en Edvanta.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Download, Heart, HeartPulse, HelpCircle, Layers, MessageCircle, Pill, ShieldCheck, Stethoscope, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Antetitulo, Aviso, Boton, Flotante, HERRAMIENTAS, HeroFoto, Icono, ListaSi, Migas, Pasos, Pg, Preguntas, RutasPorCondicion,
} from '../../components/contigo/PacientesPg';
import {
  EncuestaRapida, FilaDeCatalogo, ServiciosPlegados, TarjetaArticulo, TarjetaLibro, useArticulosRecientes,
} from '../../components/edvanta/catalogo';
import {
  CONTIGO_FAQ, CONTIGO_PASOS, CONTIGO_PLANES, RED_PROFESIONAL,
} from '../../data/edvanta/contigo';
import { GRUPOS_FST, ROLES_PACIENTES, tienePortadaPrestada } from '../../data/edvanta/catalogoInicio';
import { ebooks, servicios as SERVICIOS_FST } from '../../data/fst';
import { waLink } from '../../config/links';
import { trackLeadEvent } from '../../lib/leadEvents';
import { updatePageSeo } from '../../utils/seo';

const LOGO_FST = '/img/port-logofelizsintiroides.jpg';

const TEMAS_DE_LA_ENCUESTA = [
  'Hipotiroidismo', 'Hashimoto', 'Hipertiroidismo', 'Vivir sin tiroides', 'Cáncer de tiroides',
  'Alimentación', 'Emociones y bienestar', 'Diabetes', 'Presión arterial', 'Salud renal',
];

const MODALIDADES_PACIENTES = [
  ['aula', 'Guías y cursos a mi ritmo'],
  ['en-vivo', 'Talleres y acompañamiento en vivo'],
  ['combinada', 'Las dos'],
];

/** Una guía de Feliz Sin Tiroides como tarjeta. Solo las que se pueden comprar. */
const libroFST = (e, i) => ({
  id: e.id,
  titulo: e.name,
  etiqueta: e.tag,
  portada: tienePortadaPrestada(e) ? null : e.cover?.image,
  logo: LOGO_FST,
  sello: 'Feliz Sin Tiroides',
  tono: i,
  href: e.checkoutUrl || e.hotmartUrl,
  accion: 'Ver en Hotmart',
  onClick: () => trackLeadEvent('hotmart_clicked', { productId: e.id, resourceName: e.name }),
});

const A_LA_VENTA = ebooks.filter((e) => e.checkoutUrl || e.hotmartUrl);
const porId = (id) => A_LA_VENTA.find((e) => e.id === id);

// Lo gratis: cada uno lleva a su página en Edvanta.
const GRATIS = [
  { id: 'guia-levotiroxina', titulo: 'Cómo tomar la levotiroxina correctamente', to: '/recurso/levotiroxina', accion: 'Descargar gratis', tono: 1, portada: '/img/portadas/como-tomar-la-levotiroxina-correctamente.webp' },
  { id: 'curso-autocuidado', titulo: 'Curso de autocuidado de la tiroides', to: '/academia/curso/autocuidado-de-la-tiroides', accion: 'Empezar el curso', tono: 0 },
  { id: 'retos', titulo: 'Retos de movimiento de 7 días', to: '/academia/retos', accion: 'Elegir mi reto', tono: 2 },
  { id: 'recetas', titulo: 'Recetas para tu tiroides', to: '/recetas', accion: 'Buscar recetas', tono: 1 },
  { id: 'nutrifst', titulo: 'Pregúntale a NutriFST sobre alimentación', to: '/nutrifst', accion: 'Preguntar', tono: 0 },
].map((g) => ({ ...g, etiqueta: 'Gratis', gratis: true, logo: LOGO_FST, sello: 'Feliz Sin Tiroides' }));

export default function ContigoHome() {
  const articulos = useArticulosRecientes('pacientes', 12);

  useEffect(() => {
    updatePageSeo({
      title: 'Edvanta Contigo | Guías y cursos para pacientes y cuidadores',
      description: 'Guías, cursos y herramientas para entender tu tratamiento y organizar tu cuidado. Empieza por la salud tiroidea con Feliz Sin Tiroides.',
      canonical: 'https://edvanta.co/contigo',
      image: 'https://edvanta.co/img/fotos/pacientes-taller.webp',
      keywords: ['Edvanta Contigo', 'educación para pacientes', 'salud tiroidea', 'Feliz Sin Tiroides', 'guías de tiroides'],
      jsonLdId: 'contigo-home',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Edvanta Contigo',
          description: 'Guías, cursos y herramientas para pacientes y cuidadores.',
          url: 'https://edvanta.co/contigo',
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Edvanta Contigo', item: 'https://edvanta.co/contigo' },
          ],
        },
      ],
    });
  }, []);

  const nuevos = A_LA_VENTA.filter(tienePortadaPrestada).map(libroFST);
  const grupos = GRUPOS_FST
    .map((g) => ({ ...g, libros: g.ids.map(porId).filter(Boolean).map(libroFST) }))
    .filter((g) => g.libros.length);

  // Los paneles de «Atención, herramientas y planes»: el diseño nuevo
  // dentro de cada panel (un .pg propio), con los mismos datos y enlaces.
  const servicios = [
    {
      id: 'atencion',
      etiqueta: 'Atención farmacéutica',
      icono: Pill,
      contenido: (
        <Pg className="pc-panel">
          <p className="pc-intro">
            Acompañamiento de Feliz Sin Tiroides con una química farmacéutica: medicación, exámenes, alimentación y hábitos. No reemplaza la consulta con tu médico.
          </p>
          <div className="pc-inc dos">
            {SERVICIOS_FST.map((s) => (
              <div key={s.id}>
                <small>{s.duration}</small>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <div className="act">
                  <Boton href={waLink(`Hola, quiero información sobre «${s.name}» de Feliz Sin Tiroides.`)} externo tono="s" icono={MessageCircle}>
                    Pedir información
                  </Boton>
                </div>
              </div>
            ))}
          </div>
        </Pg>
      ),
    },
    {
      id: 'mi-cuidado',
      etiqueta: 'Mi cuidado',
      icono: HeartPulse,
      contenido: (
        <Pg className="pc-panel">
          <div className="pc-par">
            <div>
              <p className="pc-intro">
                Medicamentos, documentos, citas y preguntas para la consulta, en un espacio privado. Mi cuidado abre el portal de Feliz Sin Tiroides: no creamos un segundo historial ni duplicamos tu cuenta.
              </p>
              <div className="act">
                <Boton to="/mi-cuidado" icono={HeartPulse}>Abrir Mi cuidado</Boton>
              </div>
            </div>
            <div className="ed">
              <ul>
                {HERRAMIENTAS.slice(0, 4).map((h) => (
                  <li key={h.id}>
                    <Link to={h.to}>
                      <h3>{h.titulo}</h3>
                      <p>{h.texto}</p>
                      <span className="ra"><Icono de={ArrowRight} /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Pg>
      ),
    },
    {
      id: 'como-funciona',
      etiqueta: 'Cómo funciona',
      icono: Layers,
      contenido: (
        <Pg className="pc-panel">
          <Pasos items={CONTIGO_PASOS.map((p) => ({ titulo: p.titulo, texto: p.desc }))} fila />
        </Pg>
      ),
    },
    {
      id: 'red',
      etiqueta: 'Acompañamiento profesional',
      icono: Stethoscope,
      contenido: (
        <Pg className="pc-panel">
          <div className="pc-fila">
            <p className="pc-intro">
              {RED_PROFESIONAL.lead} Todavía no hay profesionales verificados: cuando los haya, aparecerán con su alcance, precio y disponibilidad. No mostramos perfiles ni agendas que no existan.
            </p>
            <div className="act">
              <Boton to="/contigo/profesionales" tono="s">Conocer la red</Boton>
              <Boton to="/contigo/red-profesional/postulacion" tono="s" icono={Stethoscope}>Soy profesional</Boton>
            </div>
          </div>
        </Pg>
      ),
    },
    {
      id: 'planes',
      etiqueta: 'Planes',
      icono: Users,
      contenido: (
        <Pg className="pc-panel">
          <p className="pc-intro">
            La comunidad es gratuita. Contigo Plus y la consulta son propuestas con precios de prueba; esta versión no cobra.
          </p>
          <div className="pc-inc">
            {CONTIGO_PLANES.slice(0, 3).map((p) => (
              <div key={p.id}>
                <small>{p.estado === 'disponible' ? 'Disponible' : 'En preparación'}</small>
                <h3>{p.nombre}</h3>
                <p className="pc-precio">{p.precio}</p>
                <p>{p.lema}. {p.nota}</p>
                <ListaSi items={p.incluye} />
                <div className="act">
                  <Boton to={p.cta.to} tono={p.estado === 'disponible' ? 'p' : 's'}>{p.cta.label}</Boton>
                </div>
              </div>
            ))}
          </div>
          <div className="act">
            <Link to="/contigo/planes" className="lk">Comparar planes <Icono de={ArrowRight} /></Link>
          </div>
        </Pg>
      ),
    },
    {
      id: 'instituciones',
      etiqueta: '¿Eres una institución?',
      icono: Building2,
      contenido: (
        <Pg className="pc-panel">
          <div className="pc-fila">
            <p className="pc-intro">
              Ruta Contigo lleva educación para pacientes a clínicas, IPS y programas de pacientes de tu organización.
            </p>
            <Boton to="/instituciones/paquetes/ruta-contigo" tono="s" icono={Building2}>Conocer Ruta Contigo</Boton>
          </div>
        </Pg>
      ),
    },
    {
      id: 'preguntas',
      etiqueta: 'Preguntas frecuentes',
      icono: HelpCircle,
      contenido: (
        <Pg className="pc-panel">
          <Preguntas items={CONTIGO_FAQ} />
        </Pg>
      ),
    },
  ];

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo' }]} />
          <HeroFoto
            tono="m"
            foto="contigo-acompanamiento"
            alt="Una química farmacéutica con bata conversa con una paciente en una sala luminosa y le toma la mano"
            flotante={<Flotante icono={Download} arriba="Descarga gratuita" texto="Cómo tomar la levotiroxina" to="/recurso/levotiroxina" />}
          >
            <Antetitulo icono={Heart}>Edvanta Contigo</Antetitulo>
            <h1 className="h1 md">Tu salud merece un espacio <em>que te acompañe</em></h1>
            <p className="ld">Guías, cursos y herramientas para comprender tu tratamiento y organizar tu cuidado.</p>
            <div className="act">
              <Boton href="#guias">Ver las guías</Boton>
              <Boton href="#rutas" tono="s">Encuentra tu ruta</Boton>
            </div>
            <Aviso icono={ShieldCheck}>Educación y herramientas. No diagnostica ni modifica tu tratamiento.</Aviso>
          </HeroFoto>
          <RutasPorCondicion
            id="rutas"
            titulo="Rutas por condición"
            texto="Hoy está abierta la salud tiroidea; las demás se preparan."
          />
        </Pg>

        <div className="pc-cat">
        {/* Las guías */}
        <div id="guias" className="scroll-mt-28 bg-white pt-4">
          <FilaDeCatalogo
            id="lo-mas-nuevo"
            titulo="Lo más nuevo"
            subtitulo="Guías recién publicadas de Feliz Sin Tiroides"
            icono="Sparkles"
            tono="teal"
            ancho="libro"
            items={nuevos}
            render={(l) => <TarjetaLibro libro={l} fila="contigo-nuevo" />}
          />
          <FilaDeCatalogo
            id="gratis"
            titulo="Gratis para empezar"
            subtitulo="Guía, curso, retos y recetas sin costo"
            icono="HeartPulse"
            tono="violet"
            ancho="libro"
            items={GRATIS}
            render={(l) => <TarjetaLibro libro={l} fila="contigo-gratis" />}
          />
          {grupos.map((g) => (
            <FilaDeCatalogo
              key={g.id}
              id={`guias-${g.id}`}
              titulo={g.titulo}
              subtitulo={g.subtitulo}
              icono={g.icono}
              ancho="libro"
              items={g.libros}
              render={(l) => <TarjetaLibro libro={l} fila={`contigo-${g.id}`} />}
              verTodo={{ to: '/contigo/tiroides/guias', label: 'Ver todas las guías' }}
            />
          ))}
        </div>

        {/* Artículos */}
        <div className="border-t border-edvanta-border bg-edvanta-bg pt-4">
          <FilaDeCatalogo
            id="articulos"
            titulo="Artículos de salud"
            subtitulo="En lenguaje claro, para leer antes de la consulta"
            icono="Newspaper"
            items={articulos}
            render={(a) => <TarjetaArticulo articulo={a} />}
            verTodo={{ to: '/articulos?publico=pacientes', label: 'Ver todos los artículos' }}
          />
        </div>

        <ServiciosPlegados
          id="servicios"
          eyebrow="Edvanta Contigo"
          titulo="Atención, herramientas y planes"
          desc="Ábrelos cuando los necesites."
          servicios={servicios}
          anclas={{ 'mi-cuidado': 'mi-cuidado' }}
        />
        </div>

        <EncuestaRapida
          referencia="encuesta-inicio-pacientes"
          titulo="¿Sobre qué quieres aprender?"
          desc="Responde tres preguntas y sigue por WhatsApp: te orientamos sobre la guía o el curso que te sirve."
          temas={TEMAS_DE_LA_ENCUESTA}
          roles={ROLES_PACIENTES}
          modalidades={MODALIDADES_PACIENTES}
          preguntaTemas="¿Qué temas te interesan?"
          preguntaIdea="¿Qué guía te gustaría que escribiéramos? (opcional)"
        />

        <p className="mx-auto max-w-3xl px-4 pb-10 text-center text-xs leading-5 text-edvanta-muted">
          El contenido de Edvanta Contigo es educativo. No reemplaza la valoración, el diagnóstico ni el tratamiento de tu equipo de salud.{' '}
          <Link to="/descargo-medico" className="font-semibold text-edvanta-blue underline">Aviso sanitario</Link>.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
