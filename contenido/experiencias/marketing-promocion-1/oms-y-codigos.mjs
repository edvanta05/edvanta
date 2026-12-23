/**
 * Unidad 1, clase 2. Los criterios éticos de la OMS y los códigos de la
 * industria.
 *
 * Fuentes leídas completas: criterios éticos de la OMS de 1988, en IRIS;
 * Resolución 1896 de 2023, artículo 37, y Resolución 2881 de 2018, en la
 * compilación jurídica del INVIMA. Artículos leídos en el texto completo de
 * PMC: Francer y otros, 2014, cuyos autores trabajan para asociaciones de la
 * industria y así lo declaran; Leonardo Alves y otros, 2018, de cuya figura 2
 * salen los porcentajes por criterio; Agudelo-González, 2024; O'Hagan y
 * Runefelt, 2026. Leído en el resumen de PubMed: Zetterqvist y otros, 2015.
 *
 * Arango, su gerente y la empresa son ficticios.
 */
import { OMS1988, FRANCER, ZETTERQVIST, RES1896, RES2881, AGUDELO, OHAGAN, ALVES } from './fuentes.mjs';

export default {
  titulo: 'Los criterios éticos de la OMS y los códigos de la industria',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de Publicidad y Promoción Ética de Medicamentos. En la anterior viste por qué se regula la promoción. Hoy vas a leer de cerca la vara internacional: los criterios éticos de la OMS. Vas a ver cómo la industria escribió sus propios códigos y qué pasa cuando alguien revisa si se cumplen. Y cerrarás con la regla colombiana de transparencia.',
  },
  objetivo: 'Al terminar vas a poder evaluar una práctica promocional con los criterios de la OMS, distinguirla de lo que exige un código de la industria y saber cuándo se reporta en Colombia.',
  gancho: {
    titulo: 'La nueva meta de Arango',
    texto: 'Arango es visitadora médica en Barranquilla. Su gerente le anuncia un cambio. Desde enero, ocho de cada diez pesos de su salario dependerán de las unidades que se vendan en su zona. Además tendrá presupuesto para invitar a cenar a los médicos que más formulen. Arango recuerda la frase con que la recibieron en la empresa: «Aquí seguimos el código de la industria». Ahora se pregunta si eso sigue siendo cierto.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre joven de chaqueta oscura sonríe mientras lee una hoja frente a su computador portátil, en una oficina luminosa con plantas.',
      pie: 'Un código de conducta solo sirve si quien lo firma lo lee con atención. En esta clase vas a leer dos: el de la OMS y el que escribió la industria para sí misma.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/anuncio-obedezca-al-medico-1920.webp', ancho: 701, alto: 1983,
      credito: { fuente: 'Agudelo-González ÁL. Hist Cienc Saude Manguinhos. 2024;31:e2024011, figura 2', url: 'https://doi.org/10.1590/S0104-59702024000100011', licencia: 'CC BY 4.0' },
      alt: 'Anuncio vertical de prensa con el dibujo de un médico de sombrero de copa y maletín que habla con una mujer en la puerta de una casa, sobre el título obedezca al médico.',
      pie: 'Anuncio publicado en la prensa colombiana en junio de 1920. Se titula «Obedezca al médico». Dice que el doctor «sabe más que usted» y recomendará las píldoras anunciadas para la anemia, la neurastenia, el reumatismo y la dispepsia. Hoy la publicidad de medicamentos en Colombia no puede apoyarse en recomendaciones de profesionales de la salud.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/caja-de-pildoras-con-arsenico-recomendadas-por-medicos.webp', ancho: 745, alto: 453,
      credito: { fuente: 'O’Hagan LA, Runefelt L. J Hist Med Allied Sci. 2024;81(3):255–81, figura 1', url: 'https://doi.org/10.1093/jhmas/jrae033', licencia: 'CC BY 4.0' },
      alt: 'Caja de cartón antigua de 300 píldoras Phospho-Energon, con borde de hojas verdes y texto en sueco que menciona hierro y arsénico.',
      pie: 'Caja sueca de 300 píldoras Phospho-Energon. Dice que contienen hierro y arsénico, y que fueron «probadas y recomendadas por médicos suecos». Usar la autoridad de los médicos como argumento de venta es una práctica antigua.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/incumplimiento-de-campanas-de-concienciacion-por-criterio.webp', ancho: 787, alto: 709,
      credito: { fuente: 'Leonardo Alves T, Poplavska E, Mezinska S, et al. BMC Public Health. 2018;18:1322, figura 2', url: 'https://doi.org/10.1186/s12889-018-6202-2', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras horizontales que compara Letonia y Países Bajos en siete criterios de incumplimiento de campañas sobre enfermedades.',
      pie: 'Incumplimiento de campañas de concienciación sobre enfermedades en Letonia y en Países Bajos, según siete criterios basados en los de la OMS. En Letonia, el 78 % no decía quién era el autor o el patrocinador, y el 36 % tenía información engañosa o incompleta [8].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un código que escribe la propia industria puede ser estricto?', respuesta: 'Puede serlo en el papel. La pregunta clave es quién vigila que se cumpla y qué pasa cuando no. Lo verás con datos del Reino Unido y Suecia.' },
    { pregunta: 'Si un laboratorio paga la inscripción de un médico a un congreso, ¿crees que eso se registra en algún lado en Colombia?', respuesta: 'Sí, si supera el monto que fija la norma. Se reporta al Registro de Transferencias de Valor del Ministerio de Salud.' },
  ],
  objetivos: [
    'Aplicar los criterios de la OMS a afirmaciones, anuncios y actividades de promoción.',
    'Explicar cómo se organizan los códigos de la industria y qué cubren.',
    'Valorar con datos qué tan bien funciona la autorregulación de la industria.',
    'Decidir cuándo una transferencia de valor se reporta en Colombia.',
  ],
  conceptos: [
    { icono: 'Globe', termino: 'Criterios éticos de la OMS', definicion: 'Principios generales para la promoción de medicamentos aprobados en 1988. No son obligaciones legales: cada país los adapta [1].' },
    { icono: 'FileCheck', termino: 'Código de la industria', definicion: 'Normas voluntarias que adoptan las empresas y sus asociaciones. Fijan requisitos mínimos para sus miembros [2].' },
    { icono: 'Scale', termino: 'Autorregulación', definicion: 'Sistema en el que la propia industria administra su código, recibe quejas e impone sanciones a sus miembros [3].' },
    { icono: 'Tag', termino: 'Incentivo', definicion: 'Dinero, bienes o servicios que se ofrecen o prometen para provocar una acción, como formular o vender un producto [4].' },
    { icono: 'Database', termino: 'Transferencia de valor', definicion: 'Pago o entrega de algo de valor de la industria a profesionales y organizaciones de salud, que en Colombia se reporta a un registro público [5].' },
  ],
  mapa: {
    centro: 'Criterios de la OMS y códigos de la industria',
    ramas: [
      { titulo: 'Afirmaciones', icono: 'Scale', nodos: ['Veraces y equilibradas', 'Comprobables', 'Seguro, con precisiones'] },
      { titulo: 'Anuncios', icono: 'FileText', nodos: ['A profesionales: ficha completa', 'Al público: decisiones racionales', 'Sin miedo ni engaño'] },
      { titulo: 'Visita y eventos', icono: 'Users', nodos: ['Sin incentivos', 'Salario no atado a ventas', 'Patrocinio declarado'] },
      { titulo: 'Códigos', icono: 'Layers', nodos: ['Internacional, nacional y de empresa', 'Requisitos mínimos', 'No cubren a todos'] },
      { titulo: 'Control', icono: 'Eye', nodos: ['Vigilancia activa', 'Sanciones pequeñas', 'Transparencia en Colombia'] },
    ],
  },
  secciones: [
    {
      titulo: 'La vara común: lo que toda afirmación debe cumplir',
      parrafos: [
        'Los criterios de la OMS empiezan por las afirmaciones. Toda afirmación promocional debe ser confiable, exacta, veraz, informativa, equilibrada, actualizada, comprobable y de buen gusto [1]. No puede contener datos engañosos ni imposibles de verificar. Tampoco omisiones que lleven a un uso injustificado o a riesgos indebidos [1].',
        'Hay tres reglas más que se citan a menudo. Las comparaciones deben ser objetivas, justas y demostrables. El material promocional no puede disfrazar su verdadera naturaleza [1]. Y los datos científicos públicos deben entregarse a quien los pida y tenga derecho a recibirlos [1].',
        'Luego viene una frase que guía el resto del documento. No se deben ofrecer a los profesionales beneficios financieros o materiales para influir en su prescripción. Y ellos no deben pedirlos [1]. Las actividades científicas y educativas tampoco se deben usar a propósito para promocionar [1].',
        'Dos condiciones de partida completan el marco. Solo se promueven activamente en un país los medicamentos que allí están legalmente disponibles. Y la promoción debe ir de acuerdo con las políticas nacionales de salud y cumplir la regulación del país [1].',
      ],
    },
    {
      titulo: 'Anuncios para profesionales y para el público',
      parrafos: [
        'Un anuncio dirigido a médicos y otros profesionales debe ser coherente con la ficha científica aprobada del medicamento. Su texto debe ser legible por completo [1]. La OMS da una lista de lo que suele incluir: el nombre genérico, la marca, el contenido de principio activo, los usos aprobados, los efectos adversos, las precauciones, las contraindicaciones, las interacciones y las referencias científicas [1].',
        'Para el público, la idea central es otra. El anuncio debe ayudar a decidir con racionalidad sobre medicamentos de venta libre, sin aprovecharse de la preocupación de la gente por su salud [1]. No debería anunciar medicamentos con fórmula ni dirigirse a los niños. Solo puede decir que algo cura, previene o alivia si eso se demuestra. Y no debe usar un lenguaje que cause miedo o angustia [1].',
        'Las dos imágenes de esta sección muestran un recurso que los criterios desaconsejan y que la norma colombiana prohíbe. Un anuncio colombiano de 1920 ordenaba «Obedezca al médico» para vender píldoras contra males muy distintos [6]. Una caja sueca presumía de estar recomendada por médicos [7]. Hoy, la publicidad de medicamentos en Colombia no se puede apoyar en recomendaciones ni testimonios de profesionales de la salud [4].',
      ],
    },
    {
      titulo: 'El visitador, las muestras y los eventos',
      parrafos: [
        'La OMS dedica una parte entera al visitador médico. Debe tener una formación adecuada y conocimientos suficientes para informar con exactitud. Su empleador responde por su formación básica y continua [1]. A los profesionales les debe entregar información completa y sin sesgo de cada producto que presenta [1].',
        'Hay dos reglas que tocan el bolsillo. El visitador no debe ofrecer incentivos a quienes prescriben o dispensan. Y la mayor parte de su remuneración no debería depender directamente del volumen de ventas, para evitar la sobrepromoción [1]. Ahí está la respuesta a la duda de Arango.',
        'Las muestras gratuitas de medicamentos con fórmula pueden darse a los prescriptores en cantidades modestas y, en general, cuando las piden [1]. En los congresos y simposios, el patrocinio debe declararse antes, durante y en las memorias. La hospitalidad debe ser secundaria y modesta. Y el apoyo para asistir no puede quedar condicionado a promover un producto [1].',
        'Una última regla cierra una puerta trasera. Los estudios posteriores a la comercialización no se deben usar como promoción disfrazada [1].',
      ],
    },
    {
      titulo: 'Los códigos que la industria escribió para sí misma',
      parrafos: [
        'La industria no esperó a los gobiernos. El primer código para medicamentos con fórmula se creó en el Reino Unido en 1958 [2]. La Federación Internacional de la Industria del Medicamento revisó su propio código en 2006 y lo actualizó en 2012 [2].',
        'Los códigos funcionan por niveles. El internacional fija un mínimo. Los nacionales deben ser coherentes con él y suelen ser más detallados. Las empresas añaden sus propias reglas [2]. Las compañías afiliadas aplican el código internacional en todos los países donde operan, aunque la ley local no lo exija [2].',
        'Pero hay huecos. Esos códigos no alcanzan a las empresas nacionales ni a los fabricantes de genéricos que no son miembros de una asociación afiliada [2]. La revisión de 2006 declaró inaceptables las cenas extravagantes, los viajes a destinos exóticos, las entradas al teatro, las rondas de golf y los gastos de acompañantes [2]. Las reglas internacionales aún permiten objetos promocionales baratos y útiles para la práctica, como bolígrafos o libretas. Pero la tendencia es prohibirlos, y Estados Unidos y el Reino Unido ya lo hicieron [2]. Con las muestras pasa algo parecido: algunos países no las permiten, y los códigos de otros limitan su número, su frecuencia y el tiempo tras el lanzamiento [2].',
        'Conviene leer con ojo crítico. El artículo que describe estos códigos lo escribieron personas que trabajan para asociaciones de la industria, y así lo declaran [2]. Eso no lo invalida. Pero sí obliga a preguntar qué pasa en la práctica.',
      ],
    },
    {
      titulo: '¿Funciona la autorregulación?',
      parrafos: [
        'Un estudio revisó los sistemas de autorregulación del Reino Unido y de Suecia entre 2004 y 2012. Se suelen citar como ejemplos de sistemas eficaces [3]. Los organismos de la industria declararon 597 casos de infracción en el Reino Unido y 536 en Suecia. Es más de un caso por semana en cada país [3].',
        'La mayoría de las infracciones fueron promoción engañosa [3]. En Suecia, el 47 % de las quejas nació de la vigilancia activa del propio sistema. En el Reino Unido, solo el 0,2 % [3]. Las multas sumaron en promedio 765.000 euros al año en el Reino Unido y 447.000 en Suecia. Equivalían al 0,0051 % y al 0,014 % de las ventas anuales [3]. Siete empresas cometieron infracciones graves más de diez veces cada una [3].',
        'Otro estudio miró campañas sobre enfermedades publicadas en Letonia en 2015, con criterios basados en los de la OMS. De 157 campañas evaluadas, 149 incumplían algún criterio [8]. Los fallos más comunes fueron información engañosa o incompleta, falta de equilibrio y ausencia de autor o patrocinador. Seis campañas nombraban directamente una marca [8].',
      ],
    },
    {
      titulo: 'En Colombia: la ley y la transparencia',
      parrafos: [
        'En Colombia, los incentivos a los trabajadores de la salud se rigen por la Resolución 2881 de 2018 [4]. Esa norma creó el Registro de Transferencias de Valor del Sector Salud [5].',
        'Deben reportar los titulares de registro, fabricantes, importadores y distribuidores, los mayoristas, sus filiales y los gremios que los agrupan [5]. Se reportan los pagos a quienes prescriben, trabajan en salud, compran medicamentos o enseñan. También los que van a sociedades científicas, organizaciones de pacientes, aseguradoras, prestadores y medios que cubren salud [5].',
        'Se reporta cuando lo entregado a un mismo receptor supera un salario mínimo mensual en un semestre [5]. Las comidas y el material impreso solo cuentan si cada entrega supera tres salarios mínimos diarios [5]. La norma lista once modalidades, entre ellas viajes, inscripciones a congresos, honorarios y muestras médicas [5]. El Ministerio publica los datos en formato abierto [5].',
        'Vuelve Arango. Las cenas para los que más formulan son un incentivo para prescribir, justo lo que la OMS pide no ofrecer [1]. Y un salario atado en su mayor parte a las ventas contradice la recomendación sobre la remuneración del visitador [1].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué debe llevar un anuncio según su público',
      alt: 'Tabla que compara la información que la OMS espera en un anuncio para profesionales y en uno para el público.',
      columnas: ['Elemento', 'Para profesionales', 'Para el público'],
      filas: [
        ['Nombre genérico y marca', 'Sí', 'Sí'],
        ['Usos aprobados', 'Todos los aprobados', 'Las indicaciones principales'],
        ['Efectos adversos y reacciones graves', 'Sí', 'No se exige en la lista'],
        ['Precauciones, contraindicaciones y advertencias', 'Sí', 'Las principales'],
        ['Interacciones importantes', 'Sí', 'No se exige en la lista'],
        ['Fabricante o distribuidor', 'Nombre y dirección', 'Nombre y dirección'],
        ['Referencias científicas', 'Cuando corresponda', 'No se exige en la lista'],
        ['Precio', 'No se menciona', 'Si aparece, exacto y honesto'],
      ],
      fuente: 'Criterios éticos de la OMS, 1988, párrafos 12 y 16 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Puedo ofrecerle esto a un profesional?',
      alt: 'Flujo de dos preguntas para decidir si una entrega a un profesional de la salud es aceptable.',
      preguntas: [
        {
          pregunta: '¿La entrega busca influir en lo que formula o dispensa?',
          respuestas: [
            { cuando: 'Sí, o depende de cuánto formule', hacer: 'No se ofrece. Es un incentivo para prescribir.', tono: 'alto' },
            { cuando: 'No, tiene un fin científico o educativo', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué tipo de entrega es?',
          respuestas: [
            { cuando: 'Muestras de un medicamento con fórmula', hacer: 'Cantidades modestas y, en general, a solicitud.', tono: 'normal' },
            { cuando: 'Apoyo para un congreso', hacer: 'Patrocinio declarado, hospitalidad modesta y sin obligación de promover.', tono: 'normal' },
            { cuando: 'Cualquier entrega en Colombia', hacer: 'Se reporta si supera un salario mínimo al mismo receptor en el semestre.', tono: 'alerta' },
          ],
        },
      ],
      fuente: 'Criterios éticos de la OMS y Resolución 2881 de 2018 [1,5].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Un código es un piso, no un techo',
      texto: 'Los códigos de la industria fijan requisitos mínimos [2]. Cumplirlos no exime de la ley, y la ley tampoco agota lo que es ético.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Quejas que nacieron de la vigilancia activa del propio sistema',
      alt: 'Dos barras. Suecia: 47 % de las quejas por vigilancia activa. Reino Unido: 0,2 %.',
      eje: 'Porcentaje de las quejas, 2004 a 2012',
      barras: [
        { etiqueta: 'Suecia', valor: 47, rotulo: '47 %', tono: 'bien' },
        { etiqueta: 'Reino Unido', valor: 0.2, rotulo: '0,2 %', tono: 'alto' },
      ],
      nota: 'La vigilancia activa es la revisión que hace el propio organismo de la industria al material que ya circula.',
      fuente: 'Zetterqvist y otros, 2015 [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un anuncio de venta libre muestra a una mujer angustiada y dice: «No espere a que sea tarde». ¿Qué criterio de la OMS incumple?',
      opciones: [
        { texto: 'El de no usar lenguaje que cause miedo o angustia.', correcta: true, retro: 'Correcto. La OMS pide no usar ese lenguaje en anuncios al público.' },
        { texto: 'El de incluir siempre las referencias científicas.', correcta: false, retro: 'La lista de la OMS no exige referencias en los anuncios al público.' },
        { texto: 'El de anunciar solo medicamentos con fórmula médica.', correcta: false, retro: 'Es al revés: los anuncios al público son para venta libre.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un laboratorio nacional no pertenece a ninguna asociación afiliada al código internacional. ¿Qué lo obliga?',
      opciones: [
        { texto: 'El código internacional de la industria, de forma automática.', correcta: false, retro: 'Ese código solo alcanza a miembros y empresas ligadas a asociaciones afiliadas.' },
        { texto: 'La ley de su país, aunque no esté cubierto por el código.', correcta: true, retro: 'Exacto. La ley aplica a todos. El código, solo a quienes lo adoptan.' },
        { texto: 'Nada, porque los criterios de la OMS no son obligatorios.', correcta: false, retro: 'Los criterios no obligan, pero la ley colombiana sí.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué indica que las multas equivalieran a menos del 0,02 % de las ventas anuales?',
      opciones: [
        { texto: 'Que las sanciones eran pequeñas frente al tamaño del negocio.', correcta: true, retro: 'Correcto. Una sanción tan baja puede no disuadir a quien infringe.' },
        { texto: 'Que casi no hubo infracciones durante esos nueve años.', correcta: false, retro: 'Hubo más de un caso por semana en cada país.' },
        { texto: 'Que las empresas pagaron más de lo que vendieron en el año.', correcta: false, retro: 'Es al revés: las multas fueron una fracción mínima de las ventas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica cómo responder con evidencia', texto: 'Un buen visitador responde con la ficha aprobada. Repasa la del omeprazol y piensa qué contestarías si un médico te pregunta por sus interacciones.', boton: 'Ver omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'Repasa el marco regulatorio', texto: 'Pon a prueba lo que sabes de asuntos regulatorios farmacéuticos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Un congreso en Cartagena',
    enunciado: 'Un laboratorio quiere invitar a doce médicos a un congreso científico en Cartagena. Paga inscripción, pasajes y hotel. El borrador del plan incluye una noche de golf y la entrada de los acompañantes.',
    pasos: [
      { titulo: 'Revisar el fin del evento', accion: 'Confirmar que el congreso tiene contenido científico independiente y que la invitación no depende de cuánto formula cada médico.', porque: 'El apoyo para asistir no puede quedar condicionado a promover un producto [1].' },
      { titulo: 'Ajustar la hospitalidad', accion: 'Quitar el golf y los acompañantes. Dejar comidas modestas ligadas a la agenda.', porque: 'La hospitalidad debe ser secundaria y modesta, y los códigos de la industria rechazan esos gastos [1,2].' },
      { titulo: 'Declarar el patrocinio', accion: 'Pedir que el apoyo del laboratorio se anuncie en el programa, en el evento y en las memorias.', porque: 'El patrocinio debe declararse con antelación y durante la reunión [1].' },
      { titulo: 'Reportar', accion: 'Sumar lo entregado a cada médico en el semestre. Si inscripción, pasajes y hotel pasan de un salario mínimo mensual, se reporta.', porque: 'Se reporta lo que supera un salario mínimo mensual al mismo receptor en el semestre [5].' },
    ],
    conclusion: 'El congreso puede hacerse. Lo que cambia es que queda centrado en la ciencia, declarado y visible en el registro público.',
  },
  practica: {
    titulo: 'Tres propuestas para el comité de ética',
    objetivo: [1, 4],
    enunciado: 'El comité de ética de un laboratorio recibe tres propuestas: un folleto para médicos que solo muestra el beneficio principal y omite las contraindicaciones; un estudio posterior a la comercialización cuyo protocolo lo diseñó el área de ventas; y un almuerzo de trabajo de bajo costo con cinco médicos para presentar la ficha del producto.',
    preguntas: [
      '¿Qué criterio de la OMS incumple el folleto?',
      '¿Qué problema tiene el estudio?',
      '¿El almuerzo se reporta en Colombia?',
    ],
    pistas: [
      'Repasa qué debe contener un anuncio para profesionales.',
      'Recuerda la regla sobre los estudios después de la comercialización.',
      'Revisa el umbral especial para comidas y bebidas.',
    ],
    solucion: [
      'Omite información que la OMS espera en anuncios a profesionales, como contraindicaciones y advertencias, y deja de ser equilibrado [1].',
      'Si lo diseña ventas, corre el riesgo de ser promoción disfrazada, algo que la OMS rechaza [1].',
      'Solo se suma para el reporte si lo que recibe cada médico en esa comida supera tres salarios mínimos diarios. Aun así, se reporta cuando el total del semestre para ese médico pasa de un salario mínimo mensual [5].',
    ],
  },
  caso: {
    titulo: 'Arango ante el gerente',
    objetivo: [1, 3],
    contexto: 'Arango decide hablar con su gerente antes de enero. Quiere llevar un argumento sólido, no una opinión.',
    pregunta: '¿Qué argumento lleva?',
    opciones: [
      { texto: 'Que las cenas están bien porque los médicos aceptan, y nadie se queja.', correcta: false, retro: 'Que nadie se queje no las vuelve aceptables. Son un incentivo ligado a lo que se formula.' },
      { texto: 'Que la OMS desaconseja atar el salario a las ventas y ofrecer incentivos.', correcta: true, retro: 'Correcto. Es la base ética que el propio código de la industria dice respetar.' },
      { texto: 'Que basta con reportar las cenas al registro para que sean legítimas.', correcta: false, retro: 'Reportar da transparencia, pero no convierte un incentivo en algo correcto.' },
    ],
  },
  errores: [
    { error: 'Creer que seguir el código de la industria basta para cumplir.', correccion: 'El código fija mínimos para sus miembros. La ley obliga a todos y puede exigir más [2,4].' },
    { error: 'Ver el reporte de transferencias como una autorización.', correccion: 'El registro da transparencia. No vuelve aceptable un incentivo para prescribir [1,5].' },
    { error: 'Usar un estudio posterior a la venta para promocionar.', correccion: 'La OMS pide que esos estudios no se usen como promoción disfrazada [1].' },
    { error: 'Pensar que la autorregulación detecta casi todo.', correccion: 'En el Reino Unido, casi ninguna queja nació de la vigilancia del propio sistema [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra cinco cualidades que la OMS exige a toda afirmación promocional.', respuesta: 'Confiable, exacta, veraz, equilibrada y comprobable. También informativa, actualizada y de buen gusto.' },
    { objetivo: 1, pregunta: '¿Qué dice la OMS sobre la remuneración del visitador médico?', respuesta: 'Que la mayor parte no debería depender directamente del volumen de ventas.' },
    { objetivo: 2, pregunta: '¿En qué año y país nació el primer código de la industria para medicamentos con fórmula?', respuesta: 'En 1958, en el Reino Unido.' },
    { objetivo: 2, pregunta: '¿A quién no alcanzan los códigos internacionales de la industria?', respuesta: 'A empresas nacionales y fabricantes de genéricos que no son miembros de una asociación afiliada.' },
    { objetivo: 3, pregunta: '¿Cuántas campañas de Letonia incumplían algún criterio?', respuesta: '149 de 157 evaluadas.' },
    { objetivo: 4, pregunta: '¿Cuál es el umbral general de reporte al Registro de Transferencias de Valor?', respuesta: 'Más de un salario mínimo mensual entregado al mismo receptor en un semestre.' },
  ],
  resumen: [
    'La OMS exige afirmaciones veraces, equilibradas y comprobables, y rechaza los incentivos para prescribir [1].',
    'Los códigos de la industria fijan mínimos por niveles y no alcanzan a todas las empresas [2].',
    'La autorregulación deja ver muchas infracciones y sanciones pequeñas frente a las ventas [3].',
    'En Colombia, las transferencias de valor a profesionales y organizaciones se reportan a un registro público [5].',
  ],
  referencias: [OMS1988, FRANCER, ZETTERQVIST, RES1896, RES2881, AGUDELO, OHAGAN, ALVES],
  keywords: ['criterios éticos de la OMS', 'código de la industria farmacéutica', 'visita médica', 'autorregulación', 'transferencias de valor', 'Resolución 2881 de 2018'],
};
