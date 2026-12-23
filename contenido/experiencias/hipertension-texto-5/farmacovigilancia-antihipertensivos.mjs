/**
 * Farmacovigilancia de antihipertensivos en Colombia. Unidad 5, clase 32.
 *
 * Los casos de Cuastumal, Filigelma y los demás son ficticios, construidos para estudiar.
 *
 * NORMAS leídas en el texto oficial: Resolución 1403 de 2007 (manual, título II, capítulo III, numeral 5: farmacovigilancia)
 * y Decreto 780 de 2016. El Ministerio trató la Resolución 1403 como vigente en un concepto de noviembre de 2016.
 * NO SE PUDO COMPROBAR: la página del INVIMA, su formulario ni su plataforma actual (el sitio no abrió desde el entorno
 * de trabajo). Por eso la clase no da enlaces ni nombres de formularios, y pide confirmarlos con el programa institucional.
 *
 * Texto completo: Lomeli-Silva 2024, Ruiz-Garzón 2019, Rydberg 2018, Vargas-Neri 2026, Iijima 2025, Chavez 2025 y la guía ICH E2D.
 * Solo el resumen: Hazell 2006, Moreno-Mattar 2019 y Machado-Alba 2016.
 */
import { res1403, decreto780, ichE2D, hazell, moreno, machadoalba, ruizgarzon, rydberg, lomeli, candesartan, pseudolinfoma } from './fuentes.mjs';

export default {
  titulo: 'Farmacovigilancia de antihipertensivos en Colombia: reporte, alertas y calidad',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Ya sabes encontrar un problema y resolverlo con el equipo. Falta un paso que casi todos se saltan: contarlo, para que no le pase a alguien que nunca vas a conocer. Hoy vas a escribir un reporte que sirva, a distinguir lo que tiene tres días de plazo de lo que puede esperar, y a saber qué hacer cuando el problema parece venir de la caja. Nos guía un hombre que lleva treinta años anotando pájaros en el Vaupés.' },
  objetivo: 'Al terminar, vas a poder decidir qué se reporta, escribir una sospecha con los datos que sirven y cumplir los plazos que fija la norma colombiana.',
  gancho: {
    titulo: 'Un pájaro que no estaba en el libro',
    texto: 'Cuastumal lleva turistas a ver aves cerca de Mitú. Tiene 58 años y toma losartán hace **año y medio**, sin problemas. Se sube la camisa: en la espalda y los brazos tiene unas manchas moradas, planas, que le pican desde hace dos meses. «Me dieron crema para hongos y nada», dice. Le preguntas por medicamentos nuevos. No hay. ¿Lo dejas ir con otra crema, o anotas algo que ni siquiera sabes si es?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia conversa alrededor de una mesa durante una capacitación.',
      pie: 'Capacitar al equipo en farmacovigilancia hace parte del programa que pide la norma. Quien recibe la queja casi nunca es quien llena el formulario.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/erupcion-en-la-espalda-por-candesartan.webp', ancho: 750, alto: 356,
      credito: { fuente: 'Iijima K, Mima Y. Cureus. 2025;17(6):e85920, figura 1', url: 'https://doi.org/10.7759/cureus.85920', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Espalda de una persona con muchas manchas rojizas repartidas a ambos lados.',
      pie: 'Una mujer de 67 años solo tomaba candesartán. Las manchas aparecieron cerca de dos años después de empezarlo. Tras cambiarlo por amlodipino tardaron unos seis meses en irse, y no volvieron [5].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/manchas-en-muslos-con-hidroclorotiazida.webp', ancho: 759, alto: 585,
      credito: { fuente: 'Chavez M, Goldenberg A, Kuraitis D. JAAD Case Rep. 2025;66:124–6, figura 1', url: 'https://doi.org/10.1016/j.jdcr.2025.09.034', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Muslos con manchas oscuras, redondeadas y de bordes poco definidos.',
      pie: 'Parecía un cáncer de la piel y le tomaron tres biopsias. La hidroclorotiazida no estaba en su lista. Ella se acordó cuando alguien revisó otra vez la historia. Al evitarla, las manchas y la picazón se fueron [10].',
    },
  ],
  activacion: [
    { pregunta: '¿Alguna vez viste una reacción rara a un medicamento? ¿La reportaste? Si no, ¿qué te detuvo?', respuesta: 'Las razones suelen ser tres: «no estoy seguro», «eso ya se sabe» y «no tengo tiempo». Al terminar la clase vas a tener respuesta para cada una.' },
    { pregunta: 'Adivina: de cada cien reacciones adversas, ¿cuántas llegan a los sistemas de reporte?', respuesta: 'Unas seis, según una revisión de treinta y siete estudios. Las otras noventa y cuatro alguien las vio y no las contó.' },
  ],
  objetivos: [
    'Decidir qué se reporta, aunque no haya certeza de la causa.',
    'Escribir una sospecha con los cuatro datos mínimos y los que ayudan a investigarla.',
    'Reconocer un evento serio y aplicar los plazos de la Resolución 1403.',
    'Actuar cuando la sospecha es de calidad, de falta de efecto o hay una alerta por lote.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Farmacovigilancia', definicion: 'Detectar, evaluar, entender y prevenir los eventos adversos y los demás problemas relacionados con medicamentos [1].' },
    { icono: 'AlertTriangle', termino: 'Evento adverso', definicion: 'Algo malo que ocurre mientras alguien usa un medicamento. Puede ser culpa del medicamento o no [2].' },
    { icono: 'Flag', termino: 'Evento serio', definicion: 'El que causa muerte, pone en peligro la vida, hospitaliza o alarga una hospitalización, deja discapacidad o un defecto de nacimiento, o es médicamente importante [3].' },
    { icono: 'Search', termino: 'Falla terapéutica', definicion: 'El medicamento no hace el efecto que se esperaba. También se investiga y se reporta [4].' },
  ],
  mapa: {
    centro: 'Contar lo que pasó',
    ramas: [
      { titulo: 'Qué', icono: 'Eye', nodos: ['Toda sospecha', 'Falta de efecto', 'Calidad'] },
      { titulo: 'Con qué datos', icono: 'FileText', nodos: ['Persona', 'Medicamento', 'Evento', 'Quien avisa'] },
      { titulo: 'Cuándo', icono: 'CalendarClock', nodos: ['Serio: 72 horas', 'Los demás: cada mes'] },
      { titulo: 'La caja', icono: 'Package', nodos: ['Lote', 'Cuarentena', 'A quién se entregó'] },
    ],
  },
  secciones: [
    {
      titulo: 'Anotar lo que se vio, no lo que se cree',
      parrafos: [
        'Le preguntas a Cuastumal qué hace cuando ve un pájaro que no reconoce. Saca una libreta con las esquinas mordidas por la humedad. «Anoto lo que vi», dice. «Fecha, hora, sitio, qué estaba haciendo, de qué color tenía el pecho. **El nombre va de último, con lápiz**. Si espero a estar seguro, no anoto nunca. Y a lo mejor otro guía vio el mismo pájaro al otro lado del río».',
        'No hay mejor definición de la farmacovigilancia. Un reporte no es una acusación. Es una observación bien anotada. Con una no se prueba nada. Con veinte de distintos lugares, alguien se da cuenta de que hay algo.',
        'Entonces anotas. Manchas moradas que pican, desde hace dos meses, en la espalda y los brazos. Losartán de 50 desde hace año y medio. Nada nuevo, ni pastillas, ni cremas, ni plantas. ¿Y no será mucho tiempo para echarle la culpa al losartán? No necesariamente. A una mujer en Japón le pasó algo parecido con candesartán, **dos años después de empezarlo** [5].',
        'Podría ser. También podría ser otra cosa. A ti no te toca resolverlo solo. Le pides que no suspenda el losartán por su cuenta, llamas a su médica con las fechas y consigues que lo vea dermatología. Y al mismo tiempo, reportas.',
      ],
    },
    {
      titulo: 'Toda sospecha quiere decir toda',
      parrafos: [
        'La norma colombiana no pide certeza. La Resolución 1403 dice que se debe reportar **toda sospecha** de un evento adverso. Y dice de quién es la tarea: fabricantes, farmacias, profesionales, técnicos que manejan medicamentos y también los pacientes [1]. Cuastumal puede hacerlo. Tú debes.',
        '¿Y si la reacción ya aparece en todos los libros, como la tos del enalapril? También se cuenta. Así se sabe si es más frecuente aquí, si golpea más a un grupo o si viene de un producto en particular. En Suecia miraron los reportes de antihipertensivos por sexo. En seis de los diez grupos había **más reportes en mujeres**, y los autores se preguntan si las dosis tienen algo que ver [6]. Esa pregunta nació de reportes conocidos y aburridos.',
        'El problema es el silencio. Una revisión de treinta y siete estudios calculó que se deja de reportar el **noventa y cuatro por ciento** de las reacciones [7]. Colombia ha mejorado mucho. Pasó de unos cinco mil reportes en 2013 a más de noventa y cinco mil en 2017 [8]. Y cuando revisaron más de cinco mil reportes de años anteriores, el enalapril fue el **segundo medicamento** que más aparecía. Lo más frecuente eran las reacciones de la piel [9].',
        'Aparecer mucho en los reportes no lo hace peor. Lo toma mucha gente. Un número de reportes no es una frecuencia, porque falta el denominador. Ya sabes de qué te hablo.',
      ],
    },
    {
      titulo: 'Los datos que salvan un reporte',
      parrafos: [
        'Un avistamiento sin fecha ni lugar no le sirve a nadie. Con los reportes pasa igual. Los mínimos son cuatro: **una persona que se pueda identificar, un medicamento sospechoso, un evento y alguien que avisa** [3]. Si falta uno, el caso queda incompleto.',
        'Identificable no es ponerle el nombre completo en una cartelera. Suelen bastar las iniciales, la edad y el sexo, y los datos de salud se guardan con reserva.',
        'Con cuatro datos el reporte existe. Con unos cuantos más, **sirve**. El manual los pide [1]. De cada medicamento, para qué lo toma, desde cuándo, la dosis, cómo lo toma y si lo dejó. Del evento, cuándo empezó, cómo siguió y en qué terminó. Las otras enfermedades. Los exámenes. Yo agregaría la marca y el lote, y más adelante vas a ver por qué.',
        'Fíjate en la palabra **todos**. La lista incluye lo que la persona compró, lo que le regalaron y lo que ya dejó. A una mujer en Estados Unidos le buscaron un cáncer durante semanas. El culpable más probable era una hidroclorotiazida que había tomado para la hinchazón, y no estaba en su lista [10].',
        'Hay dos preguntas que valen por diez. **¿Qué pasó cuando lo dejó?** Si mejora, la sospecha crece. **¿Y si lo volvió a tomar?** Si reaparece, crece más. Se pregunta por lo que ya ocurrió. Nunca se le pide a nadie que lo tome otra vez para probar.',
      ],
    },
    {
      titulo: 'Setenta y dos horas',
      parrafos: [
        'El martes suena el teléfono. Es la enfermera del hospital. Filigelma, la cocinera de la escuela, se despertó con la lengua hinchada y sin poder tragar. Quedó **hospitalizada**. Tomaba enalapril hacía cinco semanas. El médico ya se lo cambió.',
        'Ese caso no puede esperar a fin de mes. Es un evento **serio**, y lo que lo vuelve serio no es el susto. Es la consecuencia. Hubo riesgo para la vida y hubo hospitalización, y con una sola bastaba [3]. No confundas serio con fuerte. Un dolor de cabeza puede ser fortísimo y no ser serio. Un desmayo corto que termina en fractura de cadera sí lo es.',
        'Los plazos que fija la Resolución 1403 para clínicas, hospitales, farmacias y droguerías son dos. **Lo serio, dentro de las setenta y dos horas siguientes a que apareció. Lo demás, en los primeros cinco días del mes siguiente.** Se envía al INVIMA y también a la secretaría de salud del departamento o distrito [1].',
        'Mira el reloj de Filigelma. La lengua se hinchó el martes a las cuatro de la mañana. El plazo se vence **el viernes a las cuatro**. No empieza cuando tú te enteras, así que ya perdiste unas horas. ¿Faltan datos? Se envía con lo que hay y se completa después.',
        'Vas a encontrar otros plazos por ahí. Una revisión de las normas de la región anota para Colombia un informe cada dos meses. Se refiere a los **laboratorios**, los dueños del registro sanitario [11]. Las reglas cambian, y nosotros no pudimos abrir la página del INVIMA para mostrarte el formulario de hoy. Pregunta en tu institución cuál es el canal, y tenlo listo antes de necesitarlo.',
      ],
    },
    {
      titulo: 'Cuando la sospecha está en la caja',
      parrafos: [
        'El jueves llegan tres personas en una misma mañana. Las tres toman losartán. Las tres dicen que «este nuevo no hace nada», y traen la presión alta. ¿Es el medicamento?',
        'Puede ser, y puede no ser. Primero descartas lo cotidiano. ¿Lo están tomando? ¿Cambió la dosis? ¿Tomaron algo para la gripa? En un hospital universitario colombiano revisaron por qué entraba la gente a cuidados intensivos. Dieciocho de casi setecientas entraron porque un medicamento no hizo efecto. Cinco de esas fallas eran con losartán. En cuatro faltaba información para saber qué había pasado, y en la otra parecía haber un mal uso. **De las dieciocho, diez se podían prevenir** [4].',
        'Lee otra vez eso: faltaba información. Por eso no se les dice «es que el genérico es malo». Se pregunta y se anota. Laboratorio, **lote**, fecha de vencimiento, dónde estaba guardada la caja, cómo se ven las tabletas. Las tres cajas resultan del mismo lote, y en una las tabletas están manchadas.',
        'Ahora sí hay algo. Separas las unidades de ese lote en **cuarentena**, un área que el servicio debe tener [1]. Eso quiere decir que no se venden, no se botan y no se devuelven hasta que haya una decisión. Avisas al INVIMA y al laboratorio. Y a las tres personas les consigues otra caja ese mismo día, porque la hipertensión no espera la investigación.',
        '¿Y si la noticia llega al revés, con una alerta sanitaria? El orden es casi el mismo. Lees el nombre exacto y el lote. Buscas en tus estantes y separas en un área segura, como pide la norma [1]. Después haces lo más difícil: **miras a quién se lo entregaste y lo llamas**, para cambiar la caja sin cortar el tratamiento.',
      ],
    },
    {
      titulo: 'El pájaro tenía nombre',
      parrafos: [
        'A Cuastumal lo vio dermatología. La biopsia mostró una reacción que puede venir de un medicamento. La médica cambió el losartán por amlodipino. No fue rápido. A los dos meses seguía con picazón y quería devolver las pastillas. A los cuatro, la espalda estaba limpia.',
        'Tú mandaste un segundo reporte, cortico, con el mismo número del primero: «Mejoró a los cuatro meses de suspender». Ese seguimiento vale tanto como el inicial. Es la fecha que le faltaba al avistamiento.',
        '¿Fue el losartán? Probablemente. El comité de farmacia y terapéutica, que analiza los eventos de la institución [2], lo discutió y lo dejó así: probable. Con lápiz.',
        'Filigelma volvió a cocinar. En su historia, en su perfil y en una tarjeta que lleva en la cartera dice que no puede tomar enalapril ni sus parientes. El reporte salió el miércoles por la noche.',
        'Cuastumal te mandó una hoja arrancada de la libreta. Tiene fecha, hora, sitio y un dibujo de una mancha morada con patas y pico. Al pie, el nombre: «Losartán, creo». Está pegada al lado del computador donde se llenan los reportes.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'El reloj del caso serio',
      alt: 'Línea de tiempo del caso de Filigelma: aparece el martes a las 4 de la mañana, avisan a mediodía, se reporta el miércoles y el plazo vence el viernes a las 4.',
      hitos: [
        { cuando: 'Martes, 4 a. m.', titulo: 'Se hincha la lengua', texto: 'Aquí empieza a correr el plazo.', tono: 'alto' },
        { cuando: 'Martes, mediodía', titulo: 'Te avisan', texto: 'Ya pasaron ocho horas.', tono: 'alerta' },
        { cuando: 'Miércoles, noche', titulo: 'Sale el reporte', texto: 'Con los cuatro mínimos y lo que se sabe.', tono: 'bien' },
        { cuando: 'Viernes, 4 a. m.', titulo: 'Se vence', texto: 'Setenta y dos horas desde que apareció.', tono: 'alto' },
        { cuando: 'Después', titulo: 'Seguimiento', texto: 'Se agrega cómo terminó, con el mismo número.', tono: 'normal' },
      ],
      fuente: 'Plazo de la Resolución 1403 de 2007 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'El mismo caso, dos reportes',
      alt: 'Tabla que compara un reporte pobre con uno útil del caso de Cuastumal.',
      columnas: ['Dato', 'Así no sirve', 'Así sí'],
      filas: [
        ['Persona', '«Un señor»', 'C. C., hombre, 58 años'],
        ['Medicamento', '«Para la presión»', 'Losartán 50 mg cada día, por boca. Lote y laboratorio'],
        ['Desde cuándo', '«Hace rato»', 'Junio del año pasado. Lo sigue tomando'],
        ['Evento', '«Alergia»', 'Manchas moradas que pican, en espalda y brazos, hace 2 meses'],
        ['Otros', 'Nada', 'Crema para hongos. No toma plantas'],
        ['Quien avisa', 'Sin firma', 'Nombre, profesión y teléfono'],
      ],
      nota: '«Alergia» es una conclusión. «Manchas moradas que pican» es una observación.',
      fuente: 'Datos que piden las referencias [1,3].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Qué hago con esto que vi?',
      alt: 'Flujo para decidir qué hacer ante una sospecha de evento adverso o de mala calidad.',
      preguntas: [
        { pregunta: '¿La persona está en peligro ahora?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias primero. El reporte viene después.', tono: 'alto' },
          { cuando: 'No', hacer: 'Avisa a quien formula.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Causó muerte, peligro de muerte, hospitalización, discapacidad o defecto de nacimiento?', respuestas: [
          { cuando: 'Sí', hacer: 'Es serio. Reporte en 72 horas desde que apareció.', tono: 'alto' },
          { cuando: 'No', hacer: 'Reporte en los primeros cinco días del mes siguiente.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Hay algo raro en la caja, o varias personas con el mismo lote?', respuestas: [
          { cuando: 'Sí', hacer: 'Cuarentena, lote anotado y otra caja para la persona.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Guarda el número del reporte y haz seguimiento.', tono: 'normal' },
        ] },
      ],
      nota: 'Si dudas entre serio y no serio, trátalo como serio.',
      fuente: 'Elaborado con las referencias [1,3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'recuerda', titulo: 'Tres excusas y su respuesta',
      texto: '«No estoy seguro»: **se reporta la sospecha**. «Eso ya se sabe»: falta saber cuánto y a quién. «No tengo tiempo»: con cuatro datos ya existe, y se completa después.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer se mareó dos días después de empezar amlodipino. También había dormido mal. ¿Lo reportas?',
      opciones: [
        { texto: 'No, porque el mal sueño explica el mareo mejor', correcta: false, retro: 'Quizá. Pero esa conclusión la saca quien analiza muchos casos. Tú anotas las dos cosas.' },
        { texto: 'Sí, como sospecha, y anotas también lo del sueño', correcta: true, retro: 'Correcto. El reporte incluye lo que apoya la sospecha y lo que la debilita.' },
        { texto: 'Solo si vuelve a marearse la próxima semana', correcta: false, retro: 'Esperar a estar seguro es la razón por la que se pierden casi todos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre se desmayó al levantarse, con doxazosina. Se fracturó la muñeca y lo dejaron en el hospital esa noche. ¿Qué plazo tiene?',
      opciones: [
        { texto: 'Los primeros cinco días del mes siguiente, por ser una muñeca', correcta: false, retro: 'No importa el tamaño del hueso. Quedó hospitalizado, y eso lo vuelve serio.' },
        { texto: 'Ninguno, porque el golpe fue por la caída y no por la pastilla', correcta: false, retro: 'La caída fue por el desmayo, y el desmayo pudo ser por la pastilla. Es una sospecha.' },
        { texto: 'Setenta y dos horas, contadas desde que se desmayó', correcta: true, retro: 'Eso es. Hubo hospitalización. El reloj empieza con el evento, no con tu llamada.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Sale una alerta por un lote de valsartán y tienes doce cajas. ¿Qué haces con ellas?',
      opciones: [
        { texto: 'Separarlas en cuarentena y buscar a quién le entregaste ese lote', correcta: true, retro: 'Las dos cosas. La mitad del riesgo ya salió por la puerta y está en alguna mesa de noche.' },
        { texto: 'Botarlas a la basura ese mismo día para que nadie las use', correcta: false, retro: 'Se pierde la prueba y se contamina. Se guardan separadas hasta que digan qué hacer.' },
        { texto: 'Entregarlas primero, porque cortar el tratamiento es peor', correcta: false, retro: 'No tienes que escoger entre esas dos. Entregas otro lote y nadie se queda sin tratamiento.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Busca la reacción antes de que ocurra',
      texto: 'Abre la ficha del enalapril y lee sus reacciones adversas. Marca cuáles serían serias si aparecieran hoy.',
      boton: 'Ver el enalapril', ruta: '/vademecum/enalapril',
    },
    {
      titulo: 'Pruébate en farmacovigilancia',
      texto: 'Haz el examen. Fíjate en las preguntas que mezclan serio con intenso.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'De un chat a un reporte',
    enunciado: 'En el grupo de la vereda alguien escribe: «A mi mamá le cayó mal la pastilla nueva, está en el hospital con el sodio bajito». Le respondes en privado. La mamá tiene 74 años. Empezó clortalidona el 3 de mayo. El 19 amaneció confundida y la hospitalizaron ese día a las 9 de la mañana. Hoy es 20, son las 5 de la tarde.',
    pasos: [
      { titulo: 'Revisa los cuatro mínimos', accion: 'Mujer de 74 años, clortalidona, sodio bajo con confusión, y tú.', porque: 'Con eso el reporte ya existe [3].' },
      { titulo: 'Decide si es serio', accion: 'Sí, por la hospitalización.', porque: 'No importa que la reacción sea conocida.' },
      { titulo: 'Haz la cuenta', accion: 'Del 19 a las 9 a. m. más 72 horas: el 22 a las 9 a. m. Quedan 40 horas.', porque: 'Pasaron 32. El plazo cuenta desde que apareció [1].' },
      { titulo: 'Pide lo que falta', accion: 'Dosis, otros medicamentos, valor del sodio, lote y cómo sigue.', porque: 'Se completa con el hospital, y no frena el envío.' },
      { titulo: 'Avisa sin duplicar', accion: 'Preguntas si el hospital ya reportó y le cuentas a quien formuló.', porque: 'Si hay dos reportes, que se note que son la misma persona.' },
    ],
    conclusion: 'El mensaje del grupo se borra en dos días. El reporte queda.',
  },
  practica: {
    titulo: 'La modista de Tumaco', objetivo: [2, 3, 4],
    enunciado: 'Una modista de 49 años toma nifedipino de liberación prolongada hace un año. El mes pasado le entregaron otra marca. Desde entonces le duele la cabeza y se pone roja una hora después de cada tableta. Ayer a las 6 de la tarde se desmayó en el taller. La dejaron en observación unas horas y se fue a la casa sin hospitalizarse. Trae la caja. Las tabletas se parten solas al sacarlas.',
    preguntas: [
      '¿Es serio? Explica tu respuesta.',
      '¿Qué dos sospechas hay en esta historia?',
      'Escribe el reporte en cinco renglones y di qué haces con la caja.',
    ],
    pistas: [
      'Hay una categoría que depende del juicio clínico.',
      'Piensa en qué pasa cuando una tableta de liberación lenta se rompe.',
      'Usa los cuatro mínimos y agrega el lote.',
    ],
    solucion: [
      'No quedó hospitalizada, pero un desmayo puede ser un evento médicamente importante. Ante la duda se trata como serio: 72 horas desde ayer a las 6 de la tarde, o sea, pasado mañana a la misma hora.',
      'Una reacción por exceso de efecto y un problema de calidad. Si la tableta se deshace, puede soltar toda la dosis de una vez.',
      'Mujer, 49 años, modista. Nifedipino de liberación prolongada, un año; marca nueva desde hace un mes, con laboratorio y lote. Dolor de cabeza y enrojecimiento una hora después de cada toma; desmayo ayer a las 6 p. m. Tabletas que se parten al sacarlas. Observación unas horas, sin hospitalización. Más tu nombre y teléfono.',
      'La caja se guarda separada, no se bota. Las demás de ese lote van a cuarentena. Y antes de que ella tome la próxima, hablas con su médico hoy: necesita otra caja o una indicación distinta.',
    ],
  },
  caso: {
    titulo: 'El jefe que no quiere problemas', objetivo: [1, 3],
    contexto: 'En una droguería, un cliente cuenta que su papá murió anoche en el hospital. Tomaba espironolactona con losartán y «se le subió el potasio». Tu jefe dice: «No reporte eso. El señor ya estaba enfermo y nos van a echar la culpa a nosotros».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le haces caso, porque la enfermedad pudo ser la causa', correcta: false, retro: 'Pudo ser. Y aun así es una sospecha con un desenlace fatal, la más seria de todas.' },
      { texto: 'Esperas a tener la historia clínica completa para reportar', correcta: false, retro: 'El plazo se vence antes. La historia sirve para completar, no para empezar.' },
      { texto: 'Reportas dentro del plazo y le explicas que no es una acusación', correcta: true, retro: 'Sí. Es una obligación de la droguería y un reporte no señala culpables. Con el hijo hablas con cuidado y con respeto.' },
    ],
  },
  errores: [
    { error: 'Esperar a estar seguro para reportar.', correccion: 'La norma pide toda sospecha [1]. La certeza se construye juntando reportes.' },
    { error: 'Llamar «grave» a lo que duele mucho y «leve» a lo que hospitaliza poco.', correccion: 'Lo que cuenta es la consecuencia. Una noche de hospitalización ya lo hace serio [3].' },
    { error: 'Contar las 72 horas desde que llegó el formulario.', correccion: 'Se cuentan desde que apareció el evento [1].' },
    { error: 'Concluir que un medicamento es malo porque tiene muchos reportes.', correccion: 'El enalapril aparece mucho y también lo usa mucha gente [9]. Falta el denominador.' },
    { error: 'Escribir «alergia» y nada más.', correccion: 'Describe lo que viste, dónde y desde cuándo. El diagnóstico va después y con lápiz.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quién puede reportar en Colombia?', respuesta: 'Todos: laboratorios, instituciones, farmacias, profesionales, personal técnico, pacientes y comunidad.' },
    { objetivo: 2, pregunta: 'Di los cuatro datos mínimos de un reporte.', respuesta: 'Una persona identificable, un medicamento sospechoso, un evento y alguien que avisa.' },
    { objetivo: 3, pregunta: '¿Qué plazos fija la Resolución 1403 para una farmacia?', respuesta: 'Lo serio, 72 horas desde que apareció. Lo demás, los primeros cinco días del mes siguiente. Al INVIMA y a la secretaría de salud.' },
    { objetivo: 3, pregunta: 'Da un ejemplo de algo intenso que no es serio y de algo breve que sí lo es.', respuesta: 'Un dolor de cabeza muy fuerte que pasa en casa no es serio. Un desmayo corto que termina en hospitalización sí.' },
    { objetivo: 4, pregunta: 'Tres personas dicen que el mismo medicamento «no hace nada». ¿Qué revisas?', respuesta: 'Si lo toman, si cambió algo y qué más usan. Después, laboratorio, lote, vencimiento y aspecto. Si coincide el lote, cuarentena y reporte.' },
  ],
  resumen: [
    'Se reporta toda sospecha. El nombre del culpable va con lápiz.',
    'Cuatro datos hacen un reporte. Las fechas, el lote y el desenlace lo vuelven útil.',
    'Serio: 72 horas desde que apareció. Lo demás: los primeros cinco días del mes siguiente.',
    'Si la sospecha es de la caja, se separa el lote y la persona no se queda sin tratamiento.',
    'La persona no suspende por su cuenta. Se llama a quien formula y se hace seguimiento.',
  ],
  referencias: [res1403, decreto780, ichE2D, ruizgarzon, candesartan, rydberg, hazell, moreno, machadoalba, pseudolinfoma, lomeli],
  keywords: ['farmacovigilancia en Colombia', 'reporte al INVIMA', 'evento adverso serio', '72 horas', 'Resolución 1403', 'falla terapéutica', 'alerta sanitaria por lote', 'reacciones adversas de antihipertensivos', 'enalapril reacciones adversas', 'subregistro'],
};
