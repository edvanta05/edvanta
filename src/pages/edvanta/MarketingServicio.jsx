/**
 * ============================================================
 *  MarketingServicio.jsx — /empresas/marketing/:servicio
 *
 *  Landing de una solución concreta. Explica la necesidad, el alcance,
 *  el proceso de ese servicio y lo que necesita la empresa para definir
 *  una propuesta. El formulario llega con el servicio preseleccionado.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ClipboardList, Megaphone } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, HeroeMarco } from '../../components/edvanta/instituciones';
import { EjemploEntregable } from '../../components/edvanta/marketing';
import {
  EnDosTonos, Enlaces, Pasos, Preguntas, Puntos, Solicitud,
} from '../../components/edvanta/piezasCatalogo';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { SERVICIOS_MARKETING, servicioMarketingPorSlug } from '../../data/edvanta/marketing';
import { paquetePorSlug, paqueteTo } from '../../data/edvanta/servicios';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';
import NotFound from '../NotFound';

export default function MarketingServicio() {
  const { servicio: slug } = useParams();
  const servicio = useFicha('marketing', `empresas/marketing/${slug}`, servicioMarketingPorSlug(slug));
  const relacionados = SERVICIOS_MARKETING.filter((s) => s.slug !== slug).slice(0, 3);
  const paquete = servicio?.paqueteRelacionado ? paquetePorSlug(servicio.paqueteRelacionado) : null;

  useEffect(() => {
    if (!servicio) return;
    updatePageSeo({
      title: `${servicio.nombre} para empresas | Edvanta`,
      description: servicio.necesidad,
      canonical: `https://edvanta.co/empresas/marketing/${servicio.slug}`,
      image: 'https://edvanta.co/img/escuelas/marketing.webp',
      keywords: [servicio.nombre, 'marketing farmacéutico', 'servicios para empresas', 'Edvanta'],
      jsonLdId: `marketing-servicio-${servicio.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: servicio.nombre,
          description: servicio.necesidad,
          serviceType: servicio.nombre,
          url: `https://edvanta.co/empresas/marketing/${servicio.slug}`,
          provider: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Instituciones', item: 'https://edvanta.co/instituciones' },
            { '@type': 'ListItem', position: 3, name: 'Marketing y comunicación', item: 'https://edvanta.co/empresas/marketing' },
            { '@type': 'ListItem', position: 4, name: servicio.nombre, item: `https://edvanta.co/empresas/marketing/${servicio.slug}` },
          ],
        },
      ],
    });
  }, [servicio]);

  if (!servicio) return <NotFound />;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeMarco
            foto="equipo-revisando-materiales"
            ancho={910}
            alto={815}
            alt="Dos profesionales de la salud revisan un material en una tableta"
            ficha={{ icono: ClipboardList, linea: 'Bajo propuesta', destacado: 'Alcance según necesidades' }}
            titulo={<EnDosTonos>{servicio.nombre}</EnDosTonos>}
            talla="md"
            lead={servicio.necesidad}
            acciones={(
              <>
                <Boton href="#solicitar-propuesta">Solicitar propuesta</Boton>
                <Boton to="/empresas/marketing" tono="s">Ver todos los servicios</Boton>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: 'Marketing y comunicación', to: '/empresas/marketing' }, { label: servicio.nombre }]}
          />
        </div>

        <section className="in-sec">
          <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
            <div className="pg">
              <div className="s2h">
                <h2>Entregables que se pueden incluir</h2>
                <p>El alcance se confirma en la propuesta. No todos los entregables aplican a todos los proyectos.</p>
              </div>
              <Puntos items={servicio.entregables} />
            </div>
            <EjemploEntregable
              ejemplo={{
                titulo: servicio.entregables[0],
                desc: 'Una muestra de estructura. El contenido y el alcance se definen con tu organización.',
                variante: servicio.ejemplo,
              }}
            />
          </div>
        </section>

        <div className="pg">
          <section className="s2 te">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>A quién está dirigido</h2>
                  <p>{servicio.publico}</p>
                </div>
                <p className="in-nota"><strong>Cómo se trabaja.</strong> No empezamos por una plantilla. Primero entendemos el objetivo, el público y las fuentes disponibles; después proponemos el alcance y las piezas.</p>
              </div>
              <div>
                <h2 className="cat-h3">Qué necesitamos de tu equipo</h2>
                <Puntos items={servicio.informacion} />
                {paquete && <div className="act"><Boton to={paqueteTo(paquete.slug)} tono="s">Ver {paquete.nombre}</Boton></div>}
              </div>
            </div>
          </section>

          <Pasos
            titulo="Cómo trabajamos este servicio"
            desc="Estas etapas orientan el trabajo. La revisión científica y de marca se integra cuando corresponde."
            pasos={servicio.proceso.map((p) => ({ titulo: p.titulo, texto: p.desc }))}
          />
        </div>

        <Preguntas titulo={`Dudas sobre ${servicio.nombre.toLowerCase()}`} items={servicio.faq}>
          <p><Link to="/instituciones" className="in-enl">Capacitación para instituciones</Link></p>
        </Preguntas>

        <Solicitud
          titulo={`Hablemos de ${servicio.nombre.toLowerCase()}`}
          desc="El servicio ya está seleccionado en el formulario. Puedes cambiarlo si tu necesidad es otra."
          nota={<>Servicio de origen: <strong>{servicio.nombre}</strong>. La solicitud no compromete una compra. Si prefieres, también podemos conversar por WhatsApp después de recibirla.</>}
          caja="Solicitar propuesta"
          formulario={(
            <FormularioSolicitud
              key={servicio.slug}
              tipo="propuesta"
              referencia={servicio.slug}
              paquetes={SERVICIOS_MARKETING.map((s) => ({ slug: s.slug, nombre: s.nombre }))}
              boton="Solicitar propuesta"
              exito="Revisaremos la información y te escribiremos para coordinar la primera conversación."
              resumenWa={`Quiero conversar sobre ${servicio.nombre} para mi organización.`}
            />
          )}
        />

        <div className="pg">
          <Enlaces
            titulo="Otros servicios"
            items={relacionados.map((s) => ({ to: `/empresas/marketing/${s.slug}`, icono: Megaphone, titulo: s.nombre, desc: s.resumen }))}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
