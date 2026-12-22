/**
 * /medicamentos/:slug — ficha rápida para pacientes.
 *
 * Resumen educativo, sin dosis personalizadas. Se indexa solo después de
 * la revisión clínica (REVISION_FICHAS).
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Pill, ShieldCheck, Stethoscope } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Aviso, Filas, HeroeCorto, NoEsta } from '../components/estudio/piezas';
import { FICHAS, fichaPorSlug, robotsDeFicha } from '../data/medicamentos/fichas.js';
import { crearVecinosDeFichas, TITULO_OTRAS_FICHAS } from '../lib/articulosRelacionados';

// Las fichas vecinas (mismo cálculo que el HTML estático de seo-rutas-fijas.mjs).
const vecinosDeFicha = crearVecinosDeFichas(FICHAS);
import { paginaDelVademecum } from '../data/vademecum';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';

export default function MedicamentoFicha() {
  const { slug } = useParams();
  const ficha = fichaPorSlug(slug);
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
          icono={Pill}
          etiqueta={ficha.clase}
          titulo={`${ficha.nombre}: para qué sirve y cuidados`}
          texto={ficha.para}
          datos={[[ShieldCheck, 'Información educativa'], [Stethoscope, 'Sin dosis personalizadas']]}
        />

        <div className="pg practi">
          <div className="s2">
            <div className="wrap practi-hoja">
              <article className="practi-lee">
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
