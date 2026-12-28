/**
 * Convierte un documento de Word (.docx) en bloques de una clase
 * (CONTRATO.md, puntos 3 y 6 bis).
 *
 * No depende del editor montado: el estudio la usa para «Subir clases desde
 * Word» con varios archivos a la vez, y el editor para «Importar Word».
 *
 *   const { titulo, subtitulo, bloques, avisos, archivos } = await wordABloques(file, { onProgreso });
 *
 * - Título de la clase: el texto con estilo «Título» del documento o, si no
 *   tiene, el título con que empieza; si tampoco, el nombre del archivo.
 * - «Título 1» → encabezado de sección (h2), «Título 2» → subsección (h3),
 *   «Título 3» en adelante → título pequeño dentro del texto (h4).
 * - Párrafos, listas, tablas (con celdas combinadas), negrita, cursiva,
 *   subrayado, tachado, resaltado, subíndice, superíndice, citas, enlaces
 *   y notas al pie → bloques `texto` con el HTML del punto 3.2.
 * - Cada imagen se sube sola (propósito `contenido`) y queda como bloque
 *   `imagen`, en el lugar donde estaba. Su texto alternativo es el que
 *   tenía en Word; si no tenía, queda pendiente (aviso).
 *
 * Los bloques salen sin `id` (son nuevos), listos para
 * guardarContenido(lessonId, { revision, documento: null, bloques }).
 */
import { BLOCK_ACCEPT } from '../../aula/blocks/meta';
import { uploadFile } from '../api';
import { documentoABloques, nodosDesdeHtml } from './conversion';
import { esquemaDeClase } from './esquema';

const MIME_A_EXTENSION = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
};

const SUBIDAS_A_LA_VEZ = 3;
const TITULO_MAX = 160; // títulos de clase: 160 caracteres (CONTRATO.md, 4.3)
const MARCA = 'edvanta-word-imagen:';

// Estilos de Word (los nombres internos son en inglés aunque Word esté en
// español: «Título 1» es «heading 1»). Mammoth compara sin mayúsculas.
export const MAPA_DE_ESTILOS = [
  "p[style-name='Title'] => h1.titulo:fresh",
  "p[style-name='Subtitle'] => p.subtitulo:fresh",
  "p.Heading1 => h2:fresh",
  "p[style-name='heading 1'] => h2:fresh",
  "p.Heading2 => h3:fresh",
  "p[style-name='heading 2'] => h3:fresh",
  "p.Heading3 => h4:fresh",
  "p[style-name='heading 3'] => h4:fresh",
  "p.Heading4 => h4:fresh",
  "p[style-name='heading 4'] => h4:fresh",
  "p.Heading5 => h4:fresh",
  "p[style-name='heading 5'] => h4:fresh",
  "p.Heading6 => h4:fresh",
  "p[style-name='heading 6'] => h4:fresh",
  "p[style-name='Quote'] => blockquote > p:fresh",
  "p[style-name='Intense Quote'] => blockquote > p:fresh",
  "p[style-name='Cita'] => blockquote > p:fresh",
  "p[style-name='Cita destacada'] => blockquote > p:fresh",
  'u => u',
  'strike => s',
  'highlight => mark',
];

/** «clase_03-la-tiroides.docx» → «clase 03 la tiroides». */
export function tituloDeArchivo(nombre) {
  const base = String(nombre || '').replace(/\.[a-z0-9]{1,5}$/i, '').replace(/_+/g, ' ').replace(/(\S)-(?=\S)/g, '$1 ');
  const limpio = base.replace(/\s+/g, ' ').replace(/^[\s-]+|[\s-]+$/g, '').trim();
  return (limpio || 'Clase sin título').slice(0, TITULO_MAX);
}

const textoDe = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();

async function leerBytes(file) {
  if (typeof file?.arrayBuffer === 'function') return file.arrayBuffer();
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result);
    lector.onerror = () => reject(lector.error);
    lector.readAsArrayBuffer(file);
  });
}

async function cargarMammoth() {
  const mod = await import('mammoth');
  return mod.default || mod;
}

/** Sube con un máximo de N a la vez; nunca rechaza (cada resultado dice si falló). */
async function subirTodas(tareas, subir, alAvanzar) {
  const resultados = new Array(tareas.length);
  let siguiente = 0;
  let hechas = 0;
  const trabajador = async () => {
    while (siguiente < tareas.length) {
      const i = siguiente;
      siguiente += 1;
      try {
        resultados[i] = { ok: true, archivo: await subir(tareas[i].archivo) };
      } catch (err) {
        resultados[i] = { ok: false, error: err?.message || 'No se pudo subir.' };
      }
      hechas += 1;
      alAvanzar(hechas);
    }
  };
  await Promise.all(Array.from({ length: Math.min(SUBIDAS_A_LA_VEZ, tareas.length) }, trabajador));
  return resultados;
}

const subirPorDefecto = (archivo) => uploadFile(archivo, {
  purpose: 'contenido',
  context: { accept: BLOCK_ACCEPT.imagen },
});

/**
 * Ordena el HTML de mammoth antes de pasarlo al esquema:
 * saca el título, la entradilla, los enlaces internos y las marcas de
 * notas al pie, y deja las imágenes fuera de párrafos, listas y tablas.
 */
function prepararHtml(html, { nombreArchivo }) {
  const plantilla = document.createElement('template');
  plantilla.innerHTML = html;
  const raiz = plantilla.content;
  const avisos = [];

  // Título: estilo «Título» del documento, o el título con que empieza.
  let titulo = '';
  let subtitulo = '';
  const conEstilo = raiz.querySelector('h1.titulo');
  const primero = [...raiz.children].find((el) => textoDe(el) || el.querySelector('img'));
  const deTitulo = conEstilo || (primero && /^H[1-4]$/.test(primero.tagName) && !primero.querySelector('img') ? primero : null);
  if (deTitulo) {
    titulo = textoDe(deTitulo).slice(0, TITULO_MAX);
    const despues = deTitulo.nextElementSibling;
    if (despues?.matches('p.subtitulo')) {
      subtitulo = textoDe(despues).slice(0, 300);
      despues.remove();
    }
    deTitulo.remove();
  }
  if (!titulo) titulo = tituloDeArchivo(nombreArchivo);
  // Otros textos con estilo «Título» o «Subtítulo» quedan como sección o párrafo.
  raiz.querySelectorAll('h1').forEach((h) => {
    const h2 = document.createElement('h2');
    h2.append(...h.childNodes);
    h.replaceWith(h2);
  });
  raiz.querySelectorAll('[class]').forEach((el) => el.removeAttribute('class'));

  // Enlaces internos (índice, marcadores, notas al pie): quedan como texto.
  raiz.querySelectorAll('a[href^="#"], a:not([href])').forEach((a) => {
    if (textoDe(a) === '↑') { a.remove(); return; }
    a.replaceWith(...a.childNodes);
  });
  // Las notas al pie de mammoth son una lista al final: les damos un título.
  const notas = raiz.querySelector('ol > li[id^="footnote-"], ol > li[id^="endnote-"]')?.parentElement;
  if (notas && notas.parentNode === raiz) {
    const h = document.createElement('h3');
    h.textContent = 'Notas';
    notas.before(h);
  }

  // Imágenes: cada una pasa a ser un bloque en el primer nivel.
  let movidas = 0;
  for (const img of [...raiz.querySelectorAll('img')]) {
    let arriba = img;
    while (arriba.parentNode && arriba.parentNode !== raiz) arriba = arriba.parentNode;
    const marcador = document.createElement('div');
    marcador.setAttribute('data-imagen-word', img.getAttribute('src') || '');
    marcador.setAttribute('data-alt', img.getAttribute('alt') || '');
    if (arriba === img) {
      img.replaceWith(marcador);
      continue;
    }
    const contenedor = arriba;
    if (/^(P|H[1-6])$/.test(contenedor.tagName)) {
      // Texto, imagen, texto: el párrafo se parte en dos y la imagen queda en medio.
      const rango = document.createRange();
      rango.setStartAfter(img);
      rango.setEndAfter(contenedor.lastChild);
      const despues = contenedor.cloneNode(false);
      despues.append(rango.extractContents());
      img.remove();
      contenedor.after(marcador);
      if (textoDe(despues) || despues.querySelector('img')) marcador.after(despues);
      if (!textoDe(contenedor) && !contenedor.querySelector('img')) contenedor.remove();
    } else {
      // Dentro de una tabla o lista: la imagen queda justo después.
      img.remove();
      contenedor.after(marcador);
      movidas += 1;
    }
  }
  if (movidas) {
    avisos.push(movidas === 1
      ? 'Una imagen estaba dentro de una tabla o lista: quedó justo después de ella.'
      : `${movidas} imágenes estaban dentro de tablas o listas: quedaron justo después de cada una.`);
  }

  return { raiz, titulo, subtitulo, avisos };
}

/**
 * Convierte un .docx en bloques de clase.
 *
 * @param {File|Blob} file Documento de Word (.docx).
 * @param {object} [opciones]
 * @param {(p: { fase: 'leyendo'|'convirtiendo'|'subiendo'|'listo', hechas?: number, total?: number, progreso: number }) => void} [opciones.onProgreso]
 * @param {(archivo: File) => Promise<{ id: number, name?: string }>} [opciones.subir] Cómo subir cada imagen (por defecto uploadFile con propósito `contenido`).
 * @returns {Promise<{ titulo: string, subtitulo: string, bloques: object[], avisos: string[], archivos: object[] }>}
 */
export async function wordABloques(file, { onProgreso, subir = subirPorDefecto } = {}) {
  const avisar = (p) => { try { onProgreso?.(p); } catch { /* el progreso nunca rompe la conversión */ } };
  const nombre = file?.name || 'documento.docx';
  if (!/\.docx$/i.test(nombre) && file?.type !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const error = new Error(/\.doc$/i.test(nombre)
      ? 'Ese archivo es de Word antiguo (.doc). Ábrelo en Word y guárdalo como .docx.'
      : 'Elige un documento de Word (.docx).');
    error.code = 'no_es_docx';
    throw error;
  }

  avisar({ fase: 'leyendo', progreso: 0 });
  const bytes = await leerBytes(file);
  const mammoth = await cargarMammoth();

  // Las imágenes se reúnen primero y se suben después, varias a la vez.
  const imagenes = [];
  let descartadas = 0;
  const base = tituloDeArchivo(nombre).replace(/[^\p{L}\p{N} -]+/gu, '').replace(/\s+/g, '-').toLowerCase().slice(0, 60) || 'clase';
  const convertImage = mammoth.images.imgElement(async (imagen) => {
    const extension = MIME_A_EXTENSION[String(imagen.contentType || '').toLowerCase()];
    if (!extension) {
      descartadas += 1;
      return { src: '' };
    }
    const datos = await imagen.readAsArrayBuffer();
    const n = imagenes.length + 1;
    const archivo = new File([datos], `${base}-imagen-${n}.${extension}`, { type: imagen.contentType });
    imagenes.push({ archivo, alt: String(imagen.altText || '').trim() });
    return { src: `${MARCA}${n - 1}` };
  });

  avisar({ fase: 'convirtiendo', progreso: 0.1 });
  let resultado;
  try {
    // `arrayBuffer` lo lee mammoth en el navegador; `buffer`, en Node (pruebas).
    resultado = await mammoth.convertToHtml(
      { arrayBuffer: bytes, buffer: bytes },
      { styleMap: MAPA_DE_ESTILOS, convertImage, ignoreEmptyParagraphs: true },
    );
  } catch (err) {
    const error = new Error('No se pudo leer el documento. Revisa que sea un .docx de Word que se abra bien y vuelve a intentarlo.');
    error.code = 'docx_ilegible';
    error.cause = err;
    throw error;
  }

  const { raiz, titulo, subtitulo, avisos } = prepararHtml(resultado.value || '', { nombreArchivo: nombre });
  if (descartadas) {
    avisos.push(descartadas === 1
      ? 'Una imagen tiene un formato que el navegador no muestra (por ejemplo EMF o TIFF): no se importó. Guárdala como PNG o JPG y agrégala.'
      : `${descartadas} imágenes tienen un formato que el navegador no muestra (por ejemplo EMF o TIFF): no se importaron. Guárdalas como PNG o JPG y agrégalas.`);
  }

  // Subidas.
  const total = imagenes.length;
  avisar({ fase: 'subiendo', hechas: 0, total, progreso: 0.2 });
  const subidas = total
    ? await subirTodas(imagenes, subir, (hechas) => avisar({ fase: 'subiendo', hechas, total, progreso: 0.2 + 0.75 * (hechas / total) }))
    : [];
  const fallidas = subidas.filter((s) => !s.ok).length;
  if (fallidas) {
    avisos.push(fallidas === 1
      ? 'Una imagen no se pudo subir: agrégala en el editor.'
      : `${fallidas} imágenes no se pudieron subir: agrégalas en el editor.`);
  }

  // Documento: tramos de texto por el esquema del editor (así el HTML queda
  // exactamente en el formato 3.2) e imágenes como nodos de bloque.
  const schema = esquemaDeClase();
  const nodos = [];
  let tramo = '';
  const cerrarTramo = () => {
    if (tramo.trim()) nodos.push(...nodosDesdeHtml(tramo, schema));
    tramo = '';
  };
  let sinAlt = 0;
  for (const el of [...raiz.childNodes]) {
    if (el.nodeType === 1 && el.hasAttribute('data-imagen-word')) {
      cerrarTramo();
      const marca = el.getAttribute('data-imagen-word');
      if (!marca.startsWith(MARCA)) continue;
      const indice = Number(marca.slice(MARCA.length));
      const subida = subidas[indice];
      if (!subida?.ok) continue;
      const alt = (el.getAttribute('data-alt') || imagenes[indice]?.alt || '').slice(0, 300);
      if (!alt) sinAlt += 1;
      nodos.push({
        type: 'imagenDeClase',
        attrs: { datos: { fileId: subida.archivo.id, alt, decorative: false, caption: '', size: 'normal' } },
      });
    } else if (el.nodeType === 1) {
      tramo += el.outerHTML;
    } else if (el.nodeType === 3 && el.textContent.trim()) {
      tramo += `<p>${el.textContent.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</p>`;
    }
  }
  cerrarTramo();
  if (sinAlt) {
    avisos.push(sinAlt === 1
      ? 'Una imagen no tiene texto alternativo: descríbela en el editor o márcala como decorativa.'
      : `${sinAlt} imágenes no tienen texto alternativo: descríbelas en el editor o márcalas como decorativas.`);
  }

  const documento = { type: 'doc', content: nodos.length ? nodos : [{ type: 'paragraph' }] };
  const { bloques } = documentoABloques(documento, { schema });
  if (!bloques.length) avisos.push('El documento no tiene texto ni imágenes que se puedan importar.');

  const archivos = subidas.flatMap((s, i) => (s.ok ? [{
    id: s.archivo.id,
    name: s.archivo.name ?? imagenes[i].archivo.name,
    size: s.archivo.size ?? imagenes[i].archivo.size,
    extension: s.archivo.extension ?? imagenes[i].archivo.name.split('.').pop(),
    mime: s.archivo.mime ?? imagenes[i].archivo.type,
  }] : []));

  avisar({ fase: 'listo', hechas: total, total, progreso: 1 });
  return { titulo, subtitulo, bloques, avisos, archivos };
}
