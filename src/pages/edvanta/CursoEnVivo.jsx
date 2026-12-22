/**
 * ============================================================
 *  CursoEnVivo.jsx — Ficha de un curso en vivo de Edvanta
 *
 *  /curso-de-… (su dirección pública, la de `to` en productos.js). La
 *  dirección vieja /cursos/en-vivo/:slug redirige a esa. Lee el producto
 *  de data/edvanta/productos.js.
 *
 *  Mientras no haya fecha ni valor aprobados, la ficha lo dice y la
 *  única acción es registrar interés: no hay botón de pago, no hay
 *  cupos que se agotan, no hay cuenta regresiva. Registrarse no
 *  compromete a pagar ni reserva un lugar, y así se aclara.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { FotoDeCurso } from '../../components/curso/ficha/SeccionesDeCurso';
import { Boton, CajaFormulario } from '../../components/edvanta/instituciones';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { escuelaPorSlug } from '../../data/edvanta/escuelas';
import { ESTADOS } from '../../data/edvanta/estados';
import { formatoPrecio, productoPorSlug } from '../../data/edvanta/productos';
import { updatePageSeo } from '../../utils/seo';
import { nombreDeCurso } from '../../lib/slug';
import { partirTitulo } from '../../lib/textosDeFicha';
import NotFound from '../NotFound';
import '../../styles/edvanta-curso.css';

export default function CursoEnVivo({ slug: slugProducto = '' }) {
  const { slug: slugRuta } = useParams();
  const p = productoPorSlug(slugProducto || slugRuta);
  const location = useLocation();
  const valido = p && p.tipo === 'curso_en_vivo';

  useEffect(() => {
    if (!valido) return;
    // «Curso de Operación segura del servicio farmacéutico | Edvanta»: el
    // mismo nombre que su dirección (/curso-de-operacion-segura-…).
    const nombre = nombreDeCurso(p.nombre.split(':')[0].trim());
    const url = `https://edvanta.co${p.to}`;
    updatePageSeo({
      title: `${nombre} | Edvanta`,
      description: `${p.tipoTexto} para ${p.dirigidoA.charAt(0).toLowerCase()}${p.dirigidoA.slice(1)} ${p.formato.duracion}, ${p.formato.encuentros.toLowerCase()}.`,
      canonical: url,
      jsonLdId: 'curso-en-vivo',
      // Reemplaza al de la página prerenderizada: el curso y sus migas.
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: p.nombre,
          description: p.objetivo,
          url,
          inLanguage: 'es',
          provider: { '@type': 'Organization', name: 'Edvanta', sameAs: 'https://edvanta.co' },
          instructor: { '@type': 'Person', name: p.docente.nombre, jobTitle: p.docente.profesion },
          teaches: p.temario,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Cursos', item: 'https://edvanta.co/cursos' },
            { '@type': 'ListItem', position: 3, name: nombre, item: url },
          ],
        },
      ],
    });
  }, [valido, p]);

  if (!valido) return <NotFound />;
  // Llegó por la dirección vieja (/cursos/en-vivo/…): a la nueva.
  if (p.to && location.pathname !== p.to) return <Navigate to={`${p.to}${location.search}${location.hash}`} replace />;

  const escuela = escuelaPorSlug(p.escuela);
  const [antes, despues] = partirTitulo(p.nombre);
  const sinDefinir = !p.fechaInicio || p.precio === null;
  const datos = [
    [p.formato.duracion, p.formato.encuentros],
    ['En vivo', 'por videollamada'],
    [p.fechaInicio || 'Por confirmar', 'fecha de inicio'],
    [p.precio === null ? 'Por confirmar' : formatoPrecio(p.precio), 'valor del curso'],
  ];

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg cu">
          <section className="ha l u-h u-fe">
            <FotoDeCurso foto={{ src: p.imagen, chica: p.imagen, ancho: 1200, alt: p.imagenAlt }} />
            <div className="wrap">
              <div className="tx">
                <nav className="u-mg" aria-label="Ruta de navegación">
                  <Link to="/cursos">Cursos</Link>
                  {escuela && <><ChevronRight className="i" aria-hidden="true" /><Link to={`/escuelas/${escuela.slug}`}>{escuela.corto}</Link></>}
                </nav>
                <h1 className="h1 md u-lg">{antes} <em>{despues}</em></h1>
                <p className="u-by">{p.tipoTexto}. {ESTADOS[p.estado].etiqueta}.</p>
                <p className="ld">{p.dirigidoA}</p>
                <div className="act">
                  <Boton href="#registro">{p.accion.etiqueta}</Boton>
                  <Boton href="#temario" tono="s">Ver el temario</Boton>
                </div>
                {sinDefinir && (
                  <p className="u-nt">La fecha de inicio y el valor aún no están definidos. Registra tu interés y te escribimos cuando lo estén.</p>
                )}
              </div>
            </div>
          </section>
          <div className="wrap u-dw">
            <ul className="u-d u-d4" aria-label="Datos del curso">
              {datos.map(([b, t]) => <li key={t}><b>{b}</b><span>{t}</span></li>)}
            </ul>
          </div>

          <section className="u-s u-a">
            <div className="wrap">
              <div className="u-ah">
                <h2>Cada paso del medicamento, en orden</h2>
                <p>{p.necesidad}</p>
              </div>
              <div>
                <h3 className="u-h3">Objetivo</h3>
                <p className="u-ob">{p.objetivo}</p>
                <h3 className="u-h3 u-h3b">Qué incluye</h3>
                <ul className="u-in">
                  {p.formato.incluye.map((i) => <li key={i}><Check className="i" aria-hidden="true" />{i}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {/* Los temas en el orden en que se recorren. */}
          <section className="u-s u-p u-te" id="temario">
            <div className="wrap">
              <h2>Temas del curso</h2>
              <p>{p.formato.encuentros}, en {p.formato.duracion.toLowerCase()}.</p>
              <ol>{p.temario.map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}</ol>
            </div>
          </section>

          <section className="u-s u-q">
            <div className="wrap">
              <div className="u-fi">
                <h2>Quién lo dicta</h2>
                <div className="u-do">
                  <img src="/img/karla-real.jpg" alt={`${p.docente.nombre}, docente del curso`} width="800" height="1000" loading="lazy" decoding="async" />
                  <div>
                    <h3>{p.docente.nombre}</h3>
                    <p>{p.docente.profesion}. {p.docente.ciudad}.</p>
                    <p>Dicta el curso en vivo: cada encuentro es una clase por videollamada con espacio para preguntas y casos.</p>
                  </div>
                </div>
              </div>
              <div className="u-pa">
                <h2>Ten en cuenta</h2>
                <ul>{p.aclaraciones.map((a) => <li key={a}>{a}</li>)}</ul>
                <h3>Para el equipo de tu institución</h3>
                <p>
                  Se puede abrir como cohorte cerrada para tu droguería, clínica u hospital.{' '}
                  <Link to="/instituciones/paquetes/equipo-que-cuida">Ver formación para equipos</Link>
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Fuera de .pg: su reinicio les quita el borde a los campos. */}
        <section id="registro" className="in-sec in-sec--lila">
          <div className="in-wrap in-dcol">
            <div>
              <div className="in-tit in-tit--sin">
                <h2>Avísame cuando abra</h2>
                <p>Déjanos tus datos y te escribimos cuando estén confirmados la fecha de inicio y el valor.</p>
              </div>
              <ul className="in-lista">
                <li><Check aria-hidden="true" />Registrarte no te compromete a pagar.</li>
                <li><Check aria-hidden="true" />Tampoco reserva un cupo: cuando abra, te contamos cómo inscribirte.</li>
              </ul>
            </div>
            <CajaFormulario>
              <FormularioSolicitud
                tipo="interes"
                referencia={p.slug}
                roles={['auxiliar', 'regente', 'quimico', 'otro']}
                boton="Registrar mi interés"
                exito="Te escribiremos cuando la fecha de inicio y el valor estén confirmados."
                resumenWa={`Me interesa el curso en vivo «${p.nombre}».`}
              />
            </CajaFormulario>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
