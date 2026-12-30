import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import EbookCard from '../components/fst/EbookCard';
import Icon from '../components/Icon';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { BotonMas, HeroeCorto, Preguntas } from '../components/estudio/piezas';
import LeadForm from '../components/LeadForm';
import { getEnfermedad } from '../data/enfermedades';
import { ebooks } from '../data/fst';
import { articulosPorMarca } from '../data/articulos';
import { entidadAutor, entidadRevisor } from '../lib/seo/autoria';
import { tieneRevisionClinica } from '../lib/seo/indexabilidad';
import { updatePageSeo } from '../utils/seo';
import { useFicha } from '../lib/contenidoStudio';
import RelacionadoDeFicha from '../components/studio/RelacionadoDeFicha';
import { tituloDeEnfermedad } from '../lib/seo/titulos';
import ConFuentes from '../components/enfermedades/ConFuentes';
import { sinMarcas, titulosDe } from '../lib/enfermedades/texto';
import { URGENCIA_CORTA } from '../lib/salud/normasPacientes';

// La pregunta de la introducción, con su artículo y sus mayúsculas: no
// todas las páginas son «el …» (la tiroiditis, los nódulos, la levotiroxina).
const PREGUNTA = {
  hipotiroidismo: '¿Qué es el hipotiroidismo?',
  hipertiroidismo: '¿Qué es el hipertiroidismo?',
  hashimoto: '¿Qué es la tiroiditis de Hashimoto?',
  'nodulos-tiroideos': '¿Qué son los nódulos tiroideos?',
  'cancer-de-tiroides': '¿Qué es el cáncer de tiroides?',
  'vivir-sin-tiroides': '¿Qué significa vivir sin tiroides?',
  'salud-metabolica': '¿Qué es la salud metabólica?',
  levotiroxina: '¿Qué es la levotiroxina y cómo se toma?',
  'nutricion-tiroidea': '¿Qué es la nutrición tiroidea?',
};

const GUIAS_A_LA_VISTA = 4;

export default function EnfermedadPage({ slug: propSlug }) {
  const { slug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  const enf = useFicha('contigo', `enfermedades/${slug}`, getEnfermedad(slug));

  const [todasLasGuias, setTodasLasGuias] = useState(false);
  useEffect(() => { setTodasLasGuias(false); }, [slug]);

  useEffect(() => {
    if (!enf) return;
    const canonical = `https://edvanta.co/enfermedades/${enf.slug}`;
    updatePageSeo({
      title: tituloDeEnfermedad(enf),
      description: enf.seo.description,
      canonical,
      type: 'article',
      robots: tieneRevisionClinica(enf) ? 'index,follow' : 'noindex,follow',
      jsonLdId: `enfermedad-${enf.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'MedicalWebPage',
            headline: enf.heroTitle,
            description: sinMarcas(enf.heroText),
            inLanguage: 'es-CO',
            author: entidadAutor({ autor: 'Karla Hernández' }),
            ...(entidadRevisor(enf) ? { reviewedBy: entidadRevisor(enf) } : {}),
            ...(tieneRevisionClinica(enf) ? { lastReviewed: enf.reviewedAt || enf.reviewed_at || enf.fechaRevision } : {}),
            ...(enf.fuentes?.length ? { citation: enf.fuentes.map((f) => ({ '@type': 'CreativeWork', name: f.texto, url: f.url })) } : {}),
            publisher: {
              '@type': 'Organization',
              name: 'Feliz Sin Tiroides',
              url: 'https://edvanta.co/feliz-sin-tiroides',
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonical,
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: enf.faqs.map(faq => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: sinMarcas(faq.a),
              },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
              { '@type': 'ListItem', position: 2, name: 'Feliz Sin Tiroides', item: 'https://edvanta.co/feliz-sin-tiroides' },
              { '@type': 'ListItem', position: 3, name: enf.name, item: canonical },
            ],
          },
        ],
      },
    });
  }, [enf]);

  if (!enf) return <Navigate to="/feliz-sin-tiroides" replace />;

  const t = titulosDe(enf);
  const guiasFiltradas = ebooks.filter(eb => enf.guias.includes(eb.id));
  const artsFST = articulosPorMarca('fst');
  const artsFiltrados = artsFST.filter(a => enf.articulos.includes(a.slug));

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <HeroeCorto
          fondo="l"
          migas={[['Inicio', '/'], ['Feliz Sin Tiroides', '/feliz-sin-tiroides'], [enf.name]]}
          titulo={enf.heroTitle}
          texto={enf.heroText}
          acciones={(
            <>
              {guiasFiltradas.length > 0 && <Boton to="#recursos">Ver recursos</Boton>}
              {artsFiltrados.length > 0 && <Boton to="#articulos" tono="s">Leer artículos</Boton>}
            </>
          )}
        >
          <img className="practi-foto" src="/img/pacientes/tiroides-mujer-junto-a-la-ventana-movil.webp" alt="Mujer tranquila junto a una ventana con luz de jardín" width="825" height="700" decoding="async" />
        </HeroeCorto>

        <div className="pg practi">
          <section className="s2" id="introduccion">
            <div className="wrap practi-hoja">
              <div className="practi-lee practi-lee--sub">
                <h2>{PREGUNTA[enf.slug] || `Qué debes saber: ${enf.name}`}</h2>
                {enf.enBreve?.length > 0 && (
                  <section>
                    <h3>En breve</h3>
                    <ul className="practi-puntos">{enf.enBreve.map((x) => <li key={x}><ConFuentes texto={x} /></li>)}</ul>
                  </section>
                )}
                <section><h3>Definición</h3><p><ConFuentes texto={enf.intro.what} /></p></section>
                <section>
                  <h3>{t.causes}</h3>
                  <ul className="practi-puntos">{enf.intro.causes.map((c) => <li key={c}><ConFuentes texto={c} /></li>)}</ul>
                </section>
                <section>
                  <h3>{t.symptoms}</h3>
                  <ul className="practi-puntos practi-puntos--dos">{enf.intro.symptoms.map((x) => <li key={x}><ConFuentes texto={x} /></li>)}</ul>
                </section>
                {enf.intro.alarm?.length > 0 && (
                  <section>
                    <h3>Cuándo buscar atención médica</h3>
                    <ul className="practi-puntos">{enf.intro.alarm.map((x) => <li key={x}><ConFuentes texto={x} /></li>)}</ul>
                  </section>
                )}
                <section><h3>{t.diagnosis}</h3><p><ConFuentes texto={enf.intro.diagnosis} /></p></section>
                <section><h3>{t.treatment}</h3><p><ConFuentes texto={enf.intro.treatment} /></p></section>
                <section><h3>{t.followUp}</h3><p><ConFuentes texto={enf.intro.followUp} /></p></section>
                {(enf.extra || []).map((x) => (
                  <section key={x.titulo}>
                    <h3>{x.titulo}</h3>
                    {(x.parrafos || []).map((p) => <p key={p}><ConFuentes texto={p} /></p>)}
                    {x.puntos?.length > 0 && <ul className="practi-puntos">{x.puntos.map((p) => <li key={p}><ConFuentes texto={p} /></li>)}</ul>}
                    {x.tabla && (
                      <div className="practi-tabla practi-tabla-filas">
                        <table role="table" aria-label={x.titulo}>
                          <thead role="rowgroup"><tr role="row">{x.tabla.columnas.map((c) => <th key={c} role="columnheader" scope="col">{c}</th>)}</tr></thead>
                          <tbody role="rowgroup">{x.tabla.filas.map((f) => <tr key={f[0]} role="row">{f.map((c, i) => <td key={i} role="cell" data-columna={x.tabla.columnas[i]}><ConFuentes texto={c} /></td>)}</tr>)}</tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}
                <section>
                  <h3>{t.commonMistakes}</h3>
                  <ul className="practi-puntos">{enf.intro.commonMistakes.map((e) => <li key={e}><ConFuentes texto={e} /></li>)}</ul>
                </section>
              </div>
              <aside className="practi-lado">
                <section className="practi-caja practi-caja--menta">
                  <h3>¿Qué puedes aprender a gestionar?</h3>
                  <p><ConFuentes texto={enf.intro.patientRole} /></p>
                </section>
                <section className="practi-caja practi-caja--ojo">
                  <h3><ShieldAlert className="i" aria-hidden="true" />Descargo de responsabilidad médica</h3>
                  <p>Esta información es educativa y no sustituye la consulta, diagnóstico ni tratamiento de tu médico o profesional de salud. No suspendas ni modifiques tu medicación sin indicación profesional. {URGENCIA_CORTA}</p>
                </section>
              </aside>
            </div>
          </section>

          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h">
                <h2>Ruta de aprendizaje sugerida</h2>
                <p>Sigue estos pasos para comprender tu condición y aprender a cuidarte mejor.</p>
              </div>
              <ol className="practi-ruta">
                {enf.learningPath.map((paso) => (
                  <li key={paso.step}>
                    <Link to={paso.link}>
                      <span className="num">{paso.step}</span>
                      <h3>{paso.title}</h3>
                      <p>{paso.desc}</p>
                      <span className="ra" aria-hidden="true"><ArrowRight className="i" /></span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {guiasFiltradas.length > 0 && (
          <section id="recursos" className="practi-libros">
            <div className="practi-ancho">
              <div className="pg practi-suelto">
                <div className="s2h">
                  <h2>Recursos para {enf.name.toLowerCase()}</h2>
                  <p>Material práctico y descargable, creado con mirada farmacéutica y lenguaje cercano.</p>
                </div>
              </div>
              <div className="practi-libros__lista">
                {guiasFiltradas.map((eb, i) => (
                  <div key={eb.id} hidden={!todasLasGuias && i >= GUIAS_A_LA_VISTA}><EbookCard ebook={eb} /></div>
                ))}
              </div>
              {!todasLasGuias && guiasFiltradas.length > GUIAS_A_LA_VISTA && (
                <div className="pg practi-suelto practi-mas"><BotonMas onClick={() => setTodasLasGuias(true)} /></div>
              )}
            </div>
          </section>
        )}

        {artsFiltrados.length > 0 && (
          <div className="pg practi">
            <section id="articulos" className="s2 practi-articulos">
              <div className="wrap">
                <div className="s2h">
                  <h2>Aprende más sobre este tema</h2>
                  <p>Contenido basado en evidencia, escrito en lenguaje claro y orientado al paciente.</p>
                </div>
                <ul className="practi-arts">
                  {artsFiltrados.map((a) => (
                    <li key={a.slug}>
                      <Link to={`/articulos/${a.slug}`}>
                        <small>{a.category} · {a.readingTime}</small>
                        <h3>{a.title}</h3>
                        <p>{a.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        )}

        <section className="practi-registro">
          <div className="practi-ancho practi-registro__caja">
            <div className="pg practi-suelto">
              <div className="s2h">
                <h2>Recursos gratuitos</h2>
                <p>Descarga herramientas prácticas para tu autocuidado.</p>
              </div>
              <ul className="practi-gratis">
                {enf.recursosGratis.map((r) => (
                  <li key={r.title}><span className="ci"><Icon name={r.icon} className="i" /></span>{r.title}</li>
                ))}
              </ul>
            </div>
            <LeadForm />
          </div>
        </section>

        <div className="pg practi">
          <section className="s2">
            <div className="wrap">
              <div className="s2h"><h2>Preguntas frecuentes</h2></div>
              <Preguntas items={enf.faqs.map((f) => [f.q, <ConFuentes key={f.q} texto={f.a} />])} />
            </div>
          </section>

          {enf.fuentes?.length > 0 && (
            <section className="s2" id="fuentes">
              <div className="wrap practi-lee">
                <div className="s2h"><h2>Fuentes</h2></div>
                <ol className="practi-fuentes">
                  {enf.fuentes.map((f, i) => (
                    <li key={f.url} id={`fuente-${i + 1}`}>{f.texto} <a href={f.url} target="_blank" rel="noopener noreferrer">Ver la fuente</a></li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          <section className="s2 pl">
            <div className="wrap s2h">
              <h2>¿Necesitas acompañamiento personalizado?</h2>
              <p>Si tienes dudas sobre tu condición, tus medicamentos o cómo aplicar esta información a tu caso particular, Karla puede orientarte.</p>
              <div className="act">
                <Boton to="/feliz-sin-tiroides#atencion">Conocer los servicios</Boton>
                <Boton to="/feliz-sin-tiroides#ebooks" tono="s">Ver todas las guías</Boton>
              </div>
            </div>
          </section>
        </div>
        <RelacionadoDeFicha tipo="contigo" slug={`enfermedades/${slug}`} />
      </main>
      <FstFooter />
    </div>
  );
}
