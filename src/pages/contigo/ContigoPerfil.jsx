/**
 * ContigoPerfil.jsx — /contigo/profesionales/:slug
 *
 * No hay perfiles publicados todavía. La ruta existe para que una
 * futura ficha verificada tenga su URL, pero hoy responde con un
 * estado honesto y sin datos inventados.
 */

import { useEffect } from 'react';
import { UserRound } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, EnPreparacion, HeroTexto, Migas, Pg,
} from '../../components/contigo/PacientesPg';
import { updatePageSeo } from '../../utils/seo';

export default function ContigoPerfil() {
  useEffect(() => {
    updatePageSeo({
      title: 'Perfil profesional no disponible | Edvanta Contigo',
      description: 'La red de profesionales de Edvanta Contigo está en preparación.',
      canonical: 'https://edvanta.co/contigo/profesionales',
      robots: 'noindex,follow',
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Profesionales', to: '/contigo/profesionales' }, { label: 'Perfil' }]} />
          <HeroTexto icono={UserRound} antetitulo="Perfil profesional" titulo="Este perfil todavía no está publicado" />
          <EnPreparacion
            icono={UserRound}
            titulo="No mostramos perfiles sin verificar"
            acciones={(
              <>
                <Boton to="/contigo/profesionales" tono="s">Volver a la red</Boton>
                <Boton to="/contigo/red-profesional" tono="s">Soy profesional</Boton>
              </>
            )}
          >
            La red profesional está en preparación. Cuando un profesional complete su vinculación y verificación, su perfil aparecerá aquí con formación, experiencia, país, servicios y disponibilidad reales.
          </EnPreparacion>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
