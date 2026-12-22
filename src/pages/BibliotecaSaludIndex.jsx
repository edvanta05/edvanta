/**
 * /salud — Biblioteca de 200 artículos «para qué sirve».
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Apple, Droplets, Leaf, Pill, ShieldCheck, Sun,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import {
  Antetitulo, BotonMas, BuscadorHero, Flotante, FotoHero, Icono, Migas, Pg,
} from '../components/contigo/PacientesPg';
import { BIBLIOTECA_SALUD, CATEGORIAS_SALUD, META_BIBLIOTECA } from '../data/salud/biblioteca.js';
import { updatePageSeo } from '../utils/seo';

const normal = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const ICONOS = { planta: Leaf, vitamina: Sun, suplemento: Apple, medicamento: Pill, cuidado: Droplets };

// En orden alfabético, como se busca en un diccionario.
const ALFABETICO = [...BIBLIOTECA_SALUD].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
const COLECCIONES = [
  ['todos', 'Todos', BIBLIOTECA_SALUD.length],
  ...Object.entries(CATEGORIAS_SALUD).map(([id, nombre]) => [id, nombre, BIBLIOTECA_SALUD.filter((a) => a.categoria === id).length]),
].filter(([, , n]) => n > 0);

const VISTA_INICIAL = 18;

export default function BibliotecaSaludIndex() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('todos');
  const [todos, setTodos] = useState(false);
  useEffect(() => updatePageSeo({
    title: META_BIBLIOTECA.titulo,
    description: META_BIBLIOTECA.descripcion,
    canonical: 'https://edvanta.co/salud',
    jsonLdId: 'biblioteca-salud',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: META_BIBLIOTECA.h1,
      description: META_BIBLIOTECA.descripcion,
      url: 'https://edvanta.co/salud',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: BIBLIOTECA_SALUD.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: `${a.nombre}: para qué sirve`, url: `https://edvanta.co/salud/${a.slug}` })),
      },
    },
  }), []);

  // Lo que no se ve se queda en la página, oculto: los 200 enlaces siguen ahí.
  const { muestra, total } = useMemo(() => {
    const t = normal(q.trim());
    const pasan = ALFABETICO.filter((a) => (cat === 'todos' || a.categoria === cat)
      && (!t || normal(`${a.nombre} ${a.categoria} ${CATEGORIAS_SALUD[a.categoria] || ''} ${a.para}`).includes(t)));
    const tope = todos || t ? pasan.length : VISTA_INICIAL;
    return { muestra: new Set(pasan.slice(0, tope).map((a) => a.slug)), total: pasan.length };
  }, [q, cat, todos]);

  const [antes, despues] = META_BIBLIOTECA.h1.split(/(?<=:) /);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Biblioteca de salud' }]} />
          <section className="hc" data-sin-revelado>
            <div className="wrap">
              <div className="tx">
                <Antetitulo icono={Leaf}>{`${BIBLIOTECA_SALUD.length} artículos`}</Antetitulo>
                <h1 className="h1 md">{antes} {despues && <em>{despues}</em>}</h1>
                <p className="ld">
                  Plantas medicinales, vitaminas, suplementos, medicamentos y productos de cuidado: para qué sirven, qué precauciones tener y qué dice la evidencia. Sin dosis ni promesas de cura.
                </p>
                <BuscadorHero
                  id="buscar-salud"
                  etiqueta="Buscar en la biblioteca"
                  marcador="Busca una planta, vitamina o medicamento"
                  valor={q}
                  onCambio={(v) => { setQ(v); setCat('todos'); }}
                  sugerencias={['Manzanilla', 'Jengibre', 'Vitamina']}
                  lista="lista"
                />
              </div>
              <div className="arc">
                <FotoHero
                  foto="biblioteca-de-salud-manzanilla"
                  alt="Mujer con bata blanca revisa flores de manzanilla en un invernadero, junto a frascos y plantas medicinales"
                  ancho={960}
                  alto={768}
                />
                <Flotante icono={ShieldCheck} arriba="Lo que dice la evidencia" texto="Sin promesas de cura" />
              </div>
            </div>
          </section>

          <section className="s2 dr4" id="lista">
            <div className="wrap">
              <div className="s2h"><h2>Consulta la biblioteca</h2></div>
              <div className="sl4" role="group" aria-label="Elegir una colección">
                {COLECCIONES.map(([id, nombre, n]) => (
                  <button key={id} type="button" className={cat === id ? 'on' : ''} aria-pressed={cat === id} onClick={() => { setCat(id); setTodos(false); }}>
                    <span>{nombre}</span><em>{n}</em>
                  </button>
                ))}
              </div>
              <p className={q.trim() ? 'pc-cta' : 'pc-fuera'} aria-live="polite">
                {total === 1 ? '1 artículo' : `${total} artículos`}{q.trim() && ` para «${q.trim()}»`}
              </p>
              {total === 0 && <div className="no0 pc-cta"><h3>No encontramos ese tema</h3><p>Prueba con otro nombre.</p></div>}
              <ul>
                {ALFABETICO.map((a) => (
                  <li key={a.slug} hidden={!muestra.has(a.slug)}>
                    <Link to={`/salud/${a.slug}`}>
                      <span className="ci"><Icono de={ICONOS[a.categoria] || Leaf} /></span>
                      <b>{a.nombre}<span className="pc-fuera">: para qué sirve</span></b>
                      <em>{a.para}</em>
                    </Link>
                  </li>
                ))}
              </ul>
              {muestra.size < total && <BotonMas onClick={() => setTodos(true)} />}
              <p className="pc-nota">
                <Icono de={ShieldCheck} />
                <span>
                  Es información educativa. No reemplaza la consulta ni cambia tu tratamiento: antes de tomar una planta, un suplemento o un medicamento, pregunta a tu médico o farmacéutico. Si tienes una urgencia, acude a un servicio de salud.{' '}
                  <Link to="/descargo-medico" className="lk">Aviso sanitario</Link>
                </span>
              </p>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
