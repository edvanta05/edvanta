/**
 * ============================================================
 *  /orientacion-vocacional — Test de tres preguntas
 *
 *  Interés, fortaleza y área. El resultado sale de resultadoVocacion
 *  (src/data/careerHub.js) y no se guarda.
 * ============================================================
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Compass, ListChecks, Target, UserX } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { Dos, Filas, HeroeSimple, Lista, Pagina, Pg } from '../components/edvanta/carrera';
import { updatePageSeo } from '../utils/seo';
import { interesesVocacion, fortalezasVocacion, areasLaboralesVocacion, resultadoVocacion } from '../data/careerHub';

const PREGUNTAS = [
  { id: 'interes', corto: 'Interés', titulo: '¿Qué te gusta hacer?', desc: 'Elige la actividad que más disfrutas en el día a día.', opciones: interesesVocacion },
  { id: 'fortaleza', corto: 'Fortaleza', titulo: '¿Cuál es tu mayor fortaleza?', desc: 'Piensa en lo que otros te reconocen.', opciones: fortalezasVocacion },
  { id: 'area', corto: 'Área', titulo: '¿En qué entorno prefieres trabajar?', desc: 'De esto depende el tipo de equipo y de resultados con los que convivirás.', opciones: areasLaboralesVocacion },
];

const CARRERAS = {
  'aseguramiento-de-calidad': 'Aseguramiento de calidad',
  'asuntos-regulatorios': 'Asuntos regulatorios',
  'control-de-calidad': 'Control de calidad',
  'datos-para-la-industria-farmaceutica': 'Datos para la industria farmacéutica',
  farmacovigilancia: 'Farmacovigilancia',
  'investigacion-y-desarrollo': 'Investigación y desarrollo',
  'medical-affairs': 'Medical Affairs',
  'produccion-farmaceutica': 'Producción farmacéutica',
  validaciones: 'Validaciones',
};

export default function Vocacion() {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const titulo = useRef(null);
  const movido = useRef(false);

  useEffect(() => updatePageSeo({
    title: 'Orientación vocacional para químicos farmacéuticos | Edvanta',
    description: 'Sistema guiado de 3 pasos para descubrir el mejor encaje profesional farmacéutico: laboratorio, procesos, regulación, pacientes o datos.',
    canonical: 'https://edvanta.co/orientacion-vocacional',
    jsonLdId: 'vocacion',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Orientación vocacional farmacéutica',
      url: 'https://edvanta.co/orientacion-vocacional',
    },
  }), []);

  // Al cambiar de paso, el foco va al título nuevo.
  useEffect(() => {
    if (movido.current) titulo.current?.focus({ preventScroll: true });
  }, [paso]);

  const ir = (n) => { movido.current = true; setPaso(n); };
  const elegir = (slug) => {
    setRespuestas((prev) => ({ ...prev, [PREGUNTAS[paso].id]: slug }));
  };
  const reiniciar = () => { setRespuestas({}); ir(0); };

  const pregunta = PREGUNTAS[paso];
  const resultado = paso === PREGUNTAS.length ? resultadoVocacion[respuestas.area] : null;
  const nombreDe = (p) => p.opciones.find((o) => o.slug === respuestas[p.id])?.nombre;

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Carreras', to: '/carreras' }, { label: 'Orientación vocacional' }]}
          src="/img/empleo/areas-quimico-farmaceutico.webp"
          ancho={1440}
          alto={810}
          foco="22% center"
          alt="Química farmacéutica con una tableta en la mano, pensativa, junto a imágenes de una planta, un laboratorio y una farmacia"
          icono={Compass}
          etiqueta="Orientación vocacional"
          talla="sm"
          titulo={<Dos a="Descubre tu mejor encaje" b="en la industria farmacéutica" />}
          lead="Responde tres preguntas cortas. Al final ves carreras, formación y un primer paso para empezar."
          acciones={<Boton href="#test">Empezar el test</Boton>}
          puntos={[{ icono: ListChecks, texto: '3 preguntas' }, { icono: UserX, texto: 'Sin crear cuenta' }]}
        />

        <section id="test" className="s2 ca-corta">
          <div className="wrap ca-test">
            <ol className="ca-prog" aria-label="Avance del test">
              {[...PREGUNTAS.map((p) => p.corto), 'Resultado'].map((t, i) => (
                <li key={t} className={i < paso ? 'ya' : undefined} aria-current={i === paso ? 'step' : undefined}>{t}</li>
              ))}
            </ol>

            {pregunta && (
              <div>
                <div className="ca-tit">
                  <h2 ref={titulo} tabIndex={-1}>{pregunta.titulo}</h2>
                  <p>{pregunta.desc}</p>
                </div>
                <div className="ca-ops" role="group" aria-label={pregunta.titulo}>
                  {pregunta.opciones.map((o) => (
                    <button key={o.slug} type="button" aria-pressed={respuestas[pregunta.id] === o.slug} onClick={() => elegir(o.slug)}>
                      <span className="ca-op"><b>{o.nombre}</b><span>{o.descripcion}</span></span>
                    </button>
                  ))}
                </div>
                <div className="act">
                  <Boton disabled={!respuestas[pregunta.id]} onClick={() => ir(paso + 1)}>
                    {paso === PREGUNTAS.length - 1 ? 'Ver mi resultado' : 'Continuar'}
                  </Boton>
                  {paso > 0 && <button type="button" className="ca-bc" onClick={() => ir(paso - 1)}>Atrás</button>}
                </div>
              </div>
            )}

            {resultado && (
              <div>
                <div className="ca-tit">
                  <h2 ref={titulo} tabIndex={-1}>{resultado.titulo}</h2>
                  <p>{resultado.texto}</p>
                </div>
                <p className="ca-pie">Elegiste: {PREGUNTAS.map(nombreDe).filter(Boolean).join(' · ')}.</p>
                <div className="ca-sub">
                  <h3>Carreras que conviene mirar</h3>
                  <Filas nivel="h4" items={resultado.carreras.map((slug) => ({ to: `/carreras/${slug}`, titulo: CARRERAS[slug] || slug }))} />
                </div>
                <div className="ca-dos ca-sub">
                  <div>
                    <h3>Formación que te sirve</h3>
                    <Lista items={resultado.formacion} />
                  </div>
                  <div className="ca-caja ca-caja--teal">
                    <h3><Target className="i" aria-hidden="true" />Tu primer paso</h3>
                    <p>{resultado.primerPaso}</p>
                  </div>
                </div>
                <div className="act">
                  <Boton to="/carreras#formacion">Ver programas de formación</Boton>
                  <button type="button" className="ca-bc" onClick={reiniciar}>Volver a empezar<ArrowRight className="i" aria-hidden="true" /></button>
                </div>
              </div>
            )}
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
