/**
 * ContigoRutas.jsx — /contigo/rutas
 *
 * Selector de rutas. La única abierta es salud tiroidea. Las demás
 * llevan a su formulario de interés; no muestran herramientas ni
 * compras activas.
 */

import { useEffect } from 'react';
import { Compass, HeartPulse, ShieldCheck } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, HeroTexto, ListaSi, Migas, Nota, Pg, RutasPorCondicion,
} from '../../components/contigo/PacientesPg';
import { updatePageSeo } from '../../utils/seo';

const EN_TIROIDES = [
  'Guías y contenido por tema, en lenguaje claro.',
  'La comunidad voluntaria de Feliz Sin Tiroides.',
  'Herramientas privadas para medicamentos, laboratorios y consultas.',
  'La red de acompañamiento profesional cuando esté habilitada.',
];

export default function ContigoRutas() {
  useEffect(() => {
    updatePageSeo({
      title: 'Rutas de Edvanta Contigo | Elige tu condición',
      description: 'Seis rutas educativas por condición. Salud tiroidea está abierta hoy; las demás se están preparando y puedes dejar tu interés.',
      canonical: 'https://edvanta.co/contigo/rutas',
      jsonLdId: 'contigo-rutas',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Rutas de Edvanta Contigo',
        url: 'https://edvanta.co/contigo/rutas',
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
      },
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Rutas' }]} />
          <HeroTexto
            icono={Compass}
            antetitulo="Elige tu ruta"
            titulo={<>Una condición puede necesitar <em>más de una ruta</em></>}
            lead="Una misma cuenta puede reunir varias condiciones. Empieza por la que hoy tiene contenido y deja tu interés en las que se están preparando."
          >
            <div className="act">
              <Boton to="/contigo/tiroides" icono={HeartPulse}>Conocer salud tiroidea</Boton>
              <Boton href="#en-preparacion" tono="s">Ver las rutas en preparación</Boton>
            </div>
          </HeroTexto>

          <section className="s2" id="disponible">
            <div className="wrap pc-par">
              <div className="s2h">
                <small>Disponible hoy</small>
                <h2>Salud tiroidea</h2>
                <p>La ruta de Feliz Sin Tiroides reúne guías, contenido educativo, comunidad y las herramientas privadas del portal.</p>
                <div className="act">
                  <Boton to="/contigo/tiroides" icono={HeartPulse}>Entrar a la ruta</Boton>
                </div>
              </div>
              <div className="pc-caja">
                <h3>Qué encuentras hoy en esta ruta</h3>
                <ListaSi items={EN_TIROIDES} />
                <Nota>Las herramientas privadas se abren en Feliz Sin Tiroides. La comunidad es opcional y no es un canal de consultas clínicas.</Nota>
              </div>
            </div>
          </section>

          <section className="s2 pl pc-corta">
            <div className="wrap pc-fila">
              <div>
                <small>Contigo Alto Costo</small>
                <h2>¿Tu tratamiento es de alto costo?</h2>
                <p>Artritis reumatoide, cáncer, enfermedad renal crónica, hemofilia, hepatitis C, VIH o una enfermedad huérfana: conoce el programa gratuito de acompañamiento farmacéutico.</p>
              </div>
              <Boton to="/contigo/alto-costo">Conocer el programa</Boton>
            </div>
          </section>

          <RutasPorCondicion
            id="en-preparacion"
            titulo="Las siguientes rutas todavía no están abiertas"
            texto="Puedes dejar tu interés. No mostramos fechas, profesionales, herramientas ni precios que no estén confirmados."
            conAbierta={false}
            enlace={false}
          />

          <section className="s2 pc-corta">
            <div className="wrap pc-fila">
              <Nota icono={ShieldCheck} caja>
                <strong>Una ruta abierta no es una consulta médica.</strong> Las rutas educativas no diagnostican ni cambian tu tratamiento. Si tienes una urgencia, acude a un servicio de salud.
              </Nota>
              <Boton to="/contigo" tono="s">Volver a Contigo</Boton>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
