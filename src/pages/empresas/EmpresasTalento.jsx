/**
 * ============================================================
 *  /empresas/recluta-talento-farmaceutico — Reclutamiento de talento
 *  farmacéutico (diseño de diciembre de 2026)
 *
 *  Landing del proceso «contratar». Público: empresas que buscan
 *  químicos farmacéuticos. Aquí se busca en el directorio y se
 *  publica una vacante; el lado del profesional vive en /talento.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import {
  BadgeCheck, Briefcase, GraduationCap, Layers, MessageCircle, UserRound, UserSearch,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { ArrowLink, Faq } from '../../components/edvanta/ui';
import {
  Boton, CajaFormulario, HeroeMarco, Tarjetas, Titulo,
} from '../../components/edvanta/instituciones';
import { TalentDirectory } from '../../components/edvanta/talento';
import PublicarVacanteForm from '../../components/edvanta/vacantes';
import { areasTalento, datosPerfilTalento } from '../../data/careerHub';
import { EDVANTA_EMAIL, waLink } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';

const WA = waLink('Hola, equipo Edvanta. Estamos buscando talento farmacéutico para nuestra empresa.');

const VENTAJAS = [
  { title: 'Formados por Edvanta', desc: 'Cursos, rutas por cargo y capacitaciones con evidencia de lo que completaron.' },
  { title: 'Clasificados por área', desc: 'Calidad, regulatorio, farmacovigilancia, clínico, comercial y producción: filtras por lo que necesitas.' },
  { title: 'Perfiles con sustento', desc: 'Habilidades, proyectos y artículos científicos, no solo un título.' },
  { title: 'Contacto directo', desc: 'Sin intermediarios: escribes a la persona por el canal que dejó publicado.' },
];

const PASOS = [
  { title: 'Filtra por área', desc: 'Elige el área y escribe la habilidad que buscas.' },
  { title: 'Revisa los perfiles', desc: 'Compara habilidades, proyectos y disponibilidad.' },
  { title: 'Escribe a quien encaje', desc: 'Contacto directo por el medio que la persona publicó.' },
  { title: 'Publica tu vacante', desc: 'Y déjala en el banco para que lleguen más postulaciones.' },
];

const FAQS = [
  { q: '¿Tiene costo para la empresa?', a: 'Buscar en el directorio y publicar una vacante en el banco de la comunidad no tiene costo. Si necesitas que hagamos la preselección o una búsqueda dirigida, escríbenos y lo cotizamos.' },
  { q: '¿Los perfiles están verificados?', a: 'Cada perfil pasa por revisión del equipo antes de publicarse. La información profesional la declara la persona y puedes confirmarla en la entrevista.' },
  { q: '¿Puedo pedir un perfil que no aparece?', a: 'Sí. Escríbenos con el cargo y el área; difundimos la vacante en la comunidad y te avisamos cuando haya candidatos.' },
  { q: '¿Pueden capacitar al que contratemos?', a: 'Sí: la inducción y la formación técnica se pueden montar en el aula virtual de tu empresa.' },
];

export default function EmpresasTalento() {
  const [publicando, setPublicando] = useState(false);
  // Abre el formulario; el enlace #vacante baja hasta él.
  const abrirVacante = () => setPublicando(true);

  useEffect(() => {
    updatePageSeo({
      title: 'Recluta talento farmacéutico | Edvanta para empresas',
      description: 'Encuentra químicos farmacéuticos por área: calidad, regulatorio, farmacovigilancia, clínico y comercial. Perfiles con habilidades, proyectos y artículos.',
      canonical: 'https://edvanta.co/empresas/recluta-talento-farmaceutico',
      jsonLdId: 'empresas-talento',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Talento farmacéutico Edvanta',
        url: 'https://edvanta.co/empresas/recluta-talento-farmaceutico',
      },
    });
  }, []);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white">
        <div className="pg">
          <HeroeMarco
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: 'Buscar talento' }]}
            foto="reclutamiento-farmaceutico"
            ancho={935}
            alto={815}
            alt="Una profesional joven y un directivo se dan la mano junto a un ventanal con vista a la ciudad"
            ficha={{ icono: Briefcase, linea: 'Banco de la comunidad', destacado: 'Publica tu vacante gratis' }}
            icono={UserSearch}
            etiqueta="Reclutamiento farmacéutico"
            titulo={<>Recluta los mejores talentos <em>para tu empresa</em></>}
            talla="md"
            lead="Los profesionales mejor capacitados por Edvanta, la mejor empresa de educación para químicos farmacéuticos."
            acciones={(
              <>
                <Boton href="#directorio">Buscar talento ahora</Boton>
                <Boton href="#vacante" tono="s" onClick={abrirVacante}>Publicar vacante gratis</Boton>
              </>
            )}
            puntos={[
              { icono: Layers, texto: `${areasTalento.length} áreas de especialización` },
              { icono: MessageCircle, texto: 'Contacto directo' },
            ]}
          />

          {/* Por qué este talento, junto al perfil que verás en el directorio */}
          <section className="s2 sv an2" id="por-que">
            <div className="wrap">
              <div>
                <div className="s2h"><h2>Talento que ya estudia lo que tu empresa necesita</h2></div>
                <ol>
                  {VENTAJAS.map((v, i) => (
                    <li key={v.title}><i aria-hidden="true">{i + 1}</i><div><h3>{v.title}</h3><p>{v.desc}</p></div></li>
                  ))}
                </ol>
                <div className="act">
                  <Boton href="#directorio">Buscar talento</Boton>
                  <Boton href="#vacante" tono="s" onClick={abrirVacante}>Publicar una vacante gratis</Boton>
                </div>
              </div>
              <div className="svv">
                <div className="pfv in-ej" role="group" aria-label="Ejemplo de perfil en el directorio">
                  <em className="ej">Ejemplo</em>
                  <header><span className="ini" aria-hidden="true">NA</span><div><b>Nombre Apellido</b><span>Química farmacéutica</span></div></header>
                  <div className="pfr an"><i aria-hidden="true">2</i><small>Área</small><p className="tgs"><span>Calidad</span><span>Validación</span></p></div>
                  <div className="pfr an"><i aria-hidden="true">1</i><small>Formación en Edvanta</small><p>Aseguramiento de la Calidad Farmacéutica</p></div>
                  <div className="pfr an"><i aria-hidden="true">3</i><small>Logros</small><p>Un proyecto o resultado, con su número</p></div>
                  <div className="pfr an"><i aria-hidden="true">4</i><small>Contacto</small><p>El correo o WhatsApp que publicó</p></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Directorio */}
        <section id="directorio" className="in-sec in-sec--teal">
          <div className="in-wrap">
            <Titulo desc="Los perfiles se publican tras la revisión del equipo. Escribe directamente a quien encaje con la vacante.">
              Busca por área, cargo o habilidad
            </Titulo>
            <div className="in-pieza">
              <TalentDirectory
                onPublicar={<ArrowLink href="#vacante" onClick={abrirVacante}>Publicar una vacante</ArrowLink>}
              />
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <div className="pg">
          <section className="s2 pt" style={{ '--n': PASOS.length }}>
            <div className="wrap">
              <div className="s2h"><h2>Del filtro a la entrevista</h2></div>
              <ol>
                {PASOS.map((p, i) => (
                  <li key={p.title}><div><i aria-hidden="true">{i + 1}</i><h3>{p.title}</h3><p>{p.desc}</p></div></li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {/* Publicar vacante */}
        <section id="vacante" className="in-sec">
          <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
            <div>
              <Titulo desc="Queda con la plantilla estándar del banco, visible para toda la comunidad de químicos farmacéuticos.">
                Publica tu vacante y que te lleguen las postulaciones
              </Titulo>
              {publicando ? (
                <CajaFormulario><PublicarVacanteForm /></CajaFormulario>
              ) : (
                <CajaFormulario
                  nivel="h3"
                  titulo="¿Tienes una vacante abierta?"
                  desc="Publícala gratis: cargo, ciudad, modalidad, requisitos y el contacto al que deben escribir."
                >
                  <div className="pg in-pg"><Boton onClick={abrirVacante}>Publicar la vacante</Boton></div>
                </CajaFormulario>
              )}
            </div>
            <img
              className="in-foto in-foto--alta"
              src="/img/empresas/seleccion-revisando-perfiles.webp"
              width="1086"
              height="1448"
              loading="lazy"
              decoding="async"
              alt="Dos personas de selección revisan en un portátil el buscador de talento de Edvanta, con una hoja de vida impresa sobre la mesa"
            />
          </div>
        </section>

        {/* Qué contiene un perfil */}
        <section className="in-sec in-sec--lila">
          <div className="in-wrap">
            <Titulo desc={datosPerfilTalento.intro}>Qué contiene cada perfil profesional</Titulo>
            <ul className="in-fichas">
              {datosPerfilTalento.campos.map((campo) => <li key={campo}><BadgeCheck aria-hidden="true" />{campo}</li>)}
            </ul>
          </div>
        </section>

        {/* Preguntas */}
        <section className="in-sec">
          <div className="in-wrap">
            <Titulo>Preguntas antes de contratar</Titulo>
            <div className="in-faq"><Faq items={FAQS} /></div>
            <div className="mt-8">
              <Tarjetas
                items={[
                  { to: '/instituciones/paquetes/equipo-que-cuida', icono: GraduationCap, titulo: '¿Ya contrataste? Capacítalo', desc: 'Monta la inducción y la formación técnica en el aula virtual de tu empresa.', cta: 'Ver formación para equipos' },
                  { to: '/vitrina-de-talento-farmaceutico', icono: UserRound, titulo: '¿Eres profesional y quieres aparecer aquí?', desc: 'Publica tus logros en la vitrina de talento y espera a que un cazatalento te contacte.', cta: 'Ir a la vitrina de talento' },
                ]}
              />
            </div>
          </div>
        </section>

        <div className="pg">
          <section className="s2 pl in-cie">
            <div className="wrap">
              <div className="s2h">
                <h2>¿Buscas un perfil específico? Cuéntanos qué cargo necesitas cubrir</h2>
                <p>Difundimos la vacante en la comunidad y te avisamos cuando haya candidatos que encajen.</p>
              </div>
              <div className="act">
                <Boton href={WA} externo>Escribir por WhatsApp</Boton>
                <Boton href={`mailto:${EDVANTA_EMAIL}?subject=B%C3%BAsqueda%20de%20talento%20farmac%C3%A9utico`} tono="s">Enviar un correo</Boton>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
