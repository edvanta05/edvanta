/**
 * Unidad 1, clase 2. Calidad de la información de salud en internet y
 * desinformación.
 *
 * Artículos leídos en el texto completo de PMC: Suarez-Lledo y Alvarez-Galvez,
 * 2021, con su figura 2; Mackey y Liang, 2013, con su figura 6. Leídos en el
 * resumen de PubMed: Osman y otros, 2022; Charnock y otros, 1999; Walter y
 * otros, 2021; Arruda y otros, 2025. Página de la OMS sobre infodemia, leída el
 * 23-dic-2026. Decreto 334 de 2022, capítulo V, y Resolución 1896 de 2023,
 * leídos completos en la compilación jurídica del INVIMA.
 *
 * Mejía y la cadena de droguerías son ficticias.
 */
import { SUAREZ, INFODEMIA, CHARNOCK, RES1896, OSMAN, ARRUDA, MACKEY, DEC334, WALTER } from './fuentes.mjs';

export default {
  titulo: 'Calidad de la información de salud en internet y desinformación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de Marketing Digital Farmacéutico. Hoy vas a ver cuánta desinformación de salud circula en redes, por qué lo popular no es lo mismo que lo confiable y cómo se vende ilegalmente un medicamento en internet. También vas a aprender a evaluar una fuente y a corregir un mensaje falso de la forma que mejor funciona.',
  },
  objetivo: 'Al terminar vas a poder evaluar la calidad de una información de salud en internet y responder a la desinformación con estrategias que tienen evidencia.',
  gancho: {
    titulo: 'El video que pide dejar la pastilla',
    texto: 'Mejía maneja las redes de una cadena de droguerías en Medellín. Un lunes encuentra decenas de comentarios sobre un video viral. Dice que una infusión natural controla la presión y que los medicamentos sobran. Una clienta pregunta si puede dejar su antihipertensivo. Otro comparte el enlace de una página que vende ese mismo medicamento sin fórmula. ¿Qué debería hacer Mejía?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales trabajan en una mesa de biblioteca. Una revisa un computador portátil y el otro toma notas en una libreta.',
      pie: 'Evaluar una fuente toma minutos. Compartir una falsa toma un segundo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/prevalencia-de-desinformacion-en-salud-por-tema-y-red.webp', ancho: 600, alto: 327,
      credito: { fuente: 'Suarez-Lledo V, Alvarez-Galvez J. J Med Internet Res. 2021;23(1):e17187, figura 2', url: 'https://doi.org/10.2196/17187', licencia: 'CC BY 4.0' },
      alt: 'Gráfico circular de barras con la prevalencia de desinformación de cada estudio, agrupada en redes sociales, microblogs y plataformas de video, y coloreada por tema: medicamentos, trastornos alimentarios, enfermedades no transmisibles, pandemias, tratamientos y vacunas.',
      pie: 'Cada barra es un estudio y su altura es el porcentaje de publicaciones con desinformación. Las barras más altas corresponden a medicamentos y a vacunas [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/alcance-mundial-de-un-anuncio-falso-de-farmacia-en-linea.webp', ancho: 680, alto: 402,
      credito: { fuente: 'Mackey TK, Liang BA. J Med Internet Res. 2013;15(5):e105, figura 6', url: 'https://doi.org/10.2196/jmir.2610', licencia: 'CC BY 2.0' },
      alt: 'Mapa mundial coloreado según el número de visitas. Estados Unidos aparece en el tono más oscuro y también hay visitas desde China, Canadá, Europa y Australia.',
      pie: 'De dónde llegaron las visitas a los anuncios falsos de una farmacia en línea que vendía sin fórmula. Los investigadores los crearon para medir cuánto alcance logra uno así [7].',
    },
  ],
  activacion: [
    { pregunta: '¿Un video con millones de vistas es más confiable que uno con cien?', respuesta: 'No. Una revisión de 202 estudios encontró que la calidad de los videos de salud no aumenta con su popularidad.' },
    { pregunta: '¿Qué tan difícil crees que es publicar en redes un anuncio que venda medicamentos sin fórmula?', respuesta: 'Un experimento mostró que muy poco. Los anuncios falsos de los investigadores siguieron visibles y recibieron visitas de varios países.' },
  ],
  objetivos: [
    'Definir la desinformación en salud y la infodemia y explicar por qué se propagan.',
    'Aplicar criterios para evaluar la calidad de una información de salud.',
    'Reconocer la venta ilegal de medicamentos en redes y lo que prohíbe la norma.',
    'Elegir estrategias con evidencia para corregir la desinformación.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Desinformación en salud', definicion: 'Afirmación sobre salud basada en anécdotas, falsa o engañosa por falta de conocimiento científico que la respalde [1].' },
    { icono: 'Globe', termino: 'Infodemia', definicion: 'Exceso de información, incluida la falsa o engañosa, en entornos digitales y físicos durante un brote, que causa confusión y conductas de riesgo [2].' },
    { icono: 'ClipboardCheck', termino: 'DISCERN', definicion: 'Instrumento de 15 preguntas y una calificación global para juzgar la calidad de la información escrita sobre opciones de tratamiento [3].' },
    { icono: 'Eye', termino: 'Publicidad engañosa', definicion: 'Material físico o digital que por su presentación u omisión de información relevante induce o puede inducir a error al consumidor [4].' },
  ],
  mapa: {
    centro: 'Información de salud en internet',
    ramas: [
      { titulo: 'El problema', icono: 'AlertTriangle', nodos: ['Desinformación', 'Infodemia', 'Desconfianza'] },
      { titulo: 'Dónde abunda', icono: 'BarChart3', nodos: ['Medicamentos', 'Vacunas', 'Enfermedades'] },
      { titulo: 'Popular no es confiable', icono: 'Eye', nodos: ['Vistas y me gusta', 'Primer enlace', 'Videos sesgados'] },
      { titulo: 'Cómo evaluar', icono: 'ClipboardCheck', nodos: ['Bibliografía', 'Principio activo', 'Riesgos completos'] },
      { titulo: 'Cómo corregir', icono: 'ShieldCheck', nodos: ['Expertos', 'Público involucrado', 'Rapidez'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es la desinformación en salud',
      parrafos: [
        'Una revisión sistemática la definió así: una afirmación sobre salud basada en anécdotas, falsa o engañosa por falta de conocimiento científico que la respalde [1]. No hace falta mentir a propósito. Basta con presentar una experiencia personal como si fuera evidencia.',
        'La OMS describe un fenómeno más amplio, la infodemia: demasiada información, incluida la falsa o engañosa, durante un brote [2]. Causa confusión y conductas de riesgo que pueden dañar la salud. También genera desconfianza en las autoridades sanitarias y debilita la respuesta de salud pública [2].',
        'La OMS señala además un efecto doble del mundo digital. Las redes y el internet hacen que la información viaje más rápido. Eso ayuda a llenar antes los vacíos de información, pero también amplifica los mensajes dañinos [2].',
      ],
    },
    {
      titulo: 'Cuánta hay y sobre qué',
      parrafos: [
        'La revisión de Suarez-Lledo reunió 69 estudios sobre desinformación de salud en redes sociales [1]. Los temas más estudiados fueron las vacunas, con el 32 %, y los medicamentos o el tabaco, con el 22 % [1]. Les siguieron las enfermedades no transmisibles, las pandemias, los trastornos alimentarios y los tratamientos médicos.',
        'La desinformación fue más frecuente en los estudios sobre tabaco y medicamentos como los opioides y la marihuana. En algunos estudios llegó al 87 % de las publicaciones [1]. En vacunas fue muy común, con el 43 %, y la vacuna contra el virus del papiloma humano fue la más afectada [1].',
        'En enfermedades, como el cáncer, la desinformación fue moderada, con el 40 %. En dietas y trastornos alimentarios, el 36 %. Los tratamientos médicos tuvieron el nivel más bajo, con el 30 % [1]. Por plataforma, la prevalencia más alta estuvo en Twitter [1]. Los estudios usaron métodos distintos: análisis de redes, evaluación del contenido, evaluación de la calidad y análisis de sentimientos [1]. Por eso sus cifras se comparan con cuidado.',
        'Para quien comunica sobre medicamentos, el dato es directo. Tu tema está entre los más expuestos a mensajes falsos. Cada pieza que publiques compite con ellos.',
      ],
    },
    {
      titulo: 'Popular no es lo mismo que confiable',
      parrafos: [
        'Una revisión de 202 estudios evaluó la calidad de 22.300 videos de salud en YouTube [5]. La conclusión fue que el contenido de salud de esa plataforma tiene una calidad promedio o por debajo del promedio [5].',
        'Solo el 32 % de los videos se mostró neutral frente al tema de salud [5]. Y la mayoría de los estudios encontró que la calidad no se relaciona con la popularidad, o incluso se relaciona al revés [5]. Los autores concluyen que las vistas y los me gusta no deben tomarse como indicadores de calidad [5]. Para medir la calidad, los investigadores usaron escalas estandarizadas, como DISCERN, o las recomendaciones de asociaciones profesionales [5]. Y pidieron a la plataforma mejorar su sistema de recomendación para promover el contenido de mejor calidad [5].',
        'Recuerda lo que viste en la clase anterior. Uno de cada cinco pacientes que buscan en Google se queda con el primer enlace [6]. Si el primer resultado es popular pero falso, esa es la información que llega a la consulta.',
      ],
    },
    {
      titulo: 'Cómo evaluar una fuente',
      parrafos: [
        'Existen instrumentos para juzgar la calidad de la información de salud. Uno de los más usados es DISCERN, creado para evaluar información escrita sobre opciones de tratamiento [3]. Tiene 15 preguntas y una calificación global [3]. Para crearlo, un panel de expertos analizó información sobre tres condiciones con distinto nivel de evidencia: el infarto, la endometriosis y el síndrome de fatiga crónica [3].',
        'DISCERN mostró ser confiable y válido. Pero sus autores encontraron que el acuerdo entre evaluadores era mayor en quienes tenían experiencia con el instrumento y conocimiento profesional [3]. Los pacientes también pueden usarlo, aunque mejora con entrenamiento [3]. En su prueba, el acuerdo fue mayor en el panel de expertos que en los proveedores de información, y menor en los miembros de grupos de autoayuda [3]. Evaluar es una habilidad que se aprende.',
        'La norma colombiana ofrece otra guía práctica. Para la información no publicitaria de medicamentos de venta libre, exige que sea completa, veraz, transparente, oportuna, verificable, comprensible y precisa [4]. Para la publicidad dirigida a quienes prescriben, exige citar la bibliografía e identificar el principio activo con su nombre genérico [4].',
        'Y define la publicidad engañosa: la que por su presentación o por omitir información relevante induce o puede inducir a error [4]. Callar un riesgo también engaña. Una fuente que solo habla de beneficios ya tiene una señal de alerta.',
      ],
    },
    {
      titulo: 'La venta ilegal de medicamentos en redes',
      parrafos: [
        'En 2013, dos investigadores hicieron un experimento revelador. Crearon un anuncio ficticio de una farmacia en línea que vendía medicamentos sin fórmula y lo publicaron en Facebook, Twitter, Google Plus y MySpace [7]. Cada anuncio llevaba a una página propia que solo mostraba un error.',
        'El contenido, muy cuestionable y quizá ilegal, siguió disponible en Facebook, Twitter y MySpace [7]. En diez meses, los anuncios lograron 2795 visitas de usuarios únicos, desde países de ingresos altos y medios y desde mercados emergentes [7]. Los autores concluyeron que hay pocas barreras para hacer este tipo de mercadeo ilegal [7]. Y advirtieron que ya se había extendido fuera de Estados Unidos gracias a un mercadeo en internet sin regulación [7].',
        'En Colombia, el Decreto 334 de 2022 prohíbe dar información, hacer publicidad o promoción de medicamentos con fórmula médica en medios masivos, plataformas digitales, mensajería instantánea y redes sociales [8]. También prohíbe vender, publicitar y promocionar medicamentos en redes o mensajería, salvo por los canales oficiales de los actores autorizados [8].',
        'El mismo decreto prohíbe usar frases que induzcan a error o creen falsas expectativas sobre la verdadera naturaleza del producto [8]. Una página que vende sin fórmula y promete resultados reúne varias infracciones a la vez.',
        'Hay una forma sencilla de reconocer a un vendedor legal. Su sitio web debe mostrar los datos de contacto del establecimiento y un enlace a la entidad territorial de salud que lo vigila [4]. Enseñarle eso a un paciente es una forma concreta de protegerlo.',
      ],
    },
    {
      titulo: 'Cómo corregir la desinformación',
      parrafos: [
        'Corregir funciona, aunque no hace milagros. En redes hay varias formas de hacerlo: correcciones en tiempo real, verificación colectiva y etiquetas automáticas [9]. Un metaanálisis reunió 24 estudios con 6086 participantes sobre correcciones de desinformación de salud en redes [9]. El efecto promedio fue positivo y significativo, con un tamaño de 0,40 [9]. Los autores advierten que no puede descartarse un sesgo de publicación [9].',
        'Tres condiciones hicieron más eficaces las correcciones. Funcionaron mejor cuando el público estaba involucrado con el tema de salud [9]. También cuando la desinformación venía de medios de noticias y no de conocidos. Y sobre todo cuando quien corregía era un experto y no un aficionado [9].',
        'La OMS agrega la rapidez. La información digital puede llenar los vacíos de información más pronto, antes de que los ocupen los mensajes dañinos [2]. Esperar también es una decisión, y suele ser la peor.',
        'Vuelve Mejía. Tiene una ventaja que pocos tienen: el químico farmacéutico de la cadena es un experto y sus clientes están involucrados con su propia salud. Puede responder pronto, con evidencia y por el canal oficial de la droguería.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Temas de los 69 estudios sobre desinformación de salud en redes',
      alt: 'Seis barras con el porcentaje de estudios por tema. Vacunas 32 %; medicamentos o tabaco 22 %; enfermedades no transmisibles 19 %; pandemias 10 %; trastornos alimentarios 9 %; tratamientos médicos 7 %.',
      eje: 'Porcentaje de estudios',
      barras: [
        { etiqueta: 'Vacunas', valor: 32, rotulo: '32 %', tono: 'alerta' },
        { etiqueta: 'Medicamentos o tabaco', valor: 22, rotulo: '22 %', tono: 'alto' },
        { etiqueta: 'Enfermedades no transmisibles', valor: 19, rotulo: '19 %', tono: 'normal' },
        { etiqueta: 'Pandemias', valor: 10, rotulo: '10 %', tono: 'normal' },
        { etiqueta: 'Trastornos alimentarios', valor: 9, rotulo: '9 %', tono: 'normal' },
        { etiqueta: 'Tratamientos médicos', valor: 7, rotulo: '7 %', tono: 'normal' },
      ],
      nota: 'El gráfico muestra cuánto se estudió cada tema, no cuánta desinformación hay en cada uno.',
      fuente: 'Suarez-Lledo y Alvarez-Galvez, 2021 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Las vistas no miden la verdad',
      texto: 'Un video puede ser el más visto y el más equivocado. Antes de compartir o responder, revisa la fuente, no el contador.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Señales de calidad que puedes revisar en minutos',
      alt: 'Tabla con cuatro señales de calidad de una información sobre medicamentos, qué revisar en cada una y la norma o el estudio que la respalda.',
      columnas: ['Señal', 'Qué revisar', 'Respaldo'],
      filas: [
        ['Cita su bibliografía', 'Que la información diga de dónde sale', 'Resolución 1896, artículo 10 [4]'],
        ['Nombra el principio activo', 'Que use el nombre genérico y no solo la marca', 'Resolución 1896, artículo 10 [4]'],
        ['Habla de riesgos', 'Que no omita contraindicaciones ni advertencias', 'Definición de publicidad engañosa [4]'],
        ['No confunde popularidad con calidad', 'Que su autoridad no dependa de vistas ni me gusta', 'Revisión de videos de YouTube [5]'],
      ],
      fuente: 'Elaboración de esta clase con base en la Resolución 1896 de 2023 y en Osman y otros, 2022.',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Qué hace más eficaz una corrección',
      alt: 'Esquema con cuatro condiciones que hacen más eficaz la corrección de un mensaje falso de salud y el resultado común.',
      nodos: [
        { icono: 'GraduationCap', titulo: 'Corrige un experto', efecto: 'Más eficaz', texto: 'Las correcciones de expertos funcionaron mejor que las de aficionados [9].', tono: 'bien' },
        { icono: 'Users', titulo: 'Público involucrado', efecto: 'Más receptivo', texto: 'La corrección funcionó mejor en quienes estaban involucrados con el tema [9].', tono: 'bien' },
        { icono: 'Timer', titulo: 'Responder pronto', efecto: 'Llena el vacío', texto: 'La información rápida puede llenar los vacíos antes que los mensajes dañinos [2].', tono: 'alerta' },
        { icono: 'FileCheck', titulo: 'Evidencia verificable', efecto: 'Resiste la revisión', texto: 'La información debe ser veraz, completa y verificable [4].', tono: 'normal' },
      ],
      resultado: 'Una respuesta pronta, de un experto y con evidencia tiene más opciones de cambiar lo que la gente cree.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la OMS, ¿qué efecto tiene la infodemia sobre la salud pública?',
      opciones: [
        { texto: 'Genera desconfianza en las autoridades y debilita la respuesta.', correcta: true, retro: 'Correcto. Además causa confusión y conductas de riesgo.' },
        { texto: 'Mejora la respuesta, porque hay más información disponible.', correcta: false, retro: 'El exceso de información, incluida la falsa, confunde en lugar de ayudar.' },
        { texto: 'Solo afecta a quienes no usan redes sociales.', correcta: false, retro: 'Ocurre en entornos digitales y físicos, y las redes la aceleran.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué encontró la revisión de videos de YouTube sobre la relación entre calidad y popularidad?',
      opciones: [
        { texto: 'Que la calidad no sube con la popularidad.', correcta: true, retro: 'Exacto. Las vistas y los me gusta no indican calidad.' },
        { texto: 'Que los videos más vistos son los de mejor calidad.', correcta: false, retro: 'La mayoría de los estudios no encontró esa relación.' },
        { texto: 'Que todos los videos de salud son neutrales.', correcta: false, retro: 'Solo el 32 % se mostró neutral frente al tema.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En Colombia, ¿por dónde se puede vender un medicamento en redes sociales?',
      opciones: [
        { texto: 'Solo por los canales oficiales de los actores autorizados.', correcta: true, retro: 'Correcto. Fuera de esos canales, la venta y la publicidad en redes están prohibidas.' },
        { texto: 'Por cualquier perfil, si el vendedor tiene el producto original.', correcta: false, retro: 'La norma limita la venta en redes a los canales oficiales autorizados.' },
        { texto: 'Por mensajería, siempre que se pida una foto de la fórmula.', correcta: false, retro: 'La mensajería tampoco es un canal válido fuera de los oficiales.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Contrasta un mensaje con la evidencia', texto: 'Lee este caso clínico de hipertensión y anota qué dice la evidencia sobre suspender un tratamiento. Úsalo para responder a un video como el de Mejía.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Verifica una afirmación popular', texto: 'Busca en redes una afirmación sobre el acetaminofén y compárala con la ficha. Revisa si cita fuentes, si nombra el principio activo y si menciona los riesgos.', boton: 'Ver acetaminofén', ruta: '/vademecum/acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Mejía responde al video viral',
    enunciado: 'Mejía decide actuar el mismo lunes. Organiza su respuesta en cuatro pasos.',
    pasos: [
      { titulo: 'Evaluar el contenido', accion: 'Revisa si el video cita fuentes y si habla de riesgos. No cita nada y omite el peligro de suspender un tratamiento.', porque: 'Omitir información relevante que induce a error es una señal de engaño [4].' },
      { titulo: 'Pedir al experto', accion: 'Le pide al químico farmacéutico de la cadena que grabe una respuesta breve con evidencia.', porque: 'Las correcciones de expertos funcionan mejor que las de aficionados [9].' },
      { titulo: 'Responder pronto', accion: 'Publica la respuesta ese mismo día en el canal oficial y la fija en los comentarios.', porque: 'La información rápida puede llenar el vacío antes que los mensajes dañinos [2].' },
      { titulo: 'No amplificar la venta ilegal', accion: 'Borra el enlace a la página que vende sin fórmula y explica que ese canal no es legal.', porque: 'Vender medicamentos con fórmula por redes o mensajería fuera de los canales oficiales está prohibido [8].' },
    ],
    conclusion: 'La clienta que preguntaba recibe una respuesta clara: no suspender el tratamiento sin hablar con su médico. Y la droguería queda como fuente confiable.',
  },
  practica: {
    titulo: 'El blog del suplemento',
    objetivo: [2, 4],
    enunciado: 'Un blog muy compartido afirma que un suplemento «elimina el colesterol en dos semanas». Tiene miles de me gusta, el testimonio de una persona y ningún enlace a estudios.',
    preguntas: [
      '¿Qué señales de baja calidad tiene?',
      '¿Por qué sus me gusta no prueban nada?',
      '¿Quién debería responder y cómo?',
    ],
    pistas: [
      'Recuerda la definición de desinformación en salud.',
      'Piensa en la revisión de videos de YouTube.',
      'Revisa qué hizo más eficaces las correcciones.',
    ],
    solucion: [
      'Se basa en una anécdota, no cita bibliografía y promete un resultado exagerado. Eso encaja en la definición de desinformación [1].',
      'La popularidad no se relaciona con la calidad de la información de salud [5].',
      'Un experto, pronto y con evidencia, porque así las correcciones funcionan mejor [9].',
    ],
  },
  caso: {
    titulo: 'El enlace en los comentarios',
    objetivo: [3, 4],
    contexto: 'En el perfil oficial de la droguería, un usuario comenta el enlace de un perfil de Instagram que vende un antihipertensivo con fórmula médica, sin pedir la fórmula y con descuento.',
    pregunta: '¿Qué debería hacer Mejía?',
    opciones: [
      { texto: 'Dejar el comentario, porque no lo publicó la droguería.', correcta: false, retro: 'Dejarlo visible amplifica una venta prohibida en el propio canal oficial.' },
      { texto: 'Retirar el enlace y explicar por qué esa venta no es legal.', correcta: true, retro: 'Correcto. Protege a los clientes y responde con información.' },
      { texto: 'Ofrecer el mismo producto con un descuento mayor.', correcta: false, retro: 'Competir así no corrige el riesgo y la promoción tiene sus propias reglas.' },
    ],
  },
  errores: [
    { error: 'Tomar las vistas y los me gusta como prueba de calidad.', correccion: 'La calidad de los videos de salud no aumenta con su popularidad [5].' },
    { error: 'Creer que solo es desinformación lo que se dice con mala intención.', correccion: 'Basta con una afirmación basada en anécdotas o sin respaldo científico [1].' },
    { error: 'Ignorar un mensaje falso para no darle visibilidad.', correccion: 'La información rápida puede llenar el vacío antes que los mensajes dañinos [2].' },
    { error: 'Pedir que corrija cualquier persona del equipo.', correccion: 'Las correcciones de expertos funcionan mejor [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo define la revisión de Suarez-Lledo la desinformación en salud?', respuesta: 'Una afirmación sobre salud basada en anécdotas, falsa o engañosa por falta de conocimiento científico.' },
    { objetivo: 1, pregunta: '¿En qué temas fue más frecuente la desinformación?', respuesta: 'En tabaco y medicamentos como los opioides y la marihuana, hasta el 87 % en algunos estudios.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de los videos de salud de YouTube se mostró neutral?', respuesta: 'El 32 %.' },
    { objetivo: 2, pregunta: '¿Cuántas preguntas tiene el instrumento DISCERN?', respuesta: '15 preguntas y una calificación global.' },
    { objetivo: 3, pregunta: '¿Cuántas visitas lograron los anuncios ficticios de Mackey y Liang?', respuesta: '2795 visitas de usuarios únicos en diez meses.' },
    { objetivo: 4, pregunta: 'Nombra dos condiciones que hicieron más eficaces las correcciones.', respuesta: 'Que corrigiera un experto y que el público estuviera involucrado con el tema.' },
  ],
  resumen: [
    'La desinformación en salud se basa en anécdotas o carece de respaldo científico, y la infodemia confunde y genera desconfianza [1,2].',
    'Los medicamentos están entre los temas con más desinformación en redes [1].',
    'Lo popular no es lo confiable: evalúa bibliografía, principio activo y riesgos [4,5].',
    'Vender medicamentos por redes fuera de los canales oficiales está prohibido, y corregir funciona mejor con expertos y rapidez [8,9].',
  ],
  referencias: [SUAREZ, INFODEMIA, CHARNOCK, RES1896, OSMAN, ARRUDA, MACKEY, DEC334, WALTER],
  keywords: ['desinformación en salud', 'infodemia', 'calidad de la información de salud', 'DISCERN', 'venta ilegal de medicamentos en redes', 'Decreto 334 de 2022'],
};
