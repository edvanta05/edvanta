/**
 * ============================================================
 *  /vitrina-de-talento-farmaceutico — Vitrina (lado del profesional)
 *
 *  Publica tus logros y espera a que un cazatalento te contacte. El
 *  perfil básico es gratuito; el destacado tiene costo (ver
 *  src/config/precios.js). El lado de la empresa vive en
 *  /empresas/recluta-talento-farmaceutico.
 * ============================================================
 */

import { useEffect } from 'react';
import { BadgeCheck, MessageCircle, Star, UserRound } from 'lucide-react';
import { Boton, HeroeMarco, Titulo } from '../components/edvanta/instituciones';
import { Dos, Lista, Pagina, PasosConEjemplo, Pg, Preguntas } from '../components/edvanta/carrera';
import { TalentPublishForm } from '../components/edvanta/talento';
import { VITRINA_TALENTO } from '../config/precios';
import { waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';

const WA_DESTACAR = waLink(`Hola, equipo Edvanta. Quiero destacar mi perfil en la vitrina de talento (${VITRINA_TALENTO.etiqueta} por ${VITRINA_TALENTO.vigencia}).`);

const PASOS = [
  { titulo: 'Arma tu perfil', desc: 'Nombre, área, título y lo que sabes hacer. Toma menos de diez minutos.' },
  { titulo: 'Suma tus logros', desc: 'Proyectos, validaciones, artículos y resultados con números.' },
  { titulo: 'Publicamos tu perfil', desc: 'El equipo lo revisa y queda visible para las empresas del sector.' },
  { titulo: 'Te contactan', desc: 'Las empresas escriben al correo o WhatsApp que dejaste publicado.' },
];

const BASICO = [
  'Perfil en el directorio que consultan las empresas',
  'Filtro por tu área de especialización',
  'Habilidades, proyectos y artículos',
  'Contacto directo contigo',
];

const DESTACADO = [
  'Todo lo del perfil básico',
  'Insignia de perfil destacado y posición preferente en el directorio',
  'Tu perfil entra en la lista que enviamos a las empresas que buscan talento',
  'Espacio para portafolio, certificados y una foto profesional',
  'Prioridad cuando llega una vacante de tu área',
  `Vigencia de ${VITRINA_TALENTO.vigencia}`,
];

const FAQS = [
  { q: '¿Publicar mi perfil tiene costo?', a: 'No. El perfil básico en el directorio es gratuito y lo puede publicar cualquier profesional del sector. El costo es solo del perfil destacado.' },
  { q: '¿Qué gana el perfil destacado?', a: 'Aparece primero en el directorio, lleva la insignia de destacado y entra en la lista de candidatos que enviamos a las empresas que nos escriben buscando talento.' },
  { q: '¿Cómo pago?', a: 'Escríbenos por WhatsApp y te enviamos el enlace de pago. Cuando se confirma, activamos el destacado en tu perfil.' },
  { q: '¿Me garantizan que me contraten?', a: 'No. Lo que hacemos es que tu perfil llegue a las empresas del sector; la decisión de contratación siempre es de ellas.' },
  { q: '¿Puedo cambiar mi perfil después?', a: 'Sí. Escríbenos con los cambios y actualizamos la información publicada.' },
  { q: '¿Qué datos no debo publicar?', a: 'No publiques documentos de identidad, datos de pacientes ni información confidencial de tu empresa. Solo tu experiencia profesional y tus formas de contacto.' },
];

export default function TalentoVitrina() {
  useEffect(() => {
    updatePageSeo({
      title: 'Vitrina de talento farmacéutico | Publica tus logros | Edvanta',
      description: 'Publica tus logros profesionales y espera a que un cazatalento te contacte. Perfil básico gratuito y perfil destacado para llegar antes a las empresas.',
      canonical: 'https://edvanta.co/vitrina-de-talento-farmaceutico',
      jsonLdId: 'talento',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Vitrina de talento farmacéutico',
        url: 'https://edvanta.co/vitrina-de-talento-farmaceutico',
      },
    });
  }, []);

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          carpeta="/img/recursos"
          foto="vitrina-de-talento"
          ancho={850}
          alto={676}
          alt="Profesional con bata blanca y corbata, sonriente, en una oficina con ventanales"
          icono={BadgeCheck}
          etiqueta="Vitrina de talento"
          talla="sm"
          titulo={<Dos a="Publica tus logros y espera a que" b="un cazatalento te contacte" />}
          lead="Deja tu perfil listo para que las empresas del sector puedan encontrarte: lo que sabes hacer y lo que has logrado."
          acciones={(
            <>
              <Boton href="#publicar">Publicar mi perfil gratis</Boton>
              <Boton tono="s" href="#planes">Perfil destacado</Boton>
            </>
          )}
          puntos={[
            { icono: UserRound, texto: 'Perfil básico gratuito' },
            { icono: Star, texto: `Destacado desde ${VITRINA_TALENTO.etiqueta}` },
          ]}
          ficha={{ icono: MessageCircle, linea: 'Sin intermediarios', destacado: 'Contacto directo' }}
        />

        <PasosConEjemplo
          tono="te"
          titulo="De tu perfil a la primera llamada"
          pasos={PASOS}
          acciones={<Boton href="#publicar">Publicar mi perfil gratis</Boton>}
        >
          <div className="pfv" role="group" aria-label="Ejemplo de perfil en la vitrina">
            <em className="ej">Ejemplo</em>
            <header>
              <span className="ini" aria-hidden="true">NA</span>
              <div><b>Nombre Apellido</b><span>Química farmacéutica</span></div>
            </header>
            <div className="pfr"><small>Área</small><p className="tgs"><span>Calidad</span><span>Validación</span></p></div>
            <div className="pfr"><small>Formación en Edvanta</small><p>Aseguramiento de la Calidad Farmacéutica</p></div>
            <div className="pfr"><small>Logros</small><p>Un proyecto o resultado, con su número</p></div>
            <div className="pfr"><small>Contacto</small><p>El correo o WhatsApp que publicó</p></div>
          </div>
        </PasosConEjemplo>
      </Pg>

      <section id="publicar" className="in-sec">
        <div className="in-wrap">
          <Titulo desc="Escribe lo que sabes hacer y lo que has logrado, mejor si lleva números. La vista previa te muestra cómo te verán las empresas.">
            Arma tu vitrina profesional
          </Titulo>
          <div className="in-form in-pieza ca-vitrina">
            <TalentPublishForm
              titulo="Publica tus logros"
              descripcion="Habla de resultados: qué validaste, qué registraste, qué mejoraste y con qué números. Eso es lo que buscan las empresas."
            />
          </div>
        </div>
      </section>

      <Pg>
        <section id="planes" className="s2 pl">
          <div className="wrap">
            <div className="s2h">
              <h2>Publica gratis o destaca tu perfil</h2>
              <p>El directorio es abierto. El destacado es para quien quiere llegar antes a las empresas que están contratando.</p>
            </div>
            <div className="ca-pla">
              <div>
                <h3>Perfil básico</h3>
                <p className="num">Gratis</p>
                <p>El equipo lo revisa antes de publicarlo.</p>
                <Lista items={BASICO} />
                <Boton tono="s" href="#publicar">Publicar mi perfil</Boton>
              </div>
              <div className="on">
                <h3>Perfil destacado</h3>
                <p className="num">{VITRINA_TALENTO.etiqueta}<small>por {VITRINA_TALENTO.vigencia}</small></p>
                <p>Pago único. Sin renovación automática.</p>
                <Lista items={DESTACADO} />
                <Boton tono="w" href={WA_DESTACAR} externo>Quiero destacar mi perfil</Boton>
                <p>Te enviamos el enlace de pago por WhatsApp.</p>
              </div>
            </div>
            <p className="ca-pie">
              El perfil destacado aumenta la visibilidad de tu perfil ante las empresas. No es una bolsa de empleo ni
              garantiza una contratación: la decisión siempre es de la empresa.
            </p>
            <Preguntas items={FAQS} />
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
