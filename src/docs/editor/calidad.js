/**
 * Revisión de calidad de una clase: lo que conviene corregir antes de
 * enviarla (accesibilidad, estructura, vínculos y referencias).
 *
 * Trabaja sobre el documento de ProseMirror; no depende del editor montado.
 * Cada hallazgo trae la `clave` del bloque para ir a él.
 */
import { contarPalabras } from './conversion';
import { TIPO_POR_NODO } from './esquema/nodos';

export const PALABRAS_POR_MINUTO = 200;

const VINCULO_VAGO = /^(aqu[ií]|ac[aá]|clic|click|haz clic( aqu[ií])?|da clic( aqu[ií])?|presiona aqu[ií]|link|enlace|ver m[aá]s|m[aá]s|leer m[aá]s)$/i;
const REFERENCIAS = /referencias|bibliograf[ií]a|fuentes|lecturas recomendadas|para saber m[aá]s/i;

const vacioDe = (tipo, d = {}) => {
  switch (tipo) {
    case 'imagen': case 'infografia': case 'audio': case 'pdf': return !d.fileId;
    case 'video': case 'presentacion': return d.source === 'archivo' ? !d.fileId : !String(d.url || '').trim();
    case 'galeria': case 'archivos': return !(d.items || []).length;
    case 'enlace': case 'embed': return !String(d.url || '').trim();
    case 'html': return !String(d.html || '').trim();
    default: return false;
  }
};

const ETIQUETA = {
  imagen: 'Imagen', galeria: 'Galería', video: 'Video', audio: 'Audio', pdf: 'PDF', presentacion: 'Presentación',
  archivos: 'Archivos', infografia: 'Infografía', enlace: 'Tarjeta de enlace', html: 'HTML propio', embed: 'Inserción',
};

/**
 * @param {import('@tiptap/pm/model').Node} doc
 * @param {{ titulo?: string, subtitulo?: string }} [clase]
 */
export function analizarCalidad(doc, { titulo = '', subtitulo = '' } = {}) {
  const items = [];
  const agregar = (nivel, id, texto, detalle, clave = null) => items.push({ nivel, id, texto, detalle, clave });

  let palabras = 0;
  let imagenes = 0;
  let sinAlt = 0;
  let medios = 0;
  let vinculos = 0;
  const titulos = [];
  let conReferencias = false;
  let anteriorEraTitulo = null;

  doc.forEach((nodo) => {
    const clave = nodo.attrs?.clave || null;
    const nombre = nodo.type.name;
    const tipo = TIPO_POR_NODO[nombre];

    if (nombre === 'heading') {
      const texto = nodo.textContent.trim();
      titulos.push({ nivel: nodo.attrs.level, texto, clave });
      if (!texto) agregar('error', `titulo-vacio-${clave}`, 'Hay un título vacío', 'Escríbelo o conviértelo en texto normal.', clave);
      if (REFERENCIAS.test(texto)) conReferencias = true;
      if (anteriorEraTitulo && texto) {
        agregar('aviso', `titulos-seguidos-${clave}`, 'Dos títulos seguidos sin texto en medio', `«${anteriorEraTitulo}» no tiene contenido propio antes de «${texto}».`, clave);
      }
      anteriorEraTitulo = texto || null;
      palabras += contarPalabras(texto);
      return;
    }
    anteriorEraTitulo = null;

    if (tipo) {
      const d = nodo.attrs.datos || {};
      medios += 1;
      if (vacioDe(tipo, d)) {
        agregar('error', `vacio-${clave}`, `${ETIQUETA[tipo] || 'Bloque'} sin configurar`, 'Agrega el archivo o el enlace, o quita el bloque.', clave);
        return;
      }
      if (tipo === 'imagen' || tipo === 'infografia') {
        imagenes += 1;
        if (!d.decorative && !String(d.alt || '').trim()) {
          sinAlt += 1;
          agregar('error', `alt-${clave}`, `${ETIQUETA[tipo]} sin texto alternativo`, 'Describe qué muestra para quien usa lector de pantalla, o márcala como decorativa.', clave);
        } else if (String(d.alt || '').length > 250) {
          agregar('aviso', `alt-largo-${clave}`, 'Texto alternativo muy largo', 'Resúmelo en una o dos frases; el detalle va en la leyenda o en la descripción larga.', clave);
        } else if (/\.(png|jpe?g|webp|gif)$/i.test(d.alt || '') || /^(imagen|foto|image)\s*\d*$/i.test(String(d.alt || '').trim())) {
          agregar('aviso', `alt-generico-${clave}`, 'Texto alternativo genérico', `«${d.alt}» no describe la imagen.`, clave);
        }
        if (tipo === 'infografia' && !String(d.longDescriptionHtml || '').replace(/<[^>]+>/g, '').trim()) {
          agregar('aviso', `infografia-desc-${clave}`, 'Infografía sin descripción completa', 'Escribe lo que dice la infografía para quien no la puede ver.', clave);
        }
        palabras += contarPalabras(d.caption || '');
      }
      if (tipo === 'galeria') {
        const faltan = (d.items || []).filter((it) => !it.decorative && !String(it.alt || '').trim()).length;
        imagenes += (d.items || []).length;
        if (faltan) {
          sinAlt += faltan;
          agregar('error', `galeria-alt-${clave}`, `Galería: ${faltan} ${faltan === 1 ? 'imagen' : 'imágenes'} sin texto alternativo`, 'Describe cada imagen o márcala como decorativa.', clave);
        }
      }
      if ((tipo === 'video' || tipo === 'audio') && !String(d.transcriptHtml || '').replace(/<[^>]+>/g, '').trim()) {
        agregar('aviso', `transcripcion-${clave}`, `${ETIQUETA[tipo]} sin transcripción`, 'La transcripción ayuda a quien no puede escuchar y a quien repasa leyendo.', clave);
      }
      if ((tipo === 'embed' || tipo === 'html') && !String(d.title || '').trim()) {
        agregar('aviso', `titulo-insercion-${clave}`, `${ETIQUETA[tipo]} sin título`, 'El lector de pantalla lo anuncia por su título.', clave);
      }
      if (tipo === 'enlace' && /^http:\/\//i.test(d.url || '')) {
        agregar('aviso', `http-${clave}`, 'Tarjeta con un enlace no seguro (http)', 'Si la página existe con https://, usa esa dirección.', clave);
      }
      return;
    }

    if (nombre === 'bloqueConservado') {
      const b = nodo.attrs.bloque || {};
      if (b.type === 'experiencia' && (b.data?.referencias || []).some((r) => String(r?.cita || '').trim())) conReferencias = true;
      return;
    }

    // Texto: párrafos, listas, tablas, recuadros, citas…
    palabras += contarPalabras(nodo.textBetween(0, nodo.content.size, ' ', ' '));
    nodo.descendants((hijo) => {
      if (hijo.type.name === 'heading') {
        const texto = hijo.textContent.trim();
        titulos.push({ nivel: hijo.attrs.level, texto, clave });
        if (REFERENCIAS.test(texto)) conReferencias = true;
      }
      if (hijo.type.name === 'paragraph') {
        const n = contarPalabras(hijo.textContent);
        if (n > 160) agregar('consejo', `parrafo-largo-${clave}-${n}`, 'Párrafo muy largo', `Tiene ${n} palabras. En pantalla se lee mejor dividido en dos o tres.`, clave);
        // Un párrafo que solo dice «Referencias:» (en negrita, por ejemplo) también cuenta.
        if (/^\s*(referencias|bibliograf[ií]a|fuentes)\s*:?\s*$/i.test(hijo.textContent)) conReferencias = true;
      }
      if (hijo.isText) {
        const link = hijo.marks.find((m) => m.type.name === 'link');
        if (link) {
          vinculos += 1;
          const href = String(link.attrs.href || '');
          const texto = hijo.text.trim();
          if (!href || href === '#') agregar('error', `vinculo-vacio-${clave}-${vinculos}`, 'Vínculo sin dirección', `«${texto}» no lleva a ninguna parte.`, clave);
          else if (/^http:\/\//i.test(href)) agregar('aviso', `vinculo-http-${clave}-${vinculos}`, 'Vínculo no seguro (http)', `«${texto}» → ${href}`, clave);
          if (VINCULO_VAGO.test(texto)) agregar('aviso', `vinculo-vago-${clave}-${vinculos}`, 'Vínculo que no dice a dónde lleva', `«${texto}»: escribe el nombre de la página o del documento.`, clave);
        }
      }
      if (hijo.type.name === 'table') {
        const primera = hijo.firstChild;
        const conTitulos = primera && primera.firstChild?.type.name === 'tableHeader';
        if (!conTitulos) agregar('consejo', `tabla-titulos-${clave}`, 'Tabla sin fila de títulos', 'Marca la primera fila como títulos (pestaña Tabla → Fila títulos).', clave);
      }
      return true;
    });
  });

  // Título y subtítulo de la clase.
  if (!String(titulo).trim()) agregar('error', 'titulo-clase', 'La clase no tiene título', 'Escríbelo arriba de la hoja.');
  else if (titulo.length > 90) agregar('aviso', 'titulo-largo', 'Título de la clase muy largo', `Tiene ${titulo.length} caracteres; mejor menos de 90.`);
  if (!String(subtitulo).trim()) agregar('consejo', 'subtitulo', 'Sin subtítulo', 'Una frase que diga qué va a aprender quien estudia ayuda a empezar.');

  // Estructura.
  if (!titulos.length && palabras > 400) {
    agregar('aviso', 'sin-titulos', 'El texto no tiene títulos', 'Divide la clase en secciones con «Título 1» (Ctrl+Alt+1) para que se pueda recorrer.');
  }
  let nivelAnterior = 1;
  for (const t of titulos) {
    if (t.nivel > nivelAnterior + 1) {
      agregar('aviso', `salto-${t.clave}-${t.texto}`, 'Salto en el orden de los títulos', `«${t.texto || 'Título'}» es ${t.nivel === 3 ? 'Título 2' : 'Título 3'} y no tiene un título de nivel mayor antes.`, t.clave);
    }
    nivelAnterior = t.nivel;
  }

  // Extensión.
  if (palabras > 0 && palabras < 150 && medios === 0) agregar('aviso', 'corta', 'Clase muy corta', `Tiene ${palabras} palabras.`);
  if (palabras > 3500) agregar('consejo', 'larga', 'Clase muy larga', `Tiene ${palabras.toLocaleString('es-CO')} palabras (unos ${Math.ceil(palabras / PALABRAS_POR_MINUTO)} minutos). Considera dividirla en dos clases.`);

  // Referencias.
  if (!conReferencias && palabras >= 300) {
    agregar('aviso', 'referencias', 'Falta la sección de referencias', 'Termina con un título «Referencias» y las fuentes que respaldan la clase (guías, artículos, libros).');
  }

  const orden = { error: 0, aviso: 1, consejo: 2 };
  items.sort((a, b) => orden[a.nivel] - orden[b.nivel]);
  return {
    palabras,
    minutos: Math.max(palabras ? 1 : 0, Math.ceil(palabras / PALABRAS_POR_MINUTO)),
    imagenes,
    sinAlt,
    vinculos,
    titulos: titulos.length,
    conReferencias,
    items,
    errores: items.filter((i) => i.nivel === 'error').length,
    avisos: items.filter((i) => i.nivel === 'aviso').length,
  };
}

/** Títulos del documento para el panel Esquema. */
export function esquemaDe(doc) {
  const lista = [];
  doc.forEach((nodo, offset) => {
    if (nodo.type.name === 'heading') {
      lista.push({ nivel: nodo.attrs.level, texto: nodo.textContent.trim(), pos: offset, clave: nodo.attrs.clave });
      return;
    }
    nodo.descendants((hijo, p) => {
      if (hijo.type.name === 'heading') lista.push({ nivel: hijo.attrs.level, texto: hijo.textContent.trim(), pos: offset + 1 + p, clave: nodo.attrs.clave });
      return hijo.type.name !== 'heading';
    });
  });
  return lista;
}
