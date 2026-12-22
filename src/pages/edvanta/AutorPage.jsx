import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, MapPin, PenLine } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, Flecha } from '../../components/edvanta/instituciones';
import { HeroeImagen, Puntos } from '../../components/edvanta/piezasCatalogo';
import { articulos } from '../../data/articulos';
import { AUTORA_PERFIL, PAGINAS_EEAT } from '../../data/edvanta/eeat';
import { updatePageSeo } from '../../utils/seo';

const URL_AUTORA = 'https://edvanta.co/autores/karla-hernandez';

const publicacionesDeKarla = articulos
  .filter((a) => (a.autor || '').toLowerCase().includes('karla') || (a.marca === 'fst' && !a.autor))
  .sort((a, b) => String(b.updated || b.date).localeCompare(String(a.updated || a.date)))
  .slice(0, 12);

export default function AutorPage() {
  useEffect(() => updatePageSeo({
    title: 'Karla Melissa Hernández Salcedo | Autora y revisora clínica | Edvanta',
    description: 'Perfil de Karla Melissa Hernández Salcedo, química farmacéutica clínica de la Universidad del Atlántico, autora y revisora clínica de Edvanta.',
    canonical: URL_AUTORA,
    image: 'https://edvanta.co/img/karla-real.jpg',
    imageAlt: 'Retrato profesional de Karla Melissa Hernández Salcedo',
    type: 'profile',
    robots: 'index,follow',
    jsonLdId: 'autora',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': URL_AUTORA,
          url: URL_AUTORA,
          name: 'Karla Melissa Hernández Salcedo | Autora y revisora clínica',
          description: 'Perfil de Karla Melissa Hernández Salcedo, química farmacéutica clínica y revisora de Edvanta.',
          inLanguage: 'es-CO',
          // Fecha y hora con zona (Search Console marcaba «2026-11-07» como
          // valor de fecha y hora no válido, 30-nov-2026).
          dateModified: `${AUTORA_PERFIL.actualizado}T00:00:00-05:00`,
          // La persona completa dentro de mainEntity (Search Console no
          // aceptaba la sola referencia @id).
          mainEntity: {
            '@type': 'Person',
            '@id': `${URL_AUTORA}#person`,
            name: AUTORA_PERFIL.nombre,
            alternateName: AUTORA_PERFIL.nombreCorto,
            jobTitle: AUTORA_PERFIL.profesion,
            url: URL_AUTORA,
            image: 'https://edvanta.co/img/karla-real.jpg',
            sameAs: [AUTORA_PERFIL.linkedin],
            alumniOf: { '@type': 'CollegeOrUniversity', name: AUTORA_PERFIL.universidad },
            worksFor: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co/' },
            knowsAbout: AUTORA_PERFIL.areas,
          },
          isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: 'https://edvanta.co/' },
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co/' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Sobre Edvanta', item: 'https://edvanta.co/sobre-edvanta' },
            { '@type': 'ListItem', position: 3, name: AUTORA_PERFIL.nombre, item: URL_AUTORA },
          ],
        },
      ],
    },
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeImagen
          forma="retrato"
          imagen="/img/karla-real.jpg"
          ancho={800}
          alto={1000}
          alt="Retrato profesional de Karla Melissa Hernández Salcedo"
          icono={PenLine}
          etiqueta="Autora y revisora clínica"
          titulo={<>Karla Melissa <em>Hernández Salcedo</em></>}
          talla="md"
          lead={AUTORA_PERFIL.resumen}
          puntos={[
            { icono: GraduationCap, texto: AUTORA_PERFIL.universidad },
            { icono: MapPin, texto: AUTORA_PERFIL.ciudad },
          ]}
          acciones={(
            <>
              <Boton to="/contacto">Contacto profesional</Boton>
              <Boton href={AUTORA_PERFIL.linkedin} externo tono="s">LinkedIn</Boton>
            </>
          )}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Sobre Edvanta', to: '/sobre-edvanta' }, { label: AUTORA_PERFIL.nombreCorto }]}
        />

        <section className="s2">
          <div className="wrap cat-dosrec">
            <div>
              <div className="s2h"><h2>Qué hace en Edvanta</h2></div>
              {AUTORA_PERFIL.bio.map((p) => <p key={p} className="cat-parrafo">{p}</p>)}
              <p className="in-nota in-nota--lila"><strong>Declaración de conflicto de interés.</strong> {AUTORA_PERFIL.conflicto}</p>
            </div>
            <div>
              <h2 className="cat-h3">Áreas de trabajo</h2>
              <Puntos items={AUTORA_PERFIL.areas} />
            </div>
          </div>
        </section>

        <section className="s2 te">
          <div className="wrap cat-dosrec">
            <div className="s2h">
              <h2>Con qué criterios revisa</h2>
              <Boton to="/politica-de-revision-clinica" tono="s">Cómo se revisa</Boton>
            </div>
            <Puntos items={AUTORA_PERFIL.criterios} />
          </div>
        </section>

        <section className="s2 dr7 cat-enl cat-pubs">
          <div className="wrap">
            <div className="s2h">
              <h2>Contenido firmado por Karla</h2>
              <p>Una selección de artículos y recursos. Las páginas de salud se indexan solo después de la revisión clínica.</p>
              <Boton to="/articulos" tono="s">Ver todos los artículos</Boton>
            </div>
            <ul>
              {publicacionesDeKarla.map((a) => (
                <li key={a.slug}>
                  <Link to={`/articulos/${a.slug}`}>
                    <div>
                      <small>{a.category}</small>
                      <h3>{a.title}</h3>
                    </div>
                    <Flecha />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s2 dr7 cat-enl">
          <div className="wrap">
            <div className="s2h">
              <h2>Cómo se produce y se revisa el contenido</h2>
              <p>La autoría y la revisión no son un sello decorativo: tienen criterios, fuentes y fecha.</p>
            </div>
            <ul>
              {PAGINAS_EEAT.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`}>
                    <span className="ci"><BookOpen className="i" aria-hidden="true" /></span>
                    <b>{p.h1}</b>
                    <em>{p.lead}</em>
                    <Flecha />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="in-nota in-nota--lila cat-nota-ancha">
              <strong>Educación, no atención clínica individual.</strong>{' '}
              La información de Edvanta ayuda a entender y a preparar una consulta. No reemplaza el diagnóstico, el tratamiento ni el seguimiento de tu equipo de salud.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
