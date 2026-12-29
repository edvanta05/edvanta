/**
 * ============================================================
 *  bloques.js — Los bloques del editor universal de Edvanta Studio
 *
 *  Cada bloque se describe con sus campos. De esta única descripción
 *  salen cuatro cosas, y por eso no se contradicen:
 *
 *    · la validación del servidor (documento.js);
 *    · el formulario que se ve en el editor (src/studio);
 *    · los textos que revisan las citas y los agentes de IA;
 *    · lo que falta para publicar.
 *
 *  Clases de campo:
 *    texto   una línea             largo   varias líneas, sin formato
 *    html    texto con formato     numero  número
 *    opcion  lista cerrada         si      sí o no
 *    enlace  dirección web o interna        medio  archivo de la biblioteca o ruta del sitio
 *    lista   varios elementos con sus propios campos (de)
 *    textos  varias líneas sueltas          filas  tabla (filas × columnas)
 *
 *  Sin dependencias: lo importan el servidor y el navegador.
 * ============================================================
 */

const titulo = (extra = {}) => ({ campo: 'titulo', clase: 'texto', etiqueta: 'Título', max: 200, ...extra });
const fuente = { campo: 'fuente', clase: 'texto', etiqueta: 'Fuente de los datos', max: 400, ayuda: 'De dónde salen. Puedes citar con [@id].' };

export const BLOQUES = {
  texto: {
    etiqueta: 'Texto', grupo: 'Texto', descripcion: 'Párrafos, listas, enlaces, citas y formato.',
    campos: [{ campo: 'html', clase: 'html', etiqueta: 'Texto', obligatorio: true }],
  },
  encabezado: {
    etiqueta: 'Encabezado', grupo: 'Texto', descripcion: 'Título de sección, de H2 a H6. El H1 es el título de la página.',
    campos: [
      { campo: 'texto', clase: 'texto', etiqueta: 'Encabezado', max: 200, obligatorio: true },
      { campo: 'nivel', clase: 'opcion', etiqueta: 'Nivel', opciones: [['2', 'H2 · sección'], ['3', 'H3 · subsección'], ['4', 'H4'], ['5', 'H5'], ['6', 'H6']], defecto: '2' },
    ],
  },
  tabla: {
    etiqueta: 'Tabla', grupo: 'Texto', descripcion: 'Tabla editable con encabezados y fuente.',
    campos: [titulo(), { campo: 'columnas', clase: 'textos', etiqueta: 'Encabezados', max: 160, maximo: 10, minimo: 2, obligatorio: true },
      { campo: 'filas', clase: 'filas', etiqueta: 'Filas', max: 1500, maximo: 80, minimo: 1, obligatorio: true }, fuente],
  },
  glosario: {
    etiqueta: 'Glosario', grupo: 'Texto', descripcion: 'Términos con su definición.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Términos', uno: 'término', maximo: 60, minimo: 1, obligatorio: true, de: [
      { campo: 'termino', clase: 'texto', etiqueta: 'Término', max: 160, obligatorio: true },
      { campo: 'definicion', clase: 'largo', etiqueta: 'Definición', max: 1200, obligatorio: true }] }],
  },
  acordeon: {
    etiqueta: 'Acordeón', grupo: 'Texto', descripcion: 'Apartados que se despliegan.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Apartados', uno: 'apartado', maximo: 30, minimo: 1, obligatorio: true, de: [
      { campo: 'titulo', clase: 'texto', etiqueta: 'Título', max: 200, obligatorio: true },
      { campo: 'html', clase: 'html', etiqueta: 'Contenido', obligatorio: true }] }],
  },
  faq: {
    etiqueta: 'Preguntas frecuentes', grupo: 'Texto', descripcion: 'Preguntas y respuestas; también salen en los datos para buscadores.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Preguntas', uno: 'pregunta', maximo: 30, minimo: 1, obligatorio: true, de: [
      { campo: 'pregunta', clase: 'texto', etiqueta: 'Pregunta', max: 240, obligatorio: true },
      { campo: 'html', clase: 'html', etiqueta: 'Respuesta', obligatorio: true }] }],
  },
  imagen: {
    etiqueta: 'Imagen', grupo: 'Multimedia', descripcion: 'Fotografía, ilustración o infografía.',
    campos: [
      { campo: 'src', clase: 'medio', etiqueta: 'Imagen', de: 'imagen', obligatorio: true },
      { campo: 'alt', clase: 'texto', etiqueta: 'Texto alternativo', max: 300, obligatorio: true, ayuda: 'Describe la imagen para quien no puede verla.' },
      { campo: 'pie', clase: 'texto', etiqueta: 'Pie de imagen y créditos', max: 400 },
    ],
  },
  galeria: {
    etiqueta: 'Galería', grupo: 'Multimedia', descripcion: 'Varias imágenes juntas.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Imágenes', uno: 'imagen', maximo: 24, minimo: 2, obligatorio: true, de: [
      { campo: 'src', clase: 'medio', etiqueta: 'Imagen', de: 'imagen', obligatorio: true },
      { campo: 'alt', clase: 'texto', etiqueta: 'Texto alternativo', max: 300, obligatorio: true },
      { campo: 'pie', clase: 'texto', etiqueta: 'Pie', max: 300 }] }],
  },
  video: {
    etiqueta: 'Video', grupo: 'Multimedia', descripcion: 'YouTube o Vimeo, con transcripción.',
    campos: [titulo({ obligatorio: true }), { campo: 'url', clase: 'enlace', etiqueta: 'Enlace de YouTube o Vimeo', video: true, obligatorio: true },
      { campo: 'transcripcion', clase: 'html', etiqueta: 'Transcripción' }],
  },
  audio: {
    etiqueta: 'Audio', grupo: 'Multimedia', descripcion: 'Audio o pódcast, con transcripción.',
    campos: [titulo({ obligatorio: true }), { campo: 'src', clase: 'medio', etiqueta: 'Audio', de: 'audio', obligatorio: true },
      { campo: 'transcripcion', clase: 'html', etiqueta: 'Transcripción' }],
  },
  archivo: {
    etiqueta: 'Documento descargable', grupo: 'Multimedia', descripcion: 'PDF, presentación, plantilla o formato.',
    campos: [titulo({ obligatorio: true }), { campo: 'src', clase: 'medio', etiqueta: 'Archivo', de: 'documento', obligatorio: true },
      { campo: 'descripcion', clase: 'largo', etiqueta: 'Qué contiene', max: 500 }],
  },
  formula: {
    etiqueta: 'Ecuación', grupo: 'Visuales', descripcion: 'Fórmula escrita en LaTeX.',
    campos: [{ campo: 'latex', clase: 'largo', etiqueta: 'Fórmula (LaTeX)', max: 1500, obligatorio: true, codigo: true, ayuda: 'Ejemplo: Cl = \\frac{Dosis}{AUC}' },
      { campo: 'descripcion', clase: 'largo', etiqueta: 'Qué significa cada símbolo', max: 1000 }],
  },
  flujo: {
    etiqueta: 'Diagrama de flujo', grupo: 'Visuales', descripcion: 'Pasos, decisiones y conexiones.',
    campos: [titulo({ obligatorio: true }),
      { campo: 'nodos', clase: 'lista', etiqueta: 'Pasos', uno: 'paso', maximo: 24, minimo: 2, obligatorio: true, de: [
        { campo: 'id', clase: 'texto', etiqueta: 'Clave', max: 12, obligatorio: true, ayuda: 'Corta y única: A, B, C…' },
        { campo: 'texto', clase: 'texto', etiqueta: 'Texto', max: 120, obligatorio: true },
        { campo: 'tipo', clase: 'opcion', etiqueta: 'Forma', opciones: [['proceso', 'Proceso'], ['inicio', 'Inicio'], ['decision', 'Decisión'], ['fin', 'Fin']], defecto: 'proceso' }] },
      { campo: 'conexiones', clase: 'lista', etiqueta: 'Conexiones', uno: 'conexión', maximo: 40, minimo: 1, obligatorio: true, de: [
        { campo: 'de', clase: 'texto', etiqueta: 'Desde', max: 12, obligatorio: true },
        { campo: 'a', clase: 'texto', etiqueta: 'Hasta', max: 12, obligatorio: true },
        { campo: 'texto', clase: 'texto', etiqueta: 'Etiqueta (sí, no…)', max: 40 }] }, fuente],
  },
  ishikawa: {
    etiqueta: 'Diagrama de Ishikawa', grupo: 'Visuales', descripcion: 'Causa y efecto (espina de pescado).',
    campos: [{ campo: 'problema', clase: 'texto', etiqueta: 'Problema o efecto', max: 160, obligatorio: true },
      { campo: 'categorias', clase: 'lista', etiqueta: 'Categorías', uno: 'categoría', maximo: 8, minimo: 2, obligatorio: true, de: [
        { campo: 'nombre', clase: 'texto', etiqueta: 'Categoría', max: 60, obligatorio: true },
        { campo: 'causas', clase: 'textos', etiqueta: 'Causas', max: 90, maximo: 5, minimo: 1, obligatorio: true }] }, fuente],
  },
  matriz_riesgo: {
    etiqueta: 'Matriz de riesgos', grupo: 'Visuales', descripcion: 'Probabilidad × impacto, de 1 a 5, con sus controles.',
    campos: [titulo({ obligatorio: true }), { campo: 'riesgos', clase: 'lista', etiqueta: 'Riesgos', uno: 'riesgo', maximo: 20, minimo: 1, obligatorio: true, de: [
      { campo: 'riesgo', clase: 'texto', etiqueta: 'Riesgo', max: 200, obligatorio: true },
      { campo: 'probabilidad', clase: 'numero', etiqueta: 'Probabilidad (1 a 5)', min: 1, max: 5, entero: true, obligatorio: true },
      { campo: 'impacto', clase: 'numero', etiqueta: 'Impacto (1 a 5)', min: 1, max: 5, entero: true, obligatorio: true },
      { campo: 'control', clase: 'largo', etiqueta: 'Control', max: 400 }] }, fuente],
  },
  mapa: {
    etiqueta: 'Mapa conceptual', grupo: 'Visuales', descripcion: 'Una idea central y sus ramas.',
    campos: [{ campo: 'centro', clase: 'texto', etiqueta: 'Idea central', max: 80, obligatorio: true },
      { campo: 'ramas', clase: 'lista', etiqueta: 'Ramas', uno: 'rama', maximo: 8, minimo: 2, obligatorio: true, de: [
        { campo: 'titulo', clase: 'texto', etiqueta: 'Rama', max: 70, obligatorio: true },
        { campo: 'nodos', clase: 'textos', etiqueta: 'Ideas', max: 110, maximo: 6, minimo: 1, obligatorio: true }] }],
  },
  grafico: {
    etiqueta: 'Gráfico', grupo: 'Visuales', descripcion: 'Barras o líneas a partir de tus datos.',
    campos: [titulo({ obligatorio: true }),
      { campo: 'forma', clase: 'opcion', etiqueta: 'Forma', opciones: [['barras', 'Barras'], ['lineas', 'Líneas']], defecto: 'barras' },
      { campo: 'unidad', clase: 'texto', etiqueta: 'Unidad', max: 30 },
      { campo: 'puntos', clase: 'lista', etiqueta: 'Datos', uno: 'dato', maximo: 24, minimo: 2, obligatorio: true, de: [
        { campo: 'nombre', clase: 'texto', etiqueta: 'Nombre', max: 60, obligatorio: true },
        { campo: 'valor', clase: 'numero', etiqueta: 'Valor', obligatorio: true }] },
      { ...fuente, obligatorio: true }],
  },
  linea_tiempo: {
    etiqueta: 'Línea de tiempo', grupo: 'Visuales', descripcion: 'Hitos en orden.',
    campos: [titulo(), { campo: 'hitos', clase: 'lista', etiqueta: 'Hitos', uno: 'hito', maximo: 24, minimo: 2, obligatorio: true, de: [
      { campo: 'cuando', clase: 'texto', etiqueta: 'Cuándo', max: 60, obligatorio: true },
      { campo: 'titulo', clase: 'texto', etiqueta: 'Qué pasó', max: 160, obligatorio: true },
      { campo: 'texto', clase: 'largo', etiqueta: 'Detalle', max: 600 }] }, fuente],
  },
  alerta: {
    etiqueta: 'Alerta', grupo: 'Aprendizaje', descripcion: 'Recuadro clínico, regulatorio o de consejo.',
    campos: [{ campo: 'tono', clase: 'opcion', etiqueta: 'Tipo', opciones: [['info', 'Información'], ['consejo', 'Consejo'], ['importante', 'Importante'], ['advertencia', 'Advertencia'], ['peligro', 'Alerta clínica']], defecto: 'info' },
      titulo(), { campo: 'html', clase: 'html', etiqueta: 'Contenido', obligatorio: true }],
  },
  caso: {
    etiqueta: 'Caso clínico', grupo: 'Aprendizaje', descripcion: 'Situación con preguntas y solución.',
    campos: [titulo({ obligatorio: true }), { campo: 'html', clase: 'html', etiqueta: 'Situación', obligatorio: true, ayuda: 'Sin datos que identifiquen a una persona real.' },
      { campo: 'preguntas', clase: 'lista', etiqueta: 'Preguntas', uno: 'pregunta', maximo: 12, minimo: 1, obligatorio: true, de: [
        { campo: 'pregunta', clase: 'texto', etiqueta: 'Pregunta', max: 400, obligatorio: true },
        { campo: 'html', clase: 'html', etiqueta: 'Respuesta razonada', obligatorio: true }] }],
  },
  pregunta: {
    etiqueta: 'Pregunta interactiva', grupo: 'Aprendizaje', descripcion: 'Opciones con retroalimentación inmediata.',
    campos: [{ campo: 'pregunta', clase: 'largo', etiqueta: 'Pregunta', max: 600, obligatorio: true },
      { campo: 'opciones', clase: 'lista', etiqueta: 'Opciones', uno: 'opción', maximo: 8, minimo: 2, obligatorio: true, de: [
        { campo: 'texto', clase: 'texto', etiqueta: 'Opción', max: 300, obligatorio: true },
        { campo: 'correcta', clase: 'si', etiqueta: 'Es correcta' },
        { campo: 'retro', clase: 'largo', etiqueta: 'Retroalimentación', max: 600 }] },
      { campo: 'explicacion', clase: 'largo', etiqueta: 'Explicación', max: 1500 }],
  },
  memoria: {
    etiqueta: 'Tarjetas de memoria', grupo: 'Aprendizaje', descripcion: 'Frente y reverso para repasar.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Tarjetas', uno: 'tarjeta', maximo: 40, minimo: 2, obligatorio: true, de: [
      { campo: 'frente', clase: 'texto', etiqueta: 'Frente', max: 240, obligatorio: true },
      { campo: 'reverso', clase: 'largo', etiqueta: 'Reverso', max: 600, obligatorio: true }] }],
  },
  tarjetas: {
    etiqueta: 'Tarjetas', grupo: 'Página', descripcion: 'Beneficios, temas o enlaces en columnas.',
    campos: [titulo(), { campo: 'items', clase: 'lista', etiqueta: 'Tarjetas', uno: 'tarjeta', maximo: 12, minimo: 1, obligatorio: true, de: [
      { campo: 'titulo', clase: 'texto', etiqueta: 'Título', max: 120, obligatorio: true },
      { campo: 'texto', clase: 'largo', etiqueta: 'Texto', max: 500 },
      { campo: 'url', clase: 'enlace', etiqueta: 'Enlace' }] }],
  },
  hero: {
    etiqueta: 'Portada', grupo: 'Página', descripcion: 'Encabezado de una landing: mensaje, imagen y botón.',
    campos: [titulo({ obligatorio: true }), { campo: 'texto', clase: 'largo', etiqueta: 'Texto', max: 500 },
      { campo: 'src', clase: 'medio', etiqueta: 'Imagen', de: 'imagen' }, { campo: 'alt', clase: 'texto', etiqueta: 'Texto alternativo', max: 300 },
      { campo: 'boton', clase: 'texto', etiqueta: 'Texto del botón', max: 60 }, { campo: 'url', clase: 'enlace', etiqueta: 'Enlace del botón' }],
  },
  boton: {
    etiqueta: 'Botón', grupo: 'Página', descripcion: 'Llamado a la acción.',
    campos: [{ campo: 'texto', clase: 'texto', etiqueta: 'Texto', max: 60, obligatorio: true }, { campo: 'url', clase: 'enlace', etiqueta: 'Enlace', obligatorio: true },
      { campo: 'tono', clase: 'opcion', etiqueta: 'Estilo', opciones: [['principal', 'Principal'], ['secundario', 'Secundario']], defecto: 'principal' }],
  },
  testimonio: {
    etiqueta: 'Testimonio', grupo: 'Página', descripcion: 'Solo testimonios reales, con autorización.',
    campos: [{ campo: 'texto', clase: 'largo', etiqueta: 'Testimonio', max: 800, obligatorio: true }, { campo: 'autor', clase: 'texto', etiqueta: 'Quién lo dijo', max: 120, obligatorio: true },
      { campo: 'cargo', clase: 'texto', etiqueta: 'Cargo o contexto', max: 160 },
      { campo: 'autorizacion', clase: 'texto', etiqueta: 'Dónde consta la autorización', max: 300, obligatorio: true, interno: true, ayuda: 'No se muestra en la página. Ejemplo: correo del 3 de marzo de 2026.' }],
  },
  componente: {
    etiqueta: 'Componente reutilizable', grupo: 'Página', descripcion: 'Un grupo de bloques guardado; si cambia, cambia en lo que se publique después.',
    campos: [{ campo: 'plantillaId', clase: 'numero', etiqueta: 'Componente', entero: true, min: 1, componente: true, obligatorio: true }],
  },
  separador: { etiqueta: 'Separador', grupo: 'Página', descripcion: 'Una línea entre secciones.', campos: [] },
};

export const GRUPOS_DE_BLOQUES = ['Texto', 'Multimedia', 'Visuales', 'Aprendizaje', 'Página'];

/** Datos iniciales de un bloque nuevo, con un elemento vacío en cada lista. */
export function datosNuevos(tipo) {
  const vacio = (campos) => Object.fromEntries(campos.map((c) => {
    if (c.clase === 'lista') return [c.campo, Array.from({ length: c.minimo || 1 }, () => vacio(c.de))];
    if (c.clase === 'textos') return [c.campo, Array.from({ length: c.minimo || 1 }, () => '')];
    if (c.clase === 'filas') return [c.campo, [['', '']]];
    if (c.clase === 'si') return [c.campo, false];
    if (c.clase === 'numero') return [c.campo, null];
    return [c.campo, c.defecto ?? ''];
  }));
  const d = vacio(BLOQUES[tipo]?.campos || []);
  // Un diagrama nuevo ya trae sus dos pasos conectados: solo falta escribirlos.
  if (tipo === 'flujo') { d.nodos.forEach((n, i) => { n.id = 'AB'[i]; }); Object.assign(d.conexiones[0], { de: 'A', a: 'B' }); }
  return d;
}
