/**
 * ============================================================
 *  /comunidad — Comunidad de químicos farmacéuticos
 *
 *  Héroe, para qué sirve el grupo y la ventana con las reglas y las
 *  preguntas. Los temas y artículos están en /comunidad/temas y las
 *  sesiones, en /webinars.
 * ============================================================
 */

import { useEffect, useRef } from 'react';
import { BookOpen, Route, Users, Video, X } from 'lucide-react';
import { Boton, HeroeFoto } from '../components/edvanta/instituciones';
import { Dos, Numerada, Pagina, Pg, Preguntas } from '../components/edvanta/carrera';
import { EDVANTA_COMMUNITY_URL } from '../config/links';
import { CLUSTERS, totalTemas, totalWebinars } from '../data/edvanta/comunidadWebinars';
import { REGLAS_COMUNIDAD } from '../data/edvanta/reglasComunidad';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';

const SITIO = 'https://edvanta.co';

const BENEFICIOS = [
  ['Colegas que entienden tu trabajo', 'Farmacia clínica, calidad, regulatorio, industria y carrera, en un mismo espacio.'],
  ['Oportunidades y orientación', 'Vacantes, prácticas, proyectos y consejos de quienes ya pasaron por la misma decisión.'],
  ['Aprendizaje aplicable', 'Temas con método, webinars y recursos para resolver una tarea concreta.'],
  ['Reglas claras', 'Sin datos de pacientes, sin ventas agresivas y sin consejos que reemplacen al equipo de salud.'],
];

const PREGUNTAS = [
  ['¿La comunidad es gratis?', 'Sí. El grupo de WhatsApp de Edvanta es gratuito. Solo necesitas respetar las reglas y no compartir datos de pacientes ni información confidencial.'],
  ['¿Puedo preguntar por un caso clínico?', 'Puedes plantear una duda general y educativa, sin datos que identifiquen a una persona. La decisión clínica siempre es del equipo tratante.'],
  ['¿La comunidad reemplaza un curso o una asesoría?', 'No. La comunidad sirve para conectar y resolver dudas. Un curso ordena el aprendizaje y una asesoría revisa tu caso con alcance definido.'],
  ['¿Qué pasa si incumplo las reglas?', 'La moderación puede retirar mensajes o retirar a la persona del grupo. Las reglas buscan proteger la privacidad y la calidad de la conversación.'],
  ['¿También hay espacio para pacientes?', 'Sí. Edvanta Contigo y las comunidades de apoyo por enfermedad son espacios aparte, con reglas propias y enfoque educativo.'],
];

const unirse = (origen) => trackEvent('community_clicked', { origin: origen });

function Reglas({ refDialogo }) {
  const cerrar = () => refDialogo.current?.close();
  return (
    <dialog
      ref={refDialogo}
      className="ca-dlg"
      aria-labelledby="reglas-titulo"
      onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
    >
      <div>
        <h2 id="reglas-titulo">Reglas del grupo</h2>
        <button type="button" className="ca-cer" aria-label="Cerrar" onClick={cerrar}><X className="i" aria-hidden="true" /></button>
        <Numerada items={REGLAS_COMUNIDAD} />
        <Boton href={EDVANTA_COMMUNITY_URL} externo onClick={() => unirse('comunidad_reglas')}>Unirme por WhatsApp</Boton>
        <h3>Preguntas frecuentes</h3>
        <Preguntas items={PREGUNTAS} />
      </div>
    </dialog>
  );
}

export default function ComunidadPage() {
  const reglas = useRef(null);
  useEffect(() => updatePageSeo({
    title: 'Comunidad de Químicos Farmacéuticos | Edvanta',
    description: 'Comunidad gratuita de químicos farmacéuticos: temas de farmacia clínica, calidad, regulatorio y carrera, webinars y recursos para aplicar lo que sabes.',
    canonical: `${SITIO}/comunidad`,
    image: `${SITIO}/img/og-edvanta.png`,
    jsonLdId: 'comunidad',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', name: 'Comunidad de Químicos Farmacéuticos', url: `${SITIO}/comunidad`, inLanguage: 'es-CO' },
        { '@type': 'FAQPage', mainEntity: PREGUNTAS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO }, { '@type': 'ListItem', position: 2, name: 'Comunidad', item: `${SITIO}/comunidad` }] },
      ],
    },
  }), []);

  return (
    <Pagina>
      <Pg>
        <span id="unirme" className="ca-anc" />
        <HeroeFoto
          fondo="m"
          angosto
          carpeta="/img/recursos"
          foto="comunidad"
          alt="Cuatro colegas conversan y ríen alrededor de una mesa con una tableta"
          icono={Users}
          etiqueta="Comunidad Edvanta"
          talla="sm"
          titulo={<Dos a="La comunidad de químicos farmacéuticos para" b="crecer con criterio" />}
          lead="Conecta con colegas, resuelve dudas del trabajo diario y accede a temas y webinars que se aplican en farmacia clínica, calidad, regulatorio, industria y carrera."
          acciones={(
            <>
              <Boton href={EDVANTA_COMMUNITY_URL} externo onClick={() => unirse('comunidad_hero')}>Unirme por WhatsApp</Boton>
              <Boton tono="s" to="/comunidad/temas" onClick={() => unirse('comunidad_hero_temas')}>Explorar los temas</Boton>
            </>
          )}
          puntos={[
            { icono: Route, texto: `${CLUSTERS.length} rutas de contenido` },
            { icono: BookOpen, texto: `${totalTemas} guías` },
            { icono: Video, texto: `${totalWebinars} webinars` },
          ]}
        />

        <section className="s2 ds">
          <div className="dsi">
            <img
              src="/img/recursos/comunidad-colegas.webp"
              srcSet="/img/recursos/comunidad-colegas-800.webp 800w, /img/recursos/comunidad-colegas-1280.webp 1280w, /img/recursos/comunidad-colegas.webp 1920w"
              sizes="(max-width: 760px) 100vw, 1280px"
              width="1920"
              height="815"
              loading="lazy"
              decoding="async"
              alt="Tres colegas de bata blanca conversan"
            />
          </div>
          <div className="wrap">
            <div>
              <div className="s2h">
                <h2>Una comunidad que sirve para el trabajo real</h2>
                <p>Gratis. Solo necesitas WhatsApp y respetar las reglas del grupo.</p>
              </div>
              <dl>
                {BENEFICIOS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
              </dl>
              <div className="act">
                <Boton href={EDVANTA_COMMUNITY_URL} externo onClick={() => unirse('comunidad_beneficios')}>Unirme por WhatsApp</Boton>
                <Boton tono="s" aria-haspopup="dialog" onClick={() => reglas.current?.showModal()}>Leer las reglas</Boton>
              </div>
            </div>
          </div>
        </section>
        <Reglas refDialogo={reglas} />
      </Pg>
    </Pagina>
  );
}
