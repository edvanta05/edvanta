/**
 * /examenes — Hub de exámenes interactivos públicos.
 *
 * Cada tarjeta lleva a una página con preguntas, corrección inmediata,
 * explicaciones y enlaces al curso, la guía y los artículos del tema.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, FlaskConical, HeartPulse, ShieldPlus } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Encabezado } from '../components/estudio';
import { BuscarEnLista, Filtros, SinResultados, Tarjeta, TituloDeGrupo } from '../components/estudio/portada';
import { EXAMENES, META_EXAMENES } from '../data/examenes';
import { leerAvance } from '../lib/estudio/intento.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const TOTAL = EXAMENES.reduce((s, e) => s + e.preguntas.length, 0);

/** Los temas en el orden en que se estudian; lo que no encaja va al final. */
const GRUPOS = [
  ['Farmacoterapia', 'Elegir, ajustar y vigilar el tratamiento de cada enfermedad.', HeartPulse],
  ['Farmacología', 'Mecanismos, efectos e interacciones de los medicamentos.', FlaskConical],
  ['Antimicrobianos', 'Espectro, resistencia y uso racional de los antibióticos.', ShieldPlus],
  ['Ejercicio profesional', 'Atención farmacéutica, calidad, vigilancia y regulación.', ClipboardCheck],
];
const grupoDe = (e) => (GRUPOS.some(([g]) => g === e.categoria) ? e.categoria : 'Ejercicio profesional');
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/** «Examen avanzado de diabetes» → ['Examen avanzado de', 'Diabetes']. */
function partirTitulo(titulo) {
  const [, antes, tema] = titulo.match(/^(Examen(?: avanzado)? de) (.+)$/) || [null, '', titulo];
  return [antes, mayuscula(tema)];
}
/** Solo los temas: el número de preguntas ya está en el pie de la tarjeta. */
const temasDe = (e) => mayuscula(e.descripcion.replace(/^10 preguntas [^:]*: /, ''));

export default function ExamenesIndex() {
  useEffect(() => updatePageSeo({
    title: META_EXAMENES.titulo,
    description: META_EXAMENES.descripcion,
    canonical: `${SITIO}/examenes`,
    type: 'website',
    jsonLdId: 'examenes',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: META_EXAMENES.h1,
          description: META_EXAMENES.descripcion,
          url: `${SITIO}/examenes`,
          inLanguage: 'es-CO',
          isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
          publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
        },
        {
          '@type': 'ItemList',
          itemListElement: EXAMENES.map((e, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: e.titulo,
            url: `${SITIO}${e.ruta}`,
          })),
        },
      ],
    },
  }), []);

  const [texto, setTexto] = useState('');
  const [nivel, setNivel] = useState('');
  const [avances, setAvances] = useState({});
  useEffect(() => {
    setAvances(Object.fromEntries(EXAMENES.map((e) => [e.slug, leerAvance(e)]).filter(([, a]) => a)));
  }, []);

  const lista = useMemo(() => {
    const q = simplificar(texto);
    return EXAMENES.filter((e) => (!nivel || e.nivel === nivel)
      && (!q || simplificar(`${e.titulo} ${e.descripcion} ${e.temas.join(' ')} ${e.categoria}`).includes(q)));
  }, [texto, nivel]);
  const cuantos = (n) => EXAMENES.filter((e) => e.nivel === n).length;
  const limpiar = () => { setTexto(''); setNivel(''); };

  return (
    <div className="es min-h-screen">
      <SiteHeader />
      <main>
        <Encabezado
          migas={[['Inicio', '/'], ['Exámenes']]}
          titulo={META_EXAMENES.h1}
          texto="Elige un tema, responde y lee la explicación de cada respuesta. Al final sabrás qué repasar."
          datos={[`${EXAMENES.length} exámenes`, `${TOTAL} preguntas, 10 en cada uno`, 'Gratis y sin registro']}
          nota="Práctica educativa. No genera certificado ni reemplaza la evaluación de un curso."
        >
          <div className="es-herramientas">
            <BuscarEnLista etiqueta="Buscar un tema" ejemplo="Insulina, antibióticos, asma…" valor={texto} onCambio={setTexto} />
            <Filtros
              etiqueta="Filtrar por nivel"
              valor={nivel}
              onCambio={setNivel}
              opciones={[['', 'Todos', EXAMENES.length], ['Intermedio', 'Intermedio', cuantos('Intermedio')], ['Avanzado', 'Avanzado', cuantos('Avanzado')]]}
            />
            <p className="es-oculto" role="status">{lista.length === 1 ? '1 examen' : `${lista.length} exámenes`}</p>
          </div>
        </Encabezado>
        <div className="es-ancho es-cuerpo">

          {GRUPOS.map(([grupo, para, Icono]) => {
            const suyos = lista.filter((e) => grupoDe(e) === grupo);
            return suyos.length > 0 && (
              <section key={grupo} className="es-grupo">
                <TituloDeGrupo Icono={Icono} titulo={grupo} texto={para} />
                <ul className="es-cartas">
                  {suyos.map((e) => {
                    const [antes, tema] = partirTitulo(e.titulo);
                    const a = avances[e.slug];
                    return (
                      <Tarjeta
                        key={e.slug}
                        ruta={e.ruta}
                        antes={antes}
                        titulo={tema}
                        texto={temasDe(e)}
                        datos={[e.nivel, e.duracion]}
                        estado={a && `Vas en la ${a.i + 1} de ${a.ids.length}`}
                      />
                    );
                  })}
                </ul>
              </section>
            );
          })}
          {lista.length === 0 && <SinResultados onLimpiar={limpiar}>No hay exámenes con esa búsqueda. Prueba con una enfermedad o un grupo de medicamentos.</SinResultados>}

          <section className="es-seccion">
            <h2>Cómo aprovecharlos</h2>
            <ol className="es-pasos">
              <li><strong>Responde sin buscar</strong>Equivocarte aquí no cuesta nada y te muestra qué falta por repasar.</li>
              <li><strong>Lee la explicación</strong>Cada respuesta trae el porqué y su fuente, también cuando aciertas.</li>
              <li><strong>Vuelve en unos días</strong>Repetir el examen después de un tiempo ayuda a recordar mejor que releer.</li>
            </ol>
          </section>

          <section className="es-seccion es-curso">
            <h2>¿Quieres estudiar el tema desde el comienzo?</h2>
            <p>Los cursos explican paso a paso lo que aquí se pregunta, y el vademécum reúne la información de cada medicamento.</p>
            <div className="es-botones">
              <Link to="/cursos" className="es-boton">Ver los cursos</Link>
              <Link to="/vademecum" className="es-boton es-boton--suave">Abrir el vademécum</Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
