/**
 * Unidad 4, clase 11. Lo que se puede decir: indicaciones aprobadas,
 * preguntas frecuentes y límites.
 *
 * Leídos completos: el capítulo V del Decreto 334 de 2022, la Resolución 1896
 * de 2023, la Resolución 2881 de 2018 y el artículo 106 de la Ley 1438 de 2011
 * en el normograma del INVIMA; la información de seguridad del INVIMA sobre
 * análogos de GLP-1 de julio de 2025; las secciones 4.1, 4.2, 4.6 y 6.4 de las
 * fichas técnicas europeas de la liraglutida y el prospecto de la de diabetes
 * tipo 2. En PMC: Oyama y otros, 2025, con su figura 2, y Spinelli y otros,
 * 2025, con su figura 1. Resumen completo de Van Norman, 2023, en PubMed.
 *
 * Lo aprobado en Colombia para cada dosis sale de los conceptos del INVIMA de
 * 2025 y 2026; donde difiere de la ficha europea, manda el INVIMA y se dice.
 *
 * Los datos de Estados Unidos y Japón se presentan como lo que muestran en su
 * país, no como cifras de Colombia.
 *
 * Natalia y el médico de esta clase son ficticios.
 */
import {
  OYAMA, RES1896, VAN_NORMAN, EMA_DIABETES, EMA_PESO, INVIMA_GLP1, DEC334,
  SPINELLI, LEY1438_DADIVAS, RES2881, INVIMA_DIABETES_2026, INVIMA_PESO_2025,
} from './fuentes.mjs';
import { QUE_DECIR } from './presentaciones.mjs';

export default {
  titulo: 'Lo que se puede decir: indicaciones aprobadas, preguntas frecuentes y límites',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la undécima clase del Curso de liraglutida para visitadores médicos. Hoy vas a trabajar el momento más delicado de la visita: las preguntas del médico. Vas a ver qué permite decir el registro sanitario y qué prohíbe la norma colombiana. Y vas a practicar respuestas útiles que no prometen de más.',
  },
  objetivo: 'Al terminar vas a poder responder las preguntas frecuentes de un médico sin salir de la indicación aprobada ni prometer de más.',
  gancho: {
    titulo: 'Tres preguntas en diez minutos',
    texto: 'Natalia visita médicos generales en Medellín. Un médico la recibe con tres preguntas. La primera: si puede formular la liraglutida de diabetes a una paciente sin diabetes que quiere bajar de peso antes de su matrimonio. La segunda: qué hace un paciente que olvidó la dosis de la mañana. La tercera: si ella le puede enviar la presentación por WhatsApp para pasarla a sus pacientes. Una de las tres se responde con la ficha. Las otras dos ponen a prueba lo que Natalia sabe de la norma.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/calidad-de-webs-que-ofrecen-agonistas-de-glp-1-para-adelgazar.webp', ancho: 762, alto: 729,
      credito: { fuente: 'Oyama R, Okuhara T, Furukawa E, et al. JMIR Form Res. 2025;9:e68792, figura 2', url: 'https://doi.org/10.2196/68792', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Mapa de calor con 87 filas, una por sitio web, y 16 columnas, una por criterio del instrumento DISCERN. Cerca de la mitad de las columnas se ven rosadas claras, que son puntajes bajos. Las columnas 1, 2, 9, 10 y 13 se ven rojas en casi todas las filas; la 9 y la 10 miden si se explica cómo funciona el tratamiento y sus beneficios.',
      pie: 'Calidad de la información en 87 sitios web de clínicas japonesas que ofrecían agonistas del receptor de GLP-1 para adelgazar. Explicaban el beneficio, pero casi ninguno era equilibrado ni hablaba de la incertidumbre [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/uso-fuera-de-indicacion-de-agonistas-de-glp-1-por-condado.webp', ancho: 764, alto: 541,
      credito: { fuente: 'Spinelli KJ, Oakes AH, Chiu ST, et al. Am J Med Open. 2025;13:100100, figura 1', url: 'https://doi.org/10.1016/j.ajmo.2025.100100', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Mapa de los condados de Estados Unidos coloreados por cuartiles de prescripción fuera de indicación: rojo de 0 a 30 por ciento, salmón de 30 a 38, azul claro de 38 a 46 y azul oscuro de 46 a 100. Predominan los azules en casi todo el país.',
      pie: 'Proporción de recetas de agonistas del receptor de GLP-1 aprobados para diabetes tipo 2 que se dieron a personas sin diagnóstico registrado de diabetes tipo 2, por condado de Estados Unidos, en 2022 [10].',
    },
  ],
  activacion: [
    { pregunta: 'Si un médico te pregunta por un uso que no está en la ficha, ¿puedes contarle lo que leíste en un estudio?', respuesta: 'No como mensaje de la visita. La norma prohíbe divulgar información que no esté aprobada en el registro sanitario. Su pregunta se tramita por el canal no publicitario de tu empresa [2,9].' },
    { pregunta: '¿La publicidad de un medicamento con fórmula se puede dirigir a pacientes?', respuesta: 'No. Solo a profesionales facultados para prescribir, por medios restringidos a ellos [2,9].' },
  ],
  objetivos: [
    'Delimitar lo que se puede decir de la liraglutida a partir de las indicaciones aprobadas.',
    'Aplicar el Decreto 334 de 2022 y la Resolución 1896 de 2023 a la información que se entrega al médico.',
    'Responder una pregunta sobre un uso no aprobado sin promoverlo.',
    'Resolver las preguntas frecuentes del médico con la información de la ficha técnica.',
    'Reconocer las promesas exageradas y las transferencias de valor que la norma regula.',
  ],
  conceptos: [
    { icono: 'FileCheck', termino: 'Indicación aprobada', definicion: 'Uso que figura en el registro sanitario y su inserto. La promoción debe corresponder con lo aprobado allí [2].' },
    { icono: 'Split', termino: 'Uso fuera de indicación', definicion: 'Uso de un medicamento aprobado en una indicación, dosis o población que no fue aprobada. Lo decide el médico; la empresa no lo promueve [3].' },
    { icono: 'Target', termino: 'Promoción', definicion: 'Actividades informativas y de persuasión que buscan inducir la prescripción, la dispensación o el uso de un medicamento [2].' },
    { icono: 'BookOpen', termino: 'Información no publicitaria', definicion: 'Información técnica y científica aprobada por la autoridad sanitaria y consignada en el registro sanitario [2].' },
  ],
  mapa: {
    centro: 'Qué se puede decir de la liraglutida',
    ramas: [
      { titulo: 'La indicación', icono: 'FileCheck', nodos: ['Diabetes tipo 2', 'Manejo del peso', 'Venta con fórmula'] },
      { titulo: 'La norma', icono: 'Gavel', nodos: ['Decreto 334 de 2022', 'Resolución 1896 de 2023', 'Solo a quien prescribe'] },
      { titulo: 'Fuera de indicación', icono: 'Split', nodos: ['Decide el médico', 'No se promueve', 'Canal no publicitario'] },
      { titulo: 'Preguntas frecuentes', icono: 'ClipboardList', nodos: ['Dosis olvidada', 'Riñón e hígado', 'Combinaciones'] },
      { titulo: 'Límites', icono: 'AlertTriangle', nodos: ['Sin promesas exageradas', 'Sin dádivas', 'Transferencias reportadas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que el registro permite decir',
      parrafos: [
        'Todo lo que el visitador dice de un medicamento tiene un punto de partida. La Resolución 1896 de 2023 exige que la promoción sea precisa, equilibrada, honesta, objetiva y completa. Y que corresponda con lo aprobado en el registro sanitario y su inserto [2].',
        'En la ficha europea para diabetes, la liraglutida se indica en diabetes tipo 2 mal controlada, siempre junto con dieta y ejercicio. Se usa sola si la metformina no es apropiada, o sumada a otros medicamentos para la diabetes. Aplica a adultos, adolescentes y niños desde los 10 años, y no se recomiendan dosis mayores de 1,8 mg al día [4].',
        'En Colombia, el INVIMA aprobó ese uso con dos precisiones. En niños desde los 10 años va con metformina, cuando la metformina sola no bastó. En adultos con diabetes tipo 2 y alto riesgo cardiovascular, también se indica para reducir el riesgo de muerte cardiovascular, junto con otras medidas. Aclara que no se ha demostrado eficacia para el infarto ni el ataque cerebrovascular no fatales [5].',
        'La ficha de manejo del peso usa dosis de hasta 3,0 mg. En adultos se indica con un índice de masa corporal de 30 o más, o desde 27 con al menos una comorbilidad ligada al peso. Siempre acompaña una dieta baja en calorías y más actividad física [6]. Si tras 12 semanas con 3,0 mg no se perdió al menos el 5 % del peso, se suspende [6]. El INVIMA fija la misma regla y limita esta dosis a mayores de 18 años [7]. La ficha europea incluye menores, pero en Colombia ese uso no está aprobado.',
        'El INVIMA resumió en 2025 las indicaciones de este grupo en Colombia. Son el control glucémico en diabetes tipo 2 y el control de peso en sobrepeso y obesidad, con dieta baja en calorías y ejercicio. En los dos casos la venta es con fórmula médica [8].',
        'De ahí sale una regla práctica. Cada producto de liraglutida tiene las indicaciones de su propio registro. Antes de hablar, el visitador sabe cuál es el producto, cuál su registro y qué dice su inserto.',
      ],
    },
    {
      titulo: 'Cómo y a quién se informa',
      parrafos: [
        'El Decreto 334 de 2022 dice que toda información promocional de un medicamento debe sujetarse a lo aprobado en el registro sanitario. No requiere aprobación previa, pero el INVIMA ejerce un control posterior [9].',
        'Para los medicamentos con fórmula, el decreto pone condiciones claras. La publicidad solo puede ir en publicaciones de distribución restringida a profesionales en medicina y odontología. Debe incluir acciones, indicaciones, contraindicaciones, efectos colaterales, riesgos, precauciones y advertencias. Siempre debe citar la bibliografía y nombrar el principio activo por su nombre genérico [9].',
        'El mismo artículo prohíbe informar o hacer publicidad de estos medicamentos en medios masivos, plataformas digitales, aplicaciones de mensajería instantánea y redes sociales [9]. La Resolución 1896 precisa los medios permitidos. Son el correo o el mensaje de texto dirigido a un profesional identificado, las plataformas con clave y validación, y el impreso entregado solo a quien prescribe [2].',
        'La resolución también ordena informar al INVIMA, de forma previa, los medios por los que se difundirá esa publicidad [2]. Y prohíbe el uso incorrecto de datos técnicos, de citas científicas o de estadísticas para exagerar lo que hace un producto [2].',
        'El decreto lista las prohibiciones que más tocan al visitador. No se puede divulgar información que no esté aprobada en el registro sanitario. No se pueden usar frases que induzcan a error o creen falsas expectativas. Y no se puede hacer una comparación peyorativa con otros productos o empresas [9].',
      ],
    },
    {
      titulo: 'El uso fuera de indicación',
      parrafos: [
        'Un medicamento aprobado puede usarse para algo distinto de lo aprobado. En Estados Unidos, ese uso es legal para el médico, pero es ilegal que el fabricante lo anuncie o lo promueva [3]. Una revisión de 2023 advierte que el uso fuera de indicación puede exponer al paciente a riesgos sin beneficio probado. El problema crece en personas mayores, con trastornos mentales, embarazadas y niños [3].',
        'Con estos medicamentos el fenómeno es grande. En Estados Unidos, un estudio revisó 3 688 430 recetas de agonistas del receptor de GLP-1 aprobados para diabetes, dadas en 2022. En la mitad de los condados, al menos el 37,7 % se dio a personas sin diagnóstico registrado de diabetes tipo 2 [10].',
        'En Colombia, la regla para la empresa es clara. El Decreto 334 prohíbe divulgar información que no esté aprobada en el registro sanitario [9]. Por eso el visitador no presenta la liraglutida de 1,8 mg como tratamiento para bajar de peso. Tampoco sugiere dosis, edades o poblaciones que su registro no tenga.',
        'Eso no significa ignorar al médico. La Resolución 1896 deja fuera de su alcance la correspondencia no publicitaria que responde inquietudes técnicas y científicas sobre un medicamento [2]. Cuando el médico pregunta por su cuenta, el visitador tramita la pregunta por el canal de su empresa. Y no la convierte en un mensaje de venta.',
      ],
    },
    {
      titulo: 'Preguntas frecuentes con respuesta en la ficha',
      parrafos: [
        'Muchas preguntas del médico tienen respuesta directa en la ficha técnica. La más común es la dosis olvidada. Si faltan más de 12 horas para la siguiente, se aplica apenas se recuerde. Si faltan menos, se omite y se sigue con el horario normal. Nunca se duplica la dosis para compensar [6].',
        'La liraglutida se aplica una vez al día, a cualquier hora y sin relación con las comidas. Conviene usar más o menos la misma hora cada día. Se puede cambiar el sitio y la hora de la inyección sin ajustar la dosis. Nunca se aplica en la vena ni en el músculo [4].',
        'Con una sulfonilurea o con insulina, la ficha pide considerar bajar la dosis de esos medicamentos para reducir la hipoglucemia. El automonitoreo de glucosa sirve para ajustar esos fármacos, no la liraglutida [4]. En manejo del peso, no se combina con otro agonista del receptor de GLP-1 [6].',
        'En diabetes no hay que ajustar la dosis por edad ni por insuficiencia renal leve, moderada o grave. No se recomienda en enfermedad renal terminal ni en insuficiencia hepática grave [4]. En manejo del peso no se recomienda en insuficiencia renal grave [6]. Desde los 75 años, la ficha europea no la recomienda y el INVIMA pide precaución, porque la experiencia es limitada [6,7].',
        'Antes de abrirla, la pluma se guarda en nevera entre 2 y 8 grados, sin congelar. Después del primer uso dura un mes, por debajo de 30 grados o en nevera, con la tapa puesta para protegerla de la luz [4]. Si la pregunta no tiene respuesta en la ficha, el visitador lo dice así y la tramita.',
      ],
    },
    {
      titulo: 'Prometer de más',
      parrafos: [
        'Un estudio japonés de 2025 revisó 87 sitios web de clínicas que ofrecían estos medicamentos para adelgazar, fuera de indicación. El 83 % tenía anuncios exagerados. El 69 % daba a entender que no hacía falta dieta ni ejercicio [1].',
        'La calidad de la información era baja. El puntaje promedio fue de 32,6 en un instrumento que va hasta 80, y 77 sitios quedaron como pobres o muy pobres. Solo uno incluía los cinco avisos obligatorios de la norma japonesa [1].',
        'Esa promesa choca con la ficha. La liraglutida para el peso se indica como complemento de una dieta baja en calorías y de más actividad física, no en su lugar [6]. Decir lo contrario es crear falsas expectativas, algo que el Decreto 334 prohíbe [9].',
        'El INVIMA lo advirtió en julio de 2025. La publicidad de estos medicamentos en redes sociales genera un alto riesgo de automedicación y de reacciones adversas. A la vez, concluyó que siguen siendo eficaces y seguros en las indicaciones aprobadas [8].',
        'Para el visitador, prometer de más tiene formas concretas. Es decir que se baja de peso sin cambiar la alimentación. Es citar solo el mejor resultado de un estudio. Es callar los efectos digestivos o la regla de suspender si no hay respuesta. La Resolución 1896 prohíbe ese mal uso de las estadísticas [2].',
      ],
    },
    {
      titulo: 'Muestras, atenciones y transparencia',
      parrafos: [
        'La relación con el médico también tiene reglas fuera del discurso. La Ley 1438 de 2011 prohíbe que las empresas farmacéuticas ofrezcan prebendas o dádivas a los trabajadores de la salud. La prohibición cubre dinero y especie, si no hay un vínculo contractual formal. Las multas van de 100 a 500 salarios mínimos y se duplican si se reincide [11].',
        'La Resolución 1896 remite a la Resolución 2881 de 2018 para cualquier bonificación, entrega de dinero o de bienes o servicios [2]. Esa resolución creó el Registro de Transferencias de Valor del Sector Salud [12].',
        'Los titulares de registro sanitario deben reportar lo que entregan a quienes prescriben. Entre las modalidades están la alimentación, los viajes, las inscripciones a eventos académicos y las muestras médicas [12]. Se reporta cuando lo entregado a una misma persona supera un salario mínimo mensual en seis meses. El Ministerio publica esos datos en formato abierto [12].',
        'Vuelve a Medellín. Natalia responde la dosis olvidada con la regla de las 12 horas. Sobre la paciente sin diabetes, explica que la liraglutida de 1,8 mg no tiene esa indicación y que no puede promoverla. Si el médico quiere información científica, tramita su pregunta. Y no envía nada por WhatsApp para pacientes: la publicidad de un medicamento con fórmula solo se dirige a quien prescribe [2,9].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Lo que exige la norma a la información de un medicamento con fórmula',
      alt: 'Tabla de dos columnas con cinco exigencias de la norma y el artículo que las establece.',
      columnas: ['Exigencia', 'Dónde está'],
      filas: [
        ['Corresponder con lo aprobado en el registro sanitario y su inserto', 'Resolución 1896, artículo 3 [2]'],
        ['Dirigirse solo a profesionales facultados para prescribir', 'Decreto 334, artículo 11; Resolución 1896, artículo 10 [2,9]'],
        ['Incluir contraindicaciones, efectos colaterales, precauciones y advertencias', 'Decreto 334, artículo 11 [9]'],
        ['Citar la bibliografía y usar el nombre genérico', 'Decreto 334, artículo 11 [9]'],
        ['No usar redes sociales, mensajería instantánea ni medios masivos', 'Decreto 334, artículo 11 [9]'],
      ],
      fuente: 'Decreto 334 de 2022 y Resolución 1896 de 2023 [2,9].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Cuando el médico pregunta por un uso no aprobado',
      alt: 'Flujo de tres preguntas: si el uso está en el registro sanitario, si el médico pide información científica y si la respuesta sería un mensaje de venta.',
      preguntas: [
        {
          pregunta: '¿El uso está en el registro sanitario del producto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Responde con la información aprobada y completa [2].', tono: 'bien' },
            { cuando: 'No', hacer: 'Dilo con claridad: no es una indicación aprobada [9].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El médico pide información científica por su cuenta?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Tramita la pregunta por el canal no publicitario de tu empresa [2].', tono: 'normal' },
            { cuando: 'No', hacer: 'No ofrezcas estudios de ese uso: sería promoverlo [3,9].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Tu respuesta sugiere una dosis o un paciente nuevo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Reformúlala: el visitador no sugiere usos fuera del registro [9].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Puedes seguir con la visita.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Preguntas frecuentes y lo que dicen las fichas',
      alt: 'Tabla de tres columnas con siete preguntas frecuentes y la respuesta de la ficha de diabetes tipo 2 y de la de manejo del peso.',
      columnas: ['Pregunta', 'Diabetes tipo 2', 'Manejo del peso'],
      filas: [
        ['Dosis máxima', '1,8 mg al día [4]', '3,0 mg al día [6]'],
        ['Dosis olvidada', 'Si pasaron más de 12 horas, se omite [4]', 'Si faltan menos de 12 horas para la siguiente, se omite [6]'],
        ['Horario y comidas', 'Una vez al día, a cualquier hora, sin relación con las comidas [4]', 'Igual que en diabetes [6]'],
        ['Insuficiencia renal', 'Sin ajuste hasta grave; no en enfermedad terminal [4]', 'Sin ajuste en leve o moderada; no en grave [6]'],
        ['Edad', 'Desde los 10 años, sin ajuste por edad; en Colombia, los niños la usan con metformina [4,5]', 'En Colombia, solo mayores de 18 años. Desde los 75, la ficha europea no la recomienda y el INVIMA pide precaución [6,7]'],
        ['Con sulfonilurea o insulina', 'Considerar bajar su dosis [4]', 'Considerar bajar su dosis [6]'],
        ['Conservación tras abrir', 'Un mes, por debajo de 30 grados o en nevera [4]', 'Un mes, por debajo de 30 grados o en nevera [6]'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida, secciones 4.1, 4.2 y 6.4, prospecto de la ficha de diabetes y conceptos del INVIMA [4,5,6,7].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Qué decían 87 sitios web que ofrecían estos medicamentos para adelgazar',
      alt: 'Barras horizontales: anuncios exagerados, 83 por ciento; dan a entender que no hace falta dieta ni ejercicio, 69; opinión personal sobre los riesgos, 31; lo presentan como natural y saludable, 24; incluyen los cinco avisos obligatorios, 1 sitio de 87.',
      eje: 'Porcentaje de los 87 sitios',
      barras: [
        { etiqueta: 'Anuncios exagerados', valor: 83, rotulo: '83 %', tono: 'alto' },
        { etiqueta: 'Dan a entender que no hace falta dieta ni ejercicio', valor: 69, rotulo: '69 %', tono: 'alto' },
        { etiqueta: 'Opinión personal sobre los riesgos', valor: 31, rotulo: '31 %', tono: 'alerta' },
        { etiqueta: 'Lo presentan como natural y saludable', valor: 24, rotulo: '24 %', tono: 'alerta' },
        { etiqueta: 'Incluyen los cinco avisos obligatorios', valor: 1.1, rotulo: '1 de 87', tono: 'normal' },
      ],
      nota: 'Son sitios de clínicas de Japón revisados en agosto de 2024. Muestran el tipo de promesa que el visitador no debe repetir.',
      fuente: 'Oyama y otros, 2025 [1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Complemento, no reemplazo',
      texto: 'La liraglutida para el peso acompaña una dieta baja en calorías y más actividad física. Decir que las reemplaza crea falsas expectativas [6,9].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Por qué medio no se puede hacer publicidad de la liraglutida, según el Decreto 334 de 2022?',
      opciones: [
        { texto: 'Por aplicaciones de mensajería instantánea y redes sociales.', correcta: true, retro: 'Correcto. El decreto lo prohíbe para los medicamentos con fórmula, junto con los medios masivos [9].' },
        { texto: 'Por un impreso entregado en persona a un médico que prescribe.', correcta: false, retro: 'Ese medio está permitido si se entrega solo a profesionales facultados para prescribir [2].' },
        { texto: 'Por una plataforma digital con clave y validación del profesional.', correcta: false, retro: 'Esa plataforma está entre los medios permitidos por la Resolución 1896 [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un médico pregunta si la liraglutida de 1,8 mg sirve para bajar de peso en una persona sin diabetes. ¿Qué hace el visitador?',
      opciones: [
        { texto: 'Le muestra un estudio que encontró pérdida de peso con 1,8 mg.', correcta: false, retro: 'Eso sería divulgar información no aprobada en el registro, algo que el Decreto 334 prohíbe [9].' },
        { texto: 'Aclara que no es la indicación aprobada y tramita la pregunta.', correcta: true, retro: 'Correcto. Es honesto con el médico y no promueve un uso no aprobado [2,9].' },
        { texto: 'Le dice que la decisión es suya y le sugiere empezar con una dosis baja.', correcta: false, retro: 'La decisión sí es del médico, pero sugerir una dosis para un uso no aprobado es promoverlo [9].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Con la ficha de manejo del peso, ¿qué hace un paciente si faltan menos de 12 horas para su siguiente dosis?',
      opciones: [
        { texto: 'Se aplica dos dosis juntas al día siguiente.', correcta: false, retro: 'Nunca se duplica la dosis para compensar el olvido [6].' },
        { texto: 'Se aplica de inmediato la dosis que olvidó.', correcta: false, retro: 'Eso aplica si faltan más de 12 horas para la siguiente [6].' },
        { texto: 'Omite esa dosis y sigue con su horario.', correcta: true, retro: 'Correcto. Retoma la dosis diaria en su horario normal [6].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Practica con un caso', texto: 'Abre el caso clínico de obesidad y revisa qué criterios de la indicación cumple el paciente.', boton: 'Ver el caso', ruta: '/casos-clinicos/obesidad' },
    { titulo: 'Pon a prueba lo que sabes', texto: 'Resuelve el examen de diabetes tipo 2 y repasa las indicaciones y combinaciones de los tratamientos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Natalia responde las tres preguntas',
    enunciado: 'El médico de Medellín hizo tres preguntas: un uso para bajar de peso sin diabetes, una dosis olvidada y un envío por WhatsApp para sus pacientes [2,9].',
    pasos: [
      { titulo: 'Separar las preguntas', accion: 'Reconoce que la dosis olvidada tiene respuesta en la ficha y que las otras dos tocan la norma.', porque: 'La información que da debe corresponder con el registro sanitario y su inserto [2].' },
      { titulo: 'Responder con la ficha', accion: 'Explica la regla de las 12 horas y que nunca se duplica la dosis.', porque: 'Así lo dice la ficha técnica [6].' },
      { titulo: 'Marcar el límite', accion: 'Dice que la liraglutida de 1,8 mg no tiene indicación para bajar de peso y que no puede promoverla.', porque: 'El Decreto 334 prohíbe divulgar información no aprobada en el registro [9].' },
      { titulo: 'Ofrecer el canal correcto', accion: 'Si el médico quiere información científica, tramita la pregunta por el canal no publicitario.', porque: 'Esa correspondencia queda fuera del alcance de la Resolución 1896 [2].' },
      { titulo: 'No enviar a pacientes', accion: 'No manda la presentación por WhatsApp para pacientes.', porque: 'La publicidad de un medicamento con fórmula solo se dirige a quien prescribe y no va por mensajería [2,9].' },
    ],
    conclusion: 'Natalia contesta todo lo que puede contestar y no esconde lo que no puede decir. El médico sale con una respuesta útil y sin una promesa falsa.',
  },
  practica: {
    titulo: 'Cuatro frases para una presentación',
    objetivo: [1, 5],
    enunciado: 'Un compañero de Natalia prepara frases para su próxima visita. Ella debe decir cuáles puede usar y cuáles no [2,9].',
    preguntas: [
      '«La liraglutida para el peso acompaña una dieta baja en calorías y más actividad física.»',
      '«Con este tratamiento sus pacientes bajan de peso sin hacer dieta.»',
      '«Es la mejor opción y la competencia no sirve.»',
      '«Le invito a usted y a su familia a un viaje para que conozca el producto.»',
    ],
    pistas: [
      'Compara cada frase con la indicación de la ficha.',
      'Piensa en las falsas expectativas.',
      'Revisa qué dice el decreto sobre las comparaciones.',
      'Piensa en la Ley 1438 y en las transferencias de valor.',
    ],
    solucion: [
      'Se puede usar: coincide con la indicación aprobada [6].',
      'No se puede: crea falsas expectativas y contradice la ficha [6,9].',
      'No se puede: es una comparación peyorativa y una afirmación sin respaldo [9].',
      'No se puede: un viaje para la familia sin vínculo contractual es una dádiva que la ley prohíbe [11].',
    ],
  },
  caso: {
    titulo: 'La invitación a cenar',
    objetivo: [5],
    contexto: 'Una gerente regional le pide a Natalia invitar a cenar a los cinco médicos que más formulan en su zona, una vez al mes, sin dejar registro [11,12].',
    pregunta: '¿Qué debe saber Natalia antes de aceptar?',
    opciones: [
      { texto: 'Que no hay ningún problema, porque una cena no es una entrega de dinero en efectivo.', correcta: false, retro: 'La Ley 1438 cubre las dádivas en dinero o en especie, y la alimentación es una transferencia de valor [11,12].' },
      { texto: 'Que la comida es una transferencia de valor que se reporta si supera el umbral.', correcta: true, retro: 'Correcto. Se reporta al Registro de Transferencias de Valor; sin registro no se puede cumplir [12].' },
      { texto: 'Que basta con que cada médico firme una constancia de que la cena fue académica.', correcta: false, retro: 'La firma no cambia la naturaleza de la entrega ni la obligación de reportarla [12].' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida de 1,8 mg sirve para bajar de peso en personas sin diabetes.', correccion: 'Esa no es su indicación aprobada. Divulgar información no aprobada en el registro está prohibido [4,9].' },
    { error: 'Enviar material promocional por WhatsApp o redes sociales.', correccion: 'El Decreto 334 prohíbe la publicidad de medicamentos con fórmula en mensajería instantánea y redes sociales [9].' },
    { error: 'Prometer que se baja de peso sin dieta ni ejercicio.', correccion: 'La ficha la indica como complemento de la dieta y la actividad física. Prometer otra cosa crea falsas expectativas [6,9].' },
    { error: 'Citar solo el mejor resultado de un estudio.', correccion: 'La promoción debe ser equilibrada y completa, sin mal uso de las estadísticas [2].' },
    { error: 'Ofrecer atenciones a un médico sin que queden registradas.', correccion: 'Las dádivas están prohibidas y las transferencias de valor se reportan al registro del Ministerio [11,12].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué índice de masa corporal pide la ficha de manejo del peso en adultos?', respuesta: '30 o más, o desde 27 con al menos una comorbilidad ligada al peso. En Colombia, solo en mayores de 18 años.' },
    { objetivo: 1, pregunta: '¿Cuándo se suspende la liraglutida en manejo del peso?', respuesta: 'Si tras 12 semanas con 3,0 mg no se perdió al menos el 5 % del peso.' },
    { objetivo: 2, pregunta: '¿A quiénes puede dirigirse la publicidad de un medicamento con fórmula?', respuesta: 'Solo a profesionales facultados para prescribir, por medios restringidos a ellos.' },
    { objetivo: 2, pregunta: '¿Qué debe citar siempre esa publicidad?', respuesta: 'La bibliografía en que se basa, y debe nombrar el principio activo por su nombre genérico.' },
    { objetivo: 3, pregunta: '¿Qué proporción de recetas para diabetes se dio a personas sin diabetes en la mitad de los condados de Estados Unidos?', respuesta: 'Al menos el 37,7 %, según la mediana del estudio sobre recetas de 2022.' },
    { objetivo: 4, pregunta: '¿Se ajusta la dosis en insuficiencia renal grave en diabetes tipo 2?', respuesta: 'No; solo no se recomienda en enfermedad renal terminal.' },
    { objetivo: 4, pregunta: '¿Cuánto dura la pluma después del primer uso?', respuesta: 'Un mes, por debajo de 30 grados o en nevera, con la tapa puesta.' },
    { objetivo: 5, pregunta: '¿Cuándo se reporta una transferencia de valor a un médico?', respuesta: 'Cuando lo entregado a esa persona supera un salario mínimo mensual en seis meses.' },
  ],
  resumen: [
    'Lo que se dice de la liraglutida debe corresponder con el registro sanitario y su inserto, de forma equilibrada y completa [2]. En Colombia, la dosis de 3,0 mg es para mayores de 18 años, y la de diabetes no tiene eficacia demostrada en infarto ni ataque cerebrovascular no fatales [5,7].',
    'La publicidad de un medicamento con fórmula solo se dirige a quien prescribe, cita su bibliografía y no va por redes sociales ni mensajería [2,9].',
    'El uso fuera de indicación lo decide el médico; la empresa no lo promueve y responde sus preguntas por un canal no publicitario [2,3,9].',
    'La dosis olvidada, las combinaciones, el riñón, la edad y la conservación tienen respuesta en la ficha [4,6].',
    'No se promete bajar de peso sin dieta, no se dan dádivas y las transferencias de valor se reportan [6,11,12].',
  ],
  presentaciones: QUE_DECIR,
  referencias: [OYAMA, RES1896, VAN_NORMAN, EMA_DIABETES, INVIMA_DIABETES_2026, EMA_PESO, INVIMA_PESO_2025, INVIMA_GLP1, DEC334, SPINELLI, LEY1438_DADIVAS, RES2881],
  keywords: ['indicaciones de la liraglutida', 'publicidad de medicamentos en Colombia', 'Decreto 334 de 2022', 'Resolución 1896 de 2023', 'uso fuera de indicación', 'liraglutida dosis olvidada', 'liraglutida insuficiencia renal', 'promoción de medicamentos con fórmula', 'transferencias de valor sector salud', 'Resolución 2881 de 2018', 'Ley 1438 dádivas', 'visita médica ética'],
};
