/**
 * El héroe de las páginas de consulta, en un solo sitio (23-dic-2026).
 *
 * En el celular, lo que Google cronometra es casi siempre la foto o el
 * titular del héroe. Mientras eso lo pintaba la aplicación, el reloj
 * llegaba a tres y hasta cinco segundos: el navegador no sabía que la
 * foto existía hasta que React montaba.
 *
 * Desde aquí lo leen los dos lados: la página, cuando el visitante la
 * usa, y el prerenderizado, que escribe el mismo héroe en el HTML con
 * el componente de verdad (scripts/lib/heroe-ssr.mjs). Al salir del
 * mismo sitio no pueden desajustarse, y ese detalle es el que importa:
 * si lo escrito y lo que pinta React no coinciden, React lo mueve al
 * montar y Google vuelve a cronometrar, tarde.
 *
 * Los iconos van por su nombre de lucide-react, y los títulos en dos
 * trozos: el segundo se pinta dentro de <em>, como en el diseño.
 */

/** El componente de héroe de cada página, con sus textos. */
export const HEROES_DE_PAGINA = {
  '/cursos': {
    componente: 'HeroeInicio',
    props: {
      foto: 'aprende-a-tu-ritmo',
      alt: 'Química farmacéutica con bata estudia en su portátil junto a una biblioteca',
      icono: 'GraduationCap',
      etiqueta: 'Catálogo de cursos',
      titulo: ['Cursos de Edvanta ', 'y recomendados'],
      lead: 'Encuentra tu próximo curso de farmacia: primero los de Edvanta, por escuela; después, los de otras plataformas que recomendamos.',
      puntos: [{ icono: 'PlayCircle', texto: 'Primera unidad gratis' }, { icono: 'Award', texto: 'Certificado verificable' }],
      migas: [{ label: 'Inicio', to: '/' }, { label: 'Cursos' }],
      buscador: { etiqueta: 'Buscar cursos', ejemplo: 'Busca por tema: diabetes, BPM, INVIMA', destino: 'cursos-edvanta', sugerencias: ['Farmacovigilancia', 'Validación', 'Oratoria'] },
    },
  },
  '/vademecum': {
    componente: 'HeroeFoto',
    props: {
      fondo: 'l',
      carpeta: '/img/recursos',
      foto: 'vademecum',
      alt: 'Química farmacéutica consulta un libro de farmacología',
      migas: [{ label: 'Inicio', to: '/' }, { label: 'Vademécum' }],
      icono: 'BookOpenText',
      etiqueta: 'Para profesionales de la salud',
      titulo: ['Vademécum ', 'de Edvanta'],
      lead: 'Monografías con farmacoquímica, farmacodinamia, farmacocinética, evidencia clínica y situación regulatoria en Colombia, con referencias Vancouver y atención farmacéutica con el modelo de Minnesota.',
      buscador: { etiqueta: 'Busca un grupo o un medicamento', sugerencias: ['Obesidad', 'Diabetes', 'Anticoagulantes'], destino: 'lista' },
      ficha: { icono: 'Quote', linea: 'Formato Vancouver', destacado: 'Con referencias' },
    },
  },
  // /herramientas se quedó fuera a propósito (23-dic-2026). Con el héroe
  // escrito, su LCP baja de 3,0 s a 0,58 s, pero el bloque de texto que
  // va debajo queda dentro de la primera pantalla y, al reemplazarlo
  // React por las fichas de verdad, la página se mueve: un CLS de 0,13,
  // por encima del 0,1 que Google da por bueno. En el vademécum y en
  // /cursos ese texto queda más abajo y no mueve nada, por eso ahí sí.
  // Queda pendiente pintar también la primera sección de esa página.
  /* '/herramientas': {
    componente: 'HeroeMarco',
    props: {
      carpeta: '/img/recursos',
      foto: 'hoja-de-vida',
      alt: 'Un hombre trabaja en su portátil en una oficina',
      ancho: 960,
      alto: 768,
      migas: [{ label: 'Inicio', to: '/' }, { label: 'Recursos', to: '/recursos' }, { label: 'Herramientas' }],
      icono: 'Wrench',
      etiqueta: 'Herramientas',
      titulo: ['Herramientas para tu ', 'carrera farmacéutica'],
      talla: 'md',
      lead: 'Prepara tu hoja de vida, escribe a una empresa, busca vacantes o define tu área. Entra y empieza.',
      acciones: [{ texto: 'Crear mi hoja de vida', to: '/hoja-de-vida' }, { texto: 'Ver las herramientas', href: '#lista', tono: 's' }],
    },
  }, */
  '/articulos': {
    componente: 'HeroeFoto',
    props: {
      carpeta: '/img/recursos',
      foto: 'articulos',
      alt: 'Una profesional de la salud lee una revista junto a la ventana',
      migas: [{ label: 'Inicio', to: '/' }, { label: 'Recursos', to: '/recursos' }, { label: 'Noticias' }],
      icono: 'Newspaper',
      etiqueta: 'Noticias del sector',
      titulo: ['Mantente al día con el ', 'sector farmacéutico'],
      talla: 'md',
      lead: 'Alertas, aprobaciones y cambios de norma, explicados y con enlace a la fuente oficial.',
      buscador: { etiqueta: 'Busca una noticia', ejemplo: 'Busca por tema', nombre: 'q' },
    },
  },
};

/** Los datos del héroe de una ruta, o nada si no tiene. */
export const heroeDe = (ruta) => HEROES_DE_PAGINA[ruta];

/**
 * Los mismos datos, listos para la página: el título en dos tonos y los
 * iconos ya resueltos quedan del lado del componente, porque allí sí hay
 * JSX. Aquí solo van los textos, que son lo que no debe repetirse.
 */
export function textosDelHeroe(ruta) {
  const h = HEROES_DE_PAGINA[ruta];
  return h ? h.props : null;
}
