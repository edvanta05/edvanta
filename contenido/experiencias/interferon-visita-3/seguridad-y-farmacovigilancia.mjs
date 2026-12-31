/**
 * Unidad 3, clase 9. Seguridad, tolerancia y farmacovigilancia.
 *
 * Leídos en el texto completo de PMC: Corgiolu y otros, 2025, secciones de
 * seguridad, tablas 1 y 2 y figura 3; Sripawadkul y otros, 2023, tabla 3;
 * Alvarado-Castillo y otros, 2023; Kozma y otros, 2022; Naravane y otros,
 * 2021; Feizi y otros, 2025; Cervantes-Arellano y otros, 2024, figura 2.
 * Del-Piñal y otros, 2023, por su resumen en PubMed.
 *
 * Normas leídas el 27-dic-2026 en la compilación jurídica del INVIMA:
 * Resolución 2024015321 de 2024, artículos 1, 2, 6, 8, 16 y 23, y
 * Resolución 444 de 2008, anexo técnico, numeral 14.2.
 *
 * No se inventa el procedimiento interno de ninguna empresa: se dice que el
 * visitador sigue el de su compañía y lo entrega a farmacovigilancia.
 */
import { CORGIOLU, SRIPAWADKUL, ALVARADO, KOZMA, NARAVANE, DEL_PINAL, FEIZI, RES15321, RES444_FV, CERVANTES } from './fuentes.mjs';

export default {
  titulo: 'Seguridad, tolerancia y farmacovigilancia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la novena clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella cierras la unidad de evidencia y seguridad. Hoy vas a conocer las reacciones adversas del interferón en gotas, las frecuentes y las raras. También vas a aprender qué hacer cuando un médico te cuenta que algo salió mal, porque eso también es parte de tu trabajo.',
  },
  objetivo: 'Al terminar vas a poder reconocer las reacciones adversas oculares y cómo se reporta un evento adverso.',
  gancho: {
    titulo: '«Al paciente se le puso el ojo muy rojo»',
    texto: 'Al final de una visita, un oftalmólogo de Rionegro le comenta a Andrés, casi de pasada: «Un paciente con interferón volvió con el ojo muy rojo y le dolía. Le suspendí las gotas». Andrés podría tomarlo como una anécdota y seguir con su agenda. Pero en Colombia, cualquier evento adverso con un medicamento, también con una preparación magistral, debe llegar a farmacovigilancia [2]. ¿Qué tiene que hacer Andrés?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/complicaciones-corneales-del-fluorouracilo-topico.webp', ancho: 680, alto: 222,
      credito: { fuente: 'Corgiolu L, Giannaccare G, Cuccu A. Oncol Res. 2025;33(10):2725–40, figura 3', url: 'https://doi.org/10.32604/or.2025.067221', licencia: 'CC BY 4.0' },
      alt: 'Tres fotos de córneas teñidas de verde con fluoresceína bajo luz azul. Se ven zonas sin epitelio y, en la tercera, una úlcera extensa.',
      pie: 'Así se ve una reacción adversa grave en la superficie del ojo. Son tres complicaciones del fluorouracilo, teñidas con un colorante verde que marca donde falta el epitelio. En la foto a, un defecto que tarda en cerrar. En la b, un defecto que obligó a suspender el tratamiento. En la c, una úlcera grave a punto de perforarse, en un ojo muy seco. Con interferón en gotas, la misma revisión no describe toxicidad grave de largo plazo [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/la-capacitacion-aumenta-los-reportes-de-reacciones-adversas.webp', ancho: 677, alto: 377,
      credito: { fuente: 'Cervantes-Arellano MJ, Castelán-Martínez OD, Marín-Campos Y, et al. Daru. 2024;32(1):421–34, figura 2', url: 'https://doi.org/10.1007/s40199-024-00508-z', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque con siete estudios agrupados en tres tipos de capacitación. Casi todos los cuadros quedan a la derecha de la línea vertical, igual que el rombo del total.',
      pie: 'Capacitar a los profesionales de la salud aumenta los reportes. Cada fila es un estudio y los grupos son, en inglés, talleres, llamadas telefónicas y capacitación combinada. A la derecha de la línea vertical, el resultado favorece la capacitación. El rombo final resume el total: con capacitación, la probabilidad de reportar fue casi cinco veces mayor. Los talleres fueron los que más ayudaron [10].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que una reacción leve, como un ojo rojo, también se debe reportar?', respuesta: 'Sí. La norma pide reportar los eventos no serios en un plazo de noventa días [2].' },
    { pregunta: '¿Y si el medicamento simplemente no funcionó?', respuesta: 'También cuenta. La norma incluye los fallos terapéuticos entre lo que se debe notificar [2].' },
  ],
  objetivos: [
    'Reconocer las reacciones adversas frecuentes del interferón en gotas.',
    'Identificar las reacciones raras pero importantes descritas en la literatura.',
    'Diferenciar un evento adverso serio de uno no serio según la norma colombiana.',
    'Explicar cómo y en qué plazos se reporta un evento adverso con una preparación magistral.',
    'Describir qué hace el visitador cuando un profesional le cuenta un evento adverso.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Evento adverso', definicion: 'Cualquier suceso médico desafortunado durante un tratamiento, tenga o no relación causal con el medicamento [2].' },
    { icono: 'Activity', termino: 'Reacción adversa', definicion: 'Reacción nociva y no deseada que aparece con las dosis habituales de un medicamento [2].' },
    { icono: 'Flag', termino: 'Evento adverso serio', definicion: 'El que causa la muerte, amenaza la vida, hospitaliza, deja una discapacidad o es médicamente significativo [2].' },
    { icono: 'XCircle', termino: 'Fallo terapéutico', definicion: 'Falla inesperada de un medicamento en producir el efecto previsto [2].' },
    { icono: 'Search', termino: 'Farmacovigilancia', definicion: 'Ciencia y actividades para detectar, evaluar, entender y prevenir los eventos adversos y otros problemas con medicamentos [2].' },
  ],
  mapa: {
    centro: 'Seguridad del interferón en gotas',
    ramas: [
      { titulo: 'Frecuentes', icono: 'Eye', nodos: ['Ojo seco', 'Enrojecimiento', 'Dolor leve', 'Conjuntivitis folicular'] },
      { titulo: 'Raras', icono: 'AlertTriangle', nodos: ['Uveítis anterior', 'Reactivación del herpes', 'Crecimiento paradójico'] },
      { titulo: 'La norma', icono: 'Scale', nodos: ['Serio: 15 días', 'No serio: 90 días', 'Incluye fallos terapéuticos'] },
      { titulo: 'Magistrales', icono: 'FlaskConical', nodos: ['También se reportan', 'Programa del elaborador', 'Formato del INVIMA'] },
      { titulo: 'El visitador', icono: 'UserCheck', nodos: ['Escucha y anota', 'Entrega a farmacovigilancia', 'Anima a reportar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Las reacciones frecuentes: casi siempre leves',
      parrafos: [
        'De las tres gotas para la neoplasia escamosa, el interferón es el que tiene el perfil de seguridad más favorable [1]. Su forma de actuar, sobre las defensas y no como veneno celular, explica por qué daña poco la superficie del ojo [1].',
        'La serie de Miami, con 143 pacientes, registró sobre todo enrojecimiento leve, en 19 de cada 100, y dolor, en 11 de cada 100 [3]. Con menos frecuencia hubo lagrimeo, picazón, sensibilidad a la luz, párpado hinchado y una queratopatía leve [3]. El enrojecimiento fue pasajero y no obligó a suspender el tratamiento a nadie [3].',
        'En el ensayo mexicano, los efectos del interferón fueron conjuntivitis folicular, en 2 de 8 pacientes, y microquistes en la córnea, en 1 [4]. Ninguno fue grave [4]. Cuando el interferón se inyecta bajo la conjuntiva, puede aparecer un cuadro parecido a la gripe [1]. En el metaanálisis, 13 de cada 100 pacientes con interferón tuvieron síntomas generales, sobre todo de ese tipo, y 34 de cada 100 tuvieron ojo seco [5].',
        'La mayoría de estas molestias se manejan sin suspender las gotas. Una revisión de 2025 menciona lágrimas artificiales y, a veces, un corticoide suave [1]. Esa decisión es del oftalmólogo, nunca del visitador.',
        'En la serie de Miami, un paciente tuvo daño de las células madre del limbo. Pero ocurrió después de una cirugía que se hizo porque el interferón no había funcionado [3]. En el seguimiento no se describieron efectos de largo plazo atribuibles al interferón [3].',
      ],
    },
    {
      titulo: 'Las reacciones raras: pocas, pero hay que conocerlas',
      parrafos: [
        'En los últimos años se publicaron casos aislados de reacciones inflamatorias con el interferón en gotas [1]. Son raros, pero muestran por qué la vigilancia nunca termina.',
        'En Estados Unidos, una mujer de 65 años con defensas normales empezó interferón en gotas. En las semanas siguientes, la lesión creció y apareció una uveítis anterior con pus dentro del ojo [6]. Le suspendieron las gotas, la trataron con un corticoide y la inflamación cedió. Luego la lesión se resolvió con fluorouracilo [6]. Sus autores lo describieron como el primer caso publicado [6].',
        'En España, un hombre de 57 años con predisposición genética a la uveítis presentó una uveítis fibrinosa a las dos semanas de iniciar interferón [7]. Cedió con corticoide y, después, el interferón se reanudó sin problemas [7]. En otro caso, una mujer sin antecedentes de herpes desarrolló una queratitis por herpes en la capa interna de la córnea, mientras seguía con las gotas [8]. Se suspendió el interferón y mejoró con antiviral y corticoide [8].',
        'Fíjate en el lenguaje de esos autores: hablan de relación «presunta» o «posible» [7,8]. Un caso aislado no prueba que el medicamento sea la causa. Justo por eso hay que reportarlos: varios reportes juntos permiten detectar una señal [2].',
      ],
    },
    {
      titulo: 'Qué dice la norma colombiana',
      parrafos: [
        'Desde el 1 de marzo de 2025 rige la Resolución 2024015321 de 2024 del INVIMA [2]. Su ámbito incluye expresamente los mecanismos para reportar eventos adversos de preparaciones magistrales [2]. Es decir, el interferón en colirio elaborado en una central de mezclas también está cubierto.',
        'La norma distingue dos tipos de evento [2]. El evento adverso serio es el que causa la muerte, amenaza la vida, causa o prolonga una hospitalización, deja una discapacidad o es médicamente significativo. Todos los demás son no serios [2].',
        'Los plazos dependen de esa diferencia. Los eventos serios, y los fallos terapéuticos con desenlace serio, se comunican al INVIMA dentro de los quince días calendario siguientes a conocerlos. Los no serios, dentro de noventa días [2]. Los establecimientos que elaboran preparaciones magistrales con certificación en buenas prácticas, independientes de una institución de salud, también deben cumplir esos plazos [2].',
        'Además, el establecimiento que elabora la preparación debe tener un programa de farmacovigilancia [9]. Ese programa incluye un procedimiento para recibir, registrar y analizar los eventos, el formato de reporte del INVIMA y un grupo que los analice [9].',
        'Esta resolución reemplazó a la de 2004, que quedó derogada al entrar en vigencia [2].',
      ],
    },
    {
      titulo: 'Qué datos necesita un buen reporte',
      parrafos: [
        'Un reporte útil responde unas preguntas básicas. La norma de buenas prácticas de elaboración las enumera [9]. ¿Quién era el paciente, al menos su sexo o su edad? ¿Qué medicamento se sospecha, para qué, desde cuándo, en qué dosis, por qué vía y con qué frecuencia? ¿Qué otros medicamentos usaba? ¿Cuándo empezó el evento, cómo evolucionó y cómo terminó? ¿Quién lo reporta y cómo se le contacta? [9]',
        'El profesional también puede reportar por su cuenta. La norma llama reportante primario a quien identifica el problema y lo informa al INVIMA, al titular del registro o al fabricante [2].',
        'Para una preparación magistral conviene agregar el lote y la fecha de elaboración. Si el problema fue de calidad, como un frasco turbio o una nevera dañada, también es información de seguridad [2].',
        'Recuerda la diferencia entre evento y reacción. Quien reporta no tiene que probar que el interferón causó el problema. Basta con que haya ocurrido durante el tratamiento [2]. La evaluación de la causa la hace después el equipo de farmacovigilancia.',
      ],
    },
    {
      titulo: 'Qué hace el visitador',
      parrafos: [
        'El visitador no diagnostica, no evalúa la causa y no recomienda suspender ni seguir el tratamiento. Pero suele ser la primera persona de la empresa que escucha un evento adverso. Por eso su papel es sencillo y muy importante.',
        'Primero, escucha y anota lo que el profesional quiera contar. No necesita el nombre completo ni el documento del paciente: la norma pide el sexo o la edad, el medicamento con su dosis y sus fechas, lo que pasó y el contacto de quien reporta [9]. Las iniciales y el lote también ayudan. Segundo, entrega esa información al área de farmacovigilancia de su compañía, siguiendo su procedimiento interno y sin demora, porque los plazos de la norma corren desde que se conoce el evento [2]. Tercero, anima al profesional a reportarlo también por su cuenta.',
        'Ese último paso pesa. Los eventos adversos se reportan poco, y la revisión de 2025 reconoce que en estos tratamientos están subregistrados [1]. Un metaanálisis encontró que capacitar a los profesionales de la salud aumenta los reportes casi cinco veces, y los talleres fueron lo más eficaz [10]. Cada conversación de Andrés sobre farmacovigilancia es una pequeña capacitación.',
        'Volvamos al oftalmólogo de Rionegro. En el caso de Estados Unidos, el dolor y el ojo rojo que iban en aumento eran una uveítis, que sin tratamiento a tiempo puede quitar visión [6]. Por prudencia, un ojo rojo que duele lo debe ver un oftalmólogo ese mismo día o, si no se consigue, urgencias. A este paciente ya lo vio su médico. Andrés le agradece el dato y le pregunta si puede pasarlo a farmacovigilancia, para que lo contacten. Anota la fecha, lo que le contó y su forma de contacto. Ese mismo día lo envía según el procedimiento de su empresa. No opina sobre si el interferón fue la causa.',
      ],
    },
    {
      titulo: 'Hablar de seguridad con honestidad',
      parrafos: [
        'La seguridad también se comunica. Decir que el interferón «no tiene efectos adversos» es falso. Lo correcto es decir que, según la literatura, lo más frecuente es ojo seco, ojo rojo leve y dolor, y que hay casos raros de inflamación dentro del ojo [1,3,5].',
        'Los autores de los casos raros dejaron sugerencias para los médicos. Los del caso de herpes proponen preguntar por antecedentes de herpes en el ojo antes de empezar y vigilar más de cerca a quienes los tengan [8]. También piden pensar en el herpes si un paciente con interferón pierde visión de forma brusca [8]. Los del caso español aconsejan prudencia en pacientes con antecedente o predisposición a la uveítis [7].',
        'Andrés puede mencionar esas sugerencias como lo que son: recomendaciones publicadas por otros médicos, no indicaciones de la empresa. Y siempre con su fuente.',
        'Hablar así no espanta al oftalmólogo. Al contrario, le muestra que el visitador conoce el producto completo, también sus riesgos, y que se toma en serio la seguridad de sus pacientes.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Reacciones adversas descritas con el interferón en gotas',
      alt: 'Tabla con las reacciones adversas del interferón en gotas, su frecuencia aproximada y lo que reportaron los estudios sobre su manejo.',
      columnas: ['Reacción', 'Frecuencia', 'Qué se reportó'],
      filas: [
        ['Enrojecimiento leve', 'Unos 19 de cada 100 [3]', 'Pasajero; nadie suspendió por él [3]'],
        ['Dolor', 'Unos 11 de cada 100 [3]', 'Leve en la serie de Miami [3]'],
        ['Ojo seco', '34 de cada 100 en el metaanálisis [5]', 'La molestia más común en ese análisis [5]'],
        ['Conjuntivitis folicular', '2 de 8 en el ensayo mexicano [4]', 'Ningún efecto grave [4]'],
        ['Microquistes en la córnea', '1 de 8 en el ensayo mexicano [4]', 'Ningún efecto grave [4]'],
        ['Cuadro parecido a la gripe', 'Unos 13 de cada 100 en el metaanálisis [5]', 'Sobre todo con inyección; alivio con analgésico [1]'],
        ['Uveítis anterior', 'Casos aislados [6,7]', 'Se suspendió y se dio corticoide; en un caso la lesión creció [6] y en otro se reanudó sin problemas [7]'],
        ['Queratitis por herpes', 'Un caso publicado [8]', 'Se suspendió y se trató con antiviral [8]'],
      ],
      nota: 'Las frecuencias vienen de estudios distintos y no se pueden sumar.',
      fuente: 'Sripawadkul 2023; Alvarado-Castillo 2023; Kozma 2022; Corgiolu 2025; Naravane 2021; Del-Piñal 2023; Feizi 2025.',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿Serio o no serio?',
      alt: 'Flujo de dos preguntas para clasificar un evento adverso como serio o no serio y saber su plazo de reporte.',
      preguntas: [
        {
          pregunta: '¿Causó la muerte, amenazó la vida, hospitalizó, dejó discapacidad o es médicamente significativo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es serio: se comunica al INVIMA en quince días calendario [2].', tono: 'alto' },
            { cuando: 'No', hacer: 'Es no serio: el plazo es de noventa días calendario [2].', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Hay dudas sobre la clasificación?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No clasifiques tú: entrégalo a farmacovigilancia el mismo día.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Entrégalo igual a farmacovigilancia; la clasificación la confirma el área.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Ante la duda, entrégalo',
      texto: 'No necesitas saber si el interferón causó el problema. Un evento adverso es cualquier suceso desafortunado durante el tratamiento, y su análisis lo hace farmacovigilancia [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'De la conversación al INVIMA',
      alt: 'Línea de tiempo con cuatro pasos desde que el médico cuenta un evento adverso hasta que llega al INVIMA.',
      hitos: [
        { cuando: 'Día 0', titulo: 'El médico lo cuenta', texto: 'Andrés escucha, anota y pide permiso para que lo contacten.', tono: 'normal' },
        { cuando: 'Mismo día', titulo: 'Entrega a farmacovigilancia', texto: 'Lo envía según el procedimiento de su empresa; los plazos corren desde que se conoce el evento [2].', tono: 'alerta' },
        { cuando: 'Hasta 15 días', titulo: 'Si es serio', texto: 'Se comunica al INVIMA [2].', tono: 'alto' },
        { cuando: 'Hasta 90 días', titulo: 'Si no es serio', texto: 'Se comunica al INVIMA [2].', tono: 'bien' },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 2,
      pregunta: '¿Qué hicieron los médicos en los casos de uveítis con interferón en gotas?',
      opciones: [
        { texto: 'Suspendieron las gotas y dieron corticoide.', correcta: true, retro: 'Correcto. En ambos casos la inflamación cedió con ese manejo [6,7].' },
        { texto: 'Duplicaron la dosis del interferón.', correcta: false, retro: 'No. Suspendieron las gotas mientras trataban la inflamación [6,7].' },
        { texto: 'Siguieron igual, sin ningún cambio.', correcta: false, retro: 'Una uveítis exige tratamiento; en los dos casos se suspendió el interferón [6,7].' },
      ],
    },
    {
      despuesDe: 2, objetivo: 3,
      pregunta: '¿En qué plazo se comunica al INVIMA un evento adverso no serio?',
      opciones: [
        { texto: 'En cinco días hábiles.', correcta: false, retro: 'Ese plazo es para las alertas sanitarias, no para los eventos [2].' },
        { texto: 'En quince días calendario.', correcta: false, retro: 'Ese plazo es para los eventos serios [2].' },
        { texto: 'En noventa días calendario.', correcta: true, retro: 'Correcto. Los serios, en cambio, van en quince días [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 5,
      pregunta: '¿Qué debe hacer Andrés cuando un médico le cuenta un evento adverso?',
      opciones: [
        { texto: 'Decidir si el interferón fue la causa.', correcta: false, retro: 'La evaluación de la causa la hace farmacovigilancia, no el visitador [2].' },
        { texto: 'Anotarlo y entregarlo a farmacovigilancia.', correcta: true, retro: 'Exacto. Y animar al médico a reportarlo también [2,10].' },
        { texto: 'Esperar a ver si el caso se repite.', correcta: false, retro: 'Los plazos corren desde que se conoce el evento; no se espera [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Ponte a prueba en farmacovigilancia', texto: 'Repasa definiciones, clasificación y reporte de eventos adversos con un examen completo.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Conoce las reglas del sector', texto: 'La farmacovigilancia es parte de los asuntos regulatorios. Comprueba lo que sabes de la norma sanitaria.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés clasifica dos relatos',
    enunciado: 'En la misma semana, dos oftalmólogas le cuentan algo a Andrés. A una, un paciente le picaron los ojos las primeras semanas. A la otra, un paciente terminó hospitalizado por una inflamación grave dentro del ojo [2].',
    pasos: [
      { titulo: 'Reconocer que ambos son eventos', accion: 'Anota los dos, aunque uno parezca menor.', porque: 'Un evento adverso no necesita una relación causal probada [2].' },
      { titulo: 'Identificar el posible evento serio', accion: 'Marca como posible serio el caso con hospitalización.', porque: 'La hospitalización es uno de los criterios de evento serio [2].' },
      { titulo: 'Entregar sin demora', accion: 'Envía ambos a farmacovigilancia el mismo día, según el procedimiento de su empresa.', porque: 'Los plazos de quince y noventa días corren desde que se conoce el evento [2].' },
      { titulo: 'Cerrar con las profesionales', accion: 'Agradece a las dos y las anima a reportar también por su cuenta.', porque: 'Los reportes de los profesionales fortalecen la vigilancia [10].' },
    ],
    conclusion: 'Andrés no clasifica en firme ni opina sobre la causa: escucha, anota y entrega a tiempo.',
  },
  practica: {
    titulo: 'El frasco turbio',
    objetivo: [4, 5],
    enunciado: 'Una enfermera de un consultorio le muestra a Andrés un frasco de interferón en colirio que se ve turbio. Le dice que se quedó por fuera de la nevera un fin de semana [2,9].',
    preguntas: [
      '¿Es esto información de seguridad aunque nadie haya usado las gotas?',
      '¿Qué datos debería anotar Andrés?',
      '¿Qué no debería hacer?',
    ],
    pistas: [
      'La norma habla de problemas relacionados con la conservación de los medicamentos.',
      'Piensa en el lote y en lo que se sabe de la conservación.',
      'Recuerda los límites del papel del visitador.',
    ],
    solucion: [
      'Sí. La norma incluye como fuente de información los datos de conservación y uso del medicamento [2].',
      'El lote, la fecha de elaboración, lo que se observó, cuánto tiempo estuvo sin frío y el contacto de quien lo reporta [9].',
      'No debe decir si el frasco se puede usar o no. Lo entrega a farmacovigilancia y sugiere consultar con quien lo elaboró.',
    ],
  },
  caso: {
    titulo: 'El fallo que nadie reportó',
    objetivo: [3, 4],
    contexto: 'Un oftalmólogo le cuenta a Andrés que, en un paciente, la lesión siguió igual tras varios meses de interferón y tuvo que operarlo. «No es una reacción adversa, solo no funcionó», le dice [2].',
    pregunta: '¿Qué debería responder Andrés?',
    opciones: [
      { texto: 'Que tiene razón y no hace falta reportarlo.', correcta: false, retro: 'La norma incluye los fallos terapéuticos entre lo que se notifica.' },
      { texto: 'Que un fallo terapéutico también se reporta.', correcta: true, retro: 'Correcto. La norma pide notificar los fallos terapéuticos, con o sin desenlace serio [2].' },
      { texto: 'Que seguramente el paciente no usó bien las gotas.', correcta: false, retro: 'El visitador no evalúa la causa. Eso lo analiza farmacovigilancia.' },
    ],
  },
  errores: [
    { error: 'Pensar que una preparación magistral no entra en farmacovigilancia.', correccion: 'La Resolución 2024015321 incluye expresamente el reporte de eventos de preparaciones magistrales [2].' },
    { error: 'Reportar solo cuando se está seguro de que el medicamento fue la causa.', correccion: 'Un evento adverso no necesita una relación causal probada [2].' },
    { error: 'No reportar un fallo terapéutico porque «solo no funcionó».', correccion: 'Los fallos terapéuticos también se notifican [2].' },
    { error: 'Decirle al médico si debe suspender o seguir las gotas.', correccion: 'El manejo del evento es decisión del oftalmólogo; el visitador escucha y entrega la información.' },
    { error: 'Afirmar que el interferón en gotas no tiene ningún efecto adverso.', correccion: 'Tiene efectos frecuentes leves y casos raros de inflamación dentro del ojo [3,6,8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles fueron los dos efectos más frecuentes en la serie de Miami?', respuesta: 'Enrojecimiento leve, en unos 19 de cada 100, y dolor, en unos 11 de cada 100.' },
    { objetivo: 1, pregunta: '¿Cuándo aparece un cuadro parecido a la gripe con el interferón?', respuesta: 'Sobre todo cuando se inyecta bajo la conjuntiva.' },
    { objetivo: 2, pregunta: '¿Qué reacciones raras se han publicado con el interferón en gotas?', respuesta: 'Uveítis anterior y una queratitis por herpes, en casos aislados.' },
    { objetivo: 3, pregunta: '¿Qué hace que un evento adverso sea serio?', respuesta: 'Que cause la muerte, amenace la vida, hospitalice, deje discapacidad o sea médicamente significativo.' },
    { objetivo: 4, pregunta: '¿Qué plazos fija la Resolución 2024015321 para comunicar eventos al INVIMA?', respuesta: 'Quince días calendario para los serios y noventa para los no serios.' },
    { objetivo: 4, pregunta: '¿Qué debe tener el establecimiento que elabora una preparación magistral?', respuesta: 'Un programa de farmacovigilancia con procedimiento, formato del INVIMA y un grupo que analice los eventos.' },
    { objetivo: 5, pregunta: '¿Qué tres cosas hace el visitador ante un evento adverso?', respuesta: 'Escucha y anota, lo entrega a farmacovigilancia sin demora y anima al profesional a reportarlo.' },
  ],
  resumen: [
    'El interferón en gotas tiene el perfil de seguridad más favorable de las tres opciones; sus efectos más frecuentes son ojo seco, ojo rojo leve y dolor [1,3,5].',
    'Hay casos raros de uveítis y de queratitis por herpes, con relación presunta, que mejoraron con tratamiento; en uno, además, la lesión creció [6,7,8].',
    'En Colombia, los eventos con preparaciones magistrales también se reportan: los serios en quince días y los no serios en noventa [2].',
    'Quien elabora la preparación debe tener un programa de farmacovigilancia con el formato del INVIMA [9].',
    'El visitador escucha, anota, entrega a farmacovigilancia y anima al profesional a reportar [2,10].',
  ],
  referencias: [CORGIOLU, RES15321, SRIPAWADKUL, ALVARADO, KOZMA, NARAVANE, DEL_PINAL, FEIZI, RES444_FV, CERVANTES],
  keywords: ['seguridad del interferón alfa-2b en colirio', 'reacciones adversas del interferón tópico', 'farmacovigilancia de preparaciones magistrales', 'Resolución 2024015321 de 2024', 'evento adverso serio', 'fallo terapéutico', 'reporte de eventos adversos INVIMA', 'visitador médico', 'neoplasia escamosa de la superficie ocular'],
};
