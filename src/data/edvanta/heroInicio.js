/**
 * Las seis láminas del inicio (diseño de dic-2026) y sus imágenes.
 *
 * Las usan React (src/components/Hero.jsx) y el inicio
 * estático del build (scripts/lib/enlaces-del-inicio.mjs): el HTML ya trae
 * las láminas y la imagen de la primera, con el mismo srcset y sizes, para
 * que el navegador la pida desde el primer byte y no espere a la aplicación.
 * Es el elemento LCP del inicio. Si las dos versiones no coinciden, el
 * celular descarga dos archivos distintos y la página salta: lo compara
 * src/__tests__/inicio-nuevo.test.jsx.
 *
 * Los iconos van por nombre (lucide-react): este archivo también lo lee Node.
 */

/** Imagen de una lámina: 1920×815, copia de 1280 y recorte vertical para el celular. */
const imagen = (nombre, alt) => ({
  src: `/img/inicio/${nombre}.webp`,
  srcSet: `/img/inicio/${nombre}-1280.webp 1280w, /img/inicio/${nombre}.webp 1920w`,
  sizes: '(max-width: 900px) 940px, 100vw',
  movil: `/img/inicio/${nombre}-movil.webp`,
  ancho: 1920,
  alto: 815,
  alt,
});

/** Hasta este ancho se usa el recorte vertical (1000×815), con la persona centrada. */
export const MEDIA_MOVIL = '(max-width: 560px)';

/** El trazo turquesa debajo de la palabra destacada. */
export const TRAZO = 'M3 17Q116 -5 263 5Q294 7 299 13Q298 17 290 16Q166 7 16 23Q-3 25 3 17Z';

/** Una clase abierta real (está en src/data/clases-abiertas.json). */
export const CLASE_DE_MUESTRA = '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/introduccion-al-curso-la-hipertension-arterial-en-colombia';

// titulo: [antes, en lavanda, palabra subrayada]
export const LAMINAS = [
  {
    id: 'cursos',
    fondo: 'l',
    imagen: imagen('estudia-online', 'Profesional de la salud con bata blanca sonríe con una tableta en una clínica luminosa'),
    antetitulo: ['GraduationCap', 'Formación para químicos farmacéuticos'],
    titulo: ['Estudia online y certifica ', 'tus ', 'conocimientos.'],
    texto: 'Formación online para químicos farmacéuticos. Empieza la primera unidad gratis; el curso completo incluye certificado verificable.',
    botones: [['Explorar cursos', '/cursos'], ['Encontrar mi ruta', '/rutas']],
    ficha: ['Zap', 'Exámenes interactivos', 'Pon a prueba lo que sabes', '/examenes'],
  },
  {
    id: 'rutas',
    fondo: 'm',
    imagen: imagen('rutas-de-aprendizaje', 'Dos profesionales de la salud revisan resultados en un hospital moderno'),
    antetitulo: ['Route', 'Rutas de aprendizaje'],
    titulo: ['Rutas para construir ', 'una ', 'carrera.'],
    texto: 'Cada recorrido conecta lo que una carrera exige con competencias, formación, práctica y evidencia que puedes mostrar.',
    botones: [['Ver las rutas', '/rutas'], ['Explorar carreras', '/carreras']],
    ficha: ['Briefcase', 'Centro de empleo', 'Hoja de vida y vacantes', '/empleo'],
  },
  {
    id: 'aula',
    fondo: 'l',
    imagen: imagen('aprende-a-tu-ritmo', 'Profesional de la salud estudia en su portátil en una biblioteca luminosa'),
    antetitulo: ['MonitorPlay', 'Modalidad 100 % virtual'],
    titulo: ['Aprende farmacia ', 'a tu ', 'ritmo.'],
    texto: 'El contenido está disponible las 24 horas para que estudies desde el celular o el computador. Tu avance queda guardado clase a clase.',
    botones: [['Entrar al aula', '/aula'], ['Ver una clase', CLASE_DE_MUESTRA]],
    ficha: ['Award', 'Al aprobar el curso', 'Certificado verificable', '/certificados'],
  },
  {
    id: 'guias',
    fondo: 'm',
    imagen: imagen('guias-y-ebooks', 'Profesional de la salud consulta una guía en su tableta en una sala clara'),
    antetitulo: ['BookMarked', 'Guías y ebooks'],
    titulo: ['Guías que te ahorran ', '', 'horas.'],
    texto: 'IA con Claude, calidad, farmacia clínica y salud tiroidea: guías prácticas escritas por una química farmacéutica clínica.',
    botones: [['Ver las guías', '/ofertas'], ['Kits para mi trabajo', '/guias']],
    ficha: ['Heart', 'Para pacientes', 'Colección Bienestar Tiroideo', '/guia/coleccion-bienestar-tiroideo'],
  },
  {
    id: 'comunidades',
    fondo: 'l',
    imagen: imagen('comunidades', 'Tres colegas con bata blanca miran un celular y sonríen'),
    antetitulo: ['Users', 'Comunidades'],
    titulo: ['Colegas que entienden ', 'tu ', 'trabajo.'],
    texto: 'Farmacia clínica, calidad, regulatorio, industria y carrera, en un mismo espacio.',
    botones: [['Conocer la comunidad', '/comunidad'], ['Grupos de pacientes', '/comunidades']],
    ficha: ['MessagesSquare', 'Temas de la comunidad', 'Encuentra el tuyo', '/comunidad/temas'],
  },
  {
    id: 'certificado',
    fondo: 'm',
    imagen: imagen('certificado-verificable', 'Profesional de la salud sostiene una carpeta en un corredor con ventanales'),
    antetitulo: ['Award', 'Certificado verificable'],
    titulo: ['Demuestra lo que ', 'ya ', 'sabes.'],
    texto: 'Al completar el curso, Edvanta te expide tu certificado con tu nombre, las horas del curso y un código para verificarlo.',
    botones: [['Elegir mi curso', '/cursos'], ['Mi aula', '/aula']],
    ficha: ['BadgeCheck', 'Con código único', 'Verificar un certificado', '/certificados'],
  },
];

/** La imagen principal (LCP): la de la primera lámina. */
export const HERO_INICIO = LAMINAS[0].imagen;
