/**
 * /salud/:slug — artículo «para qué sirve» de la biblioteca de salud.
 *
 * Resumen educativo, sin dosis ni promesas de cura. Se indexa solo tras
 * la revisión clínica (REVISION_BIBLIOTECA).
 */

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AlertTriangle, BookOpen, ShieldCheck, Stethoscope } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Aviso, Filas, HeroeCorto, NoEsta, Preguntas } from '../components/estudio/piezas';
import { articuloDeSalud, BIBLIOTECA_SALUD, CATEGORIAS_SALUD, robotsDeArticuloSalud } from '../data/salud/biblioteca.js';
import { siguientePasoDeSalud } from '../data/medicamentos/siguientePaso.js';
import SiguientePaso from '../components/estudio/SiguientePaso.jsx';
import { crearVecinosDeSalud, TITULO_MAS_SALUD } from '../lib/articulosRelacionados';

// Los vecinos de la misma categoría (mismo cálculo que el HTML estático).
const vecinosDeSalud = crearVecinosDeSalud(BIBLIOTECA_SALUD);
import { updatePageSeo } from '../utils/seo';
import { useFicha } from '../lib/contenidoStudio';
import RelacionadoDeFicha from '../components/studio/RelacionadoDeFicha';

const SITIO = 'https://edvanta.co';

const FUENTES = {
  planta: [
    ['NCCIH. Herbs at a Glance', 'https://www.nccih.nih.gov/health/herbsataglance'],
    ['MedlinePlus. Medicinas y suplementos', 'https://medlineplus.gov/spanish/druginformation.html'],
  ],
  vitamina: [
    ['NIH Office of Dietary Supplements', 'https://ods.od.nih.gov/factsheets/list-all/'],
    ['MedlinePlus. Vitaminas y minerales', 'https://medlineplus.gov/spanish/vitaminsandminerals.html'],
  ],
  suplemento: [
    ['NIH Office of Dietary Supplements', 'https://ods.od.nih.gov/factsheets/list-all/'],
    ['MedlinePlus. Suplementos', 'https://medlineplus.gov/spanish/druginformation.html'],
  ],
  medicamento: [
    ['CIMA (AEMPS)', 'https://cima.aemps.es/cima/publico/home.html'],
    ['DailyMed (NLM)', 'https://dailymed.nlm.nih.gov/dailymed/'],
    ['MedlinePlus. Medicamentos', 'https://medlineplus.gov/spanish/druginformation.html'],
  ],
  cuidado: [
    ['MedlinePlus', 'https://medlineplus.gov/spanish/'],
    ['FDA. Productos de consumo', 'https://www.fda.gov/consumers'],
  ],
};

const DUDAS = [
  ['¿Sirve para prevenir o curar una enfermedad?', 'No se puede prometer curación. Esta información es educativa y no sustituye la valoración profesional.'],
  ['¿Puedo combinarlo con mis medicamentos?', 'Puede haber interacciones. Revisa la lista completa con tu médico o químico farmacéutico.'],
  ['¿Dónde consulto la ficha técnica?', 'En CIMA, DailyMed o la autoridad sanitaria de tu país.'],
];

export default function BibliotecaSaludArticulo() {
  const { slug } = useParams();
  const articulo = useFicha('contigo', `salud/${slug}`, articuloDeSalud(slug));
  const vecinos = articulo ? vecinosDeSalud(articulo, 6) : [];

  useEffect(() => {
    if (!articulo) return undefined;
    const canonical = `${SITIO}/salud/${articulo.slug}`;
    return updatePageSeo({
      title: `${articulo.nombre}: para qué sirve y precauciones | Edvanta`,
      description: `${articulo.nombre}: ${articulo.para} Precauciones y evidencia disponible. Información educativa.`,
      canonical,
      robots: robotsDeArticuloSalud(articulo.slug),
      jsonLdId: 'salud-articulo',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'MedicalWebPage',
            name: `${articulo.nombre}: para qué sirve`,
            description: articulo.para,
            url: canonical,
            inLanguage: 'es-CO',
            isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
              { '@type': 'ListItem', position: 2, name: 'Biblioteca de salud', item: `${SITIO}/salud` },
              { '@type': 'ListItem', position: 3, name: articulo.nombre, item: canonical },
            ],
          },
        ],
      },
    });
  }, [articulo]);

  if (!articulo) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main>
          <NoEsta titulo="No encontramos este artículo" texto="Puede que el tema tenga otro nombre o la dirección haya cambiado." to="/salud" boton="Ver la biblioteca" />
        </main>
        <SiteFooter />
      </div>
    );
  }

  const categoria = CATEGORIAS_SALUD[articulo.categoria] || articulo.categoria;
  const fuentes = FUENTES[articulo.categoria] || FUENTES.cuidado;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HeroeCorto
          fondo="l"
          migas={[['Inicio', '/'], ['Biblioteca de salud', '/salud'], [articulo.nombre]]}
          titulo={`${articulo.nombre}: para qué sirve`}
          texto={articulo.para}
          datos={[[BookOpen, categoria], [ShieldCheck, 'Información educativa'], [Stethoscope, 'Con fuentes para ampliar']]}
        />

        <div className="pg practi">
          <div className="s2">
            <div className="wrap practi-hoja">
              <article className="practi-lee">
                <section>
                  <h2>Para qué sirve</h2>
                  <p>{articulo.para}</p>
                  <p className="practi-chica">Se usa con indicación profesional. Esta página no reemplaza la consulta ni la ficha técnica.</p>
                </section>

                <section className="practi-caja practi-caja--ojo">
                  <h2><AlertTriangle className="i" aria-hidden="true" />Precauciones</h2>
                  <p>{articulo.precauciones}</p>
                </section>

                <section className="practi-caja practi-caja--menta">
                  <h2><ShieldCheck className="i" aria-hidden="true" />Cuándo consultar</h2>
                  <p>
                    Consulta si tienes una reacción intensa, un síntoma nuevo, fiebre, dificultad para respirar, sangrado,
                    desmayo o si el producto no está dando el resultado esperado. No suspendas ni cambies un medicamento por
                    tu cuenta.
                  </p>
                </section>

                <section>
                  <h2>Qué dice la evidencia</h2>
                  <p>{articulo.evidencia}</p>
                  <p className="practi-chica">
                    La evidencia cambia con la investigación. Consulta las fuentes y habla con tu equipo de salud antes de
                    usar cualquier producto.
                  </p>
                </section>

                <section>
                  <h2>Fuentes para ampliar</h2>
                  <Filas items={fuentes} />
                </section>

                <section>
                  <h2>Preguntas frecuentes</h2>
                  <Preguntas items={DUDAS} />
                </section>
              </article>

              <aside className="practi-lado">
                {vecinos.length > 0 && (
                  <section>
                    <h2>{TITULO_MAS_SALUD}</h2>
                    <Filas items={vecinos.map((v) => [`${v.nombre}: para qué sirve`, `/salud/${v.slug}`])} />
                  </section>
                )}
                <section>
                  <h2>Para seguir</h2>
                  <Filas items={[['Ver la biblioteca', '/salud'], ['Fichas de medicamentos', '/medicamentos'], ['Artículos de salud', '/articulos']]} />
                </section>
              </aside>
            </div>
            <div className="wrap">
              <SiguientePaso pasos={siguientePasoDeSalud(articulo)} nombre={articulo.nombre} />
            </div>
            <div className="wrap">
              <Aviso>
                Información educativa. No es consejo médico ni una ficha técnica. La prescripción, la dosis y el
                seguimiento corresponden a un profesional de la salud.
              </Aviso>
            </div>
          </div>
        </div>
        <RelacionadoDeFicha tipo="contigo" slug={`salud/${slug}`} />
      </main>
      <SiteFooter />
    </div>
  );
}
