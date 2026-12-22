import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, HeroeFoto } from '../../components/edvanta/instituciones';
import { EnDosTonos, HeroeImagen, HeroeTexto, MenuDocumentos } from '../../components/edvanta/piezasCatalogo';
import { AUTORA_PERFIL, PAGINAS_EEAT } from '../../data/edvanta/eeat';
import { updatePageSeo } from '../../utils/seo';

const URL_AUTORA = 'https://edvanta.co/autores/karla-hernandez';

// Una foto por documento. El equipo editorial lleva la de Karla, que es
// quien lo dirige: ahí no van fotos de modelos.
const FOTOS = {
  'politica-editorial': { foto: 'articulos', alt: 'Una profesional de la salud lee una revista junto a la ventana' },
  'politica-de-revision-clinica': { foto: 'casos-clinicos', fondo: 'm', alt: 'Dos médicos discuten un caso clínico con una tableta' },
  fuentes: { foto: 'vademecum', alt: 'Química farmacéutica consulta un libro de farmacología' },
  metodologia: { foto: 'guias', alt: 'Una química farmacéutica revisa documentos en su escritorio, junto a una ventana' },
};

const fechaLarga = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

export default function PaginaEditorial({ slug }) {
  const pagina = PAGINAS_EEAT.find((p) => p.slug === slug);

  useEffect(() => {
    if (!pagina) return;
    const canonical = `https://edvanta.co/${pagina.slug}`;
    updatePageSeo({
      title: pagina.title,
      description: pagina.description,
      canonical,
      type: 'article',
      robots: 'index,follow',
      jsonLdId: `eeat-${pagina.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': canonical,
            url: canonical,
            name: pagina.h1,
            description: pagina.description,
            inLanguage: 'es-CO',
            dateModified: pagina.actualizado,
            isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: 'https://edvanta.co/' },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co/' },
            ...(pagina.slug === 'politica-de-revision-clinica'
              ? {
                  reviewedBy: {
                    '@type': 'Person',
                    name: AUTORA_PERFIL.nombre,
                    url: URL_AUTORA,
                    sameAs: AUTORA_PERFIL.linkedin,
                  },
                }
              : {}),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
              { '@type': 'ListItem', position: 2, name: 'Transparencia', item: 'https://edvanta.co/politica-editorial' },
              { '@type': 'ListItem', position: 3, name: pagina.h1, item: canonical },
            ],
          },
        ],
      },
    });
  }, [pagina]);

  if (!pagina) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="pg">
          <HeroeTexto titulo="No encontramos esta página" lead="Puede que la dirección haya cambiado." acciones={<Boton to="/">Volver al inicio</Boton>} />
        </main>
        <SiteFooter />
      </div>
    );
  }

  const heroe = {
    icono: ShieldCheck,
    etiqueta: pagina.eyebrow,
    titulo: <EnDosTonos>{pagina.h1}</EnDosTonos>,
    talla: 'md',
    lead: pagina.lead,
    migas: [{ label: 'Inicio', to: '/' }, { label: 'Transparencia', to: '/politica-editorial' }, { label: pagina.h1 }],
  };
  const foto = FOTOS[pagina.slug];

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          {foto
            ? <HeroeFoto {...heroe} {...foto} angosto carpeta="/img/recursos" />
            : <HeroeImagen {...heroe} forma="retrato" imagen="/img/karla-real.jpg" alt={`Retrato de ${AUTORA_PERFIL.nombre}`} ancho={800} alto={1000} />}
        </div>
        <div className="in-sec">
          <div className="in-wrap cat-doc">
            <article className="cat-prosa">
              <p className="cat-fecha">Última actualización: <time dateTime={pagina.actualizado}>{fechaLarga(pagina.actualizado)}</time></p>
              {pagina.secciones.map((s) => (
                <section key={s.h}>
                  <h2>{s.h}</h2>
                  <p>{s.p}</p>
                  {s.lista && <ul>{s.lista.map((item) => <li key={item}>{item}</li>)}</ul>}
                </section>
              ))}
              <p className="in-nota in-nota--lila">
                <strong>Educación, no atención clínica individual.</strong>{' '}
                Este contenido es educativo y no reemplaza la consulta, el diagnóstico ni el tratamiento de un profesional de salud.
              </p>
            </article>
            <aside>
              <MenuDocumentos titulo="Transparencia" items={PAGINAS_EEAT.map((p) => ({ to: `/${p.slug}`, label: p.h1 }))} actual={`/${pagina.slug}`} />
              <div className="cat-lado">
                <h2>Autora y revisora</h2>
                <p><Link to="/autores/karla-hernandez" className="in-enl">{AUTORA_PERFIL.nombre}</Link>. {AUTORA_PERFIL.profesion}, {AUTORA_PERFIL.universidad}.</p>
              </div>
              <div className="cat-lado">
                <h2>Correcciones</h2>
                <p>Si encuentras un error, envíanos la URL, la afirmación y la fuente que la contradice. <Link to="/contacto" className="in-enl">Escribir a Edvanta</Link></p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
