/**
 * ContigoRedProfesional.jsx — /contigo/red-profesional
 *
 * Presenta la red y el proceso de vinculación. La postulación usa el
 * canal real de solicitudes y no habilita atención automáticamente.
 */

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FileSignature, ShieldCheck, Stethoscope, UserRound } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, HeroTexto, ListaSi, Migas, Nota, Pasos, Pg, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { RED_PROFESIONAL } from '../../data/edvanta/contigo';
import { updatePageSeo } from '../../utils/seo';

export default function ContigoRedProfesional() {
  const { pathname } = useLocation();
  const postulacion = pathname.endsWith('/postulacion');

  useEffect(() => {
    updatePageSeo({
      title: postulacion ? 'Postulación a la red profesional | Edvanta Contigo' : 'Red de profesionales | Edvanta Contigo',
      description: postulacion
        ? 'Envía tu solicitud para la red de profesionales de Edvanta Contigo. La solicitud pasa por revisión y no habilita atención automáticamente.'
        : 'Conoce los requisitos y el proceso para vincularte a la red de profesionales de Edvanta Contigo.',
      canonical: `https://edvanta.co/contigo/red-profesional${postulacion ? '/postulacion' : ''}`,
      robots: 'noindex,follow',
    });
  }, [postulacion]);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              postulacion
                ? { label: 'Red de profesionales', to: '/contigo/red-profesional' }
                : { label: 'Red de profesionales' },
              ...(postulacion ? [{ label: 'Postulación' }] : []),
            ]}
          />
          <HeroTexto
            icono={Stethoscope}
            antetitulo="Red de profesionales"
            titulo={postulacion
              ? <>Enviar mi solicitud <em>de vinculación</em></>
              : <>Una red que empieza por verificar, <em>no por publicar</em></>}
            lead={postulacion
              ? 'Completa la solicitud. Revisaremos la información y el proceso de verificación aplicable. Enviar el formulario no activa tu perfil ni una agenda.'
              : RED_PROFESIONAL.lead}
          >
            {!postulacion && (
              <div className="act">
                <Boton to="/contigo/red-profesional/postulacion" icono={UserRound}>Enviar mi solicitud</Boton>
                <Boton to="/contigo/profesionales" tono="s">Ver la red</Boton>
              </div>
            )}
          </HeroTexto>

          {!postulacion && (
            <>
              <section className="s2">
                <div className="wrap pc-par">
                  <div className="s2h">
                    <h2>Lo que se revisa antes de activar una agenda</h2>
                    <p>El título que cada persona posee se muestra tal cual. No llamamos «doctor en farmacia clínica» a todos por defecto.</p>
                  </div>
                  <div className="pc-caja">
                    <h3>Requisitos</h3>
                    <ListaSi items={RED_PROFESIONAL.requisitos} />
                  </div>
                </div>
              </section>

              <section className="s2 te">
                <div className="wrap">
                  <div className="s2h">
                    <h2>De la solicitud a una agenda activa</h2>
                  </div>
                  <Pasos items={RED_PROFESIONAL.pasos} fila />
                  <div className="act">
                    <Boton to="/contigo/red-profesional/postulacion" icono={UserRound}>Enviar mi solicitud</Boton>
                    <Boton to="/contigo/profesionales" tono="s" icono={ShieldCheck}>Ver la red</Boton>
                  </div>
                </div>
              </section>
            </>
          )}
        </Pg>

        {postulacion && (
          <SeccionFormulario
            id="solicitud"
            texto={(
              <>
                <div className="s2h">
                  <h2>Cuéntanos quién eres</h2>
                  <p>Incluye en el mensaje tu título profesional, país de atención, experiencia pertinente y el servicio que te gustaría ofrecer. No envíes documentos personales en este formulario.</p>
                </div>
                <Nota icono={FileSignature} caja>
                  <strong>La solicitud no habilita atención automáticamente.</strong> La revisión documental y la verificación profesional se realizan antes de cualquier agenda.
                </Nota>
              </>
            )}
          >
            <FormularioSolicitud
              tipo="contacto"
              referencia="red-profesional"
              roles={['quimico', 'otro_profesional', 'estudiante', 'otro']}
              boton="Enviar solicitud"
              exito="Recibimos tu solicitud. El equipo la revisará antes de cualquier activación."
              resumenWa="Quiero postularme a la Red de profesionales de Edvanta Contigo."
            />
          </SeccionFormulario>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
