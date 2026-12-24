/**
 * ContigoProfesionales.jsx — /contigo/profesionales
 *
 * Catálogo de la red profesional. No hay perfiles verificados todavía:
 * la página lo dice y explica el proceso, sin inventar nombres ni agendas.
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, UserRound } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, EnPreparacion, HeroTexto, Icono, ListaSi, Migas, Pg,
} from '../../components/contigo/PacientesPg';
import { CONTIGO_PROFESIONALES, CONTIGO_SERVICIOS, RED_PROFESIONAL } from '../../data/edvanta/contigo';
import { updatePageSeo } from '../../utils/seo';

export default function ContigoProfesionales() {
  useEffect(() => {
    updatePageSeo({
      title: 'Red de profesionales | Edvanta Contigo',
      description: 'La red de profesionales de Edvanta Contigo está en preparación. Conoce el proceso y el servicio propuesto.',
      canonical: 'https://edvanta.co/contigo/profesionales',
      robots: 'noindex,follow',
      jsonLdId: 'contigo-profesionales',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Red de profesionales de Edvanta Contigo',
        url: 'https://edvanta.co/contigo/profesionales',
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
      },
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Profesionales' }]} />
          <HeroTexto
            icono={Stethoscope}
            antetitulo="Red de profesionales"
            titulo={<>Acompañamiento con profesionales <em>verificados</em></>}
            lead={RED_PROFESIONAL.lead}
          >
            <div className="act">
              <Boton to="/contigo/red-profesional" icono={UserRound}>Quiero vincularme</Boton>
              <Boton to="/contigo/planes" tono="s">Ver planes y precios propuestos</Boton>
            </div>
          </HeroTexto>

          <EnPreparacion
            icono={Stethoscope}
            titulo="La red todavía no tiene profesionales verificados"
            acciones={(
              <>
                {CONTIGO_SERVICIOS.map((s) => (
                  <Boton key={s.slug} to={`/contigo/servicios/${s.slug}/reservar`} tono="s">
                    Conocer {s.nombre.toLowerCase()}
                  </Boton>
                ))}
                <Boton to="/contigo/red-profesional" tono="s">Ver proceso de vinculación</Boton>
              </>
            )}
          >
            No mostramos perfiles, testimonios, valoraciones ni agendas inventadas. Cuando haya profesionales vinculados y verificados, aparecerán aquí con su título, formación, país, alcance, precio y disponibilidad.
          </EnPreparacion>

          <section className="s2">
            <div className="wrap pc-par">
              <div className="s2h">
                <h2>Una red, no un directorio de perfiles sin verificar</h2>
                <p>La vinculación exige revisión documental, verificación profesional y delimitación de servicios. Una solicitud no habilita la atención automáticamente.</p>
              </div>
              <div className="pc-caja">
                <h3>Requisitos de vinculación</h3>
                <ListaSi items={RED_PROFESIONAL.requisitos} />
                <div className="act">
                  <Boton to="/contigo/red-profesional/postulacion">Enviar mi solicitud</Boton>
                </div>
              </div>
            </div>
          </section>

          {CONTIGO_PROFESIONALES.length > 0 && (
            <section className="s2 te ed">
              <div className="wrap">
                <div className="edh"><div className="s2h"><h2>Profesionales de la red</h2></div></div>
                <ul>
                  {CONTIGO_PROFESIONALES.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/contigo/profesionales/${p.slug}`}>
                        <h3>{p.nombre}</h3>
                        <p>{p.titulo}</p>
                        <span className="ra"><Icono de={ArrowRight} /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
