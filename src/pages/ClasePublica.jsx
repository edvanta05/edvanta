/**
 * ============================================================
 *  ClasePublica — /curso-de-…/clase/…
 *
 *  Una clase abierta de un curso propio (diseño «Curso y clase»,
 *  diciembre de 2026): el video o la portada con el panel de estudio, la
 *  clase completa (ExperienciaDeClase), su índice, las preguntas y el
 *  paso a la clase siguiente. Quien está inscrito marca la clase y ve su
 *  avance aquí mismo; quien no tiene cuenta puede leerlo todo.
 *
 *  Las piezas son las mismas del aula (components/clase).
 *
 *  La API escribe esta misma clase en el HTML (api/lib/clase-publica.js)
 *  para los buscadores; aquí se reemplaza al cargar.
 * ============================================================
 */
import { ACOMPANAMIENTO } from '../data/beneficiosCertificado';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import SiteFooter from '../components/edvanta/SiteFooter';
import MuestraCertificado from '../components/edvanta/MuestraCertificado';
import ExperienciaDeClase from '../components/experiencia/ExperienciaDeClase';
import { actividadesDeExperiencia, indiceDeExperiencia } from '../components/experiencia/indice';
import {
  Actividades, ApuntesLocales, BarraDeClase, EnEstaClase, Escenario, PanelDeEstudio, PasoDeClase, PortadaDeClase, irAlVideo,
  PosterDeVideo, Temario, TituloDeClase, Ventana, useTamanoDelTexto,
} from '../components/clase/piezas';
import ApuntesDelAula from '../components/clase/ApuntesDelAula';
import { PreguntaSinCuenta } from '../components/clase/ForoDeClase';
import ParticipacionDeClase from '../aula/player/ParticipacionDeClase';
import ModosDeClase from '../components/clase/modos/ModosDeClase';
import { useClaseConSesion } from '../components/clase/useClaseConSesion';
import { apiUrl } from '../config/api';
import { horasDelCurso } from '../aula/labels';
import { datosDelHtml } from '../lib/datosIniciales';
import { updatePageSeo } from '../utils/seo';
import { faqDeExperiencia, textoDeExperiencia } from '../../api/lib/experiencia.js';
import { REVISION_DE_CLASES, fechaLarga } from '../../api/lib/revision-de-clases.js';
import { TITULOS_DE_LECTURAS } from '../../api/lib/enlaces-de-salud.js';
import { medirCta, rutaPrimeraUnidad, textoDePrecioCurso } from '../components/curso/BotonesDeCompra';

// Los bloques de Studio traen sus estilos: solo se descargan si la clase los usa.
const HtmlDeStudio = lazy(() => import('../components/studio/HtmlDeStudio'));

const SITIO = 'https://edvanta.co';
const Flecha = () => <i aria-hidden="true"><ArrowRight className="i" /></i>;

/**
 * La parte en texto de la clase: «En esta clase», «La clase en texto»,
 * ejemplo aplicado, puntos clave y referencias (el mismo formato en todos
 * los cursos). El HTML llega saneado desde la API (apoyoDeClase).
 */
function ClaseEnTexto({ apoyo }) {
  if (!apoyo?.length) return null;
  return (
    <section className="c-tx" id="clase-en-texto" aria-label="La clase en texto">
      {apoyo.map((p, i) => {
        if (p.tipo === 'encabezado') return <h2 key={i}>{p.titulo}</h2>;
        if (p.tipo === 'destacado') {
          return (
            <div key={i} className="c-de2">
              {p.titulo && <h2>{p.titulo}</h2>}
              <div className="aula-prose" dangerouslySetInnerHTML={{ __html: p.html }} />
            </div>
          );
        }
        if (p.tipo === 'documento') return <Suspense key={i} fallback={null}><HtmlDeStudio html={p.html} /></Suspense>;
        return <div key={i} className="aula-prose" dangerouslySetInnerHTML={{ __html: p.html }} />;
      })}
    </section>
  );
}

/**
 * Lo que enlaza a esta clase (api/lib/enlaces-de-salud.js): la monografía
 * del vademécum y la lectura para explicarle al paciente.
 */
function gruposDeLecturas(lecturas) {
  const vademecum = lecturas?.vademecum || [];
  const articulos = lecturas?.articulos || [];
  return [
    { titulo: TITULOS_DE_LECTURAS.vademecum, items: vademecum.map((x) => ({ ruta: x.ruta, texto: x.nombre })) },
    { titulo: TITULOS_DE_LECTURAS.pacientes, items: articulos.filter((a) => a.paciente).map((x) => ({ ruta: x.ruta, texto: x.titulo })) },
    { titulo: TITULOS_DE_LECTURAS.otras, items: articulos.filter((a) => !a.paciente).map((x) => ({ ruta: x.ruta, texto: x.titulo })) },
  ].filter((g) => g.items.length);
}

const Enlaces = ({ items }) => (
  <ul>{items.map((x) => <li key={x.ruta}><Link to={x.ruta}>{x.texto}</Link></li>)}</ul>
);

function descripcion(exp) {
  const t = textoDeExperiencia(exp);
  if (t.length <= 155) return t;
  const c = t.slice(0, 152);
  return `${c.slice(0, c.lastIndexOf(' '))}…`;
}

/**
 * El video de la clase. Primero su imagen (no carga el reproductor de
 * YouTube hasta que la persona lo pide: la página abre más rápido) y debajo
 * el crédito: el canal, YouTube y la licencia estándar de YouTube.
 */
function VideoDeClase({ video }) {
  const [activo, setActivo] = useState(false);
  if (video.propio) {
    return (
      <figure className="c-vd">
        <video src={video.url} poster={video.portada} controls preload="none" playsInline width="1280" height="720" aria-label={video.titulo}>
          <track kind="captions" src={video.subtitulos} srcLang="es" label="Español" />
        </video>
      </figure>
    );
  }
  return (
    <div>
      <figure className="c-vd">
        {activo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&autoplay=1&enablejsapi=1`}
            title={video.titulo}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : <PosterDeVideo videoId={video.videoId} titulo={video.titulo} canal={video.canal} onReproducir={() => setActivo(true)} />}
      </figure>
      <p className="c-cr">
        Video de{' '}
        {video.canal
          ? (video.canalUrl ? <a href={video.canalUrl} target="_blank" rel="nofollow noopener noreferrer">{video.canal}</a> : video.canal)
          : 'su autor'}{' '}
        en YouTube. <a href={video.licenciaUrl} target="_blank" rel="nofollow noopener noreferrer">{video.licencia}</a>.
        {' '}Se reproduce con el reproductor oficial de YouTube; los derechos del video son de su autor.{' '}
        <a href={video.verEnYoutube} target="_blank" rel="nofollow noopener noreferrer">Ver en YouTube</a>
      </p>
    </div>
  );
}

/** El número de la unidad, si la API o el propio título lo dicen. */
const numeroDeUnidad = (c) => c.unidadNumero || Number(/^\s*unidad\s+(\d+)/i.exec(c.unidad || '')?.[1]) || null;

/** Las clases abiertas, agrupadas por unidad para el panel. */
function unidadesDelIndice(indice, actual, hechas) {
  const unidades = [];
  indice.forEach((c, i) => {
    let u = unidades[unidades.length - 1];
    if (!u || u.titulo !== c.unidad) {
      u = { clave: `${c.unidad}-${i}`, numero: numeroDeUnidad(c), titulo: c.unidad, actual: false, clases: [] };
      unidades.push(u);
    }
    const es = c.ruta === actual;
    if (es) u.actual = true;
    u.clases.push({
      clave: c.ruta,
      ruta: c.ruta,
      numero: i + 1,
      titulo: c.titulo,
      minutos: c.minutos,
      actual: es,
      estado: hechas?.has(c.ruta.split('/').pop()) ? 'completado' : 'pendiente',
    });
  });
  return unidades;
}

export default function ClasePublica() {
  const { slugPublico = '', claseSlug = '' } = useParams();
  const navigate = useNavigate();
  const refClase = `${String(slugPublico).toLowerCase()}/clase/${String(claseSlug).toLowerCase()}`;
  // La clase que el servidor ya escribió en el HTML (datos-iniciales): se
  // pinta de una vez, sin pasar por la espera ni por el error si /api falla.
  const [estado, setEstado] = useState(() => {
    const delHtml = datosDelHtml('clase', refClase);
    return delHtml ? { cargando: false, datos: delHtml.data, error: null } : { cargando: true, datos: null, error: null };
  });

  useEffect(() => {
    let vivo = true;
    const delHtml = datosDelHtml('clase', refClase);
    if (delHtml) {
      // Ya está pintada con los datos del servidor: no hace falta la API.
      setEstado({ cargando: false, datos: delHtml.data, error: null });
      return () => { vivo = false; };
    }
    setEstado({ cargando: true, datos: null, error: null });
    fetch(apiUrl(`/api/clase-publica/${encodeURIComponent(slugPublico)}/${encodeURIComponent(claseSlug)}`))
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!vivo) return;
        if (ok && j.redirigir) { navigate(j.redirigir, { replace: true }); return; }
        if (!ok || !j.data) { setEstado({ cargando: false, datos: null, error: j.error || 'Esta clase no está disponible.' }); return; }
        setEstado({ cargando: false, datos: j.data, error: null });
      })
      .catch(() => vivo && setEstado({ cargando: false, datos: null, error: 'No pudimos cargar la clase. Revisa tu conexión.' }));
    return () => { vivo = false; };
  }, [slugPublico, claseSlug, refClase, navigate]);

  const d = estado.datos;
  const ruta = d ? `/${d.curso.slug}/clase/${d.clase.slug}` : '';

  useEffect(() => {
    if (!d) return;
    const canonical = `${SITIO}${ruta}`;
    const cursoUrl = `${SITIO}/${d.curso.slug}`;
    const exp = d.clase.experiencia;
    const titulo = `${d.clase.titulo} | ${d.curso.nombre}`;
    // La API manda el mismo título, descripción y datos estructurados que
    // escribe en el HTML del servidor (api/lib/clase-publica.js). Lo de abajo
    // es solo el respaldo si la respuesta no los trae.
    updatePageSeo(d.seo ? {
      title: d.seo.titulo,
      description: d.seo.descripcion,
      canonical,
      image: d.seo.imagen || undefined,
      type: 'article',
      keywords: exp.keywords,
      jsonLdId: `clase-${d.clase.id}`,
      jsonLd: d.seo.jsonLd,
      robots: d.seo.robots || 'index,follow',
    } : {
      title: titulo.length <= 60 ? titulo : `${d.clase.titulo} | Edvanta`,
      description: descripcion(exp),
      canonical,
      type: 'article',
      keywords: exp.keywords,
      jsonLdId: `clase-${d.clase.id}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          '@id': `${canonical}#clase`,
          name: d.clase.titulo,
          description: descripcion(exp),
          url: canonical,
          inLanguage: 'es-CO',
          learningResourceType: 'Clase',
          isAccessibleForFree: true,
          teaches: exp.objetivos,
          isPartOf: { '@type': 'Course', '@id': `${cursoUrl}#curso`, name: d.curso.nombre, url: cursoUrl },
          provider: { '@type': 'Organization', name: 'Edvanta', url: `${SITIO}/` },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
            { '@type': 'ListItem', position: 2, name: 'Cursos', item: `${SITIO}/cursos` },
            { '@type': 'ListItem', position: 3, name: d.curso.nombre, item: cursoUrl },
            { '@type': 'ListItem', position: 4, name: d.clase.titulo, item: canonical },
          ],
        },
        faqDeExperiencia(exp, canonical),
      ].filter(Boolean),
    });
  }, [d, ruta]);

  return (
    <div className="c-raiz" data-sin-revelado="">
      {d ? <Clase key={ruta} d={d} ruta={ruta} /> : (
        <div className="pg">
          <BarraDeClase volver={{ to: slugPublico ? `/${slugPublico}` : '/cursos', label: estado.cargando ? 'Ir al curso' : 'Ver el curso' }} />
          <main id="contenido">
            {estado.cargando
              ? <div className="c-ca" role="status">Preparando la clase…</div>
              : (
                <div className="c-es">
                  <h1>Esta clase no está disponible</h1>
                  <p>{estado.error}</p>
                  <Link to="/cursos" className="bt p">Ver los cursos<Flecha /></Link>
                </div>
              )}
          </main>
        </div>
      )}
      <SiteFooter />
    </div>
  );
}

function Clase({ d, ruta }) {
  const { curso, clase } = d;
  const idBase = `clase-${clase.id}`;
  const [avance, setAvance] = useState(null);
  const [grande, setGrande] = useTamanoDelTexto();
  const [ventana, setVentana] = useState(null); // 'marcar' | 'preguntar' | 'cuenta'
  const [aviso, setAviso] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const estudio = useClaseConSesion(curso, clase);

  // Si el curso cobra el certificado, el botón principal lleva a la
  // compra: la inscripción con «?camino=certificado» deja el curso en el
  // carrito y lo abre (pedido de Karla, 22-dic).
  const conCertificado = Number(curso.precioCertificado) > 0;
  const compraDirecta = `/${curso.slug}/inscripcion?camino=certificado`;
  const medir = (camino, origen) => () => medirCta(camino, origen, curso.slug, { clase: ruta });
  const revision = d.revision === undefined ? REVISION_DE_CLASES : d.revision;

  const videos = clase.videos || [];
  const lecturas = useMemo(() => gruposDeLecturas(d.lecturas), [d.lecturas]);
  const unidades = useMemo(() => unidadesDelIndice(d.indice, ruta, estudio.avance?.slugs), [d.indice, ruta, estudio.avance]);
  const secciones = useMemo(() => [
    ...indiceDeExperiencia(clase.experiencia, idBase),
    clase.apoyo?.length > 0 && { id: 'clase-en-texto', nombre: 'La clase en texto' },
    lecturas.length > 0 && { id: 'para-profundizar', nombre: TITULOS_DE_LECTURAS.seccion },
    { id: 'preguntas', nombre: d.cierre ? 'Minicaso y comentarios' : 'Preguntas' },
  ].filter(Boolean), [clase, idBase, lecturas, d.cierre]);
  const minutosDe = (r) => d.indice.find((c) => c.ruta === r)?.minutos;
  const minutos = clase.experiencia.duracion || clase.minutos;
  const parcial = curso.clases && d.total < curso.clases;

  const completar = async () => {
    setOcupado(true);
    setAviso(null);
    const r = await estudio.completar();
    setOcupado(false);
    if (!r.ok) setAviso(r.mensaje);
  };
  const inscribirse = async () => {
    setOcupado(true);
    setAviso(null);
    const r = await estudio.entrarAlCurso();
    setOcupado(false);
    if (r.ok) setVentana(null); else setAviso(r.mensaje || r.error || 'No pudimos inscribirte. Intenta de nuevo en un momento.');
  };

  const hecha = Boolean(estudio.avance?.estaHecha);
  const marca = {
    hecha,
    ocupada: ocupado || !estudio.listo,
    inactiva: hecha,
    onClick: () => (estudio.inscrito ? completar() : setVentana('marcar')),
    abreVentana: !estudio.inscrito,
    error: aviso,
  };
  const cuenta = `/cuenta?modo=registro&next=${encodeURIComponent(ruta)}`;

  return (
    <>
      <div className="pg">
        <BarraDeClase
          volver={{ to: `/${curso.slug}`, label: curso.nombre }}
          avance={estudio.avance}
        >
          {estudio.sesion ? (
            conCertificado
              ? <Link className="bt w" to={compraDirecta} onClick={medir('certificado', 'clase_encabezado')}>Estudiar con certificado<Flecha /></Link>
              : estudio.inscrito
                ? <Link className="bt w" to={`/aula/${curso.slug}`}>Ir a mi aula<Flecha /></Link>
                : <button type="button" className="bt w" onClick={() => setVentana('marcar')}>Inscribirme gratis<Flecha /></button>
          ) : (
            <button type="button" className="bt w" onClick={() => setVentana('cuenta')}>Crear cuenta gratis<Flecha /></button>
          )}
        </BarraDeClase>
      </div>

      <main id="contenido">
        <div className="pg" id="clase">
          <Escenario
            panel={(
              <PanelDeEstudio
                clave={ruta}
                visitante={!estudio.inscrito}
                contenido={<Temario unidades={unidades} />}
                actividades={<Actividades items={actividadesDeExperiencia(clase.experiencia, idBase, avance)} />}
                apuntes={estudio.inscrito
                  ? <ApuntesDelAula courseId={curso.id} lessonId={clase.id} />
                  : (
                    <ApuntesLocales clave={`${curso.id}-${clase.id}`}>
                      Se guardan solo en este navegador. Con una cuenta gratis y tu inscripción quedan en tu aula y los ves en cualquier dispositivo.
                    </ApuntesLocales>
                  )}
              />
            )}
          >
            {videos.length ? <VideoDeClase video={videos[0]} /> : <PortadaDeClase portada={curso.portada} curso={curso.nombre} />}
          </Escenario>

          <TituloDeClase
            sobre={`${clase.unidadNumero ? `Unidad ${clase.unidadNumero}, clase` : 'Clase'} ${d.numero} de ${d.total}${parcial ? ' clases abiertas' : ''}`}
            titulo={clase.titulo}
            datos={[
              minutos ? `${minutos} minutos de estudio` : null,
              revision && <>Verificada por <Link to={revision.perfil}>{revision.nombre}</Link>, {revision.profesion.toLowerCase()}{revision.segundo ? `, y ${revision.segundo.nombre}, ${revision.segundo.profesion.replace(/^Q/, 'q')}` : ''}</>,
              revision && <>Revisada el <time dateTime={revision.fecha}>{fechaLarga(revision.fecha)}</time></>,
              !revision && d.modificada && <>Actualizada el <time dateTime={d.modificada}>{fechaLarga(d.modificada)}</time></>,
            ]}
            marca={marca}
            aviso={aviso && !ventana ? <>{aviso} <Link to={`/aula/${curso.slug}/clase/${clase.slug}`}>Ver la clase en mi aula</Link></> : null}
            avisoMal
            siguiente={d.siguiente}
          />
        </div>
        <ModosDeClase
          d={clase.experiencia}
          clave={ruta}
          titulo={clase.titulo}
          curso={curso.nombre}
          marca={marca}
          siguiente={d.siguiente}
          onVideo={videos.length ? irAlVideo : null}
        />

        <div className="c-w c-gr">
          <EnEstaClase secciones={secciones} grande={grande} onTamano={setGrande} />

          <article className={`c-ar${grande ? ' xl' : ''}`}>
            {videos.length > 1 && (
              <section className="pg" aria-label="Más videos de la clase">
                <div className="c-ov">{videos.slice(1).map((v) => <VideoDeClase key={v.videoId || v.url} video={v} />)}</div>
              </section>
            )}
            <ExperienciaDeClase data={clase.experiencia} idBase={idBase} onAvance={setAvance} />
            <ClaseEnTexto apoyo={clase.apoyo} />
            {lecturas.length > 0 && (
              <section className="pg c-ex" id="para-profundizar" aria-labelledby="titulo-lecturas">
                <h2 id="titulo-lecturas">{TITULOS_DE_LECTURAS.seccion}</h2>
                <div className="c-gs">{lecturas.map((g) => <div key={g.titulo}><h3>{g.titulo}</h3><Enlaces items={g.items} /></div>)}</div>
              </section>
            )}
            {estudio.inscrito
              ? <ParticipacionDeClase cursoId={curso.id} claseId={clase.id} cierre={d.cierre} />
              : <div className="pg"><PreguntaSinCuenta cursoId={curso.id} claseId={clase.id} cierre={d.cierre} onPublicar={() => setVentana('preguntar')} /></div>}
          </article>

          <aside className="pg c-ce" aria-label="Certificado del curso">
            <div>
              <MuestraCertificado curso={curso.titulo || curso.nombre} horas={horasDelCurso(curso.minutos)} />
              <h2>{conCertificado ? ACOMPANAMIENTO.titulo : 'Certifica lo que aprendes'}</h2>
              <p>{conCertificado ? ACOMPANAMIENTO.texto : 'Al completar el curso emites tu certificado verificable.'}</p>
              <Link className="bt p" to={conCertificado ? compraDirecta : `/${curso.slug}`} onClick={conCertificado ? medir('certificado', 'clase_lateral') : undefined}>
                {conCertificado ? 'Estudiar con certificado' : 'Ir al curso'}<Flecha />
              </Link>
            </div>
          </aside>
        </div>

        <div className="pg">
          <PasoDeClase
            anterior={d.anterior}
            siguiente={d.siguiente && { ...d.siguiente, minutos: minutosDe(d.siguiente.ruta) }}
          />

          <div className="c-w c-mas">
            {d.sigue && (
              <section aria-labelledby="titulo-sigue">
                <h2 id="titulo-sigue">Lo que sigue en el {curso.nombre}</h2>
                <p>{d.sigue.intro}</p>
                <div className="c-gs">
                  {d.sigue.enUnidad.length > 0 && (
                    <div>
                      <h3>Más clases de esta unidad</h3>
                      <Enlaces items={d.sigue.enUnidad.slice(0, 6).map((c) => ({ ruta: c.ruta, texto: c.titulo }))} />
                    </div>
                  )}
                  {d.sigue.despues.length > 0 && (
                    <div>
                      <h3>Unidades que siguen</h3>
                      <ul>{d.sigue.despues.map((u) => <li key={u.ruta}><Link to={u.ruta}>{u.nombre} ({u.clases} {u.clases === 1 ? 'clase abierta' : 'clases abiertas'})</Link></li>)}</ul>
                    </div>
                  )}
                </div>
                <div className="c-de" style={{ marginTop: 34 }}>
                  <h3>Preguntas sobre el curso</h3>
                  {d.sigue.preguntas.map(([q, a]) => (
                    <details key={q}>
                      <summary><span>{q}</span><ChevronDown className="i" aria-hidden="true" /></summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="c-cc" aria-labelledby="titulo-final">
              <div>
                <h2 id="titulo-final">{conCertificado ? 'Sigue el curso completo y certifícate' : 'Sigue el curso completo'}</h2>
                <p>
                  {curso.clases ? `El ${curso.nombre} tiene ${curso.clases} clases${curso.unidades ? ` en ${curso.unidades} unidades` : ''}. ` : ''}
                  En el aula guardas tu avance, tomas apuntes, presentas quizzes, actividades y foros, y al terminar emites tu certificado del {curso.nombre}.
                </p>
              </div>
              <div>
                {conCertificado ? (
                  <>
                    <Link to={compraDirecta} onClick={medir('certificado', 'clase_final')} className="bt p">Estudiar con certificado<Flecha /></Link>
                    <Link to={rutaPrimeraUnidad(curso.slug)} onClick={medir('primera_unidad', 'clase_final')} className="bt s">Empezar la primera unidad gratis<Flecha /></Link>
                  </>
                ) : <Link to={`/${curso.slug}`} className="bt p">Inscribirme al curso<Flecha /></Link>}
              </div>
              {conCertificado && <p className="pr">{textoDePrecioCurso(curso.precioCertificado, curso.listaCertificado)}</p>}
            </section>
          </div>
        </div>
      </main>

      {ventana && (estudio.sesion ? (
        <Ventana titulo="Inscríbete para guardar tu avance" onCerrar={() => { setVentana(null); setAviso(null); }}>
          <p>
            {ventana === 'preguntar' ? 'Para publicar tu comentario necesitas estar en el curso. Lo guardamos en este navegador para que lo publiques al entrar.' : 'Así marcas tus clases, guardas tus apuntes y comentas con tus compañeros. Inscribirte es gratis.'}
          </p>
          {aviso && <p className="dl-e" role="alert">{aviso}</p>}
          <button type="button" className="bt p" onClick={inscribirse} disabled={ocupado}>{ocupado ? 'Inscribiéndote…' : 'Inscribirme gratis'}<Flecha /></button>
          <button type="button" className="dl-y" onClick={() => { setVentana(null); setAviso(null); }}>Seguir leyendo</button>
        </Ventana>
      ) : (
        <Ventana
          titulo={{ marcar: 'Guarda tu avance', preguntar: 'Publica tu comentario', cuenta: 'Crea tu cuenta gratis' }[ventana]}
          onCerrar={() => setVentana(null)}
        >
          <p>
            {ventana === 'preguntar'
              ? 'Crea tu cuenta gratis e inscríbete en el curso para publicarlo y conversar con tus compañeros. Lo que escribiste queda guardado en este navegador.'
              : 'Con tu cuenta marcas las clases que completas, guardas apuntes y comentas con tus compañeros. La clase la sigues leyendo sin cuenta.'}
          </p>
          <Link className="bt p" to={cuenta}>Crear cuenta gratis<Flecha /></Link>
          <Link className="dl-y" to={`/cuenta?next=${encodeURIComponent(ruta)}`}>Ya tengo cuenta</Link>
        </Ventana>
      ))}
    </>
  );
}
