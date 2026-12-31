import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import Bloques, { ConCitas } from '../components/vademecum/Bloques';
import { Icono } from '../components/vademecum/Visuales';
import BuscadorVademecum from '../components/vademecum/BuscadorVademecum';
import { Encabezado } from '../components/estudio';
import { ChevronDown, ChevronRight, List, Pill } from 'lucide-react';
import '../styles/vademecum-visual.css';
import { grupoDe, monografiasDelGrupo, paginaDelVademecum } from '../data/vademecum';
import { articuloParaPacientes, jsonLdDePagina, SITIO, TEXTO_CLASES_VADEMECUM } from '../lib/vademecum/html.js';
import { clasesDelVademecum, urlsAbsolutas } from '../../api/lib/enlaces-de-salud.js';
import { TEXTO_CASOS, TITULO_CASOS, casosDeVademecum } from '../lib/casosClinicos/enlacesInversos.js';
import { tieneRevisionClinica } from '../lib/seo/indexabilidad';
import { robotsDePaginaDelVademecum, tituloDeVademecum } from '../lib/vademecum/indexable.js';
import { partesDe } from '../lib/vademecum/orden.js';
import { updatePageSeo } from '../utils/seo';
import BotonesDeCompra from '../components/curso/BotonesDeCompra';
import FichaInteractiva from '../components/vademecum/FichaInteractiva';
import EstructuraSalbutamol from '../components/vademecum/EstructuraSalbutamol';
import { fichaInteractiva } from '../data/vademecum/interactivas';
import { urlDeMedio, useDireccionMovida, usePublicado } from '../lib/contenidoStudio';
import { monografiaPublicada } from '../lib/studio/mezcla.js';

/** Lo que más se consulta con el paciente al frente. */
const ATAJOS = [
  ['posologia', 'Dosis', 'Pill'], ['contraindicaciones-y-advertencias', 'Contraindicaciones', 'ShieldAlert'],
  ['interacciones', 'Interacciones', 'Network'], ['reacciones-adversas', 'Reacciones adversas', 'AlertTriangle'],
  ['embarazo-y-lactancia', 'Embarazo y lactancia', 'Baby'], ['atencion-farmaceutica', 'Atención farmacéutica', 'HeartPulse'],
];

/** Las estructuras químicas dibujadas, por monografía. */
const ESTRUCTURAS = { salbutamol: EstructuraSalbutamol };

const esCelular = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(max-width: 959px)').matches);

/** Qué sección se está leyendo, para marcarla en el índice. */
function useSeccionActual(ids) {
  const [actual, setActual] = useState('');
  useEffect(() => {
    const alMover = () => {
      const pasadas = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActual(pasadas.at(-1) || '');
    };
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, [ids]);
  return actual;
}

/** Abre la sección plegada a la que apunta un enlace y la lleva a la vista. */
function abrirSeccion(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.tagName === 'DETAILS') el.open = true;
  el.scrollIntoView({ block: 'start', behavior: 'instant' });
}

/** Enlace interno: va directo a la sección y deja su dirección para compartir. */
function irASeccion(e, id) {
  e.preventDefault();
  window.history.replaceState(window.history.state, '', `#${id}`);
  abrirSeccion(id);
}

/** Barra fina que muestra cuánto se ha leído de la página. */
function ProgresoDeLectura() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const alMover = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, []);
  return <div className="vd-progreso" style={{ width: '100%', transform: `scaleX(${p})` }} aria-hidden="true" />;
}

const fecha = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

/** Un grupo terapéutico o la monografía de un medicamento del vademécum. */
export default function VademecumPagina() {
  const { slug } = useParams();
  // Lo publicado en Edvanta Studio manda sobre src/data/vademecum; si no hay nada, la página es la de siempre.
  const { contenido, listo } = usePublicado('monografia', slug);
  const p = useMemo(() => {
    const original = paginaDelVademecum(slug);
    return contenido?.monografia ? monografiaPublicada(original, contenido, urlDeMedio) : original;
  }, [slug, contenido]);
  const movida = useDireccionMovida(!p && listo ? `/vademecum/${slug}` : null);
  const grupo = p?.tipo === 'medicamento' ? grupoDe(p) : null;
  const hijos = p?.tipo === 'grupo' ? monografiasDelGrupo(p.slug) : [];
  const revisada = p ? tieneRevisionClinica(p) : false;
  const pacientes = p ? articuloParaPacientes(p) : null;
  // Las clases gratuitas que enseñan lo mismo (api/lib/enlaces-de-salud.js).
  const clases = clasesDelVademecum(slug);
  const casosPractica = casosDeVademecum(slug);

  const partes = useMemo(() => (p ? partesDe(p) : []), [p]);
  const indice = useMemo(() => [
    ...partes.map((x) => [x.titulo, x.secciones.map((s) => [s.id, s.titulo])]),
    ['Aprende más', [
      ...(hijos.length ? [['monografias', 'Monografías del grupo']] : []),
      ...(clases.clases.length || clases.cursos.length ? [['clases', 'Clases del tema']] : []),
      ...(casosPractica.length ? [['casos-clinicos', 'Casos clínicos']] : []),
      ['referencias', 'Referencias'],
    ]],
  ], [p, slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const ids = useMemo(() => indice.flatMap(([, l]) => l.map(([id]) => id)), [indice]);
  const actual = useSeccionActual(ids);
  const dialogo = useRef(null);
  // En el celular la farmacología empieza plegada; el resto, abierto.
  const [celular] = useState(esCelular);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) setTimeout(() => abrirSeccion(id), 60);
  }, [slug]);

  useEffect(() => {
    const alCambiar = () => abrirSeccion(decodeURIComponent(window.location.hash.slice(1)));
    const alImprimir = () => document.querySelectorAll('.es-monografia').forEach((d) => { d.open = true; });
    window.addEventListener('hashchange', alCambiar);
    window.addEventListener('beforeprint', alImprimir);
    return () => { window.removeEventListener('hashchange', alCambiar); window.removeEventListener('beforeprint', alImprimir); };
  }, []);

  useEffect(() => {
    if (!p) return undefined;
    const url = `${SITIO}/vademecum/${p.slug}`;
    const migas = [['Inicio', `${SITIO}/`], ['Vademécum', `${SITIO}/vademecum`], ...(grupo ? [[grupo.nombre, `${SITIO}/vademecum/${grupo.slug}`]] : []), [p.nombre, url]];
    const relacionadas = clasesDelVademecum(p.slug);
    const relatedLink = urlsAbsolutas([...relacionadas.clases, ...relacionadas.cursos]);
    return updatePageSeo({
      title: tituloDeVademecum(p),
      description: p.seo.descripcion,
      canonical: p.canonica ? p.canonica.replace(/^\//, `${SITIO}/`) : url,
      type: 'article',
      robots: robotsDePaginaDelVademecum(p),
      jsonLdId: `vademecum-${p.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: p.titulo,
          description: p.seo.descripcion,
          url,
          inLanguage: 'es-CO',
          audience: { '@type': 'MedicalAudience', audienceType: 'Profesionales de la salud' },
          dateModified: p.actualizado,
          ...(revisada ? { lastReviewed: p.reviewedAt, reviewedBy: [{ '@type': 'Person', name: p.revisor, ...(p.revisorUrl ? { url: p.revisorUrl } : {}) }, ...(p.segundoRevisor ? [{ '@type': 'Person', name: p.segundoRevisor }] : [])] } : {}),
          ...(relatedLink.length ? { relatedLink } : {}),
          about: jsonLdDePagina(p, { hijos }),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: migas.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
        },
      ],
    });
  }, [p, grupo, hijos, revisada]);

  if (!p && movida !== undefined) return <Navigate to={movida || '/vademecum'} replace />;
  // Puede ser una monografía recién publicada: se espera la respuesta (tres segundos como máximo).
  if (!p) {
    return (
      <div className="es min-h-screen">
        <SiteHeader />
        <main className="es-ancho es-cuerpo" role="status">Buscando la monografía…</main>
        <SiteFooter />
      </div>
    );
  }

  // Las monografías con ficha interactiva la muestran encima de la
  // monografía completa, que sigue abajo tal cual (23-dic-2026).
  const interactiva = fichaInteractiva(p.slug);

  const verIndice = (onIr) => indice.map(([titulo, lista]) => (
    <div key={titulo}>
      <p>{titulo}</p>
      <ol>
        {lista.map(([id, t]) => (
          <li key={id}><a href={`#${id}`} aria-current={actual === id ? 'location' : undefined} onClick={(e) => { onIr?.(); irASeccion(e, id); }}>{t}</a></li>
        ))}
      </ol>
    </div>
  ));
  const atajos = p.tipo === 'medicamento' ? ATAJOS.filter(([id]) => p.secciones.some((s) => s.id === id)) : [];
  const seguir = clases.clases.map((c) => [c.titulo, c.ruta, c.curso ? `Clase abierta · ${c.curso.nombre}` : 'Clase abierta']);
  const [nombre, ...resto] = p.titulo.split(': ');
  const conBajada = p.tipo === 'medicamento' && nombre === p.nombre && resto.length > 0;

  return (
    <div className="es min-h-screen">
      <ProgresoDeLectura />
      <SiteHeader />
      <main>
        {interactiva ? (
          <FichaInteractiva mono={p} datos={interactiva} Estructura={ESTRUCTURAS[p.slug] || null} />
        ) : null}
        <Encabezado
          migas={[['Inicio', '/'], ['Vademécum', '/vademecum'], ...(grupo ? [[grupo.nombre, `/vademecum/${grupo.slug}`]] : []), [p.nombre]]}
          titulo={conBajada ? <>{nombre}<span className="es-oculto">: {resto.join(': ')}</span></> : p.titulo}
          texto={p.resumen}
          datos={p.tipo !== 'grupo' && p.clase ? [[Pill, p.clase]] : []}
          nota={<>Para profesionales de la salud · Actualizado el {fecha(p.actualizado)} · {revisada ? <>Revisado por {p.revisor}{p.segundoRevisor ? `, y por ${p.segundoRevisor},` : ''} el {fecha(p.reviewedAt)}</> : 'En revisión clínica'}{pacientes ? <> · Para pacientes: <Link to={pacientes.url}>{pacientes.titulo}</Link></> : null}</>}
        >
          <BuscadorVademecum />
        </Encabezado>

        <div className="es-ancho es-cuerpo es-mono">
          <nav className="es-indice" aria-label="Contenido">{verIndice()}</nav>

          <div className="min-w-0">
            {p.datosClave?.length > 0 && (
              <section aria-label="Consulta rápida">
                <dl className="es-ficha">
                  {p.datosClave.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><ConCitas texto={v} /></dd></div>)}
                </dl>
                {atajos.length > 0 && (
                  <ul className="es-atajos">
                    {atajos.map(([id, t, icono]) => (
                      <li key={id}><a href={`#${id}`} onClick={(e) => irASeccion(e, id)}><Icono nombre={icono} /> {t}</a></li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {partes.map((parte, k) => (
              <div key={parte.titulo}>
                {p.tipo === 'medicamento' && <p className="es-parte">{parte.titulo}</p>}
                {parte.secciones.map((s) => (
                  <details key={`${p.slug}-${s.id}`} id={s.id} className="es-monografia" open={!(celular && p.tipo === 'medicamento' && k > 0)}>
                    <summary><h2>{s.titulo}</h2><ChevronDown size={22} aria-hidden="true" /></summary>
                    <div><Bloques bloques={s.bloques} /></div>
                  </details>
                ))}
              </div>
            ))}

            {hijos.length > 0 && (
              <section id="monografias" className="es-seccion">
                <h2>Monografías del grupo</h2>
                <ul className="es-enlaces">
                  {hijos.map((h) => <li key={h.slug}><Link to={`/vademecum/${h.slug}`}><span>{h.nombre}<small>{h.resumenCorto}</small></span><ChevronRight size={18} aria-hidden="true" /></Link></li>)}
                </ul>
              </section>
            )}

            {(clases.clases.length > 0 || clases.cursos.length > 0) && (
              <section id="clases" className="es-seccion">
                <h2>Apréndelo en clase</h2>
                <p className="es-prosa mb-4">{TEXTO_CLASES_VADEMECUM}</p>
                {seguir.length > 0 && (
                  <ul className="es-enlaces">
                    {seguir.map(([t, u, d]) => <li key={u}><Link to={u}><span>{t}<small>{d}</small></span><ChevronRight size={18} aria-hidden="true" /></Link></li>)}
                  </ul>
                )}
                {clases.cursos.map((c, i) => (
                  <div key={c.ruta} className="es-curso mt-5">
                    <h2><Link to={c.ruta} className="hover:underline">{c.nombre}</Link></h2>
                    <BotonesDeCompra cursoUrl={c.ruta} origen="vademecum" extra={{ ficha: slug }} compacto conPrecio={i === clases.cursos.length - 1} className="mt-3" />
                  </div>
                ))}
              </section>
            )}

            {casosPractica.length > 0 && (
              <section id="casos-clinicos" className="es-seccion">
                <h2>{TITULO_CASOS}</h2>
                <p className="es-prosa mb-4">{TEXTO_CASOS}</p>
                <ul className="es-enlaces">
                  {casosPractica.map((c) => <li key={c.ruta}><Link to={c.ruta}><span>{c.titulo}</span><ChevronRight size={18} aria-hidden="true" /></Link></li>)}
                  <li><Link to="/casos-clinicos"><span>Todos los casos clínicos</span><ChevronRight size={18} aria-hidden="true" /></Link></li>
                </ul>
              </section>
            )}

            {p.enlaces?.length > 0 && (
              <section className="es-seccion">
                <h2>Para seguir leyendo</h2>
                <ul className="es-enlaces">{p.enlaces.map(([t, u]) => <li key={u}><Link to={u}><span>{t}</span><ChevronRight size={18} aria-hidden="true" /></Link></li>)}</ul>
              </section>
            )}

            <section id="referencias" className="es-seccion">
              <h2>Referencias</h2>
              <ol className="es-refs">
                {p.referencias.map((r, i) => (
                  <li key={r.texto} id={`ref-${i + 1}`}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.texto}</a> : r.texto}</li>
                ))}
              </ol>
              <p className="es-nota">Información para profesionales de la salud, basada en las fichas técnicas y la literatura citada. No reemplaza la ficha técnica vigente ni el criterio clínico.</p>
            </section>
          </div>
        </div>

        {actual && <button type="button" className="es-boton es-ir" onClick={() => { dialogo.current?.showModal(); dialogo.current?.scrollTo(0, 0); }}><List size={18} aria-hidden="true" /> Ir a…</button>}
        <dialog ref={dialogo} className="es-dialogo" aria-label="Contenido" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
          <div className="es-indice__lista">{verIndice(() => dialogo.current?.close())}</div>
          <button type="button" className="es-boton es-boton--suave es-boton--ancho" onClick={() => dialogo.current?.close()}>Cerrar</button>
        </dialog>
      </main>
      <SiteFooter />
    </div>
  );
}
