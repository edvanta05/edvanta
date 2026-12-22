/**
 * ============================================================
 *  CasosClinicosIndex — /casos-clinicos
 *
 *  Los casos clínicos para practicar (diseño de diciembre de 2026): el
 *  héroe con buscador, una pregunta real para probar, y la lista por
 *  especialidad. Quien ya practicó ve su avance (mejor nota, puntos y
 *  días seguidos, guardados en su navegador). Al final, las preguntas
 *  frecuentes. El prerender escribe la misma lista en el HTML.
 * ============================================================
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Trophy } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, Foto, HeroeFoto } from '../components/edvanta/instituciones';
import { BotonMas, Preguntas, Vacio } from '../components/estudio/piezas';
import { AREAS, CASOS, META_CASOS, casoPorSlug } from '../data/casosClinicos';
import { PREGUNTAS_CASOS, robotsDelCatalogo } from '../lib/casosClinicos/catalogo.js';
import { RUTA_BASE, SITIO, notaEscrita } from '../lib/casosClinicos/motor.js';
import { leerProgreso, rachaDeDias } from '../lib/casosClinicos/progreso.js';
import { RE_CITA } from '../lib/vademecum/html.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const NIVELES = ['Básico', 'Intermedio', 'Avanzado'];
const TOTAL = CASOS.reduce((s, c) => s + c.preguntas.length, 0);
const VISTA_INICIAL = 10;

/** La primera pregunta del caso de hipertensión, con los datos que hacen falta para responderla. */
const MUESTRA = casoPorSlug('hipertension-arterial');
const PREGUNTA = MUESTRA.preguntas[0];
const SITUACION = [
  `${MUESTRA.presentacion.split(',')[0]}.`,
  ...MUESTRA.datos.slice(0, 2).map(([k, v]) => `${k}: ${v}.`),
].join(' ');
const sinCitas = (t) => t.replace(RE_CITA, '').replace(/ +([.,;])/g, '$1');

/** El caso que conviene hacer ahora: el primero sin hacer, del nivel más fácil al más difícil. */
export const casoRecomendado = (hechos) => NIVELES
  .flatMap((n) => CASOS.filter((c) => c.nivel === n))
  .find((c) => !hechos[c.slug]) || CASOS[0];

/** Una pregunta real, para responder sin abrir el caso. */
function PruebaUno() {
  const [elegida, setElegida] = useState(null);
  const bien = elegida === PREGUNTA.correcta;
  return (
    <div className="try">
      <div className="tri">
        <Foto carpeta="/img/recursos" foto="caso-presion" ancho={1280} alto={714} sizes="(max-width: 1080px) 90vw, 620px" alt="Química farmacéutica mide la presión de un paciente" />
      </div>
      <div className="trq">
        <h2>Prueba uno ahora</h2>
        <p>{SITUACION} <strong className="practi-preg">{PREGUNTA.enunciado}</strong></p>
        <div role="group" aria-label="Opciones de respuesta">
          {PREGUNTA.opciones.map((o, k) => {
            const estado = elegida === null ? '' : k === PREGUNTA.correcta ? 'ok' : k === elegida ? 'no' : '';
            return (
              <button key={o} type="button" className={estado} aria-pressed={elegida === k} onClick={() => setElegida(k)}>
                <b>{String.fromCharCode(65 + k)}</b><em>{o}</em>
              </button>
            );
          })}
        </div>
        <p className="trr" role="status">
          {elegida === null
            ? 'Elige una opción para ver la explicación.'
            : <><strong>{bien ? 'Correcto.' : `No es correcto. La respuesta es la ${String.fromCharCode(65 + PREGUNTA.correcta)}.`}</strong> {sinCitas(PREGUNTA.explicacion)}</>}
        </p>
        {elegida !== null && <Boton to={`${RUTA_BASE}/${MUESTRA.slug}`} tono="w">Resolver el caso completo</Boton>}
      </div>
    </div>
  );
}

/** Lo que llevas hecho y el caso que sigue. */
function Avance({ progreso, hechos }) {
  const racha = rachaDeDias(progreso.dias);
  const proximo = casoRecomendado(progreso.casos);
  return (
    <section className="practi-avance" aria-label="Tu avance">
      <dl>
        <div><dt>{hechos === 1 ? 'Caso hecho' : 'Casos hechos'}</dt><dd>{hechos}</dd></div>
        <div><dt>Puntos</dt><dd>{new Intl.NumberFormat('es-CO').format(progreso.xp)}</dd></div>
        <div><dt>{racha === 1 ? 'Día seguido' : 'Días seguidos'}</dt><dd>{racha}</dd></div>
      </dl>
      <div>
        <p>Tu próximo caso</p>
        <h2>{proximo.enfermedad}</h2>
      </div>
      <Boton to={`${RUTA_BASE}/${proximo.slug}`}>Abrir el caso</Boton>
    </section>
  );
}

export default function CasosClinicosIndex() {
  const [area, setArea] = useState('');
  const [texto, setTexto] = useState('');
  const [todos, setTodos] = useState(false);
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
  const seVen = new Set((todos || texto.trim() ? lista : lista.slice(0, VISTA_INICIAL)).map((c) => c.slug));
  const hechos = CASOS.filter((c) => progreso.casos[c.slug]).length;
  const buscar = (t) => { setTexto(t); setArea(''); };

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg practi">
          <HeroeFoto
            fondo="m"
            carpeta="/img/recursos"
            foto="casos-clinicos"
            alt="Dos médicos discuten un caso clínico con una tableta"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Casos clínicos' }]}
            icono={ClipboardList}
            etiqueta="Gratis · Para estudiantes de la salud"
            titulo={<>Casos clínicos <em>para practicar</em></>}
            lead={`${CASOS.length} casos clínicos con ${TOTAL} preguntas tipo parcial de farmacología y farmacoterapia. Suma puntos, sostén la racha y conoce tu nota de 0 a 5 con la explicación citada de cada respuesta.`}
            buscador={{ etiqueta: 'Buscar un caso', valor: texto, onCambio: buscar, sugerencias: ['Hipertensión', 'Diabetes', 'Asma'], destino: 'casos' }}
            ficha={{ icono: Trophy, linea: 'Nota de 0 a 5', destacado: `${TOTAL} preguntas` }}
          />

          <section className="s2 dr2" id="lista">
            <div className="wrap">
              <PruebaUno />

              {hechos > 0 && <Avance progreso={progreso} hechos={hechos} />}

              <div className="s2h" id="casos"><h2>Practica con un caso</h2></div>
              <div className="tb2" role="group" aria-label="Filtrar por especialidad">
                {[['', 'Todos', CASOS.length], ...areas.map((a) => [a.slug, a.nombre, CASOS.filter((c) => c.area === a.slug).length])].map(([id, nombre, n]) => (
                  <button key={id} type="button" className={area === id ? 'on' : ''} aria-pressed={area === id} onClick={() => { setArea(id); setTodos(false); }}>
                    <span>{nombre}</span>{' '}<em>{n}</em>
                  </button>
                ))}
              </div>
              <p className="practi-fuera" role="status">{lista.length === 1 ? '1 caso' : `${lista.length} casos`}</p>
              {lista.length === 0 && <Vacio titulo="No encontramos ese caso" onVerTodo={() => buscar('')}>Prueba con otra enfermedad o un medicamento.</Vacio>}
              <ul>
                {CASOS.map((c) => {
                  const mio = progreso.casos[c.slug];
                  return (
                    <li key={c.slug} hidden={!seVen.has(c.slug)}>
                      <Link to={`${RUTA_BASE}/${c.slug}`}>
                        <b>{c.enfermedad}</b>
                        <em>{c.seo.descripcion}</em>
                        <small className={mio ? 'practi-nota-mia' : ''}>{mio ? `Tu nota: ${notaEscrita(mio.nota)}` : `${c.preguntas.length} preguntas · ${c.minutos} min`}</small>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {seVen.size < lista.length && <BotonMas onClick={() => setTodos(true)} />}
            </div>
          </section>

          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h"><h2>Preguntas frecuentes</h2></div>
              <Preguntas items={PREGUNTAS_CASOS} />
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
