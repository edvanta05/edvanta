/**
 * /medicamentos/:slug — ficha rápida para pacientes.
 *
 * Resumen educativo, sin dosis personalizadas. Se indexa solo después de
 * la revisión clínica (REVISION_FICHAS).
 */

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Pill, ShieldCheck, Stethoscope } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Aviso, Filas, HeroeCorto, NoEsta } from '../components/estudio/piezas';
import { FICHAS, fichaPorSlug, robotsDeFicha } from '../data/medicamentos/fichas.js';
import { crearVecinosDeFichas, TITULO_OTRAS_FICHAS } from '../lib/articulosRelacionados';

// Las fichas vecinas (mismo cálculo que el HTML estático de seo-rutas-fijas.mjs).
const vecinosDeFicha = crearVecinosDeFichas(FICHAS);
import { paginaDelVademecum } from '../data/vademecum';
import { fichaAmpliada } from '../lib/medicamentos/fichaAmpliada';
import { siguientePasoDeFicha } from '../data/medicamentos/siguientePaso.js';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';

/** Ficha larga: secciones, imagen científica, preguntas y fuentes numeradas. */
function Ampliada({ datos }) {
  const { secciones, preguntas, imagen: im, fuentes } = datos;
  return (
    <>
      {secciones.map((s, i) => (
        <section key={s.titulo} className={s.tono === 'ojo' ? 'practi-caja practi-caja--ojo' : undefined}>
          <h2>{s.tono === 'ojo' && <AlertTriangle className="i" aria-hidden="true" />}{s.titulo}</h2>
          {s.parrafos?.map((t) => <p key={t}>{t}</p>)}
          {s.lista && <ul className="practi-puntos">{s.lista.map((t) => <li key={t}>{t}</li>)}</ul>}
          {s.tabla && (
            <div className="practi-tabla">
              <table>
                <thead><tr><th scope="col">Medicamento o producto</th><th scope="col">Qué puede pasar</th></tr></thead>
                <tbody>{s.tabla.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
              </table>
            </div>
          )}
          {s.nota && <p className="practi-chica">{s.nota}</p>}
          {i === 0 && im && (
            <figure className="practi-figura">
              <img src={im.src} alt={im.alt} width={im.ancho} height={im.alto} loading="lazy" decoding="async" />
              <figcaption>
                {im.pie}{' '}
                Imagen: <a href={im.credito.url} target="_blank" rel="noopener noreferrer">{im.credito.fuente}</a>.{' '}
                Licencia <a href={im.credito.urlLicencia} target="_blank" rel="license noopener noreferrer">{im.credito.licencia}</a>. {im.credito.cambios}
              </figcaption>
            </figure>
          )}
        </section>
      ))}
      <section>
        <h2>Preguntas frecuentes</h2>
        {preguntas.map(([q, r]) => <div key={q} className="practi-pregunta"><h3>{q}</h3><p>{r}</p></div>)}
      </section>
      <section>
        <h2>Fuentes</h2>
        <ol className="practi-fuentes">
          {fuentes.map((x) => <li key={x.url}>{x.texto}<a href={x.url} target="_blank" rel="noopener noreferrer">{x.url}</a></li>)}
        </ol>
        <p className="practi-chica">
          El prospecto es español. En Colombia prevalece el inserto aprobado por el INVIMA para el producto que compraste.
        </p>
      </section>
    </>
  );
}

export default function MedicamentoFicha() {
  const { slug } = useParams();
  const ficha = fichaPorSlug(slug);
  const ampliada = ficha ? fichaAmpliada(ficha.slug) : null;
  const vecinas = ficha ? vecinosDeFicha(ficha, 6) : [];
  const monografia = ficha ? paginaDelVademecum(ficha.slug) : null;

  useEffect(() => {
    if (!ficha) return undefined;
    const canonical = `${SITIO}/medicamentos/${ficha.slug}`;
    return updatePageSeo({
      title: `${ficha.nombre}: para qué sirve, cuidados y efectos | Edvanta`,
      description: `${ficha.nombre}: ${ficha.para} Cuidados importantes, efectos secundarios y cuándo consultar. Información educativa.`,
      canonical,
      robots: robotsDeFicha(ficha.slug),
      jsonLdId: 'medicamento',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Drug',
            name: ficha.nombre,
            drugClass: ficha.clase,
            description: ficha.para,
            url: canonical,
            inLanguage: 'es-CO',
            isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
              { '@type': 'ListItem', position: 2, name: 'Medicamentos', item: `${SITIO}/medicamentos` },
              { '@type': 'ListItem', position: 3, name: ficha.nombre, item: canonical },
            ],
          },
        ],
      },
    });
  }, [ficha]);

  if (!ficha) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main>
          <NoEsta titulo="No encontramos esta ficha" texto="Puede que el medicamento tenga otro nombre o la dirección haya cambiado." to="/medicamentos" boton="Ver todas las fichas" />
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HeroeCorto
          fondo="m"
          migas={[['Inicio', '/'], ['Medicamentos', '/medicamentos'], [ficha.nombre]]}
          titulo={`${ficha.nombre}: para qué sirve y cuidados`}
          texto={ficha.para}
          datos={[[Pill, ficha.clase], [ShieldCheck, 'Información educativa'], [Stethoscope, 'Sin dosis personalizadas']]}
        />

        <div className="pg practi">
          <div className="s2">
            <div className="wrap practi-hoja">
              <article className="practi-lee">
                {ampliada ? <Ampliada datos={ampliada} /> : (<>
                <section>
                  <h2>Para qué sirve</h2>
                  <p>
                    {ficha.nombre} pertenece al grupo de {ficha.clase.toLowerCase()}. {ficha.para} Se usa con indicación
                    profesional; esta ficha no reemplaza la consulta ni la ficha técnica.
                  </p>
                </section>

                <section className="practi-caja practi-caja--ojo">
                  <h2><AlertTriangle className="i" aria-hidden="true" />Cuidados importantes</h2>
                  <ul className="practi-puntos">{ficha.cuidados.map((t) => <li key={t}>{t}</li>)}</ul>
                </section>

                <section className="practi-caja practi-caja--menta">
                  <h2><ShieldCheck className="i" aria-hidden="true" />Cuándo consultar</h2>
                  <p>
                    Consulta si tienes una reacción intensa, un síntoma nuevo, fiebre, dificultad para respirar, sangrado,
                    desmayo o si el medicamento no está dando el resultado esperado. No cambies la dosis ni lo suspendas por
                    tu cuenta.
                  </p>
                </section>

                <section>
                  <h2>Efectos secundarios frecuentes</h2>
                  <ul className="practi-puntos">{ficha.efectos.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="practi-chica">
                    No es una lista completa. Consulta el prospecto y avisa a tu equipo de salud si algo te molesta.
                  </p>
                </section>

                <section>
                  <h2>Fuentes para ampliar</h2>
                  <p>
                    Consulta la ficha técnica y el prospecto autorizado en tu país. En España, CIMA; en Estados Unidos,
                    DailyMed y la FDA; para información para pacientes, MedlinePlus.
                  </p>
                  <Filas
                    items={[
                      ['CIMA', 'https://cima.aemps.es/cima/publico/home.html'],
                      ['DailyMed', 'https://dailymed.nlm.nih.gov/dailymed/'],
                      ['MedlinePlus', 'https://medlineplus.gov/spanish/druginformation.html'],
                    ]}
                  />
                </section>
                </>)}
              </article>

              <aside className="practi-lado">
                {vecinas.length > 0 && (
                  <section>
                    <h2>{TITULO_OTRAS_FICHAS}</h2>
                    <Filas items={vecinas.map((v) => [`${v.nombre}: para qué sirve`, `/medicamentos/${v.slug}`])} />
                  </section>
                )}
                <section>
                  <h2>Para seguir</h2>
                  <Filas
                    items={[
                      ...(monografia ? [['Ficha para profesionales', `/vademecum/${monografia.slug}`]] : []),
                      ['Todas las fichas', '/medicamentos'],
                      ['Artículos de salud', '/articulos'],
                    ]}
                  />
                </section>
              </aside>
            </div>
            <div className="wrap">
              <SiguientePaso pasos={siguientePasoDeFicha(ficha)} nombre={ficha.nombre} />
            </div>
            <div className="wrap">
              <Aviso>
                Información educativa. No es consejo médico ni una ficha técnica. La prescripción, la dosis y el
                seguimiento corresponden a un profesional de la salud.
              </Aviso>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

/**
 * A dónde sigue quien terminó de leer la ficha.
 *
 * Son los destinos que corresponden a este medicamento, no un escaparate:
 * su guía para pacientes, la guía profesional de su área y un lugar donde
 * formarse. Cada tarjeta dice para quién es, para que nadie compre la que
 * no le sirve.
 */
function SiguientePaso({ pasos, nombre }) {
  if (!pasos?.length) return null;
  return (
    <section className="practi-sigue" aria-labelledby="sigue-titulo">
      <h2 id="sigue-titulo">Para seguir con {nombre}</h2>
      <div className="practi-sigue-g">
        {pasos.map((p) => (
          <a key={p.url} className="practi-sigue-c" href={p.url}>
            <span className="practi-sigue-para">{p.para}</span>
            <strong>{p.titulo}</strong>
            <span className="practi-sigue-que">{p.que}</span>
            <span className="practi-sigue-ir">Ver <ArrowRight size={15} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </section>
  );
}
