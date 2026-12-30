/**
 * ContigoGuias.jsx — /contigo/tiroides/guias
 *
 * Biblioteca de guías existentes de Feliz Sin Tiroides. No crea
 * recursos nuevos ni promete materiales que no estén publicados.
 * Misma lista que /contigo/tiroides (.kt), con todas las guías.
 */

import { useEffect } from 'react';
import { ArrowRight, BookOpen, Download } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, EnPreparacion, HeroTexto, Migas, Pg,
} from '../../components/contigo/PacientesPg';
import { PRODUCTOS } from '../../data/edvanta/productos';
import PortadaStudio from '../../components/PortadaStudio';
import { portadaChica, portadaDe } from '../../data/portadas';
import { updatePageSeo } from '../../utils/seo';

const PORTADA_DE = { 'coleccion-sana-tu-tiroides': portadaDe('coleccion-bienestar-tiroideo') };

export default function ContigoGuias() {
  const guias = PRODUCTOS.filter((p) => p.programa === 'feliz-sin-tiroides');

  useEffect(() => {
    updatePageSeo({
      title: 'Guías de salud tiroidea | Edvanta Contigo',
      description: 'Guías y recursos de Feliz Sin Tiroides para leer en casa y llevar a la consulta.',
      canonical: 'https://edvanta.co/contigo/tiroides/guias',
      jsonLdId: 'contigo-guias',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Guías de salud tiroidea',
        url: 'https://edvanta.co/contigo/tiroides/guias',
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
      },
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              { label: 'Salud tiroidea', to: '/contigo/tiroides' },
              { label: 'Guías' },
            ]}
          />
          <HeroTexto
            titulo={<>Recursos para leer en casa <em>y llevar a la consulta</em></>}
            lead="Material educativo de Feliz Sin Tiroides. Cada recurso conserva su autor, su propósito y sus condiciones de uso."
          >
            <div className="act">
              <Boton to="/recurso/levotiroxina" icono={Download}>Guía gratuita de levotiroxina</Boton>
              <Boton to="/contigo/tiroides" tono="s">Volver a la ruta</Boton>
            </div>
          </HeroTexto>

          {guias.length > 0 ? (
            <section className="s2 kt" id="guias">
              <div className="wrap">
                <div className="s2h">
                  <h2>Todas las guías</h2>
                  <p>Guías para leer en casa, con calma.</p>
                </div>
                <ul>
                  {guias.map((g) => {
                    const portada = g.portada || PORTADA_DE[g.slug];
                    return (
                      <li key={g.slug}>
                        <span className="bk3">
                          {portada && <PortadaStudio src={portadaChica(portada)} alt={`Portada de «${g.nombre}»`} width="400" height="600" loading="lazy" decoding="async" />}
                        </span>
                        <div>
                          <small>{g.tipoTexto}</small>
                          <h3>{g.nombre}</h3>
                          <p>{g.objetivo}</p>
                          {g.dirigidoA && <p><strong>Para:</strong> {g.dirigidoA}</p>}
                          {g.accion && (
                            <div className="act">
                              <Boton
                                to={g.accion.to}
                                href={g.accion.href}
                                externo={Boolean(g.accion.href)}
                                tono={g.accion.to ? 'p' : 's'}
                                icono={g.accion.to ? Download : ArrowRight}
                              >
                                {g.accion.etiqueta}
                              </Boton>
                            </div>
                          )}
                          {g.accion?.nota && <p>{g.accion.nota}</p>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ) : (
            <EnPreparacion
              icono={BookOpen}
              titulo="Las guías se están preparando"
              acciones={(
                <>
                  <Boton to="/recurso/levotiroxina" tono="s" icono={Download}>Descargar guía</Boton>
                  <Boton to="/contigo/tiroides" tono="s">Volver a la ruta</Boton>
                </>
              )}
            >
              Mientras tanto, puedes descargar la guía gratuita de levotiroxina o entrar a salud tiroidea.
            </EnPreparacion>
          )}
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
