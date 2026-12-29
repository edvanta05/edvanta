/**
 * ============================================================
 *  MarketingEscuela.jsx — Escuela de Marketing y Comunicación
 *
 *  Puerta de entrada a dos recorridos: formación para profesionales
 *  y servicios de marketing para empresas. Los programas nuevos se
 *  muestran como propuestas en desarrollo; no se presentan como cursos
 *  abiertos ni con fecha, precio o certificado inventados.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChartLine, FileText, Megaphone, NotebookPen, Sparkles, Stethoscope } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, Flecha, Foto } from '../../components/edvanta/instituciones';
import { Enlaces, HeroeImagen, Pasos, Preguntas, Puntos } from '../../components/edvanta/piezasCatalogo';
import {
  AREAS_MARKETING, ESCUELA_MARKETING, FAQ_MARKETING, PROCESO_MARKETING, PROGRAMAS_MARKETING, SERVICIOS_MARKETING, rutaDePrograma,
} from '../../data/edvanta/marketing';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';

const ICONOS_PROGRAMA = {
  'visita-medica-y-comunicacion-basada-en-evidencia': Stethoscope,
  'marketing-digital-farmaceutico': ChartLine,
  'visita-medica-y-comunicacion-de-valor': Stethoscope,
  'comunicacion-cientifica-y-evidencia': FileText,
  'contenidos-educativos-en-salud': NotebookPen,
  'ia-aplicada-al-marketing-farmaceutico': Sparkles,
  'analitica-de-marketing-farmaceutico': ChartLine,
};
const programaDe = (slug) => PROGRAMAS_MARKETING.find((p) => p.slug === slug);
const servicioDe = (slug) => SERVICIOS_MARKETING.find((s) => s.slug === slug);

export default function MarketingEscuela() {
  const e = useFicha('marketing', `escuelas/${ESCUELA_MARKETING.slug}`, ESCUELA_MARKETING);

  useEffect(() => {
    updatePageSeo({
      title: 'Escuela de Marketing y Comunicación Farmacéutica | Edvanta',
      description: 'Formación para profesionales y soluciones para empresas que quieren comunicar con claridad en el sector farmacéutico y de la salud.',
      canonical: 'https://edvanta.co/escuelas/marketing-y-comunicacion-farmaceutica',
      image: 'https://edvanta.co/img/escuelas/marketing.webp',
      keywords: ['marketing farmacéutico', 'comunicación científica', 'visita médica', 'formación farmacéutica'],
      jsonLdId: 'escuela-marketing',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Escuela de Marketing y Comunicación Farmacéutica',
          description: 'Formación y servicios de marketing y comunicación para profesionales y empresas del sector farmacéutico y de la salud.',
          url: 'https://edvanta.co/escuelas/marketing-y-comunicacion-farmaceutica',
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Escuelas', item: 'https://edvanta.co/escuelas' },
            { '@type': 'ListItem', position: 3, name: 'Marketing y Comunicación', item: 'https://edvanta.co/escuelas/marketing-y-comunicacion-farmaceutica' },
          ],
        },
      ],
    });
  }, [e]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeImagen
            imagen={e.imagen}
            alt={e.imagenAlt}
            titulo={<>Conecta ciencia, <em>estrategia y marketing</em></>}
            talla="md"
            lead={`${e.nombre}: ${e.lead.charAt(0).toLowerCase()}${e.lead.slice(1)}`}
            acciones={(
              <>
                <Boton href="#formacion">Ver los programas</Boton>
                <Boton to="/empresas/marketing" tono="s">Servicios para empresas</Boton>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Escuelas', to: '/escuelas' }, { label: e.corto }]}
          />

          <Enlaces
            id="formacion"
            titulo="Cursos abiertos y programas en desarrollo"
            desc="Los cinco primeros cursos de la escuela ya están abiertos en el aula, con doce clases cada uno. Los demás son propuestas: no tienen fecha, precio ni certificado anunciados."
            boton={<Boton to="/cursos" tono="s">Ver cursos disponibles</Boton>}
            items={PROGRAMAS_MARKETING.map((p) => ({
              to: rutaDePrograma(p), icono: ICONOS_PROGRAMA[p.slug] || Megaphone, titulo: p.nombre, desc: p.resumen,
            }))}
          />

          <section className="s2 mn cat-areasmk" id="areas">
            <div className="wrap">
              <div className="s2h"><h2>Cuatro áreas de trabajo</h2></div>
              <ul>
                {AREAS_MARKETING.map((a) => (
                  <li key={a.id}>
                    <h3>{a.nombre}</h3>
                    <p>{a.aprende}</p>
                    <Puntos items={a.aplicaciones} />
                    <div className="cat-ligas">
                      {a.programas.map((slug) => <Link key={slug} to={rutaDePrograma(programaDe(slug))} className="ul">{programaDe(slug)?.abierto ? 'Curso' : 'Programa'}: {programaDe(slug)?.nombre}</Link>)}
                      {a.servicios.map((slug) => <Link key={slug} to={`/empresas/marketing/${slug}`} className="ul">Servicio: {servicioDe(slug)?.nombre}</Link>)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="s2 ed dk" id="empresas">
            <div className="wrap">
              <div className="edh">
                <div className="s2h">
                  <h2>Servicios para empresas</h2>
                  <p>Trabajamos con equipos de marketing, asuntos médicos, comunicación y formación. El alcance se define según la necesidad de cada organización.</p>
                  <Boton to="/empresas/marketing#solicitar-propuesta" tono="w">Solicitar propuesta</Boton>
                </div>
                <Foto foto="comunicacion-y-estrategia" ancho={960} alto={768} alt="Una consultora explica una estrategia de comunicación a un médico en una mesa de trabajo" />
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

          <Pasos
            id="como-trabajamos"
            titulo="De la necesidad a una entrega concreta"
            desc="La revisión científica y de marca se integra cuando corresponde."
            pasos={PROCESO_MARKETING.map((p) => ({ titulo: p.titulo, texto: p.trabajo, sale: p.salida }))}
          />
        </div>

        <Preguntas
          titulo="Lo que conviene saber antes de empezar"
          items={FAQ_MARKETING}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
