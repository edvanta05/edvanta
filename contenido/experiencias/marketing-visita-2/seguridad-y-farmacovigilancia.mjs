/**
 * Unidad 2, clase 3. Seguridad y farmacovigilancia en la conversación con el
 * médico.
 *
 * Fuentes leídas en esta tarea: Resolución 2024015321 de 2024 del INVIMA,
 * artículos 2, 3, 6, 8 y 23, y Resolución 1896 de 2023, artículos 2, 3 y 10,
 * en la compilación del INVIMA; el resumen de Mintzes y otros, 2013, sobre la
 * información de seguridad en 1692 promociones de visitadores; Mooghali y
 * otros, 2026, con su figura; el resumen de Onakpoya y otros, 2016; y
 * Strobel y otros, 2026, con su figura 1.
 *
 * Salazar y el neurólogo son personajes ficticios.
 */
import { MOOGHALI, RES15321, MINTZES2013, RES1896, ONAKPOYA, STROBEL } from './fuentes.mjs';

export default {
  titulo: 'Seguridad y farmacovigilancia en la conversación con el médico',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de la unidad 2 del Curso de Visita Médica y Comunicación Basada en Evidencia. Ya sabes leer un ensayo y expresar un beneficio sin exagerarlo. Ahora vas a aprender a hablar de los riesgos con el mismo rigor, y a responder bien cuando un médico te cuenta un evento adverso.',
  },
  objetivo: 'Al terminar vas a poder incluir la información de seguridad en una visita y canalizar correctamente un evento adverso que te cuente un médico.',
  gancho: {
    titulo: 'Lo que contó el neurólogo',
    texto: 'Salazar es visitadora en Manizales. Al final de una visita, el neurólogo le cuenta que una paciente tuvo una erupción extensa tres semanas después de empezar el medicamento que ella promociona. La paciente ya está bien. El neurólogo pregunta si eso es conocido. Salazar duda entre restarle importancia o cambiar de tema. Ninguna de las dos es la respuesta correcta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/acciones-de-seguridad-despues-de-la-aprobacion.webp', ancho: 780, alto: 384,
      credito: { fuente: 'Mooghali M, Wallach JD, Mitchell AP, et al. JAMA Netw Open. 2026;9(1):e2553764, figura', url: 'https://doi.org/10.1001/jamanetworkopen.2025.53764', licencia: 'CC BY 4.0' },
      alt: 'Curva escalonada en inglés que sube desde cero hasta cerca de 76 % a lo largo de 13 años: el porcentaje acumulado de medicamentos oncológicos con una acción de seguridad tras su aprobación.',
      pie: 'La curva muestra el porcentaje acumulado de 52 medicamentos contra el cáncer que recibieron una acción de seguridad de la autoridad de Estados Unidos después de su aprobación. El eje horizontal son los años desde la aprobación. Abajo, number at risk es cuántos medicamentos seguían en observación. A los dos o tres años, cerca del 40 % ya tenía una advertencia nueva u otra acción [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/razones-para-no-reportar-reacciones-adversas.webp', ancho: 709, alto: 434,
      credito: { fuente: 'Strobel FA, Stammschulte T, Beeler PE. Br J Clin Pharmacol. 2026;92(8):2797–808, figura 1', url: 'https://doi.org/10.1002/bcp.70543', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras divergentes en inglés con nueve razones para no reportar reacciones adversas y el porcentaje de médicos y farmacéuticos en desacuerdo, neutrales y de acuerdo con cada una.',
      pie: 'Cada barra es una razón para no reportar reacciones adversas, ADR en inglés. En naranja, quienes están en desacuerdo; en gris, los neutrales; en verde, quienes están de acuerdo. Arriba, el tiempo que toma reportar: el 45 % está de acuerdo. Abajo, la idea de que reportar no tiene sentido: solo el 3 % la apoya [6].',
    },
  ],
  activacion: [
    { pregunta: 'Si un médico te cuenta un posible efecto adverso, ¿a quién le corresponde reportarlo?', respuesta: 'Al médico como reportante y también a la empresa, que debe tener un programa de farmacovigilancia que lo reciba y lo notifique al INVIMA.' },
  ],
  objetivos: [
    'Explicar por qué la información de seguridad es parte obligatoria de la promoción a quienes prescriben.',
    'Reconocer que el perfil de seguridad de un medicamento sigue cambiando después de su aprobación.',
    'Distinguir evento adverso, evento adverso serio, reacción adversa, fallo terapéutico y señal.',
    'Canalizar un evento adverso que cuente un médico según el programa de farmacovigilancia y sus plazos.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Evento adverso', definicion: 'Cualquier suceso médico desafortunado durante un tratamiento con un medicamento, sin que tenga necesariamente relación causal con él [2].' },
    { icono: 'Activity', termino: 'Evento adverso serio', definicion: 'El que causa la muerte, amenaza la vida, causa o prolonga una hospitalización, deja discapacidad, una anomalía congénita o es médicamente significativo [2].' },
    { icono: 'Pill', termino: 'Reacción adversa', definicion: 'Reacción nociva y no deseada que aparece tras administrar un fármaco a las dosis usadas habitualmente [2].' },
    { icono: 'Search', termino: 'Señal', definicion: 'Información sobre una posible relación causal entre un acontecimiento adverso y un medicamento, desconocida o mal documentada antes [2].' },
  ],
  mapa: {
    centro: 'Seguridad en la visita',
    ramas: [
      { titulo: 'Obligación', icono: 'Scale', nodos: ['Contraindicaciones', 'Efectos colaterales', 'Advertencias'] },
      { titulo: 'Conocimiento', icono: 'LineChart', nodos: ['Cambia tras aprobar', 'Advertencias nuevas', 'Retiros'] },
      { titulo: 'Realidad', icono: 'Users', nodos: ['Pocos eventos serios mencionados', 'Información mínima rara', 'Confianza del médico'] },
      { titulo: 'Vocabulario', icono: 'BookOpen', nodos: ['Evento y reacción', 'Serio y no serio', 'Señal'] },
      { titulo: 'Notificación', icono: 'ClipboardCheck', nodos: ['Programa de la empresa', '15 o 90 días', 'Alertas en 5 días hábiles'] },
    ],
  },
  secciones: [
    {
      titulo: 'La seguridad también es evidencia',
      parrafos: [
        'Para prescribir con seguridad, el médico necesita conocer los daños tanto como los beneficios [3]. Por eso la seguridad no es un anexo de la visita. Es la mitad de la información.',
        'La norma colombiana lo exige. La publicidad de los medicamentos con fórmula dirigida a quienes prescriben debe especificar las contraindicaciones, los efectos colaterales y los riesgos de administración [4]. También los riesgos de farmacodependencia y las demás precauciones y advertencias, según el registro sanitario [4].',
        'Además, toda la promoción debe ser precisa, equilibrada, honesta, objetiva y completa [4]. Una visita que solo habla de eficacia no es equilibrada. Y una frase como «es muy seguro», sin matices, tampoco es completa.',
        'Hay un detalle útil para el día a día. La resolución no regula como promoción la información de farmacovigilancia, siempre que no se acompañe de otra información sobre el medicamento [4]. Comunicar un riesgo nuevo es una tarea distinta de promocionar.',
      ],
    },
    {
      titulo: 'Lo que se sabe al aprobar y lo que se aprende después',
      parrafos: [
        'Un medicamento puede aprobarse con información todavía incompleta. En la vía acelerada de Estados Unidos, la aprobación se basa en ensayos cuyo resultado principal es un marcador sustituto [1]. Por eso la vigilancia de la seguridad después de aprobar es tan importante [1].',
        'Un estudio siguió 52 medicamentos contra el cáncer aprobados por la vía acelerada de Estados Unidos entre 2011 y 2020 [1]. El 69,2 % recibió alguna acción de seguridad después de aprobado [1]. El 63,5 % tuvo advertencias y precauciones nuevas, y el 11,5 % una advertencia de recuadro, la más grave de la ficha [1]. El 7,7 % tuvo comunicaciones de seguridad y el 3,8 % fue retirado del mercado por seguridad [1].',
        'La mediana de tiempo hasta la primera acción de seguridad fue de 2,2 años [1]. Es decir, la información de seguridad que un visitador aprendió en el lanzamiento puede quedar desactualizada en poco tiempo.',
        'A escala mundial, una revisión identificó 462 medicamentos retirados por reacciones adversas entre 1953 y 2013 [5]. La causa más común fue la toxicidad hepática [5]. La mediana entre la primera reacción reportada y el primer retiro fue de 6 años [5]. Y en el 72 % de los casos, la evidencia para retirar el medicamento fueron reportes de casos [5]. Cada reporte cuenta. Los retiros, además, fueron desiguales entre países. Solo 43 medicamentos, el 9,34 %, se retiraron en todo el mundo, y 179, el 39 %, en un solo país [5].',
      ],
    },
    {
      titulo: 'Lo que muestran las visitas',
      parrafos: [
        'Un estudio pidió a 255 médicos de atención primaria de cuatro ciudades que reportaran sus visitas consecutivas [3]. Eran Montreal, Vancouver, Sacramento y Toulouse. Reunieron 1692 promociones de medicamentos [3].',
        'El resultado principal fue la información mínima adecuada de seguridad. Exigía mencionar una indicación, un evento adverso serio, uno común y una contraindicación, sin afirmaciones de seguridad sin matices ni usos no aprobados [3]. Solo el 1,7 % de las promociones la cumplió [3]. Aun así, los médicos dijeron estar dispuestos a prescribir el medicamento en el 64 % de las visitas [3].',
        'Los eventos adversos serios se mencionaron en el 5 % a 6 % de las promociones en las cuatro ciudades [3]. Y eso pese a que el 45 % de las promociones era de medicamentos con advertencias de recuadro por riesgos graves [3].',
        'En Toulouse, con reglas francesas más estrictas, el 61 % de las promociones dio alguna información de daño, frente al 34 % en Montreal y Vancouver y el 39 % en Sacramento [3]. Aun así, los médicos calificaron como buena o excelente la información científica del 54 % de las promociones [3]. La confianza del médico no garantiza que recibió la información de seguridad.',
      ],
    },
    {
      titulo: 'Las palabras exactas de la farmacovigilancia',
      parrafos: [
        'Hablar de seguridad exige un vocabulario preciso. La norma colombiana vigente define un evento adverso como cualquier suceso médico desafortunado durante un tratamiento, sin que tenga necesariamente relación causal con el medicamento [2]. Una reacción adversa, en cambio, es una reacción nociva y no deseada que aparece tras administrar el fármaco a dosis habituales [2].',
        'La gravedad también tiene definición. Un evento adverso serio causa la muerte, amenaza la vida, causa o prolonga una hospitalización, o deja discapacidad o una anomalía congénita [2]. También es serio lo que se clasifique como médicamente significativo. Todo lo demás es no serio [2].',
        'El fallo terapéutico es la falla inesperada de un medicamento en producir el efecto previsto [2]. Y una señal es la información sobre una posible relación causal entre un acontecimiento y un medicamento, desconocida o mal documentada antes [2]. Habitualmente se necesita más de una notificación para generarla [2].',
        'Con estas palabras, la erupción que contó el neurólogo es un evento adverso. Puede ser o no una reacción al medicamento. Decidirlo no le toca al visitador en la sala de espera.',
      ],
    },
    {
      titulo: 'Cuando el médico cuenta un evento',
      parrafos: [
        'Desde el 1 de marzo de 2025 rige la Resolución 2024015321 de 2024 del INVIMA [2]. Obliga a los titulares de registro sanitario y fabricantes a tener un programa de farmacovigilancia acorde con el perfil de riesgo de sus productos [2]. El programa debe estar a cargo de un médico o un químico farmacéutico con la formación y la experiencia para esas funciones [2].',
        'Ese programa debe establecer mecanismos de notificación de cualquier evento adverso, incluidos los fallos terapéuticos [2]. Los plazos son concretos. Los eventos serios se comunican al INVIMA dentro de los 15 días calendario siguientes a su conocimiento [2]. Los no serios, dentro de los 90 días [2].',
        'Las alertas sanitarias sobre los productos, en Colombia o en otros países, se reportan en un plazo no mayor a 5 días hábiles desde su publicación [2]. Por eso un visitador debe conocer el canal interno de su empresa para pasar un caso al programa el mismo día.',
        'Del lado del médico también hay barreras. En una encuesta a 1108 médicos y farmacéuticos de Suiza, el 50,7 % había reportado al menos una reacción adversa [6]. El 43,1 % consideraba que reportar toma mucho tiempo, y el 55,0 % quería una guía más clara sobre qué reportar [6]. El 24,4 % tenía dudas legales. Pero el 90,2 % rechazó la idea de que reportar no sirve, y el 58,5 % quería formación en farmacovigilancia [6]. Facilitar el reporte es parte de una buena visita.',
      ],
    },
    {
      titulo: 'Cómo hablar de seguridad en la visita',
      parrafos: [
        'La información de seguridad tiene un lugar fijo en la conversación. Las reacciones adversas más frecuentes, las serias, las contraindicaciones y las advertencias van junto al beneficio, no al final si sobra tiempo [4].',
        'Si hay información nueva de seguridad, se comunica con claridad. Puede aparecer en cualquier momento: en el estudio de los medicamentos oncológicos, la primera acción de seguridad llegó a una mediana de 2,2 años [1]. El médico necesita saberlo por la empresa, no por casualidad.',
        'Cuando el médico cuenta un evento, la respuesta tiene cuatro pasos. Escuchar sin restar importancia. Tomar los datos que el médico quiera compartir. Explicar que el caso irá al programa de farmacovigilancia de la empresa. Y ofrecer el canal para que el propio médico reporte [2].',
        'Dos cosas no se hacen. No se afirma que un evento no tiene relación con el medicamento sin evaluarlo. Y no se usan frases de seguridad sin matices, como las que el estudio de las cuatro ciudades consideró inadecuadas [3].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Promociones con alguna información de daño',
      alt: 'Tres barras con el porcentaje de promociones que dieron alguna información de daño: Toulouse 61 %, Sacramento 39 %, Montreal y Vancouver 34 %.',
      eje: 'Porcentaje de las promociones reportadas por los médicos',
      barras: [
        { etiqueta: 'Toulouse', valor: 61, rotulo: '61 %', tono: 'bien' },
        { etiqueta: 'Sacramento', valor: 39, rotulo: '39 %', tono: 'normal' },
        { etiqueta: 'Montreal y Vancouver', valor: 34, rotulo: '34 %', tono: 'normal' },
      ],
      nota: 'En todas las ciudades, los eventos adversos serios se mencionaron en solo 5 % a 6 % de las promociones.',
      fuente: 'Mintzes y otros, 2013 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Qué reportar y en qué plazo',
      alt: 'Tabla con tres tipos de información de seguridad, su plazo de notificación al INVIMA y desde cuándo se cuenta.',
      columnas: ['Información', 'Plazo para el INVIMA', 'Desde cuándo'],
      filas: [
        ['Evento adverso serio o fallo terapéutico con desenlace serio', '15 días calendario', 'El día siguiente al conocimiento del evento'],
        ['Evento adverso no serio o fallo terapéutico sin desenlace serio', '90 días calendario', 'El día siguiente al conocimiento del evento'],
        ['Alerta sanitaria en Colombia o en otro país', '5 días hábiles', 'La publicación de la alerta'],
      ],
      fuente: 'Resolución 2024015321 de 2024 del INVIMA, artículo 8 [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'El perfil de seguridad no está terminado',
      texto: 'De 52 medicamentos oncológicos aprobados por vía acelerada, el 69,2 % recibió una acción de seguridad después. La mediana para la primera fue de 2,2 años.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Un médico te cuenta un evento adverso',
      alt: 'Flujo de tres preguntas para responder cuando un médico cuenta un evento adverso: si es serio, si el médico comparte datos y si quiere reportar él mismo.',
      preguntas: [
        {
          pregunta: '¿El evento parece serio?',
          respuestas: [
            { cuando: 'Sí: hospitalización, riesgo vital o discapacidad', hacer: 'Pásalo hoy al programa de farmacovigilancia; el plazo para el INVIMA es de 15 días [2].', tono: 'alerta', sigue: true },
            { cuando: 'No o no está claro', hacer: 'Pásalo igual al programa; que el equipo lo clasifique [2].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El médico comparte los datos del caso?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anota lo que comparta, sin juzgar la causalidad.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Registra lo que sabes y ofrece el contacto del programa.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El médico quiere reportarlo él mismo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Facilítale el canal; muchos profesionales piden guía clara para reportar [6].', tono: 'bien' },
            { cuando: 'No', hacer: 'Confirma que el programa de la empresa hará la notificación.', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué debe especificar la publicidad de un medicamento con fórmula dirigida a quienes prescriben?',
      opciones: [
        { texto: 'Solo las indicaciones y la dosis más frecuente de uso.', correcta: false, retro: 'Falta la información de seguridad.' },
        { texto: 'Contraindicaciones, efectos colaterales, riesgos y advertencias.', correcta: true, retro: 'Correcto. Junto con indicaciones, según el registro [4].' },
        { texto: 'Los testimonios de médicos que ya lo prescriben con éxito.', correcta: false, retro: 'No es un requisito; la norma pide información de seguridad.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Por qué un visitador debe actualizar su información de seguridad después del lanzamiento?',
      opciones: [
        { texto: 'Porque la ficha del medicamento nunca cambia tras aprobarse.', correcta: false, retro: 'Al contrario: cambia con frecuencia.' },
        { texto: 'Porque aparecen advertencias nuevas en los años siguientes.', correcta: true, retro: 'Exacto. La mediana fue de 2,2 años para la primera acción [1].' },
        { texto: 'Porque los médicos solo preguntan por los medicamentos nuevos.', correcta: false, retro: 'La razón es que el perfil de seguridad evoluciona.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un paciente fue hospitalizado durante el tratamiento, sin causa clara. ¿Cómo se clasifica?',
      opciones: [
        { texto: 'Como reacción adversa confirmada al medicamento.', correcta: false, retro: 'Aún no se ha establecido la relación causal.' },
        { texto: 'Como evento adverso serio, por la hospitalización.', correcta: true, retro: 'Correcto. Es serio y no exige relación causal probada [2].' },
        { texto: 'Como un evento sin importancia que no se reporta.', correcta: false, retro: 'Una hospitalización lo hace serio y debe notificarse.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la farmacovigilancia', texto: 'El examen de farmacovigilancia te ayuda a afianzar las definiciones y la lógica de la notificación que acabas de ver.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Lee una ficha con advertencias', texto: 'Revisa la ficha del tramadol y ubica sus advertencias y su riesgo de dependencia. Es el tipo de información que debe aparecer en la visita.', boton: 'Ver la ficha', ruta: '/vademecum/tramadol' },
  ],
  ejemploResuelto: {
    titulo: 'Salazar responde al neurólogo',
    enunciado: 'Salazar retoma la conversación sobre la erupción que contó el neurólogo.',
    pasos: [
      { titulo: 'Escuchar', accion: 'Agradece el comentario y pregunta qué pasó, sin minimizarlo.', porque: 'Es un evento adverso, con o sin relación causal [2].' },
      { titulo: 'Informar', accion: 'Explica lo que dice la información aprobada sobre reacciones de la piel, sin opinar sobre el caso.', porque: 'La promoción debe incluir efectos colaterales y advertencias [4].' },
      { titulo: 'Registrar', accion: 'Anota los datos que el neurólogo comparte y el momento en que lo supo.', porque: 'Los plazos se cuentan desde el conocimiento del evento [2].' },
      { titulo: 'Canalizar', accion: 'Envía el caso ese mismo día al programa de farmacovigilancia de su empresa.', porque: 'El programa debe notificar al INVIMA en los plazos de la norma [2].' },
      { titulo: 'Facilitar', accion: 'Ofrece al neurólogo el canal para que también lo reporte, si quiere.', porque: 'Muchos profesionales piden guía clara para reportar [6].' },
    ],
    conclusion: 'Salazar no resolvió si la erupción fue causada por el medicamento. Hizo algo más útil: que el caso llegara a quien debe evaluarlo.',
  },
  practica: {
    titulo: 'La visita de lanzamiento',
    objetivo: [1, 4],
    enunciado: 'Un gerente pide a su equipo una visita de tres minutos para un medicamento nuevo: dos minutos de eficacia, un minuto de «cierre» y «la seguridad, solo si preguntan». Además, no hay un canal claro para pasar eventos adversos.',
    preguntas: [
      '¿Qué problema normativo tiene esa estructura?',
      '¿Qué dice la evidencia sobre visitas que omiten los riesgos?',
      '¿Qué falta para cumplir con la farmacovigilancia?',
    ],
    pistas: [
      'Recuerda qué debe especificar la promoción a quienes prescriben.',
      'Piensa en el estudio de las cuatro ciudades.',
      'Revisa qué debe tener el programa de la empresa.',
    ],
    solucion: [
      'Omite contraindicaciones, efectos colaterales y advertencias, que la norma exige especificar [4].',
      'Los eventos serios se mencionaron en solo 5 % a 6 % de las promociones, aunque muchos médicos calificaron bien la información [3].',
      'Un mecanismo de notificación dentro del programa de farmacovigilancia, para cumplir los plazos de 15 y 90 días [2].',
    ],
  },
  caso: {
    titulo: 'La alerta del extranjero',
    objetivo: [2, 4],
    contexto: 'Una agencia sanitaria de otro país publica una alerta de seguridad sobre un medicamento que tu empresa vende en Colombia. Un médico te pregunta por ella en la visita del día siguiente.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Dices que eso es de otro país y que aquí no aplica.', correcta: false, retro: 'Las alertas de otros países también se reportan al INVIMA.' },
      { texto: 'Confirmas que existe y que la empresa debe reportarla en 5 días.', correcta: true, retro: 'Correcto. Y avisas al programa de farmacovigilancia [2].' },
      { texto: 'Cambias de tema para no afectar la imagen del producto.', correcta: false, retro: 'Ocultar riesgos va contra la norma y contra la confianza.' },
    ],
  },
  errores: [
    { error: 'Dejar la seguridad para el final, si sobra tiempo.', correccion: 'La norma exige especificar contraindicaciones, efectos colaterales y advertencias [4].' },
    { error: 'Decir «es muy seguro» sin matices.', correccion: 'Las afirmaciones de seguridad sin matices hacían inadecuada una promoción en el estudio de las cuatro ciudades [3].' },
    { error: 'Usar la información de seguridad del lanzamiento por años.', correccion: 'Muchos medicamentos reciben advertencias nuevas; la mediana fue de 2,2 años [1].' },
    { error: 'Descartar un evento porque no parece relacionado.', correccion: 'Un evento adverso no exige relación causal probada para notificarse [2].' },
    { error: 'Esperar a la reunión mensual para pasar un caso.', correccion: 'Los eventos serios deben llegar al INVIMA en 15 días calendario desde su conocimiento [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué porcentaje de las promociones cumplió la información mínima adecuada de seguridad?', respuesta: 'Solo el 1,7 %.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de los 52 medicamentos oncológicos recibió una acción de seguridad tras aprobarse?', respuesta: 'El 69,2 %.' },
    { objetivo: 2, pregunta: '¿Cuál fue la causa más común de retiro entre 462 medicamentos?', respuesta: 'La toxicidad hepática.' },
    { objetivo: 3, pregunta: '¿Qué diferencia un evento adverso de una reacción adversa?', respuesta: 'El evento no exige relación causal; la reacción es una respuesta nociva al fármaco a dosis habituales.' },
    { objetivo: 4, pregunta: '¿En qué plazo se notifica al INVIMA un evento adverso serio?', respuesta: 'Dentro de los 15 días calendario siguientes a su conocimiento.' },
  ],
  resumen: [
    'La información de seguridad es obligatoria en la promoción a quienes prescriben y hace equilibrada la visita [4].',
    'El perfil de seguridad sigue cambiando después de la aprobación, con advertencias nuevas y retiros [1,5].',
    'En la práctica, las visitas rara vez mencionan los eventos adversos serios [3].',
    'Un evento que cuente un médico va al programa de farmacovigilancia, con plazos de 15 o 90 días para el INVIMA [2,6].',
  ],
  referencias: [MOOGHALI, RES15321, MINTZES2013, RES1896, ONAKPOYA, STROBEL],
  keywords: ['farmacovigilancia', 'evento adverso', 'visita médica', 'seguridad de medicamentos', 'Resolución 2024015321 de 2024', 'notificación'],
};
