/**
 * ============================================================
 *  RecursosEstudiantes.jsx — /recursos-para-estudiantes-de-quimica-farmaceutica
 *
 *  La página que facultades, colegios profesionales y semilleros pueden
 *  enlazar desde su sección de recursos o de egresados: los cursos
 *  gratuitos de Edvanta por área, las guías de carrera, las alertas
 *  sanitarias, las herramientas para el primer empleo y un bloque listo
 *  para pegar en el sitio de la institución. Cuatro áreas en portada y las
 *  listas completas en desplegables (diseño de diciembre de 2026).
 *
 *  Los textos viven en data/edvanta/recursosEstudiantes.js; el HTML para
 *  buscadores (scripts/seo-rutas-fijas.mjs) dice lo mismo.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, BookOpen, Check, Compass, Copy, GraduationCap } from 'lucide-react';
import { Boton, Foto, HeroeFoto } from '../../components/edvanta/instituciones';
import { Dos, FOTOS_RECURSOS, Pagina, Pg, Plegables } from '../../components/edvanta/biblioteca';
import { EDVANTA_EMAIL } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
import { INDUSTRIA_CURSOS_50 } from '../../data/industriaCursos50';
import { MATERIAS_QF } from '../../data/materiasQF';
import {
  CURSOS_POR_AREA, HERRAMIENTAS_CARRERA, HTML_PARA_ENLAZAR, PREGUNTAS_RECURSOS, RECURSOS_ESTUDIANTES,
  TEXTO_PARA_ENLAZAR, TOTAL_CURSOS_GRATIS, URL_RECURSOS_ESTUDIANTES,
} from '../../data/edvanta/recursosEstudiantes';

const GUIAS = INDUSTRIA_CURSOS_50.filter((a) => a.contenidoPropio);
const GUIAS_POR_AREA = GUIAS.filter((a) => a.esArea);
const GUIAS_POR_TEMA = GUIAS.filter((a) => !a.esArea);

const AREAS = [
  { to: '/escuelas/calidad-y-produccion-farmaceutica', foto: 'area-calidad', titulo: 'Calidad farmacéutica', texto: 'Para prácticas y primeros empleos en laboratorios fabricantes y de control de calidad.' },
  { to: '/escuelas/asuntos-regulatorios', foto: 'regulacion', titulo: 'Asuntos regulatorios', texto: 'Registros, expedientes y productos especiales ante el INVIMA.' },
  { to: '/escuelas/salud-y-farmacia-clinica', foto: 'area-farmacologia', titulo: 'Farmacología y farmacoterapia', texto: 'Mecanismos, uso seguro y casos.' },
  { to: '/escuelas/habilidades-blandas', foto: 'area-habilidades', titulo: 'Habilidades para el trabajo', texto: 'Comunicación, liderazgo y servicio al paciente.' },
];

const cuantas = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

/** Las materias, por área de la carrera, de la que más tiene a la que menos. */
function materiasPorArea() {
  const grupos = new Map();
  for (const m of MATERIAS_QF) grupos.set(m.area, [...(grupos.get(m.area) || []), m]);
  return [...grupos].sort((x, y) => y[1].length - x[1].length);
}

function Enlaces({ items }) {
  return <ul className="bp-enls">{items.map(([to, nombre]) => <li key={to}><Link to={to}>{nombre}</Link></li>)}</ul>;
}

function Copiar({ texto, etiqueta }) {
  const [hecho, setHecho] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setHecho(true);
      setTimeout(() => setHecho(false), 2000);
    } catch {
      setHecho(false);
    }
  };
  return (
    <button type="button" className="bt s" onClick={copiar}>
      <span aria-live="polite">{hecho ? 'Copiado' : etiqueta}</span>
      <i aria-hidden="true">{hecho ? <Check className="i" /> : <Copy className="i" />}</i>
    </button>
  );
}

export default function RecursosEstudiantes() {
  useEffect(() => updatePageSeo({
    title: RECURSOS_ESTUDIANTES.seoTitle,
    description: RECURSOS_ESTUDIANTES.seoDescription,
    canonical: URL_RECURSOS_ESTUDIANTES,
    jsonLdId: 'recursos-estudiantes',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${RECURSOS_ESTUDIANTES.titulo} ${RECURSOS_ESTUDIANTES.resaltado}`,
        description: RECURSOS_ESTUDIANTES.seoDescription,
        url: URL_RECURSOS_ESTUDIANTES,
        inLanguage: 'es',
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PREGUNTAS_RECURSOS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }), []);

  const materias = useMemo(materiasPorArea, []);

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          angosto
          carpeta={FOTOS_RECURSOS}
          foto="estudiantes"
          alt="Tres estudiantes con bata miran una tableta en el patio de la facultad"
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Cursos', to: '/cursos' }, { label: 'Recursos para estudiantes' }]}
          icono={GraduationCap}
          etiqueta="Para estudiantes y egresados"
          titulo={<>{RECURSOS_ESTUDIANTES.titulo} <em>{RECURSOS_ESTUDIANTES.resaltado}</em></>}
          talla="sm"
          lead="Cursos con casos de Colombia y la primera unidad abierta, guías para elegir tu área, alertas sanitarias con fuente oficial y herramientas para tu primer empleo."
          acciones={(
            <>
              <Boton href="#cursos">Ver los cursos</Boton>
              <Boton href="#enlazar" tono="s">Enlazar desde mi programa</Boton>
            </>
          )}
          puntos={[
            { icono: BookOpen, texto: `${TOTAL_CURSOS_GRATIS} cursos con certificado` },
            { icono: Compass, texto: `${GUIAS.length} guías de carrera` },
            { icono: Bell, texto: 'Alertas del INVIMA' },
          ]}
        />

        <section className="s2 sp" id="lista">
          <div className="wrap">
            <div className="s2h">
              <h2>Empieza por tu área</h2>
              <p>Cursos con casos de Colombia.</p>
            </div>
            <div className="spg">
              {AREAS.map((a) => (
                <Link key={a.to} to={a.to}>
                  <Foto carpeta={FOTOS_RECURSOS} foto={a.foto} sizes="(max-width: 760px) 90vw, 480px" />
                  <div>
                    <h3>{a.titulo}</h3>
                    <p>{a.texto}</p>
                    <span className="bt w">Ver cursos<i aria-hidden="true"><ArrowRight className="i" /></i></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="s2 pl" id="cursos">
          <Dos titulo={`Los ${TOTAL_CURSOS_GRATIS} cursos, por área`} desc={RECURSOS_ESTUDIANTES.certificado}>
            <Plegables
              items={CURSOS_POR_AREA.map((a) => ({
                titulo: a.area,
                nota: cuantas(a.cursos.length, 'curso', 'cursos'),
                cuerpo: <><p>{a.para}</p><Enlaces items={a.cursos} /></>,
              }))}
            />
          </Dos>
        </section>

        <section className="s2" id="materias">
          <Dos
            titulo={`${MATERIAS_QF.length} materias, con guía de estudio`}
            desc="Temas clave, preguntas frecuentes, exámenes y cursos para cada materia. El programa oficial lo define tu universidad."
          >
            <Plegables
              items={materias.map(([area, lista]) => ({
                titulo: area,
                nota: cuantas(lista.length, 'materia', 'materias'),
                cuerpo: (
                  <ul className="bp-mat">
                    {lista.map((m) => (
                      <li key={m.slug}>
                        <h4>{m.nombre}</h4>
                        <p>{m.descripcion}</p>
                        <p className="bp-txt">
                          <Link to={m.rutaQueEs} aria-label={`Guía de estudio de ${m.nombre}`}>Guía de estudio</Link>
                          <Link to={m.rutaRecursos} aria-label={`Recursos de ${m.nombre}`}>Recursos</Link>
                        </p>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </Dos>
        </section>

        <section className="s2 te" id="guias">
          <Dos titulo="Guías para elegir tu área y tu primer empleo" desc="Funciones reales del cargo, normas que se piden en Colombia, cursos del área y una ruta para empezar.">
            <Plegables
              items={[
                { titulo: 'Guías por área', nota: cuantas(GUIAS_POR_AREA.length, 'guía', 'guías'), cuerpo: <Enlaces items={GUIAS_POR_AREA.map((g) => [`/articulos/${g.slug}`, g.tema])} /> },
                { titulo: 'Guías por tema', nota: cuantas(GUIAS_POR_TEMA.length, 'guía', 'guías'), cuerpo: <Enlaces items={GUIAS_POR_TEMA.map((g) => [`/articulos/${g.slug}`, g.tema])} /> },
                {
                  titulo: 'Del primer semestre al primer empleo',
                  nota: cuantas(HERRAMIENTAS_CARRERA.length, 'herramienta', 'herramientas'),
                  cuerpo: (
                    <ul className="bp-mat">
                      {HERRAMIENTAS_CARRERA.map((h) => (
                        <li key={h.to}><h4><Link className="bp-enl" to={h.to}>{h.titulo}</Link></h4><p>{h.desc}</p></li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </Dos>
        </section>

        <section className="s2" id="enlazar">
          <Dos
            titulo="Compártela con tus estudiantes"
            desc="Para docentes y oficinas de egresados: pega este bloque en la sección de recursos de tu programa, en el aula virtual o en el boletín. Es gratuito y no requiere convenio."
            extra={(
              <div className="act">
                <Boton to="/alianzas" tono="s">Charlas para semilleros y alianzas</Boton>
              </div>
            )}
          >
            <div className="bp-caja">
              <h3>Texto con enlace</h3>
              <p>{TEXTO_PARA_ENLAZAR} <strong>{URL_RECURSOS_ESTUDIANTES}</strong></p>
              <Copiar texto={`${TEXTO_PARA_ENLAZAR} ${URL_RECURSOS_ESTUDIANTES}`} etiqueta="Copiar texto" />
            </div>
            <div className="bp-caja">
              <h3>Código HTML para tu sitio web</h3>
              <pre>{HTML_PARA_ENLAZAR}</pre>
              <Copiar texto={HTML_PARA_ENLAZAR} etiqueta="Copiar código" />
            </div>
            <p className="bp-txt">¿Dudas? Escríbenos a <a href={`mailto:${EDVANTA_EMAIL}?subject=${encodeURIComponent('Recursos para estudiantes de Química Farmacéutica')}`}>{EDVANTA_EMAIL}</a>.</p>
          </Dos>
        </section>

        <section className="s2 pl" id="preguntas">
          <Dos
            titulo="Antes de empezar"
            extra={(
              <p className="bp-nota bp-txt">
                Revisión editorial: <Link to="/autores/karla-hernandez">Karla Hernández</Link>, química farmacéutica clínica.
                {' '}¿Cómo citar a Edvanta? <Link to="/prensa">Prensa y citas</Link>.
              </p>
            )}
          >
            <Plegables items={PREGUNTAS_RECURSOS.map(([q, r]) => ({ titulo: q, cuerpo: <p>{r}</p> }))} />
          </Dos>
        </section>
      </Pg>
    </Pagina>
  );
}
