/**
 * ============================================================
 *  MarketingServicios.jsx — /empresas/marketing
 *
 *  Hub de servicios de marketing y comunicación para empresas.
 *  Reúne las seis líneas bajo propuesta, explica el proceso y lleva
 *  a una landing propia por servicio (diseño de diciembre de 2026). No publica precios, plazos ni
 *  resultados comerciales.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, GraduationCap, HandHeart, Megaphone, Presentation } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Faq } from '../../components/edvanta/ui';
import {
  Boton, CajaFormulario, Flecha, Foto, HeroeMarco, Tarjetas, Titulo,
} from '../../components/edvanta/instituciones';
import { EjemploEntregable } from '../../components/edvanta/marketing';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import {
  EJEMPLOS_ENTREGABLES, PROCESO_MARKETING, SERVICIOS_MARKETING,
} from '../../data/edvanta/marketing';
import { updatePageSeo } from '../../utils/seo';

const FAQ = [
  {
    q: '¿Cómo se solicita una propuesta?',
    a: 'Selecciona el servicio que te interesa y completa el formulario. Primero conversamos el objetivo, los públicos y el alcance; después recibes una propuesta escrita. No hay compromiso antes de revisarla.',
  },
  {
    q: '¿Qué información necesita la empresa?',
    a: 'El objetivo de comunicación, los públicos, los materiales que ya usa, las restricciones de marca o regulatorias y las personas responsables de aprobar.',
  },
  {
    q: '¿Puedo combinar varios servicios?',
    a: 'Sí. Una misma propuesta puede incluir estrategia, materiales y formación de equipos. El formulario permite cambiar la selección y contar la necesidad completa.',
  },
  {
    q: '¿Incluyen aprobación regulatoria?',
    a: 'No. La revisión y la aprobación final de cada material corresponden a la organización y a las autoridades cuando aplique. Edvanta puede apoyar la producción y la verificación de fuentes.',
  },
  {
    q: '¿Publican precios o plazos?',
    a: 'No. El alcance, el valor y el calendario dependen del proyecto y se detallan por escrito después de la primera conversación.',
  },
];

export default function MarketingServicios() {
  useEffect(() => {
    updatePageSeo({
      title: 'Marketing y comunicación para empresas del sector salud | Edvanta',
      description: 'Estrategia, comunicación científica, materiales, contenidos, campañas y formación de equipos. Servicios de Edvanta para empresas del sector farmacéutico y de la salud.',
      canonical: 'https://edvanta.co/empresas/marketing',
      image: 'https://edvanta.co/img/escuelas/marketing.webp',
      keywords: ['marketing farmacéutico para empresas', 'comunicación científica', 'materiales comerciales', 'formación de equipos'],
      jsonLdId: 'marketing-servicios',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Marketing y comunicación para empresas',
          description: 'Servicios de estrategia, comunicación científica, materiales, contenidos y formación para empresas del sector salud.',
          url: 'https://edvanta.co/empresas/marketing',
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Instituciones', item: 'https://edvanta.co/instituciones' },
            { '@type': 'ListItem', position: 3, name: 'Marketing y comunicación', item: 'https://edvanta.co/empresas/marketing' },
          ],
        },
      ],
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeMarco
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: 'Marketing y comunicación' }]}
            foto="comunicacion-y-estrategia"
            ancho={960}
            alto={768}
            alt="Una consultora explica una estrategia de comunicación a un médico en una mesa de trabajo"
            ficha={{ icono: ClipboardList, linea: 'Bajo propuesta', destacado: 'Alcance según necesidades' }}
            icono={Megaphone}
            etiqueta="Edvanta para empresas"
            titulo={<>Marketing y comunicación <em>para empresas</em></>}
            lead="Soluciones para equipos que necesitan ordenar una estrategia, producir materiales, activar una campaña o formar a su equipo. Todo se trabaja bajo propuesta."
            acciones={(
              <>
                <Boton href="#solicitar-propuesta">Solicitar propuesta</Boton>
                <Boton href="#servicios" tono="s">Ver las soluciones</Boton>
              </>
            )}
          />

          {/* Servicios por necesidad */}
          <section className="s2 ed dk" id="servicios">
            <div className="wrap">
              <div className="edh">
                <div className="s2h">
                  <h2>Empieza por la necesidad, no por el formato</h2>
                  <p>Cada servicio explica qué resuelve, qué puede entregar y cómo se trabaja.</p>
                  <Boton href="#solicitar-propuesta" tono="w">Pedir una propuesta</Boton>
                </div>
                <Foto foto="equipo-revisando-materiales" ancho={910} alto={815} alt="Dos profesionales de la salud revisan un material en una tableta" />
              </div>
              <ul>
                {SERVICIOS_MARKETING.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/empresas/marketing/${s.slug}`}>
                      <h3>{s.nombre}</h3>
                      <p>{s.resumen}</p>
                      <Flecha />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Proceso */}
          <section className="s2 pt in-cinco" id="como-trabajamos" style={{ '--n': PROCESO_MARKETING.length }}>
            <div className="wrap">
              <div className="s2h">
                <h2>Un proceso claro, con entregables en cada etapa</h2>
                <p>No empezamos produciendo piezas. Primero entendemos el objetivo y el público; después definimos qué se va a entregar y cómo se revisará.</p>
              </div>
              <ol>
                {PROCESO_MARKETING.map((paso, i) => (
                  <li key={paso.titulo}>
                    <div>
                      <i aria-hidden="true">{i + 1}</i>
                      <h3>{paso.titulo}</h3>
                      <p>{paso.trabajo}</p>
                      <span className="in-sale">Entrega: {paso.salida}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="in-pie">
                La revisión científica y de marca se integra cuando corresponde. Si el proyecto requiere otras áreas o aprobaciones, se coordina con la organización; no se promete aprobación regulatoria automática.
              </p>
            </div>
          </section>
        </div>

        {/* Ejemplos */}
        <section className="in-sec">
          <div className="in-wrap">
            <Titulo desc="Son ejemplos de estructura, no proyectos contratados. El alcance real se define con cada organización.">
              El tipo de piezas que se pueden acordar
            </Titulo>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EJEMPLOS_ENTREGABLES.map((ejemplo) => <EjemploEntregable key={ejemplo.id} ejemplo={ejemplo} />)}
            </div>
          </div>
        </section>

        {/* Solicitud */}
        <section id="solicitar-propuesta" className="in-sec in-sec--teal">
          <div className="in-wrap in-dcol in-dcol--par">
            <div>
              <Titulo desc="Cuéntanos qué necesita tu equipo. La primera conversación sirve para entender el alcance, no para comprometer una compra.">
                Hablemos de tu proyecto
              </Titulo>
              <h3 className="mb-4 font-display text-xl font-bold text-edvanta-deep">Preguntas frecuentes</h3>
              <div className="in-faq"><Faq items={FAQ} /></div>
            </div>
            <CajaFormulario
              nivel="h3"
              titulo="Solicitar una propuesta"
              desc="Puedes cambiar el servicio de interés en el formulario. Solo necesitamos lo mínimo para responderte."
            >
              <FormularioSolicitud
                tipo="propuesta"
                paquetes={SERVICIOS_MARKETING.map((s) => ({ slug: s.slug, nombre: s.nombre }))}
                boton="Solicitar propuesta"
                exito="Revisaremos la información y te escribiremos para coordinar la primera conversación."
                resumenWa="Quiero conversar sobre un servicio de marketing y comunicación para mi organización."
              />
            </CajaFormulario>
          </div>
        </section>

        {/* Formación para equipos comerciales */}
        <section className="in-sec">
          <div className="in-wrap">
            <Titulo desc="La línea de formación para empresas se diseña con el equipo y puede combinarse con estos servicios.">
              ¿Necesitas capacitar a un equipo de visita médica o marketing?
            </Titulo>
            <Tarjetas
              items={[
                { to: '/empresas/marketing-farmaceutico', icono: Presentation, titulo: 'Formación para equipos comerciales', desc: 'Capacitación en marketing farmacéutico para equipos de visita médica y marketing.', cta: 'Ver formación para equipos' },
                { to: '/instituciones/paquetes/equipo-que-cuida', icono: HandHeart, titulo: 'Equipo que Cuida', desc: 'El paquete de formación del talento humano para instituciones.', cta: 'Conocer el paquete' },
                { to: '/instituciones/paquetes/comunicacion-con-evidencia', icono: ClipboardList, titulo: 'Comunicación con Evidencia', desc: 'Materiales educativos y comerciales apoyados en referencias verificables.', cta: 'Conocer el paquete' },
                { to: '/instituciones', icono: GraduationCap, titulo: 'Capacitación institucional', desc: 'Áreas, modalidades y paquetes para toda la organización.', cta: 'Ver capacitación institucional' },
              ]}
            />
          </div>
        </section>

        <div className="pg">
          <section className="s2 pl in-cie">
            <div className="wrap">
              <div className="s2h">
                <h2>Conoce la Escuela de Marketing y Comunicación</h2>
                <p>Programas en desarrollo y una ruta para entender la comunicación desde la evidencia.</p>
              </div>
              <div className="act"><Boton to="/escuelas/marketing-y-comunicacion-farmaceutica">Ir a la escuela</Boton></div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
