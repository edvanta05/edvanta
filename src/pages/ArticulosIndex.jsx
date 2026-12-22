/**
 * ============================================================
 *  ArticulosIndex.jsx — /articulos y /articulos/categoria/:slug
 *
 *  El blog de Edvanta (diseño de diciembre de 2026). El índice muestra
 *  las categorías en barras, con el conteo real de cada una; el
 *  buscador encuentra categorías y artículos en la misma sección.
 *
 *  Cada categoría tiene su propia página, con dirección descriptiva:
 *  /articulos/categoria/gestion-de-calidad (antes era el filtro
 *  ?categoria=Gestión%20de%20calidad, que nginx redirige con 301). El
 *  público y la búsqueda siguen en la consulta (?publico=…&q=…).
 *
 *  «Retoma tu lectura» sale de este navegador.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { FileText, Newspaper } from 'lucide-react';
import { CajaFormulario, HeroeFoto, Titulo } from '../components/edvanta/instituciones';
import {
  BotonMas, coincide, FOTOS_RECURSOS, ListaArticulos, Pagina, Pg, SinResultados,
} from '../components/edvanta/biblioteca';
import FormularioSolicitud from '../components/formularios/FormularioSolicitud';
import { articulos, getArticulo } from '../data/articulos';
import { lecturasRecientes } from '../lib/articulos/lecturas';
import { updatePageSeo } from '../utils/seo';
import { metaDeCategoria } from '../lib/seo/titulos';
import { categoriaIndexable } from '../lib/seo/indexabilidad';
import { rutaDeCategoria, slugify } from '../lib/slug';
import NotFound from './NotFound';

const CATEGORIAS_A_LA_VISTA = 12;
const POR_PAGINA = 24;

/** Los artículos antiguos no traen `publico`: se deduce de su marca. */
export const publicoDe = (a) => a.publico || (a.marca === 'fst' ? 'pacientes' : 'profesionales');

const PUBLICOS = [
  { id: '', label: 'Todos' },
  { id: 'pacientes', label: 'Pacientes y cuidadores' },
  { id: 'profesionales', label: 'Profesionales' },
];

/** La foto del héroe según la categoría; las demás llevan la del índice. */
const FOTO_INDICE = { foto: 'articulos', fondo: 'l', alt: 'Una profesional de la salud lee una revista junto a la ventana' };
const FOTO_MEDICAMENTOS = { foto: 'medicamentos', fondo: 'm', alt: 'Un químico farmacéutico revisa la caja de un medicamento' };
const FOTO_ESTUDIANTES = { foto: 'estudiantes', fondo: 'l', alt: 'Tres estudiantes con bata miran una tableta en el patio de la facultad' };
const FOTO_DE = {
  medicamentos: FOTO_MEDICAMENTOS,
  'vademecum-y-farmacologia': FOTO_MEDICAMENTOS,
  'medicamentos-de-alto-costo': FOTO_MEDICAMENTOS,
  'cursos-para-estudiantes': FOTO_ESTUDIANTES,
  'materias-de-quimica-farmaceutica': FOTO_ESTUDIANTES,
  'tecnicas-de-estudio': FOTO_ESTUDIANTES,
};

/**
 * Las categorías, agrupadas por su slug: «Gestión de Calidad» y «Gestión
 * de calidad» son la misma página. Se muestra el nombre más usado.
 */
export function categoriasDe(lista) {
  const porSlug = new Map();
  for (const a of lista) {
    const slug = slugify(a.category);
    if (!slug) continue;
    const c = porSlug.get(slug) || { slug, total: 0, nombres: new Map() };
    c.total += 1;
    c.nombres.set(a.category, (c.nombres.get(a.category) || 0) + 1);
    porSlug.set(slug, c);
  }
  return [...porSlug.values()]
    .map(({ slug, total, nombres }) => ({ slug, total, nombre: [...nombres.entries()].sort((x, y) => y[1] - x[1])[0][0] }))
    .sort((x, y) => y.total - x.total);
}

const TODAS_LAS_CATEGORIAS = categoriasDe(articulos);
export const categoriaPorSlug = (slug) => TODAS_LAS_CATEGORIAS.find((c) => c.slug === slug) || null;

const cuantos = (n) => `${n} ${n === 1 ? 'artículo' : 'artículos'}`;

/** Barras del diseño: el ancho es la parte que le toca frente a la mayor. */
function Barras({ categorias, consulta = '', todas }) {
  const mayor = Math.max(1, ...categorias.map((c) => c.total));
  return (
    <ul>
      {categorias.map((c, i) => (
        <li key={c.slug} hidden={!todas && i >= CATEGORIAS_A_LA_VISTA}>
          <Link to={`/articulos/categoria/${c.slug}${consulta}`}>
            <b>{c.nombre}</b>
            <span aria-hidden="true"><i style={{ width: `${Math.max(1.5, (c.total / mayor) * 100)}%` }} /></span>
            <em><strong>{c.total}</strong> {c.total === 1 ? 'artículo' : 'artículos'}</em>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FiltroPublico({ lista, publico, onCambio }) {
  const conteo = (id) => (id ? lista.filter((a) => publicoDe(a) === id).length : lista.length);
  return (
    <div className="tb2" role="group" aria-label="Para quién son los artículos">
      {PUBLICOS.map(({ id, label }) => (
        <button key={id || 'todos'} type="button" className={publico === id ? 'on' : undefined} aria-pressed={publico === id} onClick={() => onCambio(id)}>
          {label}<em>{conteo(id)}</em>
        </button>
      ))}
    </div>
  );
}

export default function ArticulosIndex() {
  const [params, setParams] = useSearchParams();
  const { categoria: slugCategoria = '' } = useParams();
  const publico = params.get('publico') || '';
  const categoriaParam = params.get('categoria') || '';
  const qUrl = params.get('q') || '';
  const actual = slugCategoria ? categoriaPorSlug(slugCategoria) : null;
  const [q, setQ] = useState(qUrl);
  const [todas, setTodas] = useState(false);
  const [visibles, setVisibles] = useState(POR_PAGINA);
  const [recientes, setRecientes] = useState([]);

  useEffect(() => { setRecientes(lecturasRecientes().map(getArticulo).filter(Boolean).slice(0, 4)); }, []);
  useEffect(() => { setVisibles(POR_PAGINA); }, [publico, slugCategoria, q]);
  // Al cambiar de página o volver atrás, manda lo que diga la dirección.
  useEffect(() => { setQ(qUrl); }, [qUrl, slugCategoria]);

  const cambiar = (clave, valor) => setParams((antes) => {
    const p = new URLSearchParams(antes);
    if (valor) p.set(clave, valor); else p.delete(clave);
    return p;
  }, { replace: true, preventScrollReset: true });

  // La búsqueda queda en la dirección cuando la persona deja de escribir.
  useEffect(() => {
    if (q.trim() === qUrl) return undefined;
    const t = setTimeout(() => cambiar('q', q.trim()), 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const deLaPagina = useMemo(
    () => (slugCategoria ? articulos.filter((a) => slugify(a.category) === slugCategoria) : articulos),
    [slugCategoria],
  );
  const delPublico = useMemo(() => (publico ? deLaPagina.filter((a) => publicoDe(a) === publico) : deLaPagina), [deLaPagina, publico]);
  const categorias = useMemo(() => (slugCategoria ? [] : categoriasDe(delPublico)), [delPublico, slugCategoria]);

  const buscando = q.trim().length > 0;
  const categoriasHalladas = useMemo(() => (buscando ? categorias.filter((c) => coincide(c.nombre, q)) : categorias), [categorias, buscando, q]);
  const hallados = useMemo(() => {
    if (!buscando) return slugCategoria ? delPublico : [];
    // Primero los que llevan la búsqueda en el título.
    const enTitulo = delPublico.filter((a) => coincide(a.title, q));
    const vistos = new Set(enTitulo.map((a) => a.slug));
    return [...enTitulo, ...delPublico.filter((a) => !vistos.has(a.slug) && coincide(`${a.title} ${a.description}`, q))];
  }, [delPublico, buscando, q, slugCategoria]);

  useEffect(() => {
    // Categoría que no existe: el título lo pone la página de «no encontrada».
    if (slugCategoria && !actual) return;
    if (actual) {
      const url = `https://edvanta.co${rutaDeCategoria(actual.nombre)}`;
      updatePageSeo({
        title: metaDeCategoria(actual.nombre, actual.total).titulo,
        description: metaDeCategoria(actual.nombre, actual.total).descripcion,
        canonical: url,
        robots: categoriaIndexable(articulos.filter((a) => slugify(a.category) === slugCategoria)) ? 'index,follow' : 'noindex,follow',
        jsonLdId: 'articles-index',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Artículos de ${actual.nombre}`,
          url,
          publisher: { '@type': 'Organization', name: 'Edvanta' },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
              { '@type': 'ListItem', position: 2, name: 'Artículos', item: 'https://edvanta.co/articulos' },
              { '@type': 'ListItem', position: 3, name: actual.nombre, item: url },
            ],
          },
        },
      });
      return;
    }
    updatePageSeo({
      title: 'Artículos de salud, medicamentos y farmacia | Edvanta',
      description: 'Para qué sirve cada medicamento, síntomas de enfermedades, cómo bajar de peso, recetas, plantas medicinales, regulación y noticias farmacéuticas, en lenguaje claro.',
      canonical: 'https://edvanta.co/articulos',
      jsonLdId: 'articles-index',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Artículos de Edvanta',
        url: 'https://edvanta.co/articulos',
        publisher: { '@type': 'Organization', name: 'Edvanta' },
      },
    });
  }, [actual, slugCategoria]);

  // El filtro viejo (?categoria=…) dentro del sitio pasa a la página de la categoría.
  if (!slugCategoria && categoriaParam) {
    const destino = categoriaPorSlug(slugify(categoriaParam));
    const p = new URLSearchParams(params);
    p.delete('categoria');
    const consulta = p.toString() ? `?${p}` : '';
    return <Navigate to={`${destino ? `/articulos/categoria/${destino.slug}` : '/articulos'}${consulta}`} replace />;
  }
  if (slugCategoria && !actual) return <NotFound />;

  const verTodo = () => { setQ(''); setParams({}, { replace: true, preventScrollReset: true }); };
  const nada = buscando && !categoriasHalladas.length && !hallados.length;
  const vacio = (
    <SinResultados
      titulo={buscando ? `No encontramos artículos sobre «${q.trim()}»` : 'No hay artículos para este público'}
      texto={buscando ? 'Prueba con otra palabra, por ejemplo el nombre del medicamento sin la marca.' : undefined}
      onClick={verTodo}
    />
  );
  const mas = hallados.length > visibles && (
    <BotonMas onClick={() => setVisibles((v) => v + POR_PAGINA * 2)} faltan={hallados.length - visibles}>Mostrar más artículos</BotonMas>
  );

  if (actual) {
    const foto = FOTO_DE[actual.slug] || FOTO_INDICE;
    const publicos = new Set(deLaPagina.map(publicoDe));
    return (
      <Pagina>
        <Pg>
          <div className="bp-corto">
            <HeroeFoto
              carpeta={FOTOS_RECURSOS}
              {...foto}
              migas={[{ label: 'Inicio', to: '/' }, { label: 'Artículos', to: '/articulos' }, { label: actual.nombre }]}
              icono={Newspaper}
              etiqueta="Artículos de Edvanta"
              titulo={<>Artículos de <em>{actual.nombre.toLowerCase()}</em></>}
              talla="sm"
              lead={`${cuantos(actual.total)} de ${actual.nombre.toLowerCase()}, en lenguaje claro y con fuentes.`}
              buscador={{ etiqueta: 'Busca en esta categoría', valor: q, onCambio: setQ, nombre: 'q' }}
            />
          </div>
          <section className="s2 dr3" id="lista">
            <div className="wrap">
              <div className="s2h">
                <h2>{buscando ? `Resultados para «${q.trim()}»` : 'Todos los artículos'}</h2>
                <p aria-live="polite">{cuantos(hallados.length)}</p>
              </div>
              {publicos.has('pacientes') && publicos.has('profesionales') && (
                <FiltroPublico lista={deLaPagina} publico={publico} onCambio={(id) => cambiar('publico', id)} />
              )}
              {hallados.length ? <ListaArticulos items={hallados} visibles={visibles} conCategoria={false} /> : vacio}
              {mas}
              <p className="bp-nota bp-txt"><Link to="/articulos">Ver todas las categorías</Link></p>
            </div>
          </section>
        </Pg>
      </Pagina>
    );
  }

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          carpeta={FOTOS_RECURSOS}
          {...FOTO_INDICE}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Artículos' }]}
          icono={Newspaper}
          etiqueta="Artículos de Edvanta"
          titulo={<>Salud y farmacia, <em>explicadas con claridad</em></>}
          lead="Para qué sirve cada medicamento, qué significan tus síntomas, cómo bajar de peso sin riesgos y lo que cambia en la regulación farmacéutica."
          buscador={{
            etiqueta: 'Busca una categoría o un artículo',
            ejemplo: 'Busca una categoría o tema',
            valor: q,
            onCambio: setQ,
            nombre: 'q',
            sugerencias: ['Farmacología', 'Pacientes', 'Noticias'],
          }}
          ficha={{ icono: FileText, linea: 'En lenguaje claro', destacado: cuantos(articulos.length) }}
        />
        <section className="s2 dr6" id="lista">
          <div className="wrap">
            <div className="s2h">
              <h2>{buscando ? `Resultados para «${q.trim()}»` : 'Explora por categoría'}</h2>
              {buscando && !nada && <p aria-live="polite">{categoriasHalladas.length} {categoriasHalladas.length === 1 ? 'categoría' : 'categorías'} y {cuantos(hallados.length)}</p>}
            </div>
            {publico && <FiltroPublico lista={articulos} publico={publico} onCambio={(id) => cambiar('publico', id)} />}
            {nada && vacio}
            {categoriasHalladas.length > 0 && (
              <Barras categorias={categoriasHalladas} todas={todas || buscando} consulta={publico ? `?publico=${publico}` : ''} />
            )}
            {!buscando && !todas && categorias.length > CATEGORIAS_A_LA_VISTA && (
              <BotonMas onClick={() => setTodas(true)}>Ver las {categorias.length} categorías</BotonMas>
            )}
            {buscando && hallados.length > 0 && (
              <div className="bp-res">
                <h3 className="bp-h3">Artículos</h3>
                <div className="dr3"><ListaArticulos items={hallados.slice(0, visibles)} /></div>
                {mas}
              </div>
            )}
            {!buscando && recientes.length > 0 && (
              <div className="bp-res">
                <h3 className="bp-h3">Retoma tu lectura</h3>
                <div className="dr3"><ListaArticulos items={recientes} /></div>
              </div>
            )}
          </div>
        </section>
      </Pg>
      <section className="in-sec in-sec--teal" id="novedades">
        <div className="in-wrap in-dcol">
          <Titulo desc="Te escribimos cuando publiquemos guías y artículos nuevos. Solo con tu autorización, y puedes pedir que dejemos de hacerlo cuando quieras.">Recibe los artículos nuevos</Titulo>
          <CajaFormulario>
            <FormularioSolicitud
              tipo="interes"
              referencia="boletin-articulos"
              roles={['paciente', 'cuidador', 'quimico', 'regente', 'auxiliar', 'otro_profesional', 'otro']}
              boton="Quiero recibirlos"
              exito="Te escribiremos cuando publiquemos artículos nuevos."
              resumenWa="Quiero recibir los artículos nuevos de Edvanta."
            />
          </CajaFormulario>
        </div>
      </section>
    </Pagina>
  );
}
