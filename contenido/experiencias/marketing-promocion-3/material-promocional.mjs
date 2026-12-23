/**
 * Unidad 3, clase 1. Material promocional para profesionales.
 *
 * Fuentes leídas en esta tarea: Resolución 1896 de 2023, artículos 10 a 12;
 * criterios éticos de la OMS de 1988, párrafos 10 a 12; Mali y otros, 2010,
 * 513 folletos promocionales en la India, con sus figuras 2 y 3; Fadoul y
 * otros, 2022, 60 folletos en el Líbano; Al-Tuhaifi y otros, 2019, folletos
 * en Arabia Saudita; Cardarelli y otros, 2006, folletos frente a sus estudios.
 *
 * Benítez y su laboratorio son ficticios.
 */
import { MALI, RES1896, FADOUL, OMS1988, ALTUHAIFI, CARDARELLI } from './fuentes.mjs';

export default {
  titulo: 'Material promocional para profesionales: exactitud y referencias',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 3 del Curso de Publicidad y Promoción Ética de Medicamentos. Un folleto para médicos parece más serio que un anuncio, porque trae gráficas y referencias. En esta clase vas a aprender a comprobar que cada dato y cada cita digan lo que el folleto dice que dicen.',
  },
  objetivo: 'Al terminar vas a poder comprobar que cada afirmación de un material para profesionales coincide con su fuente y que el material trae la información que exige la norma.',
  gancho: {
    titulo: 'Doce referencias en letra pequeña',
    texto: 'Benítez es médico revisor de un laboratorio en Tunja. Le llega un folleto de un antihipertensivo con doce referencias al pie, una gráfica de barras y la frase «reduce el riesgo cardiovascular a la mitad». El equipo de ventas lo necesita el lunes. ¿Por dónde empieza?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/referencias-citadas-en-folletos-promocionales.webp', ancho: 636, alto: 800,
      credito: { fuente: 'Mali SN, Dudhgaonkar S, Bachewar NP. Indian J Pharmacol. 2010;42(5):267–72, figura 2', url: 'https://doi.org/10.4103/0253-7613.70020', licencia: 'CC BY 2.0' },
      alt: 'Árbol en inglés que clasifica 1003 referencias citadas en folletos promocionales: artículos de revista, libros, sitios web, datos internos y otras; dentro de los artículos, revisiones, estudios preclínicos, irrecuperables e investigaciones.',
      pie: 'Las 1003 referencias de 513 folletos. La mayoría venía de revistas, o journal articles, pero 159 no se pudieron encontrar, irretrievable, y 77 eran estudios en animales o en el laboratorio, preclinical. Otras eran datos internos, data on file, o descripciones vagas, vague description [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/imagenes-en-folletos-promocionales.webp', ancho: 747, alto: 514,
      credito: { fuente: 'Mali SN, Dudhgaonkar S, Bachewar NP. Indian J Pharmacol. 2010;42(5):267–72, figura 3', url: 'https://doi.org/10.4103/0253-7613.70020', licencia: 'CC BY 2.0' },
      alt: 'Barras en inglés con el tipo de imágenes que traían los folletos promocionales: el medicamento, otras imágenes, mujeres, bebés, pacientes, órganos, médicos y familias.',
      pie: 'Tipos de imagen en los folletos, o type of picture. Después del medicamento, medicine, la categoría más común fue «otras», other: carros, paisajes o horóscopos sin relación con el producto. Siguen mujeres, women; bebés, baby; y pacientes, patient [1].',
    },
  ],
  activacion: [
    { pregunta: 'Si un folleto trae referencias al pie, ¿qué tan seguro estás de que esas referencias respaldan lo que dice?', respuesta: 'No mucho: los estudios encuentran referencias que no se pueden encontrar, estudios en animales usados para hablar de pacientes y datos que no coinciden con el estudio original.' },
  ],
  objetivos: [
    'Identificar la información que debe traer un material para profesionales según la norma y la OMS.',
    'Comprobar que cada referencia se pueda encontrar y respalde la afirmación.',
    'Detectar cuándo un folleto presenta datos distintos a los del estudio original.',
    'Aplicar un proceso de revisión antes de entregar el material.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Material para profesionales', definicion: 'Publicidad de un medicamento con fórmula dirigida solo a quienes pueden prescribirlo, con su información de seguridad y su bibliografía [2].' },
    { icono: 'BookOpen', termino: 'Referencia recuperable', definicion: 'Cita con los datos suficientes para que el lector encuentre el documento y lo lea [1].' },
    { icono: 'Search', termino: 'Datos en archivo', definicion: 'Información interna de la empresa citada como fuente, que el lector no puede consultar [1].' },
    { icono: 'Scale', termino: 'Equilibrio', definicion: 'Dar a la seguridad la misma importancia y ubicación que a la eficacia [3].' },
  ],
  mapa: {
    centro: 'Material para profesionales',
    ramas: [
      { titulo: 'Contenido', icono: 'ClipboardList', nodos: ['Indicaciones', 'Contraindicaciones', 'Advertencias'] },
      { titulo: 'Referencias', icono: 'BookOpen', nodos: ['Recuperables', 'Pertinentes', 'Sin datos en archivo'] },
      { titulo: 'Gráficas', icono: 'BarChart3', nodos: ['Fieles al estudio', 'Riesgo absoluto', 'Ejes claros'] },
      { titulo: 'Proceso', icono: 'ClipboardCheck', nodos: ['Aviso al Invima', 'Sitio web', 'Responsable'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un material con reglas propias',
      parrafos: [
        'En Colombia, la publicidad de un medicamento con fórmula solo puede ir dirigida a quienes la ley faculta para prescribir [2]. Puede hacerse por correo o mensaje individual, por plataformas digitales con clave o por medio impreso entregado solo a esos profesionales [2].',
        'No necesita aprobación previa del Invima, pero sí debe cumplir un contenido mínimo [2]. La hace el titular del registro sanitario o un tercero autorizado que lo represente, y debe respetar los principios de veracidad y equilibrio de la misma resolución [2]. Tiene que especificar las acciones, indicaciones, usos terapéuticos, contraindicaciones, efectos colaterales y riesgos de administración [2]. También los riesgos de farmacodependencia y las demás precauciones y advertencias, según lo autorizado en el registro sanitario [2].',
        'Además, siempre debe citarse la bibliografía en que se basa la información e identificarse el principio activo con su nombre genérico [2]. Es decir, la norma convierte las referencias en una obligación, no en un adorno.',
      ],
    },
    {
      titulo: 'Lo que pide la OMS',
      parrafos: [
        'Los criterios éticos de la OMS llegan a la misma conclusión por otro camino. El texto y las ilustraciones de un anuncio para profesionales deben ser coherentes con la ficha técnica aprobada, y el texto debe ser legible [4]. Un anuncio que hace una afirmación promocional debe traer al menos un resumen de la información científica [4]. Algunos países van más lejos y exigen la información completa del producto durante un tiempo desde la primera promoción, o durante toda su vida comercial [4].',
        'La OMS sugiere una lista de lo que suelen contener [4]. Incluye el nombre genérico y la marca, el contenido por dosis, los demás ingredientes que causan problemas y los usos aprobados. Siguen la forma farmacéutica, los efectos adversos, las precauciones, contraindicaciones y advertencias, y las interacciones mayores [4].',
        'Cierra con el nombre y la dirección del fabricante o distribuidor y la referencia a la literatura científica cuando corresponda [4].',
      ],
    },
    {
      titulo: 'Lo que encuentran los estudios',
      parrafos: [
        'La práctica queda lejos de esa lista. En la India, un estudio revisó 513 folletos entregados en la consulta externa de un hospital público [1]. Ninguno cumplía todos los criterios de la OMS [1]. El 92 % hacía afirmaciones de eficacia, y solo el 37,8 % hablaba de seguridad [1].',
        'Solo el 8,8 % traía la información breve de prescripción del producto [1]. Y el 41,3 % mostraba imágenes sin relación con el medicamento [1]. Los autores concluyen que las empresas buscaban más el objetivo comercial que el educativo de la promoción [1].',
        'En el Líbano, otro estudio evaluó 60 folletos recibidos por médicos de familia [3]. Solo cuatro cumplían todos los criterios de la OMS, y 24 cumplían menos de la mitad [3]. La seguridad tenía el mismo nivel que la eficacia en apenas dos folletos, el 3,3 % [3].',
        'El nombre genérico aparecía con la misma frecuencia que la marca en el 46,7 % de los folletos [3]. Y se escribía del mismo tamaño que la marca en solo tres [3]. Los textos destacaban sobre todo la eficacia del medicamento [3]. En Colombia, ese nombre genérico es obligatorio en la publicidad para prescriptores [2].',
      ],
    },
    {
      titulo: 'Las referencias, una por una',
      parrafos: [
        'La figura de portada muestra qué se esconde detrás de las citas. Los 513 folletos de la India traían 1003 referencias, y el 84,4 % eran artículos de revista [1]. Pero solo el 28,5 % eran investigaciones presentadas de forma válida [1]. Las revisiones sumaban el 17,7 %, los ensayos clínicos aleatorizados el 16 % y los metaanálisis apenas el 2,8 % [1].',
        'Del total, 159 referencias, el 15,8 %, no se pudieron encontrar [1]. Otras 77 eran estudios en animales o en el laboratorio [1]. Y hubo citas a datos internos de la empresa, a descripciones vagas y a artículos de prensa [1].',
        'Los resultados cambian de un país a otro. En Arabia Saudita se recogieron 89 folletos, y 48 se excluyeron del análisis [5]. Los 41 restantes citaban 240 referencias, cerca de seis por folleto, y se rastreó el 83,8 % [5]. De esas, el 93 % respaldaba la afirmación [5].',
        'Aun así, el 4 % de las afirmaciones era exagerado, el 1,5 % era falso y otro 1,5 % era ambiguo [5]. Los autores concluyen que la mayoría de afirmaciones de esos folletos no tenía referencia [5]. En el Líbano, solo la mitad de los folletos traía los datos necesarios para identificar sus referencias, y no siempre se podían recuperar [3].',
      ],
    },
    {
      titulo: 'Del estudio al folleto',
      parrafos: [
        'Que la referencia exista no basta. Hay que comparar el folleto con el estudio. En cinco consultorios de medicina familiar de Texas, los médicos recogieron los folletos que les dejaban los visitadores [6]. Luego, dos revisores cegados compararon 20 folletos con los estudios en que se basaban [6].',
        'El 75 % de los estudios era válido, y el 80 % lo había financiado la empresa [6]. El 60 % de los estudios y de sus folletos mostraba desenlaces que le importan al paciente, y el 40 % comparaba con otro tratamiento [6]. El 15 % de los folletos presentaba datos distintos a los del estudio publicado [6].',
        'Las gráficas merecen atención aparte. De 19 folletos con gráficas, cuatro mostraban la reducción del riesgo relativo y solo uno la del riesgo absoluto [6]. En el Líbano, solo el 11,8 % de las gráficas se basaba en estudios de alto nivel metodológico [3]. Ese estudio usó criterios de una guía de la OMS de 2009 para evaluar las gráficas [3]. Una buena gráfica es fácil de leer, tiene los ejes bien rotulados y un título que dice qué muestra [3]. Reproduce la gráfica tal como apareció en el estudio original. Y permite ver si una diferencia es clínicamente importante [3].',
        'La frase del gancho es un caso típico. «Reduce el riesgo a la mitad» puede ser una reducción relativa del 50 % que, en números absolutos, sea pequeña. Benítez debe ir al estudio y comprobar la cifra, la población y el desenlace. También debe mirar contra qué se comparó: no es lo mismo ganarle a un placebo que a otro antihipertensivo. Y si el desenlace es un evento cardiovascular o solo una cifra de presión arterial.',
      ],
    },
    {
      titulo: 'Revisar antes de entregar',
      parrafos: [
        'La norma también fija un proceso. El titular del registro debe informar antes al Invima por qué medios impresos o digitales difundirá la publicidad a los prescriptores [2]. Si usa medios digitales, debe dar el enlace y una clave para que el Invima verifique el contenido [2].',
        'Si usa impreso o correo, debe dejar esa información en un sitio web o plataforma, para que el Invima haga el control posterior [2]. Si la publicidad incumple la norma, el Invima ordena retirarla, sin perjuicio de las sanciones [2]. Esa publicidad puede alojarse en el mismo sitio web con dominio com.co que el titular usa para la información no publicitaria [2].',
        'Por eso la revisión no puede depender del afán del equipo de ventas. Cada afirmación se lleva a su referencia, cada referencia se busca y se lee, y cada gráfica se compara con la tabla del estudio. Lo que no se pueda verificar, sale del folleto. Los autores del estudio de Texas lo resumen así: el médico debe ser cauto al sacar conclusiones de un folleto promocional [6].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Revisión referencia por referencia',
      alt: 'Tabla con cuatro preguntas para revisar cada referencia de un folleto y qué hacer si la respuesta es no.',
      columnas: ['Pregunta', 'Si la respuesta es no'],
      filas: [
        ['¿La referencia se puede encontrar con los datos citados?', 'Completar la cita o retirar la afirmación'],
        ['¿Es un estudio en personas con la indicación aprobada?', 'No usar estudios en animales para hablar de pacientes'],
        ['¿El dato del folleto es el mismo del estudio?', 'Corregir el dato o la gráfica'],
        ['¿Se puede consultar fuera de la empresa?', 'Evitar los datos en archivo como único respaldo'],
      ],
      fuente: 'Elaborada con base en Mali y otros, 2010 [1], y Cardarelli y otros, 2006 [6].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Qué traían 513 folletos promocionales',
      alt: 'Barras con el porcentaje de folletos que hacían afirmaciones de eficacia, 92 %; de seguridad, 37,8 %; que mostraban imágenes irrelevantes, 41,3 %; y que traían información de prescripción, 8,8 %.',
      eje: 'Folletos, en %',
      barras: [
        { etiqueta: 'Afirmaban eficacia', valor: 92, rotulo: '92 %', tono: 'normal' },
        { etiqueta: 'Imágenes irrelevantes', valor: 41.3, rotulo: '41,3 %', tono: 'alerta' },
        { etiqueta: 'Hablaban de seguridad', valor: 37.8, rotulo: '37,8 %', tono: 'alerta' },
        { etiqueta: 'Información de prescripción', valor: 8.8, rotulo: '8,8 %', tono: 'alerta' },
      ],
      nota: 'Folletos recogidos en la consulta externa de un hospital público de Nagpur, India.',
      fuente: 'Mali y otros, 2010 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Esta afirmación puede quedar en el folleto?',
      alt: 'Flujo de dos preguntas para decidir si una afirmación de un folleto para profesionales se mantiene, se corrige o se retira.',
      preguntas: [
        {
          pregunta: '¿La afirmación tiene una referencia que se pueda encontrar y leer?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Retírala: la bibliografía es obligatoria [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El estudio dice lo mismo, en la misma población y con la misma cifra?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se mantiene, con la referencia completa.', tono: 'bien' },
            { cuando: 'No', hacer: 'Corrige el dato o retíralo [6].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Una cita al pie no prueba nada',
      texto: 'Una referencia solo respalda una afirmación si se puede encontrar, si estudió personas con la indicación aprobada y si su cifra es la misma del folleto.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la Resolución 1896 de 2023, ¿qué debe traer siempre la publicidad de un medicamento con fórmula?',
      opciones: [
        { texto: 'La bibliografía en que se basa y el nombre genérico del principio activo.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'La aprobación previa del Invima impresa en la primera página.', correcta: false, retro: 'Esa publicidad no requiere aprobación previa.' },
        { texto: 'El precio de venta al público y los puntos de venta.', correcta: false, retro: 'La norma pide información científica y de seguridad.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En el estudio de la India, ¿qué parte de las 1003 referencias no se pudo encontrar?',
      opciones: [
        { texto: 'Ninguna, porque todas eran artículos de revista.', correcta: false, retro: 'El 84,4 % eran de revistas, no todas.' },
        { texto: 'El 15,8 %, es decir, 159 referencias.', correcta: true, retro: 'Exacto [1].' },
        { texto: 'Más de la mitad de las referencias revisadas.', correcta: false, retro: 'Fue una proporción menor, pero relevante.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué encontró la comparación de 20 folletos con sus estudios en Texas?',
      opciones: [
        { texto: 'Que todos los folletos coincidían con el estudio publicado.', correcta: false, retro: 'Hubo diferencias en una parte de ellos.' },
        { texto: 'Que el 15 % presentaba datos distintos a los del estudio.', correcta: true, retro: 'Correcto [6].' },
        { texto: 'Que ninguno de los estudios era válido en lo metodológico.', correcta: false, retro: 'El 75 % de los estudios era válido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Piensa en los desenlaces', texto: 'Revisa el caso clínico de hipertensión arterial y anota qué desenlaces debería mostrar, con cifras absolutas, un folleto de antihipertensivo.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Repasa la regulación', texto: 'El examen de asuntos regulatorios incluye preguntas sobre registro sanitario e información de medicamentos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Benítez revisa el folleto del antihipertensivo',
    enunciado: 'El folleto dice «reduce el riesgo cardiovascular a la mitad», trae doce referencias y una gráfica de barras.',
    pasos: [
      { titulo: 'Contenido mínimo', accion: 'Comprueba que estén las indicaciones, contraindicaciones, efectos adversos, advertencias y el nombre genérico.', porque: 'La norma los exige en la publicidad para prescriptores [2].' },
      { titulo: 'Buscar las referencias', accion: 'Busca las doce; dos son datos en archivo y una es un estudio en ratas.', porque: 'En la India, una parte de las referencias era irrecuperable o preclínica [1].' },
      { titulo: 'Comparar la cifra', accion: 'Abre el ensayo y encuentra que «la mitad» es una reducción relativa, con una diferencia absoluta pequeña.', porque: 'Los folletos suelen mostrar el riesgo relativo y no el absoluto [6].' },
      { titulo: 'Equilibrar', accion: 'Pide que la seguridad tenga el mismo espacio y ubicación que la eficacia.', porque: 'Es uno de los fallos más frecuentes en los folletos [3].' },
    ],
    conclusion: 'El folleto sale el lunes siguiente, con nueve referencias verificadas, la reducción absoluta junto a la relativa y la información de seguridad completa.',
  },
  practica: {
    titulo: 'Tres afirmaciones para revisar',
    objetivo: [2, 3, 4],
    enunciado: 'Un folleto trae tres afirmaciones: una cita «datos en archivo», otra cita un estudio en células y la tercera cita un ensayo clínico pero redondea su cifra hacia arriba.',
    preguntas: [
      '¿Qué haces con la afirmación que cita datos en archivo?',
      '¿Puede un estudio en células respaldar una afirmación sobre pacientes?',
      '¿Qué haces con la cifra redondeada?',
    ],
    pistas: [
      'Piensa si el médico puede consultar esa fuente.',
      'Revisa qué tipo de estudios aparecen en la figura de portada.',
      'Recuerda el estudio que comparó folletos y estudios.',
    ],
    solucion: [
      'Buscar una fuente publicada o retirarla, porque el lector no puede verificar datos internos [1].',
      'No. Los estudios en animales o en el laboratorio no muestran el efecto en pacientes [1].',
      'Usar la cifra exacta del estudio; presentar datos distintos fue un fallo en el 15 % de los folletos [6].',
    ],
  },
  caso: {
    titulo: 'El afán del lunes',
    objetivo: [4],
    contexto: 'El gerente de ventas propone entregar el folleto el lunes y corregir las referencias en la siguiente edición.',
    pregunta: '¿Qué responde Benítez?',
    opciones: [
      { texto: 'Que se entregue así y se corrija después, porque solo lo leen médicos.', correcta: false, retro: 'La norma aplica justo a la publicidad para médicos.' },
      { texto: 'Que no sale hasta verificar las referencias y ajustar el contenido mínimo.', correcta: true, retro: 'Correcto. El Invima puede ordenar el retiro de una publicidad que incumple [2].' },
      { texto: 'Que se quiten todas las referencias para evitar problemas.', correcta: false, retro: 'La bibliografía es obligatoria.' },
    ],
  },
  errores: [
    { error: 'Pensar que una cita al pie garantiza la afirmación.', correccion: 'En la India, solo el 28,5 % de las referencias eran investigaciones presentadas de forma válida [1].' },
    { error: 'Usar estudios en animales para hablar de pacientes.', correccion: 'Una parte de las referencias de los folletos eran estudios preclínicos [1].' },
    { error: 'Mostrar solo la reducción del riesgo relativo.', correccion: 'Cuatro de 19 folletos mostraban el riesgo relativo y solo uno el absoluto [6].' },
    { error: 'Dar a la seguridad menos espacio que a la eficacia.', correccion: 'Solo el 3,3 % de los folletos del Líbano las equilibraba [3].' },
    { error: 'Omitir el nombre genérico o escribirlo diminuto.', correccion: 'La norma exige identificar el principio activo con su nombre genérico [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿A quién puede dirigirse la publicidad de un medicamento con fórmula en Colombia?', respuesta: 'Solo a los profesionales facultados por la ley para prescribirlo.' },
    { objetivo: 2, pregunta: '¿Qué parte de las referencias de los folletos de la India eran artículos de revista?', respuesta: 'El 84,4 %.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de los folletos estudiados en Texas presentaba datos distintos a los del estudio?', respuesta: 'El 15 %.' },
    { objetivo: 4, pregunta: '¿Qué debe hacer el titular antes de difundir publicidad digital a prescriptores?', respuesta: 'Informar al Invima el medio, con el enlace y una clave para verificar el contenido.' },
  ],
  resumen: [
    'La publicidad de un medicamento con fórmula va solo a prescriptores y debe traer información de seguridad, bibliografía y nombre genérico [2].',
    'Los estudios encuentran folletos sin información de seguridad, con imágenes irrelevantes y con referencias que no se pueden encontrar [1,3].',
    'Una referencia solo respalda una afirmación si coincide con ella; en algunos folletos los datos no coinciden con el estudio [5,6].',
    'La revisión se hace antes de entregar, porque el Invima puede ordenar el retiro de la publicidad [2].',
  ],
  referencias: [MALI, RES1896, FADOUL, OMS1988, ALTUHAIFI, CARDARELLI],
  keywords: ['material promocional', 'referencias bibliográficas', 'folletos para médicos', 'Resolución 1896 de 2023', 'criterios éticos OMS', 'promoción de medicamentos'],
};
