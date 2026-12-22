/**
 * /examenes — Los exámenes interactivos públicos.
 *
 * Diseño de diciembre de 2026: héroe con buscador, filtro por área y la
 * lista. Cada fila lleva a la página del examen; el anillo muestra lo que
 * quedó a medias, guardado solo en el navegador.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, Zap } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { HeroeFoto } from '../components/edvanta/instituciones';
import { Aviso, BotonMas, Vacio } from '../components/estudio/piezas';
import { EXAMENES, META_EXAMENES } from '../data/examenes';
import { leerAvance } from '../lib/estudio/intento.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const VISTA_INICIAL = 9;

/** Las áreas que hay en los datos, de la que tiene más exámenes a la que menos. */
const AREAS = [...EXAMENES.reduce((m, e) => m.set(e.categoria, (m.get(e.categoria) || 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1]);

const hechasDe = (a) => (a ? Object.keys(a.respuestas || {}).length || a.i : 0);

function Anillo({ pct }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="14" />
      {pct > 0 && <circle cx="18" cy="18" r="14" pathLength="100" strokeDasharray={`${pct} 100`} />}
    </svg>
  );
}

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
  const [area, setArea] = useState('');
  const [todos, setTodos] = useState(false);
  const [avances, setAvances] = useState({});
  useEffect(() => {
    setAvances(Object.fromEntries(EXAMENES.map((e) => [e.slug, leerAvance(e)]).filter(([, a]) => a)));
  }, []);

  const lista = useMemo(() => {
    const q = simplificar(texto);
    return EXAMENES.filter((e) => (!area || e.categoria === area)
      && (!q || simplificar(`${e.titulo} ${e.descripcion} ${e.temas.join(' ')} ${e.categoria} ${e.nivel}`).includes(q)));
  }, [texto, area]);
  const seVen = new Set((todos || texto.trim() ? lista : lista.slice(0, VISTA_INICIAL)).map((e) => e.slug));
  const buscar = (t) => { setTexto(t); setArea(''); };

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg practi">
          <HeroeFoto
            fondo="l"
            carpeta="/img/recursos"
            foto="examenes"
            alt="Química farmacéutica responde un examen en una biblioteca luminosa"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Exámenes' }]}
            icono={ClipboardCheck}
            etiqueta="Práctica abierta"
            titulo={<>Exámenes interactivos <em>para estudiar y repasar</em></>}
            talla="md"
            lead="Preguntas de farmacia y salud con corrección inmediata, explicaciones y enlaces a los contenidos que necesitas para repasar. Sin registro y sin costo."
            buscador={{ etiqueta: 'Busca un examen', valor: texto, onCambio: buscar, sugerencias: ['Diabetes', 'Hipertensión', 'Calidad'] }}
            ficha={{ icono: Zap, linea: 'Corrección inmediata', destacado: 'Sin registro y sin costo' }}
          />

          <section className="s2 dr1" id="lista">
            <div className="wrap">
              <aside>
                <div className="s2h"><h2>Elige tu examen</h2></div>
                <div role="group" aria-label="Filtrar por área">
                  {[['', EXAMENES.length], ...AREAS].map(([a, n]) => (
                    <button key={a} type="button" className={area === a ? 'on' : ''} aria-pressed={area === a} onClick={() => { setArea(a); setTodos(false); }}>
                      <span>{a || 'Todos'}</span>{' '}<em>{n}</em>
                    </button>
                  ))}
                </div>
              </aside>
              <div>
                <p className="practi-fuera" role="status">{lista.length === 1 ? '1 examen' : `${lista.length} exámenes`}</p>
                {lista.length > 0
                  ? <div className="rw1 hh" aria-hidden="true"><span>Examen</span><span>Duración</span></div>
                  : <Vacio titulo="No encontramos ese examen" onVerTodo={() => buscar('')}>Prueba con una enfermedad o un grupo de medicamentos.</Vacio>}
                <ul>
                  {EXAMENES.map((e) => {
                    const a = avances[e.slug];
                    return (
                      <li key={e.slug} hidden={!seVen.has(e.slug)}>
                        <Link className="rw1" to={e.ruta}>
                          <span><b>{e.titulo}</b><em>{e.categoria} · {e.nivel}</em></span>
                          <small className="ck">
                            <Anillo pct={a ? Math.round((hechasDe(a) / a.ids.length) * 100) : 0} />
                            {a ? `Vas en la ${a.i + 1} de ${a.ids.length}` : `${e.preguntas.length} preguntas · ${e.duracion}`}
                          </small>
                          <span className="go3">{a ? 'Continuar' : 'Empezar'}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {seVen.size < lista.length && <BotonMas onClick={() => setTodos(true)} />}
                <Aviso>Práctica educativa. No genera certificado ni reemplaza la evaluación de un curso.</Aviso>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
