/**
 * Unidad 3, clase 1. Redes sociales en salud: qué funciona y qué riesgos trae.
 *
 * Fuentes leídas en esta tarea: Gabarron y otros, 2020, publicaciones de una
 * asociación de diabetes en tres redes, con su figura 1; DePaula y otros,
 * 2022, elementos del mensaje y respuesta en Facebook y Twitter, con su
 * figura 3; Andrade y otros, 2023, Brigada Digital de Salud en español;
 * Golder y otros, 2024, redes sociales y farmacovigilancia; Decreto 334 de
 * 2022, artículo 11; Resolución 1896 de 2023, artículo 17.
 *
 * Londoño y su programa de diabetes son ficticios.
 */
import { GABARRON, ANDRADE, DEPAULA, GOLDER, DEC334, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Redes sociales en salud: qué funciona y qué riesgos trae',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 3 del Curso de Marketing Digital Farmacéutico. Publicar en redes sociales es fácil; lograr que una publicación de salud se vea, se entienda y no cause daño es otra cosa. En esta clase vas a ver qué red, qué formato y qué tono funcionan según la evidencia, y qué riesgos hay que anticipar.',
  },
  objetivo: 'Al terminar vas a poder elegir red, formato y tono para un objetivo de salud y anticipar sus riesgos.',
  gancho: {
    titulo: 'Muchas publicaciones, pocas respuestas',
    texto: 'Londoño maneja las redes de un programa de educación en diabetes de una clínica en Sincelejo. Publica tres veces por semana: enlaces a artículos sobre investigación y consejos escritos en texto. Casi nadie reacciona. Su jefe le pide un plan para el próximo trimestre que sí llegue a los pacientes.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/publicaciones-de-una-asociacion-de-diabetes-por-red.webp', ancho: 800, alto: 477,
      credito: { fuente: 'Gabarron E, Larbi D, Dorronzoro E, et al. J Med Internet Res. 2020;22(9):e21204, figura 1', url: 'https://doi.org/10.2196/21204', licencia: 'CC BY 4.0' },
      alt: 'Barras agrupadas en inglés con el número de publicaciones de una asociación de diabetes en Facebook, Twitter e Instagram entre 2017 y 2019, según el tema.',
      pie: 'Los temas, de izquierda a derecha: educación en salud, investigación, días conmemorativos, entrevistas e historias personales, recetas, tecnología y varios. Azul oscuro es Facebook, azul claro Twitter y rosado Instagram. Lo que más se publicó no fue lo que más respuesta tuvo [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/elementos-del-mensaje-y-respuesta-en-redes.webp', ancho: 704, alto: 512,
      credito: { fuente: 'DePaula N, Hagen L, Roytman S, et al. JMIR Infodemiology. 2022;2(2):e40198, figura 3', url: 'https://doi.org/10.2196/40198', licencia: 'CC BY 4.0' },
      alt: 'Cuatro paneles de barras en inglés con el cambio en «me gusta» y en veces compartido que se asoció a cada elemento del mensaje en publicaciones de agencias de salud pública en Facebook y Twitter.',
      pie: 'Arriba, los «me gusta», likes; abajo, las veces compartido, shares. Las barras azules suben la respuesta y las rojas la bajan. Pedir una acción, request, y el énfasis, emphasis, ayudaron en Facebook; corregir desinformación, corrective, e infografías, infographic, ayudaron en Twitter [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué crees que genera más respuesta en la red de una asociación de pacientes: una noticia sobre investigación o la historia de un paciente?', respuesta: 'En una asociación de diabetes, las entrevistas e historias personales recibieron más del doble de «me gusta», comentarios y veces compartido que las publicaciones varias; las de investigación recibieron menos.' },
  ],
  objetivos: [
    'Elegir una red social según la audiencia y el objetivo de salud.',
    'Escoger formatos y temas que generan respuesta sin perder el propósito educativo.',
    'Usar elementos del mensaje que aumentan la respuesta, como pedir una acción o corregir desinformación.',
    'Anticipar los riesgos normativos y de farmacovigilancia de publicar sobre medicamentos.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Interacción', definicion: 'Respuesta del público a una publicación: «me gusta», comentarios, veces compartido y reproducciones [2].' },
    { icono: 'Layers', termino: 'Formato', definicion: 'Forma de la publicación: solo texto, imagen, carrusel o video, con o sin emojis [1].' },
    { icono: 'Target', termino: 'Elemento del mensaje', definicion: 'Rasgo del contenido, como una pregunta, una petición, un énfasis o una corrección, que se asocia con más o menos respuesta [3].' },
    { icono: 'AlertTriangle', termino: 'Evento adverso en redes', definicion: 'Relato de un efecto indeseado de un medicamento publicado por un usuario en una red o foro [4].' },
  ],
  mapa: {
    centro: 'Redes sociales en salud',
    ramas: [
      { titulo: 'Red', icono: 'Globe', nodos: ['Audiencia', 'Facebook e Instagram', 'Twitter para datos'] },
      { titulo: 'Contenido', icono: 'Users', nodos: ['Historias personales', 'Días conmemorativos', 'Educación que se comparte'] },
      { titulo: 'Formato y tono', icono: 'Layers', nodos: ['Video', 'Pedir una acción', 'Corregir mitos'] },
      { titulo: 'Riesgos', icono: 'AlertTriangle', nodos: ['Medicamentos con fórmula', 'Eventos adversos', 'Crear necesidad de consumo'] },
    ],
  },
  secciones: [
    {
      titulo: 'No todas las redes responden igual',
      parrafos: [
        'Un estudio analizó todas las publicaciones de la asociación noruega de diabetes entre 2017 y 2019 [1]. Fueron 1449: casi la mitad en Twitter, más de un tercio en Facebook y el resto en Instagram [1]. Dos revisores las clasificaron por separado en siete temas y luego midieron los «me gusta», los comentarios y las veces compartido [1].',
        'La red donde más se publicaba no era la que más respondía. Las publicaciones en Facebook tuvieron 35 veces más probabilidad de recibir «me gusta» que las de Twitter, y 60 veces más de recibir comentarios [1]. Las de Instagram tuvieron 35 veces más probabilidad de recibir «me gusta» que las de Twitter [1].',
        'Otro estudio comparó las publicaciones de agencias de salud pública de Estados Unidos sobre COVID-19 en 2020 [3]. Revisó 100.785 publicaciones de 179 cuentas de 96 agencias [3]. De ellas, analizó a mano una muestra de 1677 para clasificar sus elementos [3].',
        'Encontró que Twitter se orientaba más a datos y políticas, y Facebook a lo local y lo personal [3]. Los tuits llevaban más enlaces y hashtags; en Facebook aparecían más figuras políticas y personalidades [3]. Elegir la red empieza por saber a quién se quiere llegar y con qué tipo de mensaje.',
      ],
    },
    {
      titulo: 'Qué temas generan respuesta',
      parrafos: [
        'En la asociación de diabetes, las entrevistas e historias personales recibieron 111 % más «me gusta», 106 % más comentarios y 112 % más veces compartido que las publicaciones varias [1]. Las de días conmemorativos tuvieron 41 % más probabilidad de recibir «me gusta» [1].',
        'Lo contrario pasó con la investigación. Las publicaciones sobre investigación e innovación en diabetes recibieron 31 % menos «me gusta» [1]. Las recetas recibieron 47 % menos «me gusta» y 59 % menos comentarios [1].',
        'La educación en salud dejó un resultado mixto. Recibió 38 % menos comentarios, pero se compartió 39 % más que las publicaciones varias [1]. La gente no siempre comenta lo que aprende, pero sí lo pasa a otros.',
        'Los autores advierten una paradoja. Los usuarios parecían menos comprometidos con los temas que podrían empoderarlos más: la investigación y la educación en salud [1]. El reto no es abandonar esos temas, sino presentarlos mejor.',
        'Para Londoño, esto cambia el calendario. Puede seguir explicando la investigación, pero contada por un paciente o un profesional del programa. También puede aprovechar fechas como el día mundial de la diabetes, que suelen generar más respuesta.',
      ],
    },
    {
      titulo: 'El formato pesa',
      parrafos: [
        'En el mismo estudio, las publicaciones con video tuvieron 3 veces más probabilidad de recibir «me gusta» que las de solo texto [1]. También fueron casi 4 veces más comentadas y 2,5 veces más compartidas [1]. Un video con emoji multiplicó casi por 7 la probabilidad de recibir «me gusta» [1].',
        'Aun así, el video era raro. En Facebook, 75 de 530 publicaciones llevaban video y 320 eran solo texto [1]. En Twitter, apenas 19 de 718 publicaciones tenían video [1]. El formato que más funcionaba era el que menos se usaba.',
        'Por eso los autores recomiendan incluir videos y emojis cuando se comparte investigación o educación en salud [1]. También sugieren publicar en redes populares y visuales, como Facebook e Instagram [1].',
        'En el caso de Brigada Digital de Salud, las publicaciones fueron sobre todo imágenes con texto, el 55,4 %, seguidas de carruseles y videos [2]. Las que más interacción lograron fueron videos con narración en audio, profesionales de salud, influenciadores o músicos [2]. Las doce publicaciones con más interacción eran videos, y once de ellas tenían audio [2].',
      ],
    },
    {
      titulo: 'El tono: pedir, corregir y destacar',
      parrafos: [
        'El estudio de agencias de salud pública midió qué elementos del mensaje se asociaban con más respuesta [3]. En Facebook, pedir una acción concreta y dar énfasis se asociaron con más «me gusta» [3]. Pese a eso, solo el 3,2 % de las publicaciones de Facebook pedía una acción, como llamar a un número o participar [3].',
        'En Twitter, las infografías y los datos de vigilancia se asociaron con más respuesta, mientras que los hashtags y los enlaces se asociaron con menos [3]. Corregir la desinformación generó buena respuesta, pero solo el 1,4 % de los tuits lo hacía [3].',
        'Los autores recomiendan usar más correcciones frente a la desinformación y más mensajes sobre temas urgentes [3]. Un tono claro, que pide algo concreto y corrige un mito, suele funcionar mejor que un enlace sin contexto. Un mismo mensaje puede necesitar dos versiones: una más personal para Facebook y otra con el dato clave para Twitter.',
      ],
    },
    {
      titulo: 'Un ejemplo en español',
      parrafos: [
        'Brigada Digital de Salud publicó información sobre COVID-19 en español para hispanohablantes de Estados Unidos, entre mayo de 2021 y abril de 2023 [2]. Diez trabajadores comunitarios de salud entrenados difundieron 495 publicaciones en Twitter, 275 en Facebook y 254 en Instagram [2].',
        'Casi la mitad de las publicaciones, el 48,1 %, buscaba educar; el 23,7 % buscaba conversar con la audiencia, y el 9 % desmentía información falsa [2]. El tema principal fue la vacunación, en el 49,5 % [2]. Cuatro de las seis publicaciones educativas con más interacción respondían mitos sobre la vacuna en niños [2]. Entre las hechas para conversar, tres de las seis con más interacción ofrecían recursos gratuitos, como pruebas y tapabocas [2]. Lo útil y lo concreto atrae.',
        'El programa llegó a 386.910 personas, con 552.037 impresiones y 96.868 interacciones [2]. Sus seguidores fueron sobre todo mujeres de 24 a 54 años [2]. Un contenido adaptado a la cultura de la audiencia puede competir con la desinformación.',
        'Hay una advertencia. La mayoría de las publicaciones se pagó para ampliar su alcance, con unos 10 a 15 dólares por publicación durante cinco días [2]. Los autores reconocen que el alcance depende mucho de la publicidad pagada [2]. Por eso un buen resultado en redes debe leerse junto con lo que se invirtió.',
      ],
    },
    {
      titulo: 'Los riesgos que hay que anticipar',
      parrafos: [
        'El primer riesgo es normativo. En Colombia está prohibido informar, hacer publicidad o promover medicamentos de venta con fórmula en redes sociales y aplicaciones de mensajería [5]. Los de venta libre solo pueden promoverse en redes a través de canales oficiales y con lo aprobado en el registro sanitario [6]. Su publicidad tampoco puede salirse del registro, exagerar las bondades ni usar frases que creen falsas expectativas [6].',
        'Además, las campañas educativas nunca pueden orientarse a crear en el usuario una necesidad de consumir un producto [6]. Educar sobre la diabetes está bien; usar la educación para vender un medicamento, no.',
        'El segundo riesgo llega en los comentarios. Una revisión encontró 60 estudios que compararon eventos adversos publicados en redes con otras fuentes [4]. Las redes mostraron patrones parecidos, con menor frecuencia, pero sirvieron para detectar eventos nuevos o inesperados y hacerlo más rápido [4]. Las fuentes más estudiadas fueron Twitter y los foros de salud [4]. Muchos estudios también usaron las redes para conocer la calidad de vida, la adherencia y la forma de afrontar la enfermedad [4].',
        'Por eso quien administra una red debe saber qué hacer si un paciente cuenta un efecto indeseado. Lo que se lee en redes complementa a la farmacovigilancia; no la reemplaza [4]. Londoño decide pasar al programa de farmacovigilancia de la clínica cualquier comentario así.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Qué muestra la evidencia de cada red',
      alt: 'Tabla con tres redes sociales, lo que mostraron los estudios sobre cada una y para qué tipo de mensaje parece servir.',
      columnas: ['Red', 'Lo que mostraron los estudios', 'Mensaje que encaja'],
      filas: [
        ['Facebook', 'Mucha más respuesta que Twitter; orientación local y personal', 'Historias, invitaciones y peticiones concretas'],
        ['Instagram', 'Mucha más respuesta que Twitter; red visual', 'Imágenes, carruseles y videos'],
        ['Twitter', 'Menos respuesta; orientación a datos y políticas', 'Datos, infografías y correcciones'],
      ],
      fuente: 'Gabarron y otros, 2020 [1], y DePaula y otros, 2022 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Cómo respondió el público a Brigada Digital de Salud',
      alt: 'Barras con las interacciones de Brigada Digital de Salud: 45.381 reproducciones completas de video, 15.240 comentarios y respuestas, 11.292 «me gusta» y 9718 veces compartido.',
      eje: 'Número de interacciones',
      barras: [
        { etiqueta: 'Videos vistos completos', valor: 45381, rotulo: '45.381', tono: 'normal' },
        { etiqueta: 'Comentarios y respuestas', valor: 15240, rotulo: '15.240', tono: 'normal' },
        { etiqueta: '«Me gusta»', valor: 11292, rotulo: '11.292', tono: 'normal' },
        { etiqueta: 'Veces compartido', valor: 9718, rotulo: '9718', tono: 'normal' },
      ],
      nota: 'Publicaciones en español en Twitter, Facebook e Instagram, de mayo de 2021 a abril de 2023.',
      fuente: 'Andrade y otros, 2023 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Publico este contenido?',
      alt: 'Flujo de dos preguntas para decidir si un contenido de salud puede publicarse en redes sociales.',
      preguntas: [
        {
          pregunta: '¿Menciona o promueve un medicamento de venta con fórmula?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No se publica en redes sociales [5].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Educa sin buscar crear una necesidad de consumo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Elige red, formato y tono, y define quién atiende los comentarios.', tono: 'bien' },
            { cuando: 'No', hacer: 'Reescríbelo como educación en salud [6].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'info',
      titulo: 'Lo que más se publica no es lo que más funciona',
      texto: 'Las historias personales y los videos generan mucha más respuesta que los enlaces y el texto. La educación en salud se comenta poco, pero se comparte. Presenta bien lo importante en lugar de abandonarlo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En la asociación de diabetes, ¿qué red tuvo mucha más probabilidad de recibir comentarios que Twitter?',
      opciones: [
        { texto: 'Facebook, con 60 veces más probabilidad de recibir comentarios.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'Ninguna, porque Twitter fue la red con más comentarios.', correcta: false, retro: 'Twitter tuvo la menor respuesta, aunque fue donde más se publicó.' },
        { texto: 'Instagram, con cien veces más probabilidad de comentarios.', correcta: false, retro: 'Instagram tuvo más de 9 veces más; Facebook, 60.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué pasó con las publicaciones de educación en salud en la asociación de diabetes?',
      opciones: [
        { texto: 'Se comentaron menos, pero se compartieron más que las publicaciones varias.', correcta: true, retro: 'Exacto: 38 % menos comentarios y 39 % más veces compartido [1].' },
        { texto: 'Fueron las que más «me gusta» recibieron en las tres redes.', correcta: false, retro: 'Las historias personales fueron las de más respuesta.' },
        { texto: 'No recibieron ninguna interacción en todo el periodo estudiado.', correcta: false, retro: 'Sí recibieron respuesta, sobre todo como veces compartido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En Twitter, ¿qué elemento del mensaje generó buena respuesta pero casi no se usaba?',
      opciones: [
        { texto: 'Los hashtags que acompañaban cada publicación.', correcta: false, retro: 'Los hashtags se asociaron con menos respuesta.' },
        { texto: 'La corrección de la desinformación.', correcta: true, retro: 'Correcto: solo el 1,4 % de los tuits la usaba [3].' },
        { texto: 'Los enlaces a documentos y páginas oficiales.', correcta: false, retro: 'Los enlaces se asociaron con menos respuesta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Piensa en un video corto', texto: 'Abre la ficha de la metformina y piensa qué duda frecuente de un paciente podrías explicar en un video corto, sin promover una marca.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la farmacovigilancia', texto: 'Quien administra redes de salud debe saber qué hacer con un evento adverso. El examen de farmacovigilancia te ayuda a repasarlo.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'El nuevo plan de Londoño',
    enunciado: 'Londoño publica enlaces y texto en Twitter sobre investigación en diabetes, con poca respuesta.',
    pasos: [
      { titulo: 'Red', accion: 'Mueve el esfuerzo principal a Facebook e Instagram.', porque: 'Allí la respuesta fue mucho mayor que en Twitter [1].' },
      { titulo: 'Contenido', accion: 'Agrega historias de pacientes del programa, con su autorización, y fechas conmemorativas.', porque: 'Las historias personales y los días conmemorativos generaron más respuesta [1].' },
      { titulo: 'Formato y tono', accion: 'Explica la investigación en videos cortos que piden una acción concreta.', porque: 'El video y la petición concreta se asociaron con más respuesta [1,3].' },
      { titulo: 'Riesgos', accion: 'No nombra medicamentos con fórmula y define quién responde comentarios sobre efectos indeseados.', porque: 'La norma lo prohíbe y las redes también muestran eventos adversos [4,5].' },
    ],
    conclusion: 'El plan conserva el propósito educativo, pero lo presenta en la red, el formato y el tono que el público responde.',
  },
  practica: {
    titulo: 'Una campaña de vacunación',
    objetivo: [1, 2, 3],
    enunciado: 'Una secretaría de salud quiere promover la vacunación contra la influenza en adultos mayores a través de redes sociales.',
    preguntas: [
      '¿En qué redes concentrarías el esfuerzo?',
      '¿Qué formato usarías?',
      '¿Qué elemento del mensaje incluirías?',
    ],
    pistas: [
      'Piensa en las redes con más respuesta.',
      'Recuerda lo que funcionó en Brigada Digital de Salud.',
      'Revisa lo que aumentó los «me gusta» en Facebook.',
    ],
    solucion: [
      'Facebook e Instagram, que tuvieron mucha más respuesta que Twitter [1].',
      'Videos con narración y con profesionales de salud [2].',
      'Una petición concreta, como dónde y cuándo vacunarse, y la corrección de mitos frecuentes [3].',
    ],
  },
  caso: {
    titulo: 'El comentario inesperado',
    objetivo: [4],
    contexto: 'Bajo un video educativo sobre diabetes, una paciente comenta que se le inflaron los pies desde que cambió de medicamento.',
    pregunta: '¿Qué hace Londoño?',
    opciones: [
      { texto: 'Borrar el comentario para no alarmar a los demás seguidores.', correcta: false, retro: 'Borrarlo pierde una señal de seguridad.' },
      { texto: 'Contactar a la paciente y pasar el caso a farmacovigilancia.', correcta: true, retro: 'Correcto: las redes pueden mostrar eventos adversos nuevos o inesperados [4].' },
      { texto: 'Responderle que cambie de medicamento por otro de la clínica.', correcta: false, retro: 'Eso sería una recomendación clínica y promocional.' },
    ],
  },
  errores: [
    { error: 'Publicar más en la red donde menos responde la audiencia.', correccion: 'Facebook e Instagram tuvieron mucha más respuesta que Twitter [1].' },
    { error: 'Compartir solo enlaces sin contexto.', correccion: 'En Twitter, los enlaces se asociaron con menos respuesta [3].' },
    { error: 'Abandonar la educación porque se comenta poco.', correccion: 'La educación en salud se compartió 39 % más [1].' },
    { error: 'Promover un medicamento con fórmula en redes.', correccion: 'Está prohibido en redes sociales y mensajería [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué orientación tuvieron los mensajes de salud pública en Facebook y en Twitter?', respuesta: 'Facebook fue más local y personal; Twitter, más orientado a datos y políticas.' },
    { objetivo: 2, pregunta: '¿Cuánto aumentó la probabilidad de «me gusta» al combinar video y emoji?', respuesta: 'Casi 7 veces frente a las publicaciones de solo texto.' },
    { objetivo: 3, pregunta: '¿Qué elementos se asociaron con más «me gusta» en Facebook?', respuesta: 'Pedir una acción concreta y dar énfasis.' },
    { objetivo: 4, pregunta: '¿Para qué sirven los eventos adversos publicados en redes, según la revisión?', respuesta: 'Para detectar eventos nuevos o inesperados y hacerlo más rápido, como complemento de otras fuentes.' },
  ],
  resumen: [
    'Facebook e Instagram dieron mucha más respuesta que Twitter en una asociación de pacientes [1].',
    'Las historias personales y los videos generaron más respuesta que los enlaces y el texto [1].',
    'Pedir una acción, destacar y corregir la desinformación se asociaron con más respuesta [3].',
    'En redes no se promueven medicamentos con fórmula, y los eventos adversos en comentarios se pasan a farmacovigilancia [4,5].',
  ],
  referencias: [GABARRON, ANDRADE, DEPAULA, GOLDER, DEC334, RES1896],
  keywords: ['redes sociales en salud', 'marketing digital farmacéutico', 'interacción en redes', 'video en salud', 'farmacovigilancia en redes', 'Decreto 334 de 2022'],
};
