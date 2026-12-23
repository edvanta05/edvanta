/**
 * ============================================================
 *  MarketingPrograma.jsx — /escuelas/marketing-.../programas/:slug
 *
 *  Landing de una propuesta de programa. Es un borrador público de
 *  lectura: no tiene fecha, precio, matrícula ni certificado. Se marca
 *  noindex y el interés se registra por el formulario existente.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarClock, Megaphone } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton } from '../../components/edvanta/instituciones';
import {
  EnDosTonos, Enlaces, HeroeImagen, Preguntas, Puntos, Solicitud,
} from '../../components/edvanta/piezasCatalogo';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import {
  ESCUELA_MARKETING, PROGRAMAS_MARKETING, SERVICIOS_MARKETING, programaMarketingPorSlug,
} from '../../data/edvanta/marketing';
import { updatePageSeo } from '../../utils/seo';
import NotFound from '../NotFound';

export default function MarketingPrograma() {
  const { slug } = useParams();
  const programa = programaMarketingPorSlug(slug);
  const relacionados = PROGRAMAS_MARKETING.filter((p) => p.slug !== slug).slice(0, 3);
  const servicios = SERVICIOS_MARKETING.filter((s) => programa && (
    (programa.area === 'marketing-farmaceutico' && ['estrategia-y-posicionamiento', 'landing-pages-y-campanas'].includes(s.slug))
    || (programa.area === 'visita-medica' && s.slug === 'materiales-comerciales')
    || (programa.area === 'comunicacion-cientifica' && s.slug === 'comunicacion-cientifica')
    || (programa.area === 'contenido-educativo' && s.slug === 'contenido-digital-y-video')
  )).slice(0, 2);

  useEffect(() => {
    if (!programa) return;
    updatePageSeo({
      title: `${programa.nombre} | ${programa.enPreparacion ? 'Curso en preparación' : 'Programa en desarrollo'} | Edvanta`,
      description: `${programa.resultado} ${programa.enPreparacion ? 'Curso en preparación' : 'Programa propuesto'} de la Escuela de Marketing y Comunicación Farmacéutica.`,
      canonical: `https://edvanta.co/escuelas/${ESCUELA_MARKETING.slug}/programas/${programa.slug}`,
      robots: 'noindex,follow',
      jsonLdId: `marketing-programa-${programa.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
          { '@type': 'ListItem', position: 2, name: 'Escuelas', item: 'https://edvanta.co/escuelas' },
          { '@type': 'ListItem', position: 3, name: 'Marketing y Comunicación', item: `https://edvanta.co/escuelas/${ESCUELA_MARKETING.slug}` },
          { '@type': 'ListItem', position: 4, name: programa.nombre, item: `https://edvanta.co/escuelas/${ESCUELA_MARKETING.slug}/programas/${programa.slug}` },
        ],
      },
    });
  }, [programa]);

  if (!programa) return <NotFound />;

  const escuela = `/escuelas/${ESCUELA_MARKETING.slug}`;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeImagen
            imagen={ESCUELA_MARKETING.imagen}
            alt={ESCUELA_MARKETING.imagenAlt}
            ficha={{ icono: CalendarClock, linea: programa.enPreparacion ? 'Curso en preparación' : 'Programa en desarrollo', destacado: 'Sin fecha confirmada' }}
            icono={Megaphone}
            etiqueta={programa.linea}
            titulo={<EnDosTonos>{programa.nombre}</EnDosTonos>}
            talla="md"
            lead={programa.resumen}
            acciones={(
              <>
                <Boton href="#novedades">Quiero recibir novedades</Boton>
                <Boton to={escuela} tono="s">Volver a la escuela</Boton>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Escuelas', to: '/escuelas' }, { label: ESCUELA_MARKETING.corto, to: escuela }, { label: programa.nombre }]}
          />

          <section className="s2">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>Qué podrás aprender</h2>
                  <p>{programa.resultado}</p>
                </div>
                <Puntos items={programa.resultados} />
              </div>
              <div>
                <h2 className="cat-h3">A quién se dirige</h2>
                <p className="cat-parrafo">{programa.publico}</p>
                {programa.enPreparacion ? (
                  <p className="in-nota in-nota--lila"><strong>Curso en preparación.</strong> La primera unidad está escrita y pendiente de revisión editorial; las demás se están escribiendo. Todavía no tiene fecha de apertura, matrícula publicada ni certificado confirmado.</p>
                ) : (
                  <>
                    <p className="cat-parrafo">No hay requisitos publicados. Si el programa avanza, se confirmarán los conocimientos previos recomendados.</p>
                    <p className="in-nota in-nota--lila"><strong>Programa en desarrollo.</strong> Todavía no tiene fecha de apertura, matrícula publicada ni certificado confirmado. Esta página presenta la propuesta para recibir comentarios e interés.</p>
                  </>
                )}
              </div>
            </div>
          </section>

          <section className="s2 te">
            <div className="wrap cat-ruta">
              <div className="s2h">
                <h2>{programa.enPreparacion ? 'Temario del curso' : 'Cómo podría organizarse'}</h2>
                <p>{programa.enPreparacion
                  ? 'Cuatro unidades de tres clases, con los títulos que tendrán en el aula. La última clase es un proyecto final.'
                  : 'Es una propuesta de estructura, no un temario definitivo. Los contenidos se revisarán antes de abrir el programa.'}</p>
              </div>
              <ol className="cat-pasos">
                {programa.temario.map((t, i) => (
                  <li key={t.titulo}><i aria-hidden="true">{i + 1}</i><div><h3>{t.titulo}</h3><p>{t.desc}</p></div></li>
                ))}
              </ol>
            </div>
          </section>

          <section className="s2">
            <div className="wrap">
              <div className="s2h"><h2>Cómo se estudiaría</h2></div>
              <p className="cat-parrafo">{programa.metodologia}</p>
              <p className="cat-parrafo">No se anuncia duración, modalidad definitiva, docente ni certificado mientras la oferta no esté confirmada.</p>
            </div>
          </section>
        </div>

        <Solicitud
          id="novedades"
          titulo="Avísame cuando haya una fecha real"
          desc="Déjanos tu correo para avisarte cuando el programa abra o cuando haya una propuesta revisada. No prometemos una fecha."
          caja="Recibir novedades"
          formulario={(
            <FormularioSolicitud
              key={programa.slug}
              tipo="interes"
              referencia={programa.slug}
              roles={['quimico', 'otro_profesional', 'estudiante', 'otro']}
              boton="Quiero recibir novedades"
              exito="Te escribiremos cuando el programa tenga una fecha o una propuesta revisada."
              resumenWa={`Me interesa el programa ${programa.nombre}.`}
            />
          )}
        />

        <Preguntas titulo="Preguntas frecuentes" items={programa.faq}>
          <ul className="cat-sueltos">
            {servicios.map((s) => <li key={s.slug}><Link to={`/empresas/marketing/${s.slug}`} className="in-enl">Servicio relacionado: {s.nombre}</Link></li>)}
            <li><Link to="/empresas/marketing" className="in-enl">Ver servicios para empresas</Link></li>
          </ul>
        </Preguntas>

        <div className="pg">
          <Enlaces
            titulo="Otros programas de la escuela"
            items={relacionados.map((p) => ({ to: `${escuela}/programas/${p.slug}`, icono: Megaphone, titulo: p.nombre, desc: p.resumen }))}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
