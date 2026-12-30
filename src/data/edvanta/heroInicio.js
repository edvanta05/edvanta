/**
 * La apertura del inicio y las cinco láminas del carrusel, con sus imágenes.
 *
 * Desde el 30-dic-2026 lo primero que se ve son los cursos (pedido de Karla):
 * la primera lámina pasó a ser una apertura baja, con un solo botón, y las
 * filas de Calidad, Farmacología y Asuntos regulatorios van enseguida. El
 * carrusel, con las otras cinco láminas, quedó debajo de esas filas.
 *
 * La apertura la usan React (src/components/AperturaInicio.jsx) y el inicio
 * estático del build (scripts/lib/enlaces-del-inicio.mjs): el HTML la trae
 * con el mismo srcset y sizes, para que el navegador pida la imagen desde el
 * primer byte. Si las dos versiones no coinciden se descargan dos archivos y
 * la página salta: lo compara src/__tests__/inicio-nuevo.test.jsx.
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

/**
 * «Estudiar gratis»: crea la cuenta y, al terminar, abre el aula con todos
 * los cursos. Quien ya tiene cuenta entra desde la misma página, y quien ya
 * tiene la sesión abierta pasa directo.
 */
export const ESTUDIAR_GRATIS = '/cuenta?modo=registro&next=%2Faula';

// titulo: [antes, en lavanda, palabra subrayada]
export const APERTURA = {
  imagen: {
    ...imagen('estudia-online', 'Profesional de la salud con bata blanca sonríe con una tableta en una clínica luminosa'),
    sizes: '46vw',
  },
  titulo: ['Cursos de farmacia online ', 'con ', 'certificado.'],
  texto: 'Para químicos farmacéuticos, regentes y auxiliares. La primera unidad es gratis y el curso completo incluye certificado verificable.',
  boton: ['Estudiar gratis', ESTUDIAR_GRATIS],
};

/** Hasta este ancho la apertura va sin foto: los cursos suben. */
export const MEDIA_SIN_FOTO = '(max-width: 900px)';
/** Un punto transparente, para que el celular no descargue la foto. */
export const SIN_FOTO = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export const LAMINAS = [
  {
    id: 'rutas',
    fondo: 'm',
    imagen: imagen('rutas-de-aprendizaje', 'Dos profesionales de la salud revisan resultados en un hospital moderno'),
    titulo: ['Rutas para construir ', 'una ', 'carrera.'],
    texto: 'Qué aprender, en qué orden y qué puedes mostrar para llegar a tu próximo cargo farmacéutico.',
    botones: [['Ver las rutas', '/rutas'], ['Explorar carreras', '/carreras']],
    ficha: ['Briefcase', 'Centro de empleo', 'Hoja de vida y vacantes', '/empleo'],
  },
  {
    id: 'aula',
    fondo: 'l',
    imagen: imagen('aprende-a-tu-ritmo', 'Profesional de la salud estudia en su portátil en una biblioteca luminosa'),
    titulo: ['Aprende farmacia ', 'a tu ', 'ritmo.'],
    texto: 'Clases 100 % virtuales, a cualquier hora, desde el celular o el computador. Tu avance queda guardado.',
    botones: [['Entrar al aula', '/aula'], ['Ver una clase', CLASE_DE_MUESTRA]],
    ficha: ['Award', 'Al aprobar el curso', 'Certificado verificable', '/certificados'],
  },
  {
    id: 'guias',
    fondo: 'm',
    imagen: imagen('guias-y-ebooks', 'Profesional de la salud consulta una guía en su tableta en una sala clara'),
    titulo: ['Guías que te ahorran ', '', 'horas.'],
    texto: 'IA con Claude, calidad, farmacia clínica y salud tiroidea: guías prácticas escritas por una química farmacéutica clínica.',
    botones: [['Ver las guías', '/ofertas'], ['Kits para mi trabajo', '/guias']],
    ficha: ['Heart', 'Para pacientes', 'Colección Bienestar Tiroideo', '/guia/coleccion-bienestar-tiroideo'],
  },
  {
    id: 'comunidades',
    fondo: 'l',
    imagen: imagen('comunidades', 'Tres colegas con bata blanca miran un celular y sonríen'),
    titulo: ['Colegas que entienden ', 'tu ', 'trabajo.'],
    texto: 'Únete a la comunidad de químicos farmacéuticos: farmacia clínica, calidad, regulatorio e industria.',
    botones: [['Conocer la comunidad', '/comunidad'], ['Grupos de pacientes', '/comunidades']],
    ficha: ['MessagesSquare', 'Temas de la comunidad', 'Encuentra el tuyo', '/comunidad/temas'],
  },
  {
    id: 'certificado',
    fondo: 'm',
    imagen: imagen('certificado-verificable', 'Profesional de la salud sostiene una carpeta en un corredor con ventanales'),
    titulo: ['Demuestra lo que ', 'ya ', 'sabes.'],
    texto: 'Al completar el curso recibes un certificado con tu nombre, las horas y un código para verificarlo en línea.',
    botones: [['Elegir mi curso', '/cursos'], ['Mi aula', '/aula']],
    ficha: ['BadgeCheck', 'Con código único', 'Verificar un certificado', '/certificados'],
  },
];

/** La imagen principal del inicio: la de la apertura. */
export const HERO_INICIO = APERTURA.imagen;
