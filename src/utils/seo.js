import { miniatura } from '../../api/lib/miniaturas.js';
import { recortarDescripcion, tituloCorto } from '../../api/lib/meta-seo.js';

export function setMeta(attr, key, content) {
  let element = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function setCanonical(href) {
  // Sin dirección, la página no se declara canónica de nada: es lo que
  // corresponde a una dirección que no existe, para que no se presente
  // como copia indexable de la plantilla.
  if (!href) {
    document.head.querySelector('link[rel="canonical"]')?.remove();
    return;
  }
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function setJsonLd(id, data) {
  // La página estática ya trae su JSON-LD para los buscadores. Al montar
  // React se reemplaza por el de la aplicación para no publicar dos veces
  // el mismo Article/FAQPage.
  document.head.querySelectorAll('script[data-prerender]').forEach((s) => s.remove());
  let element = document.head.querySelector(`script[data-jsonld="${id}"]`);
  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.setAttribute('data-jsonld', id);
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);

  return () => {
    element.remove();
  };
}

// Título, descripción, imagen y canónica que se publicaron desde Studio, por
// dirección (src/lib/contenidoStudio.js). Mandan sobre los de la página; en
// robots solo pueden cerrar una página, nunca abrir una que el código cierra.
const publicados = new Map();
const rutaDe = (u) => String(u || '').replace(/^https?:\/\/[^/]+/, '').replace(/(.)\/+$/, '$1');
export function definirSeoPublicado(ruta, seo) { publicados.set(rutaDe(ruta), seo || {}); }

/**
 * Último filtro antes de escribir el <head> (23-dic-2026): ningún título
 * pasa de 60 caracteres ni ninguna descripción de 155, venga de donde venga.
 * El HTML del servidor aplica el mismo recorte, así los dos coinciden.
 */
export function updatePageSeo({ title, description, canonical, image, imageAlt, type = 'website', keywords, jsonLd, jsonLdId = 'page', robots = 'index,follow' }) {
  const deStudio = canonical ? publicados.get(rutaDe(canonical)) : null;
  if (deStudio) {
    title = deStudio.titulo || title;
    description = deStudio.descripcion || description;
    if (deStudio.imagen) image = /^https?:/.test(deStudio.imagen) ? deStudio.imagen : `https://edvanta.co${deStudio.imagen}`;
    if (deStudio.canonica) canonical = deStudio.canonica.startsWith('/') ? `https://edvanta.co${deStudio.canonica}` : deStudio.canonica;
    if (deStudio.indexar === false) robots = 'noindex,follow';
  }
  title = tituloCorto(title);
  description = recortarDescripcion(description);
  document.title = title;
  setMeta('name', 'description', description);
  setMeta('name', 'robots', robots);
  if (keywords?.length) {
    setMeta('name', 'keywords', Array.isArray(keywords) ? keywords.join(', ') : keywords);
  } else {
    document.head.querySelector('meta[name="keywords"]')?.remove();
  }
  setCanonical(canonical);
  // El formulario de acceso puede abrirse al visitar una clase compartida.
  // Conserva la vista previa del aula durante ese primer acceso.
  const claseInicial = document.head.querySelector('meta[name="edvanta:aula"]');
  if (claseInicial && (location.pathname.startsWith('/aula/') || /crea tu perfil profesional/i.test(title))) {
    return jsonLd ? setJsonLd(jsonLdId, jsonLd) : undefined;
  }
  claseInicial?.remove();
  if (!deStudio?.imagen) {
    image = miniatura(canonical || location.pathname, title);
    imageAlt = '';
  }
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:type', type);
  setMeta('property', 'og:url', canonical);
  if (image) {
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);
    if (imageAlt) {
      setMeta('property', 'og:image:alt', imageAlt);
      setMeta('name', 'twitter:image:alt', imageAlt);
    } else {
      document.head.querySelectorAll('meta[property="og:image:alt"], meta[name="twitter:image:alt"]').forEach((el) => el.remove());
    }
  } else {
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    document.head.querySelectorAll('meta[property="og:image:alt"], meta[name="twitter:image:alt"]').forEach((el) => el.remove());
  }
  return jsonLd ? setJsonLd(jsonLdId, jsonLd) : undefined;
}
