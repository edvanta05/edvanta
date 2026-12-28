/** Nombres, iconos y ayudas de los bloques de una clase. */
import {
  AlignLeft, AppWindow, Code2, FileText, FolderDown, GalleryHorizontal, Heading, Image, Link2, Megaphone, Music, PanelTop,
  Presentation, Sparkles, Video,
} from 'lucide-react';

export const BLOCK_META = {
  encabezado: { label: 'Encabezado', icon: Heading, description: 'Título de una sección dentro de la clase.' },
  texto: { label: 'Texto', icon: AlignLeft, description: 'Párrafos, listas, citas y enlaces.' },
  imagen: { label: 'Imagen', icon: Image, description: 'Una imagen con texto alternativo y leyenda.' },
  galeria: { label: 'Galería', icon: GalleryHorizontal, description: 'Varias imágenes en cuadrícula o carrusel.' },
  video: { label: 'Video', icon: Video, description: 'Archivo de video o enlace de YouTube o Vimeo.' },
  audio: { label: 'Audio', icon: Music, description: 'Explicación o pódcast en audio, con transcripción.' },
  pdf: { label: 'Documento PDF', icon: FileText, description: 'Visor de PDF dentro de la clase.' },
  presentacion: { label: 'Presentación', icon: Presentation, description: 'Diapositivas en PDF, Google Slides o Canva.' },
  archivos: { label: 'Archivos descargables', icon: FolderDown, description: 'Formatos, plantillas y material para descargar.' },
  infografia: { label: 'Infografía', icon: PanelTop, description: 'Imagen ampliable con su descripción completa.' },
  enlace: { label: 'Enlace externo', icon: Link2, description: 'Tarjeta que abre otra página en una pestaña nueva.' },
  destacado: { label: 'Recuadro destacado', icon: Megaphone, description: 'Nota importante, advertencia o consejo.' },
  experiencia: { label: 'Experiencia de clase', icon: Sparkles, description: 'Clase completa e interactiva: mapa conceptual, proceso, caso, repaso y referencias.' },
  html: { label: 'HTML propio', icon: Code2, description: 'Una actividad, un simulador o un diseño propio en HTML, aislado del resto de la página.' },
  embed: { label: 'Inserción', icon: AppWindow, description: 'Genially, Canva, H5P, Google, Padlet, Miro y otros servicios dentro de la clase.' },
};

/** Tamaños de imagen (CONTRATO.md, punto 3.3). */
export const IMAGE_SIZES = [
  { value: 'pequena', label: 'Pequeña' },
  { value: 'normal', label: 'Normal' },
  { value: 'ancho', label: 'Ancho completo' },
  { value: 'completa', label: 'A sangre (sin marco)' },
];

/** Alineación de una imagen pequeña o normal. */
export const IMAGE_ALIGNS = [
  { value: 'centro', label: 'Centrada' },
  { value: 'izquierda', label: 'A la izquierda' },
  { value: 'derecha', label: 'A la derecha' },
];

/** Alineación de un encabezado (omitida = izquierda). */
export const HEADING_ALIGNS = [
  { value: 'left', label: 'Izquierda' },
  { value: 'center', label: 'Centrado' },
  { value: 'right', label: 'Derecha' },
];

export const CALLOUT_TONES = [
  { value: 'info', label: 'Información' },
  { value: 'importante', label: 'Importante' },
  { value: 'advertencia', label: 'Advertencia' },
  { value: 'consejo', label: 'Consejo' },
];

// Formatos que acepta cada bloque al subir archivos.
export const BLOCK_ACCEPT = {
  imagen: ['png', 'jpg', 'jpeg', 'webp', 'gif'],
  galeria: ['png', 'jpg', 'jpeg', 'webp', 'gif'],
  infografia: ['png', 'jpg', 'jpeg', 'webp', 'gif'],
  video: ['mp4', 'm4v', 'mov', 'webm'],
  audio: ['mp3', 'm4a', 'wav', 'ogg'],
  pdf: ['pdf'],
  presentacion: ['pdf'],
};

/** Contenido inicial de un bloque nuevo. */
export function emptyBlockData(type) {
  switch (type) {
    case 'encabezado': return { text: '', level: 2 };
    case 'texto': return { html: '' };
    case 'imagen': return { fileId: null, alt: '', decorative: false, caption: '', size: 'normal' };
    case 'galeria': return { items: [], layout: 'cuadricula' };
    case 'video': return { source: 'archivo', fileId: null, url: '', title: '', transcriptHtml: '' };
    case 'audio': return { fileId: null, title: '', transcriptHtml: '' };
    case 'pdf': return { fileId: null, title: '', description: '' };
    case 'presentacion': return { source: 'archivo', fileId: null, url: '', title: '' };
    case 'archivos': return { title: '', items: [] };
    case 'infografia': return { fileId: null, alt: '', caption: '', longDescriptionHtml: '' };
    case 'enlace': return { url: '', title: '', description: '' };
    case 'destacado': return { tone: 'info', title: '', html: '' };
    case 'html': return { html: '', title: '', height: null };
    case 'embed': return { url: '', provider: '', embedUrl: '', title: '', aspect: '16:9', height: null };
    case 'experiencia': return {
      gancho: { titulo: '', texto: '' },
      objetivos: [''],
      conceptos: [],
      secciones: [{ titulo: '', parrafos: [''] }],
      resumen: [''],
      referencias: [{ cita: '', url: '' }],
    };
    default: return {};
  }
}
