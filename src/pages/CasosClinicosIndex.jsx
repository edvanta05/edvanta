/**
 * ============================================================
 *  CasosClinicosIndex — /casos-clinicos
 *
 *  El catálogo de casos clínicos para practicar: filtros por área,
 *  buscador, el progreso de quien practica (mejor nota por caso, puntos
 *  y días seguidos, guardados en su navegador) y las preguntas
 *  frecuentes. El prerender escribe la misma lista en el HTML.
 * ============================================================
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bean, Brain, Bug, Droplet, HeartPulse, Soup, Wind } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Encabezado } from '../components/estudio';
import { BuscarEnLista, Filtros, SinResultados, Tarjeta, TituloDeGrupo } from '../components/estudio/portada';
import { AREAS, CASOS, META_CASOS } from '../data/casosClinicos';
import { PREGUNTAS_CASOS, robotsDelCatalogo } from '../lib/casosClinicos/catalogo.js';
import { RUTA_BASE, SITIO, notaEscrita } from '../lib/casosClinicos/motor.js';
import { leerProgreso, rachaDeDias } from '../lib/casosClinicos/progreso.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const ICONOS = { cardiovascular: HeartPulse, endocrino: Droplet, respiratorio: Wind, infecciosas: Bug, neurologia: Brain, digestivo: Soup, 'renal-y-otros': Bean };
const NIVELES = ['Básico', 'Intermedio', 'Avanzado'];
const TOTAL = CASOS.reduce((s, c) => s + c.preguntas.length, 0);

/** El caso que conviene hacer ahora: el primero sin hacer, del nivel más fácil al más difícil. */
export const casoRecomendado = (hechos) => NIVELES
  .flatMap((n) => CASOS.filter((c) => c.nivel === n))
  .find((c) => !hechos[c.slug]) || CASOS[0];

export default function CasosClinicosIndex() {
  const [area, setArea] = useState('');
  const [texto, setTexto] = useState('');
  const [progreso, setProgreso] = useState({ casos: {}, xp: 0, dias: [] });

  useEffect(() => { window.scrollTo(0, 0); setProgreso(leerProgreso()); }, []);

  useEffect(() => updatePageSeo({
    title: META_CASOS.titulo,
    description: META_CASOS.descripcion,
    canonical: `${SITIO}${RUTA_BASE}`,
    robots: robotsDelCatalogo(),
    jsonLdId: 'casos-clinicos',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: META_CASOS.h1,
        description: META_CASOS.descripcion,
        url: `${SITIO}${RUTA_BASE}`,
        inLanguage: 'es-CO',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: CASOS.map((c, k) => ({ '@type': 'ListItem', position: k + 1, name: c.titulo, url: `${SITIO}${RUTA_BASE}/${c.slug}` })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PREGUNTAS_CASOS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }), []);

  const lista = useMemo(() => {
    const q = simplificar(texto);
    return CASOS.filter((c) => (!area || c.area === area)
      && (!q || simplificar(`${c.titulo} ${c.enfermedad} ${c.nivel} ${c.seo.descripcion} ${(c.seo.palabrasClave || []).join(' ')}`).includes(q)));
  }, [area, texto]);

  const areas = AREAS.filter((a) => CASOS.some((c) => c.area === a.slug));
  const hechos = CASOS.filter((c) => progreso.casos[c.slug]).length;
  const racha = rachaDeDias(progreso.dias);
  const proximo = casoRecomendado(progreso.casos);
  const limpiar = () => { setTexto(''); setArea(''); };

  return (
    <div className="es min-h-screen">
      <SiteHeader />
      <main>
        <Encabezado
          migas={[['Inicio', '/'], ['Casos clínicos']]}
          titulo={META_CASOS.h1}
          texto="Lee la historia de un paciente, toma decisiones sobre su tratamiento y recibe tu nota de 0 a 5 con la explicación de cada respuesta."
          datos={[`${CASOS.length} casos`, `${TOTAL} preguntas, 10 en cada uno`, 'Gratis y sin registro']}
        >
          <section className="es-tarjeta es-panel" aria-label={hechos ? 'Tu avance' : 'Por dónde empezar'}>
            {hechos > 0 && (
              <dl className="es-avance">
                <div><dt>{hechos === 1 ? 'Caso hecho' : 'Casos hechos'}</dt><dd>{hechos}</dd></div>
                <div><dt>Puntos</dt><dd>{new Intl.NumberFormat('es-CO').format(progreso.xp)}</dd></div>
                <div><dt>{racha === 1 ? 'Día seguido' : 'Días seguidos'}</dt><dd>{racha}</dd></div>
              </dl>
            )}
            <p className="es-panel__etiqueta">{hechos ? 'Tu próximo caso' : 'Empieza por aquí'}</p>
            <h2>{proximo.enfermedad}</h2>
            <p>Nivel {proximo.nivel.toLowerCase()} · {proximo.preguntas.length} preguntas · {proximo.minutos} minutos</p>
            <Link to={`${RUTA_BASE}/${proximo.slug}`} className="es-boton es-boton--ancho">Abrir el caso</Link>
          </section>
        </Encabezado>

        <div className="es-ancho es-cuerpo">
          <div className="es-herramientas es-filtros--deslizar">
            <BuscarEnLista etiqueta="Buscar un caso" ejemplo="Una enfermedad o un medicamento" valor={texto} onCambio={setTexto} />
            <Filtros
              etiqueta="Filtrar por área"
              valor={area}
              onCambio={setArea}
              opciones={[['', 'Todos', CASOS.length], ...areas.map((a) => [a.slug, a.nombre, CASOS.filter((c) => c.area === a.slug).length])]}
            />
            <p className="es-oculto" role="status">{lista.length === 1 ? '1 caso' : `${lista.length} casos`}</p>
          </div>

          {areas.map((a) => {
            const suyos = lista.filter((c) => c.area === a.slug);
            return suyos.length > 0 && (
              <section key={a.slug} className="es-grupo">
                <TituloDeGrupo Icono={ICONOS[a.slug] || HeartPulse} titulo={a.nombre} />
                <ul className="es-cartas">
                  {suyos.map((c) => {
                    const mio = progreso.casos[c.slug];
                    return (
                      <Tarjeta
                        key={c.slug}
                        ruta={`${RUTA_BASE}/${c.slug}`}
                        antes="Caso clínico de"
                        titulo={c.enfermedad}
                        datos={[c.nivel, `${c.minutos} min`]}
                        estado={mio && `Tu nota: ${notaEscrita(mio.nota)}`}
                      />
                    );
                  })}
                </ul>
              </section>
            );
          })}
          {lista.length === 0 && <SinResultados onLimpiar={limpiar}>No hay casos con esa búsqueda. Prueba con otra enfermedad o un medicamento.</SinResultados>}

          <section className="es-seccion">
            <h2>Cómo funciona</h2>
            <ol className="es-pasos">
              <li><strong>Lee la historia</strong>Datos del paciente, exámenes y medicamentos, como en un parcial.</li>
              <li><strong>Toma decisiones</strong>En modo estudio ves la explicación al instante. En modo parcial corre el reloj.</li>
              <li><strong>Revisa tu nota</strong>De 0 a 5, con el repaso de cada respuesta y su fuente. Puedes repetir.</li>
            </ol>
          </section>

          <section className="es-seccion">
            <h2>Preguntas frecuentes</h2>
            {PREGUNTAS_CASOS.map(([q, r]) => <details key={q} className="es-plegable"><summary>{q}</summary><p>{r}</p></details>)}
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
