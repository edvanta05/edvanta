/**
 * El HTML de /publicaciones y /publicaciones/:slug: los trabajos que un
 * equipo del aula escribió, revisó y publicó. Los buscadores leen aquí el
 * texto completo, quién lo firma, quién lo revisó, la fecha y las fuentes;
 * la aplicación (src/pages/Publicaciones.jsx) muestra lo mismo.
 */
const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** «22 de diciembre de 2026», con la fecha de Colombia (UTC−5, sin cambio de hora). */
export function fechaEnColombia(valor) {
  const f = new Date(new Date(valor).getTime() - 5 * 3600 * 1000);
  return `${f.getUTCDate()} de ${MESES[f.getUTCMonth()]} de ${f.getUTCFullYear()}`;
}

export const META_PUBLICACIONES = {
  titulo: 'Publicaciones de la comunidad farmacéutica | Edvanta',
  descripcion: 'Revisiones, casos y guías escritos en equipo por profesionales y estudiantes de farmacia en Edvanta, con revisión de pares, revisión clínica y fuentes.',
};

/** Recorta por palabra completa. */
export function recortar(texto, largo) {
  const t = String(texto || '').replace(/\s+/g, ' ').trim();
  if (t.length <= largo) return t;
  return `${t.slice(0, largo).replace(/[\s,;:.]+\S*$/, '')}…`;
}

export const tituloDePublicacion = (p) => (p.titulo.length <= 50 ? `${p.titulo} | Edvanta` : p.titulo);
export const descripcionDePublicacion = (p) => recortar(p.objetivo || p.secciones?.[0]?.texto || p.titulo, 155);

const parrafos = (texto) => String(texto || '').split(/\n{2,}/).map((t) => t.trim()).filter(Boolean)
  .map((t) => `<p>${esc(t).replaceAll('\n', '<br>')}</p>`).join('');

export function cuerpoDePublicacion(p, { fecha = fechaEnColombia(p.publicadoEl) } = {}) {
  const nombres = (lista) => lista.map(esc).join(', ');
  const autores = p.autores.map((a) => (a.orcid
    ? `${esc(a.nombre)} (<a href="https://orcid.org/${esc(a.orcid)}" rel="noopener">ORCID</a>)`
    : esc(a.nombre))).join(', ');
  return `<main><article><nav><a href="/">Inicio</a> › <a href="/publicaciones">Publicaciones</a></nav>${[
    `<p>${esc(p.tipo)}</p>`,
    `<h1>${esc(p.titulo)}</h1>`,
    p.objetivo ? `<p>${esc(p.objetivo)}</p>` : '',
    autores ? `<p>Autores: ${autores}</p>` : '',
    `<p>Publicado el ${fecha}</p>`,
    p.pares.length ? `<p>Revisión de pares: ${nombres(p.pares)}</p>` : '',
    p.revisionClinica.length ? `<p>Revisión clínica: ${nombres(p.revisionClinica)}</p>` : '',
    ...p.secciones.map((s) => `<section><h2>${esc(s.titulo)}</h2>${parrafos(s.texto)}</section>`),
    p.fuentes.length
      ? `<section><h2>Fuentes</h2><ol>${p.fuentes.map((f) => `<li>${esc(f.titulo)}. <a href="https://doi.org/${esc(encodeURI(f.doi))}" rel="noopener">doi:${esc(f.doi)}</a></li>`).join('')}</ol></section>`
      : '',
    p.agradecimientos.length ? `<section><h2>Agradecimientos</h2><p>${nombres(p.agradecimientos)}</p></section>` : '',
    p.usoIa ? `<section><h2>Uso de inteligencia artificial</h2>${parrafos(p.usoIa)}</section>` : '',
    '<p>Contenido educativo. No reemplaza la valoración de un profesional de la salud.</p>',
  ].filter(Boolean).join('')}</article></main>`;
}

export function datosDePublicacion(p, { sitio, canonical }) {
  const persona = (nombre) => ({ '@type': 'Person', name: nombre });
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: recortar(p.titulo, 110),
      description: descripcionDePublicacion(p),
      image: [`${sitio}${p.imagen}`],
      datePublished: new Date(p.publicadoEl).toISOString(),
      inLanguage: 'es-CO',
      mainEntityOfPage: canonical,
      author: p.autores.map((a) => ({ ...persona(a.nombre), ...(a.orcid ? { sameAs: `https://orcid.org/${a.orcid}` } : {}) })),
      publisher: { '@type': 'Organization', name: 'Edvanta', url: `${sitio}/`, logo: { '@type': 'ImageObject', url: `${sitio}/img/logo-edvanta.png` } },
      citation: p.fuentes.map((f) => ({ '@type': 'CreativeWork', name: f.titulo, url: `https://doi.org/${encodeURI(f.doi)}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${sitio}/` },
        { '@type': 'ListItem', position: 2, name: 'Publicaciones', item: `${sitio}/publicaciones` },
        { '@type': 'ListItem', position: 3, name: p.titulo, item: canonical },
      ],
    },
  ];
}

export function cuerpoDePublicaciones(items) {
  return `<main><nav><a href="/">Inicio</a> › Publicaciones</nav><h1>Publicaciones de la comunidad</h1><p>Revisiones, casos y guías que equipos de Edvanta escriben, revisan y publican juntos.</p>${
    items.length
      ? `<ul>${items.map((p) => `<li><h2><a href="/publicaciones/${esc(p.slug)}">${esc(p.titulo)}</a></h2><p>${esc(p.objetivo)}</p><p>${esc(p.tipo)}, ${fechaEnColombia(p.publicadoEl)}</p></li>`).join('')}</ul>`
      : '<p>Los equipos están trabajando en los primeros proyectos.</p>'
  }<p><a href="/cursos">Ver los cursos</a></p></main>`;
}
