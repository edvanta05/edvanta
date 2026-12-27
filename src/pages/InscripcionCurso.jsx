/**
 * ============================================================
 *  InscripcionCurso.jsx — /curso-de-…/inscripcion
 *
 *  La landing de inscripción de cada curso propio con certificado de
 *  pago (pedido de Karla, 18-nov): la persona compara los dos caminos y
 *  elige. Está pensada para vender el certificado sin inventar nada:
 *   1. Qué elige, con los datos del curso.
 *   2. Los dos caminos lado a lado con la comparativa completa y su precio
 *      real para su país, con la fecha en que vence SU descuento (7 días
 *      desde la inscripción).
 *   3. El certificado tal como sale y las preguntas frecuentes.
 *  Mismo lenguaje visual que la ficha del curso (diciembre de 2026).
 *
 *  No se indexa: el contenido del curso vive en su ficha.
 * ============================================================
 */
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { medirCta } from '../components/curso/BotonesDeCompra';
import { ArrowDown, Check, ChevronRight, Minus } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import {
  CertificadoDelCurso, DatosDelCurso, FotoDeCurso, PreguntasFrecuentes, TituloDeHeroe, marcoDeHeroe,
} from '../components/curso/ficha/SeccionesDeCurso';
import { BotonAccion } from '../components/curso/ficha/piezas';
import { fotoDeCurso } from '../data/edvanta/presentacionDeCurso';
import { apiUrl } from '../config/api';
import { formatPrice } from '../utils/format';
import { updatePageSeo } from '../utils/seo';
import { nombreDeCurso } from '../lib/slug';
import { precioDelCertificado } from '../lib/misCursos';
import { useInscripcion } from '../lib/useInscripcion';
import { textoDeHoras } from '../lib/certificado/formato';
import { partirTitulo } from '../lib/textosDeFicha';
import { COMPARATIVA_CAMINOS } from '../data/beneficiosCertificado';
// Solo esta página usa estos estilos: salen del CSS que bloquea el primer
// pintado de todo el sitio (rendimiento, 21-dic-2026).
import '../styles/edvanta-curso.css';
import '../styles/inscripcion.css';

const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' });

/** Una fila de la comparativa: qué trae y si ese camino lo incluye. */
function Fila({ fila, incluido, detalle = false }) {
  const Icono = incluido ? Check : Minus;
  return (
    <li className={incluido ? undefined : 'no'}>
      <Icono className="i" aria-hidden="true" />
      <span>
        {!incluido && <span className="sr-only">No incluye: </span>}
        <b>{fila.titulo}</b>
        {detalle && fila.detalle && <small>{fila.detalle}</small>}
      </span>
    </li>
  );
}

export default function InscripcionCurso() {
  const { slugPublico } = useParams();
  const slug = String(slugPublico || '').toLowerCase();
  const navigate = useNavigate();
  const { search } = useLocation();
  const [ficha, setFicha] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [oferta, setOferta] = useState(null);

  useEffect(() => {
    let vivo = true;
    fetch(apiUrl(`/api/ficha/${encodeURIComponent(slug)}`))
      .then((r) => r.json())
      .then((j) => { if (vivo) { if (j?.ok) setFicha(j.data); else setFallo(true); } })
      .catch(() => { if (vivo) setFallo(true); });
    return () => { vivo = false; };
  }, [slug]);

  const cursoId = ficha ? String(ficha.id).replace('edvanta-', '') : null;
  const ins = useInscripcion(ficha, { volverTras: `/${slug}/inscripcion` });

  useEffect(() => {
    if (!cursoId) return undefined;
    let vivo = true;
    precioDelCertificado(cursoId).then((o) => { if (vivo) setOferta(o); });
    return () => { vivo = false; };
  }, [cursoId, ins.estado]);

  const nombre = ficha ? nombreDeCurso(ficha.titulo) : '';

  useEffect(() => {
    if (!ficha) return;
    updatePageSeo({
      title: `Inscríbete en el ${nombre} | Edvanta`,
      description: `Inscríbete en el ${nombre}: curso completo con certificado verificable, revisión docente y acompañamiento. Prueba la primera unidad.`,
      canonical: `https://edvanta.co${ficha.url}`,
      robots: 'noindex,follow',
    });
  }, [ficha, nombre]);

  // Llega con «?camino=certificado» (botón de compra de una clase, un
  // artículo o un correo): el curso queda en el carrito y se abre. Con
  // «?camino=gratis» (o al volver de crear la cuenta) entra al aula.
  const camino = new URLSearchParams(search).get('camino');
  const [hecho, setHecho] = useState(false);
  useEffect(() => {
    if (!ficha || !ins.listo || hecho || !camino) return;
    if (camino !== 'certificado' && camino !== 'gratis') return;
    setHecho(true);
    // `replace`: «Atrás» desde el carrito no vuelve a caer en esta redirección.
    if (camino === 'certificado') { ins.conCertificado({ replace: true }); return; }
    if (ins.estado !== 'visitante') navigate(`/${slug}/inscripcion`, { replace: true });
    ins.gratis();
  }, [ficha, ins.listo, ins.estado, hecho, camino, navigate, slug, ins]);

  const horas = useMemo(() => textoDeHoras(ficha?.certificado?.horas), [ficha]);

  if (fallo) return <Navigate to={`/${slug}`} replace />;
  if (ficha && (!ficha.capacidades?.inscribirse || !(Number(ficha.certificado?.precio) > 0))) {
    return <Navigate to={ficha.url || `/${slug}`} replace />;
  }
  // Camino directo a la compra: sin mostrar la landing mientras se abre el carrito.
  const abriendoCarrito = !ins.error && (camino === 'certificado' || ins.trabajando === 'certificado');
  const abriendoUnidad = !ins.error && (camino === 'gratis' || ins.trabajando === 'gratis');
  if (!ficha || abriendoCarrito || abriendoUnidad) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <p className="ins-espera" role="status">
          {abriendoCarrito ? 'Abriendo tu carrito…' : abriendoUnidad ? 'Abriendo tu primera unidad…' : 'Cargando…'}
        </p>
      </div>
    );
  }

  const precio = Number(oferta?.precio ?? ficha.certificado.precio) || 0;
  const conDescuento = Boolean(oferta?.conDescuento && oferta.lista);
  const ahorro = conDescuento ? oferta.lista - precio : 0;
  const [antes, despues] = partirTitulo(nombre);
  const foto = fotoDeCurso(ficha);
  const ocupado = Boolean(ins.trabajando);
  const conCertificado = (origen) => { medirCta('certificado', origen, ficha.url); ins.conCertificado({ precio }); };
  const gratis = (origen) => { medirCta('primera_unidad', origen, ficha.url); ins.gratis(); };

  const botonCertificado = (origen = 'inscripcion') => (
    <BotonAccion cargando={ins.trabajando === 'certificado'} disabled={ocupado} onClick={() => conCertificado(origen)}>
      Estudiar con certificado
    </BotonAccion>
  );
  const botonGratis = (origen = 'inscripcion') => (
    <BotonAccion tono="s" cargando={ins.trabajando === 'gratis'} disabled={ocupado} onClick={() => gratis(origen)}>
      {ins.estado === 'dentro' ? 'Seguir sin certificado' : 'Empezar la primera unidad gratis'}
    </BotonAccion>
  );

  return (
    <div className="ins min-h-screen bg-white">
      <SiteHeader />

      <main className="pg cu">
        {/* 1 · Qué elige */}
        <section {...marcoDeHeroe(foto)}>
          <FotoDeCurso foto={foto} />
          <div className="wrap">
            <div className="tx">
              <nav className="u-mg" aria-label="Ruta de navegación">
                <Link to="/cursos">Cursos</Link>
                <ChevronRight className="i" aria-hidden="true" />
                <Link to={ficha.url}>Volver al curso</Link>
              </nav>
              {foto.portada ? <TituloDeHeroe nombre={nombre} portada antesDe="Inscríbete en el" /> : (
                <h1 className={`h1 md${nombre.length > 70 ? ' u-xl' : ' u-lg'}`}>
                  Inscríbete en el {antes.replace(/^Curso/, 'curso')} <em>{despues}</em>
                </h1>
              )}
              <p className="ld ins-ld">
                Con el curso completo un docente revisa tus actividades, te dice qué mejorar y resuelve tus dudas por
                WhatsApp. Si prefieres conocerlo antes, la primera unidad es gratis.
              </p>
              {/* Los dos caminos, a la vista desde el primer pantallazo (27-dic-2026):
                  antes aquí solo estaba «Comparar las opciones», que no inscribe. */}
              <div className="act">
                {botonCertificado('inscripcion_heroe')}
                {botonGratis('inscripcion_heroe')}
              </div>
              <div className="u-lk"><a href="#planes"><ArrowDown className="i u-sh" aria-hidden="true" />Comparar las dos opciones</a></div>
            </div>
          </div>
        </section>
        <DatosDelCurso ficha={ficha} horas={horas} />

        {/* 2 · Los dos caminos */}
        <section className="u-s ins-pl" id="planes">
          <div className="wrap">
            <h2>Elige cómo quieres estudiar</h2>
            {conDescuento && oferta.venceEl && (
              <p className="ins-plazo">
                <b>Tu precio con descuento es {formatPrice(precio)}</b> hasta el {fecha(oferta.venceEl)}. Después, el curso
                completo cuesta {formatPrice(oferta.lista)}.
              </p>
            )}
            <div className="ins-dos">
              <article className="ins-uno">
                <h3>Con acompañamiento y certificado</h3>
                <p className="ins-precio">{formatPrice(precio)} <span>COP, pago único</span></p>
                {conDescuento && (
                  <p className="ins-ahorro"><s>{formatPrice(oferta.lista)}</s> Ahorras {formatPrice(ahorro)} ({oferta.descuentoPct} %)</p>
                )}
                {oferta?.equivalente && (
                  <p>Cerca de {oferta.equivalente.moneda} {Number(oferta.equivalente.valor).toLocaleString('es-CO')}. Se cobra en pesos colombianos.</p>
                )}
                <ul>{COMPARATIVA_CAMINOS.map((f) => <Fila key={f.id} fila={f} incluido={f.certificado} detalle />)}</ul>
                {botonCertificado()}
                <p className="ins-seguro">
                  {oferta?.paypal?.activo
                    ? `Pago seguro con Mercado Pago (tarjeta, PSE, Nequi o Efecty) o con PayPal (USD ${oferta.paypal.usd}).`
                    : 'Pago seguro con Mercado Pago: tarjeta, PSE, Nequi o Efecty.'}
                </p>
              </article>
              <article>
                <h3>Primera unidad, por tu cuenta</h3>
                <p className="ins-precio">Gratis</p>
                <p>Sin certificado. Puedes comprar el curso completo desde tu aula; el descuento rige 7 días desde tu inscripción.</p>
                <ul>{COMPARATIVA_CAMINOS.map((f) => <Fila key={f.id} fila={f} incluido={f.gratis} />)}</ul>
                {botonGratis()}
              </article>
            </div>
            {ins.error && <p role="alert" className="u-er ins-error">{ins.error}</p>}
          </div>
        </section>

        {/* 3 · El certificado y las preguntas */}
        <CertificadoDelCurso ficha={ficha} nombre={nombre} oferta={oferta || { precio }} accion={botonCertificado()} />

        <PreguntasFrecuentes
          propias={false}
          curso={nombre}
          items={[
            { q: '¿Puedo probar el curso antes de pagar?', a: `Sí. Al inscribirte ves la primera unidad completa y, en las demás clases, el video y el inicio. Puedes comprar el curso completo desde tu aula; el precio con descuento rige 7 días desde tu inscripción${conDescuento ? `; después, el curso completo cuesta ${formatPrice(oferta.lista)}` : ''}.` },
            { q: '¿Cuándo recibo el certificado?', a: 'Al completar todas las clases obligatorias del curso. Lo emites tú mismo desde el aula y lo descargas en PDF.' },
            { q: '¿Cómo funciona el acompañamiento?', a: 'Escribes por WhatsApp con tus dudas del curso y Karla o un docente te responde en 48 horas hábiles.' },
            { q: '¿Cómo pago?', a: 'Con Mercado Pago: tarjeta débito o crédito, PSE, Nequi o Efecty. Es un pago único, sin suscripción.' },
            { q: '¿El certificado es verificable?', a: 'Sí. Lleva un código único y un QR que lleva a edvanta.co/certificados, donde cualquiera confirma que es auténtico.' },
          ]}
        >
          {botonGratis('inscripcion_cierre')}
        </PreguntasFrecuentes>

        {/* En el teléfono: el botón siempre a mano. */}
        <div className="ins-barra ed-barra-movil">
          <p>
            <b>{formatPrice(precio)}{conDescuento && <s>{formatPrice(oferta.lista)}</s>}</b>
            <span>Pago único</span>
          </p>
          <button type="button" className="bt p" disabled={ocupado} onClick={() => conCertificado('inscripcion_barra_movil')}>
            {ins.trabajando === 'certificado' ? 'Un momento…' : 'Estudiar con certificado'}
          </button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
