/**
 * /publicaciones y /publicaciones/:slug — lo que los equipos de las salas
 * de proyectos escriben, revisan y publican. El servidor ya entrega el
 * mismo texto en el HTML (api/lib/html-de-publicacion.js).
 */
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BookOpenCheck, Stethoscope } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import '../styles/edvanta-sitio.css';
import '../styles/edvanta-publicaciones.css';
import { apiUrl } from '../config/api';
import { datosDelHtml } from '../lib/datosIniciales';
import { fechaLarga } from '../lib/certificado/formato';
import { setJsonLd, updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const META = {
  title: 'Publicaciones de la comunidad farmacéutica | Edvanta',
  description: 'Revisiones, casos y guías escritos en equipo por profesionales y estudiantes de farmacia en Edvanta, con revisión de pares, revisión clínica y fuentes.',
};

const recortar = (texto, largo) => {
  const t = String(texto || '').replace(/\s+/g, ' ').trim();
  return t.length <= largo ? t : `${t.slice(0, largo).replace(/[\s,;:.]+\S*$/, '')}…`;
};

/** Pide un recurso público. estado: cargando | listo | no-existe | error */
function usePublico(ruta, inicial = null) {
  const [r, setR] = useState({ ruta, estado: inicial ? 'listo' : 'cargando', data: inicial });
  const [intento, setIntento] = useState(0);
  useEffect(() => {
    if (inicial && intento === 0) { setR({ ruta, estado: 'listo', data: inicial }); return undefined; }
    let vivo = true;
    setR({ ruta, estado: 'cargando', data: null });
    fetch(apiUrl(`/api/aula${ruta}`))
      .then(async (res) => {
        const j = await res.json().catch(() => null);
        if (!vivo) return;
        if (res.ok && j) setR({ ruta, estado: 'listo', data: j });
        else setR({ ruta, estado: res.status === 404 ? 'no-existe' : 'error', data: null });
      })
      .catch(() => { if (vivo) setR({ ruta, estado: 'error', data: null }); });
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruta, intento]);
  // Al pasar de una publicación a otra no se muestra la anterior.
  const vigente = r.ruta === ruta ? r : { estado: 'cargando', data: null };
  return { ...vigente, reintentar: () => setIntento((n) => n + 1) };
}

function Marco({ migas, children }) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg pb">
        <nav className="pb-migas" aria-label="Ruta de navegación">
          <div className="wrap">
            <Link to="/">Inicio</Link><span aria-hidden="true">/</span>
            {migas ? <><Link to="/publicaciones">Publicaciones</Link><span aria-hidden="true">/</span><span aria-current="page">{migas}</span></> : <span aria-current="page">Publicaciones</span>}
          </div>
        </nav>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

function Estado({ titulo, children }) {
  return <section className="pb-estado"><div className="wrap"><h1>{titulo}</h1>{children}</div></section>;
}

export function ListaDePublicaciones() {
  const { estado, data, reintentar } = usePublico('/publicaciones');
  const items = data?.items || [];
  useEffect(() => updatePageSeo({
    ...META,
    canonical: `${SITIO}/publicaciones`,
    robots: estado === 'listo' && !items.length ? 'noindex,follow' : 'index,follow',
  }), [estado, items.length]);
  return (
    <Marco>
      <section className="pb-inicio">
        <div className="wrap">
          <h1>Publicaciones de la <em>comunidad</em></h1>
          <p>Revisiones, casos y guías que equipos de Edvanta escriben, revisan y publican juntos.</p>
          <Link className="bt p" to="/aula/proyectos">Participar en un proyecto<i><ArrowRight className="i" aria-hidden="true" /></i></Link>
        </div>
      </section>
      <section className="pb-lista" aria-live="polite">
        <div className="wrap">
          {estado === 'cargando' && <p>Cargando las publicaciones…</p>}
          {estado === 'error' && <p>No pudimos cargar las publicaciones. <button type="button" className="lk" onClick={reintentar}>Intentar de nuevo</button></p>}
          {estado === 'listo' && !items.length && (
            <div className="pb-vacio"><h2>Los primeros proyectos están en camino</h2><p>Aparecen aquí cuando terminan la revisión de pares y la revisión clínica.</p></div>
          )}
          {items.length > 0 && (
            <ul className="pb-rejilla">
              {items.map((p) => (
                <li key={p.slug}>
                  <Link to={`/publicaciones/${p.slug}`}>
                    <img src={p.imagen} alt="" loading="lazy" width="640" height="360" />
                    <div>
                      <small>{p.tipo}</small>
                      <h2>{p.titulo}</h2>
                      <p>{recortar(p.objetivo, 170)}</p>
                      <time dateTime={p.publicadoEl}>{fechaLarga(p.publicadoEl)}</time>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </Marco>
  );
}

function Parrafos({ texto }) {
  return String(texto || '').split(/\n{2,}/).map((t) => t.trim()).filter(Boolean).map((t, i) => <p key={i}>{t}</p>);
}

export function Articulo({ p }) {
  const secciones = [
    ...p.secciones.map((s) => ({ id: s.clave, titulo: s.titulo })),
    ...(p.fuentes.length ? [{ id: 'fuentes', titulo: 'Fuentes' }] : []),
  ];
  return (
    <article className="pb-art">
      <header>
        <div className="wrap">
          <small>{p.tipo}</small>
          <h1>{p.titulo}</h1>
          <p>{p.objetivo}</p>
          <dl>
            <div><dt>Autores</dt><dd>{p.autores.map((a, i) => <span key={`${a.nombre}${i}`}>{i > 0 && ', '}{a.orcid ? <a href={`https://orcid.org/${a.orcid}`} target="_blank" rel="noopener noreferrer">{a.nombre}</a> : a.nombre}</span>)}</dd></div>
            <div><dt>Publicado</dt><dd><time dateTime={p.publicadoEl}>{fechaLarga(p.publicadoEl)}</time></dd></div>
          </dl>
        </div>
      </header>
      <div className="wrap pb-cuerpo">
        <aside>
          <nav aria-label="Contenido"><b>Contenido</b><ul>{secciones.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.titulo}</a></li>)}</ul></nav>
          <div className="pb-rev">
            {p.pares.length > 0 && <div><BadgeCheck className="i" aria-hidden="true" /><p><b>Revisión de pares</b>{p.pares.join(', ')}</p></div>}
            {p.revisionClinica.length > 0 && <div><Stethoscope className="i" aria-hidden="true" /><p><b>Revisión clínica</b>{p.revisionClinica.join(', ')}</p></div>}
            {p.fuentes.length > 0 && <div><BookOpenCheck className="i" aria-hidden="true" /><p><b>{p.fuentes.length === 1 ? '1 fuente verificada' : `${p.fuentes.length} fuentes verificadas`}</b>Con enlace a cada una</p></div>}
          </div>
        </aside>
        <div className="pb-texto">
          {p.secciones.map((s) => <section key={s.clave} id={s.clave}><h2>{s.titulo}</h2><Parrafos texto={s.texto} /></section>)}
          {p.fuentes.length > 0 && (
            <section id="fuentes"><h2>Fuentes</h2><ol>{p.fuentes.map((f) => <li key={f.doi}>{f.titulo}. <a href={`https://doi.org/${encodeURI(f.doi)}`} target="_blank" rel="noopener noreferrer">doi:{f.doi}</a></li>)}</ol></section>
          )}
          {p.agradecimientos.length > 0 && <section><h2>Agradecimientos</h2><p>{p.agradecimientos.join(', ')}</p></section>}
          {p.usoIa && <section><h2>Uso de inteligencia artificial</h2><Parrafos texto={p.usoIa} /></section>}
          <p className="pb-nota">Contenido educativo. No reemplaza la valoración de un profesional de la salud.</p>
        </div>
      </div>
    </article>
  );
}

export default function Publicacion() {
  const { slug } = useParams();
  const [inicial] = useState(() => ({ slug, data: datosDelHtml('publicacion', slug)?.data || null }));
  const { estado, data: p, reintentar } = usePublico(`/publicaciones/${encodeURIComponent(slug)}`, inicial.slug === slug ? inicial.data : null);

  useEffect(() => {
    const canonical = `${SITIO}/publicaciones/${slug}`;
    if (!p) {
      updatePageSeo({
        title: estado === 'no-existe' ? 'Publicación no encontrada | Edvanta' : 'Publicación | Edvanta',
        description: META.description,
        canonical: `${SITIO}/publicaciones`,
        robots: 'noindex,follow',
      });
      return undefined;
    }
    updatePageSeo({
      title: p.titulo.length <= 50 ? `${p.titulo} | Edvanta` : p.titulo,
      description: recortar(p.objetivo || p.titulo, 155),
      canonical,
      image: `${SITIO}${p.imagen}`,
      type: 'article',
    });
    return setJsonLd('publicacion', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: recortar(p.titulo, 110),
          description: recortar(p.objetivo || p.titulo, 155),
          image: [`${SITIO}${p.imagen}`],
          datePublished: new Date(p.publicadoEl).toISOString(),
          inLanguage: 'es-CO',
          mainEntityOfPage: canonical,
          author: p.autores.map((a) => ({ '@type': 'Person', name: a.nombre, ...(a.orcid ? { sameAs: `https://orcid.org/${a.orcid}` } : {}) })),
          publisher: { '@type': 'Organization', name: 'Edvanta', url: `${SITIO}/`, logo: { '@type': 'ImageObject', url: `${SITIO}/img/logo-edvanta.png` } },
          citation: p.fuentes.map((f) => ({ '@type': 'CreativeWork', name: f.titulo, url: `https://doi.org/${encodeURI(f.doi)}` })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
            { '@type': 'ListItem', position: 2, name: 'Publicaciones', item: `${SITIO}/publicaciones` },
            { '@type': 'ListItem', position: 3, name: p.titulo, item: canonical },
          ],
        },
      ],
    });
  }, [slug, p, estado]);

  return (
    <Marco migas={p?.titulo || 'Publicación'}>
      {p && <Articulo p={p} />}
      {!p && estado === 'cargando' && <Estado titulo="Cargando la publicación…" />}
      {!p && estado === 'no-existe' && <Estado titulo="No encontramos esta publicación"><p>Puede que haya cambiado de nombre. Mira las que están publicadas.</p><Link className="bt p" to="/publicaciones">Ver las publicaciones<i><ArrowRight className="i" aria-hidden="true" /></i></Link></Estado>}
      {!p && estado === 'error' && <Estado titulo="No pudimos cargar la publicación"><p>Revisa tu conexión e intenta de nuevo.</p><button type="button" className="bt p" onClick={reintentar}>Intentar de nuevo<i><ArrowRight className="i" aria-hidden="true" /></i></button></Estado>}
    </Marco>
  );
}
