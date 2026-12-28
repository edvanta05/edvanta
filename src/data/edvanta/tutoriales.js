/**
 * Videos tutoriales del aula: capturas de pantalla de la plataforma real
 * con personas de ejemplo. Se graban con el repositorio edvanta-tutoriales
 * (Playwright + ffmpeg) y se publican en /tutoriales. Cada video tiene
 * su MP4, su portada (JPG) y sus subtítulos (VTT) en
 * public/videos/tutoriales/.
 */
export const RUTA_TUTORIALES = '/tutoriales';
export const CARPETA_DE_VIDEOS = '/videos/tutoriales';

export const TUTORIALES = [
  {
    slug: 'completa-tu-perfil',
    titulo: 'Completa tu perfil profesional',
    resumen: 'Foto, portada, titular, ciudad y experiencia: así te reconocen tus colegas en Colegas, en el muro y en Mensajes.',
    duracion: '1 min',
    accion: { texto: 'Completar mi perfil', ruta: '/aula/perfil' },
  },
  {
    slug: 'encuentra-colegas',
    titulo: 'Encuentra colegas y síguelos',
    resumen: 'Busca por nombre, área o ciudad en Colegas y sigue a quienes trabajan en lo mismo que tú.',
    duracion: '40 s',
    accion: { texto: 'Ir a Colegas', ruta: '/aula/colegas' },
  },
  {
    slug: 'envia-un-mensaje',
    titulo: 'Envía un mensaje a un colega',
    resumen: 'Escríbele a cualquier persona del aula desde su perfil o desde Mensajes.',
    duracion: '40 s',
    accion: { texto: 'Abrir Mensajes', ruta: '/aula/mensajes' },
  },
];

export const archivosDelTutorial = (slug) => ({
  video: `${CARPETA_DE_VIDEOS}/${slug}.mp4`,
  portada: `${CARPETA_DE_VIDEOS}/${slug}.jpg`,
  subtitulos: `${CARPETA_DE_VIDEOS}/${slug}.vtt`,
});
