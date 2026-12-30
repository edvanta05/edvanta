/**
 * ============================================================
 *  FichaDeCurso.jsx — Una sola página para todos los cursos
 *  (diseño «Curso y clase», diciembre de 2026)
 *
 *  Sirve a los cursos de Edvanta y a los de otras plataformas. Lo que
 *  cambia de uno a otro no es la página: son las capacidades que el
 *  servidor declara y los datos que existan.
 *
 *  Aquí está la lógica (cargar, inscribir, pagar, SEO). Las secciones
 *  están en components/curso/ficha y su hoja es styles/edvanta-curso.css.
 *
 *  La regla que gobierna cada sección: si el dato no está, se dice, o
 *  no se pinta la sección. Nunca se rellena.
 * ============================================================
 */

import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton } from '../components/edvanta/instituciones';
import { datosDelHtml } from '../lib/datosIniciales';
import { fichaYaPedida, tomarFicha } from '../lib/precargaDeFichas';
import { formatPrice } from '../utils/format';
import { nombreDeCurso } from '../lib/slug';
import { miAula, precioDelCertificado } from '../lib/misCursos';
import { cursoPagado, cursoParaCarrito } from '../lib/compra';
import { useComprarCurso } from '../lib/useComprarCurso';
import { medirCta, rutaPrimeraUnidad } from '../components/curso/BotonesDeCompra';
import { EMISOR, textoDeHoras } from '../lib/certificado/formato';
import { opinionesDeCurso } from '../lib/opiniones';
import { claseDeMuestra, duracion, nombreCorto, resumenCorto } from '../lib/textosDeFicha';
import { updatePageSeo } from '../utils/seo';
// Los mismos títulos, descripción y datos estructurados que escribe la API
// en el HTML (api/routes/paginas-publicas.js): un solo origen.
import { descripcionDeCurso, tituloDeCurso } from '../../api/lib/meta-seo.js';
import { datosDeCurso, faqDeCurso, preguntasDeCurso } from '../../api/lib/html-de-ficha.js';
import { destacadoDeCurso, escuelaDeCurso, fotoDeCurso } from '../data/edvanta/presentacionDeCurso';
import { BotonAccion } from '../components/curso/ficha/piezas';
import {
  AcercaDelCurso, BarraDeSecciones, CertificadoDelCurso, CursosRelacionados, DatosDelCurso,
  GuiaEditorial, GuiaPractica, HeroeDeCurso, PreguntasFrecuentes, QueAprenderas, QuienYParaQuien,
} from '../components/curso/ficha/SeccionesDeCurso';
import ProgramaDelCurso from '../components/curso/ficha/ProgramaDelCurso';
import ClasePorDentro from '../components/curso/ficha/ClasePorDentro';
import OpinionesDelCurso from '../components/curso/ficha/OpinionesDelCurso';
import PreguntasDelCurso from '../components/curso/ficha/PreguntasDelCurso';
import '../styles/edvanta-curso.css';

// Necesita la sesión (AuthContext): se carga solo cuando alguien la abre.
const VentanaCuenta = lazy(() => import('../components/curso/ficha/VentanaCuenta'));

/**
 * La ficha que el servidor dejó en el HTML (api/routes/paginas-publicas.js,
 * <script id="datos-iniciales">), solo si es la del curso que se pide.
 * Sin ella, la app borraba la página del servidor y mostraba «Cargando el
 * curso…» hasta que respondía la API: un renderizador que tomaba la foto
 * en ese momento veía una página sin H1 (11-dic-2026).
 */
export function fichaDelHtml(ref, doc) {
  return datosDelHtml('ficha', ref, doc);
}

/* ── Página ───────────────────────────────────────────────── */

/**
 * La última ficha cargada por dirección: cuando una dirección vieja
 * (/curso/53, /cursos/<slug>) se cambia por la nueva, la página no vuelve
 * a pedir el curso que acaba de traer.
 */
const fichasRecientes = new Map();

/**
 * modo:
 *   publico → /curso-de-…        (la dirección de siempre)
 *   propio  → /curso/:id         (vieja: se cambia sola a la nueva)
 *   curado  → /cursos/:slug      (vieja: se cambia sola a la nueva)
 */
export default function FichaDeCurso({ modo = 'propio', slugPublico = '' }) {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const ref = modo === 'publico' ? String(slugPublico || params.slugPublico || '').toLowerCase()
    : modo === 'propio' ? `edvanta-${params.id}` : params.slug;

  // La del HTML (primera carga) o la que se pidió al tocar el enlace
  // (navegación interna, lib/precargaDeFichas.js): con ella no hay «Cargando».
  const [ficha, setFicha] = useState(() => fichaDelHtml(ref)?.data ?? fichaYaPedida(ref)?.data ?? null);
  const [relacionados, setRelacionados] = useState([]);
  const [fallo, setFallo] = useState(null);
  const [estado, setEstado] = useState('visitante'); // visitante | fuera | dentro
  const [estadoListo, setEstadoListo] = useState(false);
  const [oferta, setOferta] = useState(null);
  const [camino, setCamino] = useState(null); // certificado mientras trabaja
  const caminoAuto = useRef(false);
  const comprar = useComprarCurso();
  const [opiniones, setOpiniones] = useState(null);
  const [resumenNuevo, setResumenNuevo] = useState(null); // tras calificar
  const [falloOpiniones, setFalloOpiniones] = useState(false);
  const [unidad, setUnidad] = useState(0);
  const [hayClase, setHayClase] = useState(false);
  const [ventana, setVentana] = useState(false);
  const cerrarVentana = useCallback(() => setVentana(false), []);

  useEffect(() => { setUnidad(0); setVentana(false); }, [ref]);

  useEffect(() => {
    let vivo = true;
    setFallo(null);
    const reciente = fichasRecientes.get(ref);
    if (reciente) {
      setFicha(reciente.data);
      setRelacionados(reciente.relacionados || []);
      return () => { vivo = false; };
    }
    // La ficha que el servidor ya escribió en el HTML se pinta de una vez;
    // la API solo completa lo que falta (cursos relacionados de la app).
    // Si el enlace ya la pidió (lib/precargaDeFichas.js), se usa esa respuesta.
    const delHtml = fichaDelHtml(ref) || fichaYaPedida(ref);
    setFicha(delHtml?.data ?? null);
    tomarFicha(ref)
      .then(({ ok, j }) => {
        if (!vivo) return;
        if (!ok || !j?.ok) { if (!delHtml) setFallo(j?.error || 'No encontramos este curso.'); return; }
        if (fichasRecientes.size > 20) fichasRecientes.clear();
        if (j.data?.url?.startsWith('/curso-')) fichasRecientes.set(j.data.url.slice(1), j);
        setFicha(j.data);
        setRelacionados(j.relacionados || []);
      })
      .catch(() => { if (vivo && !delHtml) setFallo('No pudimos cargar el curso. Revisa tu conexión.'); });
    return () => { vivo = false; };
  }, [ref]);

  // Una dirección vieja (o un slug del historial) pasa a la vigente sin
  // dejar la vieja en el historial del navegador.
  useEffect(() => {
    if (ficha?.url && ficha.url.startsWith('/curso-') && ficha.url !== location.pathname) {
      navigate(`${ficha.url}${location.search}${location.hash}`, { replace: true });
    }
  }, [ficha, location.pathname, location.search, location.hash, navigate]);

  // Quién mira. Solo importa en los cursos propios, que son los que se cursan aquí.
  // Depende del curso, no del objeto: la ficha del HTML y la de la API son
  // el mismo curso y no hace falta volver a preguntar.
  const idDeFicha = ficha?.id;
  const sePuedeInscribir = Boolean(ficha?.capacidades?.inscribirse);
  useEffect(() => {
    if (!sePuedeInscribir) return undefined;
    let vivo = true;
    miAula().then(({ sesion, cursos }) => {
      if (!vivo) return;
      setEstadoListo(true);
      if (!sesion) { setEstado('visitante'); return; }
      const id = Number(String(idDeFicha).replace('edvanta-', ''));
      setEstado(cursos.some((c) => Number(c.courseId) === id) ? 'dentro' : 'fuera');
    });
    return () => { vivo = false; };
  }, [idDeFicha, sePuedeInscribir]);

  // El precio del certificado lo dice el servidor: según el país de quien
  // mira y, si hay una oferta con plazo, desde cuándo cuenta.
  useEffect(() => {
    if (!ficha?.capacidades.inscribirse || !(Number(ficha.certificado?.precio) > 0)) { setOferta(null); return undefined; }
    let vivo = true;
    precioDelCertificado(String(ficha.id).replace('edvanta-', '')).then((o) => { if (vivo) setOferta(o); });
    return () => { vivo = false; };
  }, [ficha, estado]);

  // Las opiniones: el resumen va en el encabezado y el detalle más abajo.
  const refCurso = ficha ? (ficha.dondeSeEstudia === 'edvanta' ? ficha.id : (ficha.referencia || ref)) : null;
  const traerOpiniones = useCallback(() => {
    let vivo = true;
    setOpiniones(null);
    setResumenNuevo(null);
    setFalloOpiniones(false);
    if (refCurso) {
      opinionesDeCurso(refCurso).then((r) => {
        if (!vivo) return;
        if (r.ok) setOpiniones(r.datos); else setFalloOpiniones(true);
      });
    }
    return () => { vivo = false; };
  }, [refCurso]);
  useEffect(() => traerOpiniones(), [traerOpiniones]);

  // Quien llega con «#opiniones» o «#preguntas» (por ejemplo, al volver de
  // la cuenta) cae en esa sección cuando ya está pintada.
  const listo = Boolean(ficha && (opiniones || falloOpiniones));
  const irA = useRef(location.hash);
  useEffect(() => {
    if (!listo || irA.current.length < 2) return;
    document.getElementById(decodeURIComponent(irA.current.slice(1)))?.scrollIntoView?.();
    irA.current = '';
  }, [listo]);

  useEffect(() => {
    if (!ficha) return;
    // «Curso de Gestión de Calidad | Edvanta»: el mismo nombre que el
    // encabezado de la página y que su dirección.
    const nombre = nombreDeCurso(ficha.titulo);
    const url = `https://edvanta.co${ficha.url}`;
    const imagenSeo = ficha.portada ? (ficha.portada.startsWith('/') ? `https://edvanta.co${ficha.portada}` : ficha.portada) : undefined;
    updatePageSeo({
      title: tituloDeCurso(ficha, nombre),
      description: descripcionDeCurso(ficha, nombre),
      canonical: url,
      image: imagenSeo,
      type: 'website',
      jsonLdId: `ficha-${ficha.id}`,
      // Solo lo que se ve en la página: nada de puntuaciones de ejemplo.
      // Lo mismo que la API escribe en el HTML (api/routes/paginas-publicas.js),
      // que se retira al montar: el curso y sus migas.
      jsonLd: [
        datosDeCurso(ficha, { nombre, canonical: url, imagen: imagenSeo, horas: ficha.certificado?.horas }),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Cursos', item: 'https://edvanta.co/cursos' },
            { '@type': 'ListItem', position: 3, name: nombre, item: url },
          ],
        },
        faqDeCurso(ficha, EMISOR.nombre, url),
      ],
    });
  }, [ficha]);

  // «Estudiar con certificado»: deja el curso en el carrito y lo abre. Quien
  // ya lo pagó va a su certificado.
  const estudiarConCertificado = useCallback(async (opciones) => {
    if (!ficha) return;
    const id = Number(String(ficha.id).replace('edvanta-', ''));
    if (estado === 'dentro') {
      setCamino('certificado');
      const pagado = await cursoPagado(id);
      setCamino(null);
      if (pagado) { navigate(`${ficha.url?.startsWith('/curso-') ? `/aula${ficha.url}` : `/aula/curso/${id}`}/certificado`, opciones); return; }
    }
    comprar(cursoParaCarrito({ ...ficha, precio: oferta?.precio ?? ficha.certificado.precio }), opciones);
  }, [ficha, estado, oferta, navigate, comprar]);

  // Un enlace con «?camino=certificado» abre el carrito de una vez.
  useEffect(() => {
    if (!ficha || !estadoListo || caminoAuto.current) return;
    if (new URLSearchParams(location.search).get('camino') !== 'certificado') return;
    if (!ficha.capacidades.inscribirse || !(Number(ficha.certificado?.precio) > 0)) return;
    caminoAuto.current = true;
    estudiarConCertificado({ replace: true });
  }, [ficha, estadoListo, location.search, estudiarConCertificado]);

  const seo = useMemo(() => (ficha ? preguntasDeCurso(ficha, EMISOR.nombre) : []), [ficha]);
  const claseAbierta = useMemo(
    () => (ficha ? claseDeMuestra(ficha.temario, destacadoDeCurso(ficha)?.clase?.slug) : null),
    [ficha],
  );

  if (fallo) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="pg u-no">
          <div className="wrap">
            <h1 className="h1 md">{fallo}</h1>
            <p>Puede que lo hayamos retirado o que el enlace esté mal copiado. Estos son los cursos abiertos.</p>
            <div className="act">
              <Boton to="/cursos">Ver todos los cursos</Boton>
              <Boton to="/" tono="s">Volver al inicio</Boton>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  if (!ficha) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="pg u-no"><div className="wrap"><p role="status">Cargando el curso…</p></div></main>
      </div>
    );
  }

  const propio = ficha.capacidades.inscribirse;
  const nombre = nombreDeCurso(ficha.titulo);
  const horas = textoDeHoras(ficha.certificado.horas) || duracion(ficha.duracionMinutos) || ficha.duracionTexto;
  // Mientras llegan las opiniones vale lo que el servidor ya contó al armar
  // la página (las mismas estrellas de los datos estructurados): así la fila
  // de la calificación sale desde el primer pintado y no empuja los botones
  // cuando responde /api/aula/opiniones.
  const resumenOpiniones = resumenNuevo || opiniones?.resumen || ficha.valoraciones || null;
  const precioVisible = Number(oferta?.precio ?? ficha.certificado.precio) || 0;
  const destacado = destacadoDeCurso(ficha);
  const conTemario = ficha.capacidades.verTemario && ficha.temario?.length > 0;
  // El certificado se compra en los propios con precio, antes o después de
  // entrar. Quien ya lo pagó cae en su certificado (lo dice el servidor).
  const conCertificado = propio && precioVisible > 0;
  const enAula = ficha.url?.startsWith('/curso-') ? `/aula${ficha.url}` : `/aula/curso/${String(ficha.id).replace('edvanta-', '')}`;

  const precioNota = precioVisible > 0
    ? (oferta?.conDescuento && oferta?.lista
      ? `Curso completo con certificado: ${formatPrice(precioVisible)} COP, oferta de lanzamiento; después, ${formatPrice(oferta.lista)} COP.`
      : `Curso completo con certificado: ${formatPrice(precioVisible)} COP.`)
    : '';
  const nota = !propio
    ? (destacado?.nota || `Se estudia en ${ficha.proveedor.nombre}. Edvanta lo seleccionó; no lo imparte.`)
    : estado === 'dentro'
      ? 'Ya estás inscrito. Puedes retomar el curso donde lo dejaste.'
      : precioVisible > 0
        ? `La primera unidad completa es gratis. ${precioNota}`
        : ficha.certificado.estado === 'available'
          ? 'Acceso gratis al contenido. El certificado se emite desde tu aula al completar el curso.'
          : 'Acceso gratis al contenido. Este curso no incluye certificado.';

  /**
   * El botón principal, según quién mira: crear la cuenta (en una ventana),
   * empezar la primera unidad, seguir el curso o ir a la otra plataforma.
   * Un curso destacado de otra plataforma puede nombrar su botón
   * («Estudiar gratis»): el enlace es el mismo, directo al curso.
   */
  const principal = (origen) => {
    if (!propio) {
      return ficha.capacidades.irAlProveedor && ficha.proveedor.enlace
        ? <Boton href={ficha.proveedor.enlace} externo onClick={() => medirCta('proveedor', origen, ficha.url)}>{destacado?.accion || ficha.proveedor.accion}</Boton>
        : null;
    }
    if (estado === 'dentro') return <Boton to={enAula}>Continuar el curso</Boton>;
    if (estado === 'fuera') return <Boton to={rutaPrimeraUnidad(ficha.url)} onClick={() => medirCta('primera_unidad', origen, ficha.url)}>Estudiar gratis</Boton>;
    return <Boton aria-haspopup="dialog" onClick={() => { medirCta('primera_unidad', origen, ficha.url); setVentana(true); }}>Crear cuenta gratis</Boton>;
  };
  const conCert = (origen, tono) => (conCertificado ? (
    <BotonAccion tono={tono} cargando={camino === 'certificado'} onClick={() => { medirCta('certificado', origen, ficha.url); estudiarConCertificado(); }}>
      Estudiar con certificado
    </BotonAccion>
  ) : null);

  const incluye = [
    ficha.unidades && ficha.clases
      ? `${ficha.unidades} unidades y ${ficha.clases} clases`
      : ficha.clases ? `${ficha.clases} clases` : ficha.unidades ? `${ficha.unidades} unidades` : null,
    horas,
    ficha.nivel ? `Nivel ${ficha.nivel.toLowerCase()}` : null,
    ficha.idioma ? `Idioma: ${ficha.idioma.toLowerCase()}` : null,
    ficha.modalidad || null,
    propio ? 'Acceso las 24 horas desde el celular y el computador, con tu avance guardado clase a clase' : null,
    ficha.certificado.estado === 'available'
      ? (precioVisible > 0
        ? `Certificado de aprobación de Edvanta (incluido en el curso completo, ${formatPrice(precioVisible)} COP)`
        : 'Certificado de aprobación de Edvanta')
      : ficha.certificado.estado === 'pending_confirmation' ? `Certificado según ${ficha.proveedor.nombre}` : null,
  ].filter(Boolean);

  const secciones = [
    (destacado || ficha.queAprenderas.length > 0 || ficha.objetivo) && ['aprenderas', 'Qué aprenderás'],
    ficha.guia && ['para-tu-trabajo', 'Para tu trabajo'],
    conTemario && ['programa', 'Programa'],
    claseAbierta && hayClase && ['porclase', 'La clase'],
    ['certificado', 'Certificado'],
    ['opiniones', 'Opiniones'],
    ['preguntas', 'Preguntas'],
  ].filter(Boolean);
  const escuela = escuelaDeCurso(ficha);
  const puedo = opiniones?.puedo || { opinar: false, comentar: false, moderar: false };

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg cu">
        <HeroeDeCurso
          ficha={ficha}
          nombre={nombre}
          escuela={escuela}
          foto={fotoDeCurso(ficha)}
          lead={destacado?.lead || resumenCorto(ficha.resumen)}
          opiniones={resumenOpiniones}
          acciones={<>{principal('ficha')}{conCert('ficha', 's')}</>}
          nota={nota}
          claseAbierta={claseAbierta}
        />
        <DatosDelCurso ficha={ficha} horas={horas} />
        <BarraDeSecciones nombre={destacado?.corto || nombreCorto(nombre)} opiniones={resumenOpiniones} secciones={secciones} accion={principal('ficha_barra')} />

        <QueAprenderas ficha={ficha} destacado={destacado} onUnidad={setUnidad} />
        {ficha.guia && <GuiaEditorial guia={ficha.guia} />}
        {conTemario && (
          <ProgramaDelCurso
            temario={ficha.temario}
            unidad={unidad}
            onUnidad={setUnidad}
            claseAbierta={claseAbierta}
            clinico={escuela?.slug === 'salud-y-farmacia-clinica'}
            notaPrimera={conCertificado ? 'Gratis con tu cuenta' : null}
            fuente={propio ? null : ficha.proveedor.nombre}
          />
        )}
        {claseAbierta && <ClasePorDentro clase={claseAbierta} destacada={destacado?.clase} onHay={setHayClase} />}
        <QuienYParaQuien ficha={ficha} destacado={destacado} />
        <CertificadoDelCurso ficha={ficha} nombre={nombre} oferta={oferta || { precio: precioVisible }} accion={conCert('ficha_precio', 'p') || principal('ficha_precio')} />
        <OpinionesDelCurso
          refCurso={refCurso}
          urlVolver={ficha.url}
          datos={opiniones}
          fallo={falloOpiniones}
          onReintentar={traerOpiniones}
          onResumen={setResumenNuevo}
        />
        <GuiaPractica ficha={ficha} />
        <PreguntasFrecuentes items={seo} curso={nombreDeCurso(ficha.titulo)}>
          <PreguntasDelCurso refCurso={refCurso} urlVolver={ficha.url} puedo={puedo} />
        </PreguntasFrecuentes>
        <AcercaDelCurso ficha={ficha} incluye={incluye} />
        <CursosRelacionados
          cursos={relacionados}
          titulo={/^farmacoterapia/i.test(ficha.categoria || '') ? 'Sigue con otra farmacoterapia' : 'Sigue con otro curso del tema'}
        />
        {ventana && (
          <Suspense fallback={null}>
            <VentanaCuenta destino={rutaPrimeraUnidad(ficha.url)} onCerrar={cerrarVentana} />
          </Suspense>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
