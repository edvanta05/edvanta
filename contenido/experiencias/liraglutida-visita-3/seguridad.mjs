/**
 * Unidad 3, clase 9. Seguridad, contraindicaciones y farmacovigilancia.
 *
 * Leídos completos: las fichas técnicas europeas de la liraglutida para
 * diabetes tipo 2 y para manejo del peso, secciones 4.3, 4.4, 4.6, 4.8 y 5.3;
 * la Resolución 2024015321 de 2024 del INVIMA en su normograma; la página de
 * servicios en línea de farmacovigilancia del INVIMA; el comunicado del PRAC de
 * abril de 2024. En PMC: Jalleh y otros, 2024, con su figura 1; Pasternak y
 * otros, 2024, con su figura 2; Liu y otros, 2022, con su figura 3. Resúmenes
 * completos de He y otros, Bezin y otros, Ueda y otros, El-Boghdadly y otros, y
 * Muller y otros en PubMed.
 *
 * Los datos de reportes espontáneos de Liu y otros se presentan como señal,
 * no como frecuencia. Los plazos de reporte son los del artículo 8 de la
 * resolución, que rige desde el 1 de marzo de 2025.
 *
 * Mariana y los profesionales de esta clase son ficticios.
 */
import {
  JALLEH_VACIAMIENTO, EMA_DIABETES, EMA_PESO, MULLER, LIU, HE, EL_BOGHDADLY,
  PASTERNAK, BEZIN, UEDA, EMA_PRAC, INVIMA_RES_2024015321, INVIMA_FV,
} from './fuentes.mjs';
import { SEGURIDAD } from './presentaciones.mjs';

export default {
  titulo: 'Seguridad, contraindicaciones y farmacovigilancia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la novena clase del Curso de liraglutida para visitadores médicos. Hoy cierras la unidad de evidencia con la parte que más protege al paciente: la seguridad. Vas a distinguir una contraindicación de una advertencia. Vas a conocer los efectos adversos que más preguntan los médicos. Y vas a aprender cómo y en qué plazo se reporta un evento adverso en Colombia.',
  },
  objetivo: 'Al terminar vas a poder reconocer las contraindicaciones y advertencias de la liraglutida y explicar cómo se reporta un evento adverso en Colombia.',
  gancho: {
    titulo: 'La llamada desde la droguería',
    texto: 'Mariana visita droguerías en Pereira. Un lunes, un regente la llama preocupado. Un cliente que usa liraglutida desde hace un mes llegó a urgencias el fin de semana. Tenía un dolor abdominal fuerte que le pasaba a la espalda y vómito. El regente pregunta si eso tiene que ver con el medicamento y qué debe hacer. Mariana no puede diagnosticar. Pero sí sabe qué hacer con esa información, y en qué plazo.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/vaciamiento-gastrico-con-liraglutida.webp', ancho: 733, alto: 783,
      credito: { fuente: 'Jalleh RJ, Plummer MP, Marathe CS, et al. J Clin Endocrinol Metab. 2024;110(1):1–15, figura 1', url: 'https://doi.org/10.1210/clinem/dgae719', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cinco paneles. Los de la izquierda muestran el tiempo de vaciamiento gástrico antes y después de 10 semanas con lixisenatida; los de la derecha, con liraglutida 1,8 mg. En los dos casos el promedio sube, con líneas individuales muy distintas entre sí. El panel inferior muestra que el efecto es menor cuando el vaciamiento ya era lento al inicio.',
      pie: 'Vaciamiento gástrico antes y después de 10 semanas con lixisenatida y con liraglutida de 1,8 mg. La liraglutida lo hizo más lento en promedio, con mucha variación entre personas [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/casos-graves-digestivos-con-agonistas-de-glp-1.webp', ancho: 697, alto: 345,
      credito: { fuente: 'Liu L, Chen J, Wang L, et al. Front Endocrinol (Lausanne). 2022;13:1043789, figura 3', url: 'https://doi.org/10.3389/fendo.2022.1043789', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Barras dobles por medicamento. A la izquierda, en verde, el porcentaje de casos graves entre los reportes digestivos: liraglutida 23,31 %, lixisenatida rotulada como lixiglutide 21,43 %, semaglutida 17,64 %, exenatida 14,52 %, dulaglutida 12,29 %. A la derecha, en azul, el número de casos graves; para liraglutida, 657.',
      pie: 'Proporción de casos graves entre los reportes digestivos de cada agonista en la base de reportes espontáneos de la FDA. Son reportes voluntarios: muestran señales, no frecuencias [5].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cancer-de-tiroides-con-agonistas-de-glp-1.webp', ancho: 706, alto: 496,
      credito: { fuente: 'Pasternak B, Wintzell V, Hviid A, et al. BMJ. 2024;385:e078225, figura 2', url: 'https://doi.org/10.1136/bmj-2023-078225', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Curvas de incidencia acumulada de cáncer de tiroides durante 10 años: una azul para inhibidores de la DPP-4 y una amarilla para agonistas del receptor de GLP-1. Las dos suben juntas hasta cerca de 0,14 %. El cociente de riesgo es 0,93, de 0,66 a 1,31.',
      pie: 'Cáncer de tiroides en 145 410 usuarios de agonistas del receptor de GLP-1 y 291 667 de inhibidores de la DPP-4 en tres países nórdicos. Las curvas no se separan [8].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántas contraindicaciones crees que tiene la liraglutida en su ficha técnica?', respuesta: 'Una sola: la hipersensibilidad al principio activo o a sus excipientes. Lo demás son advertencias y poblaciones en las que no se recomienda [2,3].' },
    { pregunta: 'Si un médico te cuenta que su paciente tuvo una pancreatitis con liraglutida, ¿es tu tarea decidir si fue por el medicamento?', respuesta: 'No. Tu tarea es pasar la información de inmediato a farmacovigilancia de tu empresa. La causalidad se evalúa después.' },
  ],
  objetivos: [
    'Diferenciar la contraindicación de las advertencias y de las poblaciones en las que no se recomienda.',
    'Explicar los efectos adversos digestivos, biliares y pancreáticos y qué hacer ante ellos.',
    'Interpretar la evidencia actual sobre tiroides, frecuencia cardiaca y ánimo sin minimizar ni alarmar.',
    'Explicar cómo, por qué medio y en qué plazo se reporta un evento adverso en Colombia.',
  ],
  conceptos: [
    { icono: 'XCircle', termino: 'Contraindicación', definicion: 'Situación en la que el medicamento no debe usarse. En la liraglutida es solo la hipersensibilidad a ella o a sus excipientes [2].' },
    { icono: 'AlertTriangle', termino: 'Advertencia', definicion: 'Riesgo que obliga a vigilar, informar al paciente o evitar el uso en ciertos grupos, sin ser una prohibición absoluta [2].' },
    { icono: 'Timer', termino: 'Vaciamiento gástrico lento', definicion: 'El estómago tarda más en vaciarse. Explica parte de la náusea y el riesgo de contenido gástrico en una anestesia [1].' },
    { icono: 'Tag', termino: 'Trazabilidad', definicion: 'Registro del nombre y del lote del producto aplicado. Las dos fichas lo piden por ser un medicamento biológico [2,3].' },
  ],
  mapa: {
    centro: 'Seguridad de la liraglutida',
    ramas: [
      { titulo: 'Quién no debe usarla', icono: 'XCircle', nodos: ['Hipersensibilidad', 'Embarazo y lactancia', 'Diabetes tipo 1'] },
      { titulo: 'Digestivo', icono: 'Activity', nodos: ['Náusea al inicio', 'Deshidratación', 'Anestesia y sedación'] },
      { titulo: 'Páncreas y vesícula', icono: 'Search', nodos: ['Suspender si hay sospecha', 'No reiniciar si se confirma', 'Más cálculos biliares'] },
      { titulo: 'Otros riesgos', icono: 'Eye', nodos: ['Tiroides: datos mixtos', 'Frecuencia cardiaca', 'Ánimo: sin relación causal'] },
      { titulo: 'Reporte en Colombia', icono: 'FileText', nodos: ['Serio: 15 días', 'No serio: 90 días', 'eReporting Industria'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una contraindicación y muchas advertencias',
      parrafos: [
        'Las dos fichas de la liraglutida tienen una sola contraindicación. Es la hipersensibilidad al principio activo o a alguno de sus excipientes [2,3]. Todo lo demás son advertencias y poblaciones en las que no se recomienda.',
        'La ficha de diabetes dice que no se usa en diabetes tipo 1 ni para tratar la cetoacidosis. Tampoco reemplaza a la insulina. Se ha reportado cetoacidosis cuando se retiró o se bajó rápido la insulina en pacientes que dependían de ella [2].',
        'Las dos fichas coinciden en otros límites. No hay experiencia en insuficiencia cardíaca clase IV, así que no se recomienda. Tampoco se recomienda en enfermedad inflamatoria intestinal ni en gastroparesia diabética [2,3]. La ficha europea de manejo del peso agrega más grupos. No se recomienda desde los 75 años, con otros productos para el peso, ni en obesidad secundaria a otra enfermedad o a medicamentos [3].',
        'El embarazo merece una frase clara. Las dos fichas dicen que la liraglutida no debe usarse en el embarazo ni en la lactancia. Si la paciente quiere quedar embarazada o queda embarazada, se suspende [2,3].',
        'La razón es la falta de datos, no un daño demostrado en humanos. En animales, estos medicamentos se asociaron con menor peso y crecimiento fetal. En una sola placenta humana estudiada, la liraglutida no pasó en forma significativa al feto [4]. Con tan poca información, la regla de la ficha es la que manda.',
      ],
    },
    {
      titulo: 'El aparato digestivo: lo más frecuente',
      parrafos: [
        'Los efectos digestivos son los más comunes. En diabetes, la náusea apareció en el 20,7 % de quienes la combinaron con metformina y en el 9,1 % con una sulfonilurea. Casi siempre fue leve o moderada, dependió de la dosis y disminuyó con el tiempo [2].',
        'En los estudios de manejo del peso, con dosis más altas, el 67,9 % tuvo alguna reacción digestiva [3]. En diabetes, el 7,8 % dejó el tratamiento por efectos adversos, frente al 3,4 % con los comparadores. Las causas más frecuentes fueron la náusea y el vómito [2].',
        'Parte del mecanismo es el vaciamiento gástrico lento. Con el uso continuo el efecto se atenúa, pero no desaparece del todo [1]. Por eso las fichas advierten sobre la deshidratación. El vómito y la diarrea pueden llevar a falla renal aguda, y el paciente debe saber que tiene que tomar líquidos [2,3].',
        'Los reportes espontáneos aportan otra mirada. En la base de la FDA, la mayoría de los eventos digestivos con estos medicamentos aparecieron en el primer mes. La liraglutida tuvo la mayor proporción de casos graves entre sus reportes digestivos: 23,31 % [5]. Es una señal para vigilar, no una frecuencia, porque nadie sabe cuántos usuarios no reportaron.',
      ],
    },
    {
      titulo: 'Páncreas, vesícula y anestesia',
      parrafos: [
        'La pancreatitis aguda se ha observado con los agonistas del receptor de GLP-1. El paciente debe conocer sus síntomas. Si se sospecha, se suspende la liraglutida; si se confirma, no se reinicia [2]. En los estudios de fase 3 hubo menos de 0,2 % de casos. En LEADER, 0,4 % con liraglutida y 0,5 % con placebo [2].',
        'La vesícula es otro punto. En LEADER, los cálculos biliares aparecieron en el 1,5 % con liraglutida y el 1,1 % con placebo. La colecistitis, en el 1,1 % frente al 0,7 % [2]. En manejo del peso también fueron más frecuentes, y la pérdida de peso solo lo explicó en parte [3].',
        'Un metaanálisis de 76 ensayos con 103 371 pacientes lo confirma para toda la clase. El riesgo de enfermedad de vesícula o vías biliares subió un 37 %. En los ensayos para bajar de peso subió más del doble, y también fue mayor con dosis altas y con uso prolongado [6].',
        'La anestesia es una advertencia reciente de las fichas. Se han reportado casos de aspiración pulmonar con anestesia general o sedación profunda. Antes de esos procedimientos se debe considerar el riesgo de contenido gástrico residual [2]. En el estudio más grande de endoscopias, el contenido retenido fue de 13,6 % con estos medicamentos y de 2,3 % sin ellos [1].',
        'Un consenso multidisciplinario del Reino Unido, de 2025, propone no suspenderlos de rutina antes de una cirugía. Recomienda evaluar el riesgo de cada paciente y usar técnicas que reduzcan la aspiración [7]. Esa decisión es del anestesiólogo y del médico tratante.',
      ],
    },
    {
      titulo: 'Tiroides, frecuencia cardiaca y ánimo',
      parrafos: [
        'En ratas y ratones, la liraglutida produjo tumores no letales de las células C de la tiroides. No se vieron en monos. La ficha dice que la relevancia para humanos es probablemente baja, pero no se puede descartar [2]. Además, en los ensayos hubo eventos como el bocio, sobre todo en personas con enfermedad tiroidea previa. Por eso se usa con precaución en ellas [2].',
        'Los estudios en humanos no coinciden. Una cohorte de tres países nórdicos siguió a 145 410 usuarios durante 3,9 años en promedio. No encontró más cáncer de tiroides: cociente de 0,93. Para el carcinoma medular, el cociente fue de 1,19, con un intervalo muy amplio [8].',
        'Un estudio francés de casos y controles sí encontró más riesgo tras uno a tres años de uso. El cociente fue de 1,58 para todo cáncer de tiroides y de 1,78 para el medular [9]. Con datos que no coinciden, el visitador no niega el riesgo ni lo exagera. Remite a la ficha y al criterio del médico.',
        'La frecuencia cardiaca sube en promedio 2,5 latidos por minuto en los estudios de peso. La ficha pide vigilarla y suspender si hay un aumento sostenido y relevante en reposo [3].',
        'Sobre el ánimo, una cohorte de Suecia y Dinamarca comparó 124 517 usuarios con usuarios de inhibidores del cotransportador de sodio y glucosa tipo 2. No encontró más muertes por suicidio: cociente de 1,25, sin significancia. Tampoco más depresión ni ansiedad [10]. En abril de 2024, el comité de farmacovigilancia europeo concluyó que la evidencia no respalda una relación causal [11].',
      ],
    },
    {
      titulo: 'Hipoglucemia, anticuerpos y trazabilidad',
      parrafos: [
        'El riesgo de hipoglucemia aparece sobre todo al combinar la liraglutida con una sulfonilurea o con insulina. Se reduce bajando la dosis de esos medicamentos [2]. Con otros antidiabéticos orales, los episodios fueron muy pocos [2]. En LEADER, la hipoglucemia grave fue menos frecuente con liraglutida: 1,0 frente a 1,5 episodios por cada 100 pacientes al año [2].',
        'Como todo péptido, puede generar anticuerpos. En diabetes los desarrolló el 8,6 % de los pacientes, y en manejo del peso, el 2,5 %. En ninguno de los dos casos se asociaron con menos eficacia [2,3].',
        'La trazabilidad es una advertencia que el visitador debe repetir. Por ser un medicamento biológico, se debe registrar con claridad el nombre y el lote del producto aplicado [2,3]. Sin ese dato, un reporte pierde gran parte de su valor.',
      ],
    },
    {
      titulo: 'Cómo se reporta un evento adverso en Colombia',
      parrafos: [
        'Desde el 1 de marzo de 2025 rige la Resolución 2024015321 de 2024 del INVIMA. Reemplazó a la Resolución 9455 de 2004 [12]. Define el evento adverso como cualquier suceso médico desafortunado durante un tratamiento, tenga o no relación causal con el medicamento [12].',
        'Un evento es serio si causa la muerte, amenaza la vida, causa o prolonga una hospitalización, deja una discapacidad persistente o una anomalía congénita. También si es médicamente significativo [12]. El paciente de la droguería de Pereira fue a urgencias con un dolor que puede ser una pancreatitis. Ese caso puede ser serio.',
        'Los titulares de registro sanitario deben tener un programa de farmacovigilancia a cargo de un médico o un químico farmacéutico que viva en Colombia. Deben inscribirse en la Red Nacional de Farmacovigilancia [12]. Entre las fuentes de información, la norma incluye los programas de soporte a pacientes [12].',
        'Los plazos están en el artículo 8. Los eventos serios, esperados o no, se reportan al INVIMA en 15 días calendario desde el día siguiente a su conocimiento. Los no serios, en 90 días. La información nueva de un caso serio se envía en los 15 días siguientes; la de uno no serio, en 30 [12].',
        'El reporte se envía en español, con los diccionarios MedDRA y WHODrug, por eReporting Industria [12]. Los profesionales de la salud reportan por VigiFlow [13]. Un solo reporte puede ayudar a construir una señal, que es la sospecha de una relación antes desconocida [12].',
        'Vuelve a Pereira. Mariana no opina sobre la causa. Pide al regente los datos que tenga: el producto y su lote, las fechas, qué pasó y quién lo atendió. Y entrega el caso ese mismo día al responsable de farmacovigilancia de su empresa, porque el plazo ya empezó a correr.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Quién no debe usarla y en quién no se recomienda',
      alt: 'Tabla de tres columnas: la situación, lo que dice la ficha y si aplica a diabetes, a manejo del peso o a las dos.',
      columnas: ['Situación', 'Lo que dice la ficha', 'Ficha'],
      filas: [
        ['Hipersensibilidad a la liraglutida o a sus excipientes', 'Contraindicada', 'Las dos [2,3]'],
        ['Embarazo y lactancia', 'No debe usarse; suspender si se planea o hay embarazo', 'Las dos [2,3]'],
        ['Diabetes tipo 1 o cetoacidosis', 'No debe usarse; no reemplaza a la insulina', 'Diabetes [2]'],
        ['Insuficiencia cardíaca clase IV', 'No se recomienda por falta de experiencia', 'Las dos [2,3]'],
        ['Enfermedad inflamatoria intestinal o gastroparesia diabética', 'No se recomienda', 'Las dos [2,3]'],
        ['75 años o más, otros productos para el peso u obesidad secundaria', 'No se recomienda', 'Manejo del peso [3]'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida, secciones 4.3, 4.4 y 4.6 [2,3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Pancreatitis: suspender y no reiniciar',
      texto: 'Si se sospecha una pancreatitis, se suspende la liraglutida. Si se confirma, no se reinicia. El paciente debe conocer los síntomas [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Vesícula y vías biliares con agonistas del receptor de GLP-1',
      alt: 'Barras horizontales del riesgo relativo frente a control: ensayos para bajar de peso, 2,29; dosis altas, 1,56; uso prolongado, 1,40; todos los ensayos, 1,37; ensayos de diabetes, 1,27.',
      eje: 'Riesgo relativo frente al grupo control',
      barras: [
        { etiqueta: 'Ensayos para bajar de peso', valor: 2.29, rotulo: '2,29', tono: 'alto' },
        { etiqueta: 'Dosis altas', valor: 1.56, rotulo: '1,56', tono: 'alerta' },
        { etiqueta: 'Uso prolongado', valor: 1.40, rotulo: '1,40', tono: 'alerta' },
        { etiqueta: 'Todos los ensayos', valor: 1.37, rotulo: '1,37', tono: 'alerta' },
        { etiqueta: 'Ensayos de diabetes y otras', valor: 1.27, rotulo: '1,27', tono: 'normal' },
      ],
      nota: 'Un riesgo relativo de 1 significa igual riesgo que el control. Son datos de toda la clase de agonistas, en 76 ensayos.',
      fuente: 'He y otros, 2022 [6].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'Los plazos de reporte al INVIMA',
      alt: 'Línea de tiempo desde que se conoce el evento: cinco días hábiles para las alertas sanitarias, 15 días calendario para los eventos serios, 45 días para el plan ante una alerta y 90 días calendario para los no serios.',
      hitos: [
        { cuando: 'Día 0', titulo: 'Se conoce el evento', texto: 'El plazo cuenta desde el día siguiente [12].' },
        { cuando: '5 días hábiles', titulo: 'Alertas sanitarias', texto: 'Las alertas en Colombia u otros países se reportan desde su publicación [12].', tono: 'alerta' },
        { cuando: '15 días', titulo: 'Eventos serios', texto: 'Esperados o inesperados, y fallos terapéuticos con desenlace serio [12].', tono: 'alerta' },
        { cuando: '45 días', titulo: 'Plan ante una alerta', texto: 'Acciones preventivas o correctivas del titular, desde la publicación de la alerta [12].' },
        { cuando: '90 días', titulo: 'Eventos no serios', texto: 'Esperados o inesperados, y fallos terapéuticos sin desenlace serio [12].', tono: 'bien' },
      ],
      nota: 'Los plazos de eventos y de planes son en días calendario. El seguimiento de un caso serio va en 15 días y el de uno no serio en 30.',
      fuente: 'Resolución 2024015321 de 2024 del INVIMA, artículo 8 [12].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Cuando te cuentan un evento adverso',
      alt: 'Flujo de tres preguntas: si hay un paciente, un medicamento y un evento; si el evento es serio; y si ya entregaste el caso a farmacovigilancia.',
      preguntas: [
        {
          pregunta: '¿Hay un paciente, un medicamento sospechoso y un evento?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es un caso que debe llegar a farmacovigilancia, aunque no se sepa la causa [12].', tono: 'alerta' },
            { cuando: 'Falta algún dato', hacer: 'Anota lo que haya; farmacovigilancia completa el seguimiento [12].', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Hubo muerte, riesgo vital, hospitalización o discapacidad?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es serio: la empresa tiene 15 días calendario para reportarlo [12].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Es no serio: 90 días calendario, pero igual se entrega ya [12].', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Tienes el nombre del producto y el lote?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Inclúyelos: son la base de la trazabilidad [2].', tono: 'bien' },
            { cuando: 'No', hacer: 'Pídelos, sin retrasar la entrega del caso.', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál es la única contraindicación de la liraglutida en sus fichas técnicas?',
      opciones: [
        { texto: 'La insuficiencia cardíaca de clase IV.', correcta: false, retro: 'Ahí no se recomienda por falta de experiencia, pero es una advertencia [2].' },
        { texto: 'La hipersensibilidad a ella o a sus excipientes.', correcta: true, retro: 'Correcto. Es la única contraindicación de las dos fichas [2,3].' },
        { texto: 'Tener 75 años o más al iniciar el tratamiento.', correcta: false, retro: 'En manejo del peso, la ficha europea no la recomienda a esa edad, pero no es una contraindicación [3].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Se confirma una pancreatitis aguda en un paciente con liraglutida. ¿Qué dice la ficha?',
      opciones: [
        { texto: 'Bajar la dosis a 0,6 mg y seguir.', correcta: false, retro: 'La ficha no permite seguir con una dosis menor tras una pancreatitis confirmada [2].' },
        { texto: 'Suspenderla y reiniciarla al sanar.', correcta: false, retro: 'Si la pancreatitis se confirma, la liraglutida no se reinicia [2].' },
        { texto: 'Suspenderla y no volver a usarla.', correcta: true, retro: 'Correcto. Si se confirma la pancreatitis, no se reinicia [2].' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: '¿En qué plazo debe el titular reportar al INVIMA un evento adverso serio?',
      opciones: [
        { texto: 'En 15 días calendario.', correcta: true, retro: 'Correcto, desde el día siguiente a su conocimiento [12].' },
        { texto: 'En 90 días calendario.', correcta: false, retro: 'Ese es el plazo de los eventos no serios [12].' },
        { texto: 'En 5 días hábiles.', correcta: false, retro: 'Ese es el plazo de las alertas sanitarias [12].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la pancreatitis', texto: 'Abre el caso clínico de pancreatitis aguda y fíjate en los síntomas que el paciente con liraglutida debe conocer.', boton: 'Ver el caso', ruta: '/casos-clinicos/pancreatitis-aguda' },
    { titulo: 'Pon a prueba lo que sabes', texto: 'Resuelve el examen de farmacovigilancia y repasa cómo se clasifica un evento adverso.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Mariana recibe el caso de la droguería',
    enunciado: 'El regente de Pereira le cuenta a Mariana que un cliente con liraglutida fue a urgencias por dolor abdominal fuerte y vómito. Ella debe decidir qué hacer con esa información.',
    pasos: [
      { titulo: 'No diagnosticar', accion: 'Le dice al regente que la causa la evalúan el médico y farmacovigilancia.', porque: 'Un evento adverso no necesita relación causal demostrada para reportarse [12].' },
      { titulo: 'Clasificar', accion: 'Reconoce que una consulta de urgencias con posible hospitalización puede ser un evento serio.', porque: 'La hospitalización es uno de los criterios de evento serio [12].' },
      { titulo: 'Recoger lo esencial', accion: 'Pide el nombre del producto, el lote, las fechas y un relato de lo que pasó.', porque: 'El lote permite la trazabilidad de un medicamento biológico [2].' },
      { titulo: 'Entregar el mismo día', accion: 'Envía el caso al responsable de farmacovigilancia de su empresa.', porque: 'Para un evento serio hay 15 días calendario desde el día siguiente a su conocimiento [12].' },
    ],
    conclusion: 'Mariana no opina sobre la causa ni recomienda suspender. Hace lo que le toca: que el caso llegue completo y a tiempo a quien debe reportarlo.',
  },
  practica: {
    titulo: 'Tres llamadas en una semana',
    objetivo: [2, 4],
    enunciado: 'Durante una semana, Mariana recibe tres comentarios de profesionales sobre pacientes que usan liraglutida. Debe clasificar cada uno.',
    preguntas: [
      'Una paciente tuvo náusea leve las dos primeras semanas y siguió el tratamiento.',
      'Un paciente fue hospitalizado por una colecistitis.',
      'Un médico cuenta que un paciente que se aplica bien la liraglutida no mejoró nada su glucosa en meses.',
    ],
    pistas: [
      'Piensa en los criterios de evento serio.',
      'Una hospitalización cambia la clasificación.',
      'Revisa qué es un fallo terapéutico y en qué grupo de plazos cae.',
    ],
    solucion: [
      'Evento no serio: se entrega a farmacovigilancia y la empresa tiene 90 días calendario para reportarlo [12].',
      'Evento serio por hospitalización: la empresa tiene 15 días calendario [12].',
      'Posible fallo terapéutico sin desenlace serio: se entrega y la empresa tiene 90 días calendario [12].',
    ],
  },
  caso: {
    titulo: 'La pregunta sobre la tiroides',
    objetivo: [3],
    contexto: 'Un endocrinólogo le dice a Mariana que leyó que estos medicamentos causan cáncer de tiroides. Le pide que le diga la verdad.',
    pregunta: '¿Qué responde Mariana?',
    opciones: [
      { texto: 'Que es un mito: se probó que no aumenta el cáncer de tiroides.', correcta: false, retro: 'Un estudio francés sí encontró más riesgo tras uno a tres años de uso. Negarlo no es honesto [9].' },
      { texto: 'Que los datos no coinciden y la ficha pide precaución en enfermedad tiroidea.', correcta: true, retro: 'Correcto. Una cohorte nórdica no halló más riesgo y un estudio francés sí; la ficha pide precaución [2,8,9].' },
      { texto: 'Que mejor no la formule a nadie con antecedentes en la familia.', correcta: false, retro: 'Mariana no puede dar una indicación clínica nueva. Informa la evidencia y la ficha [2].' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida tiene muchas contraindicaciones.', correccion: 'Tiene una: la hipersensibilidad. Lo demás son advertencias y poblaciones en las que no se recomienda [2,3].' },
    { error: 'Pensar que un evento solo se reporta si se probó que lo causó el medicamento.', correccion: 'El evento adverso no requiere relación causal demostrada. Se reporta y la causalidad se evalúa después [12].' },
    { error: 'Guardar el caso para el informe de fin de mes.', correccion: 'Un evento serio tiene 15 días calendario desde el día siguiente a su conocimiento. Se entrega de inmediato [12].' },
    { error: 'Decir que la náusea siempre obliga a suspender.', correccion: 'Suele ser leve o moderada y disminuye con el tiempo. Lo que sí hay que vigilar es la deshidratación [2].' },
    { error: 'Asegurar que el riesgo de suicidio está demostrado o que está descartado del todo.', correccion: 'Las cohortes no mostraron más riesgo y el comité europeo no halló relación causal. Se informa así, sin exagerar [10,11].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dicen las fichas sobre el embarazo?', respuesta: 'Que la liraglutida no debe usarse en el embarazo ni en la lactancia, y se suspende si la paciente quiere quedar embarazada.' },
    { objetivo: 1, pregunta: '¿Por qué no se usa en diabetes tipo 1?', respuesta: 'Porque no reemplaza a la insulina; se ha reportado cetoacidosis al retirar o bajar rápido la insulina.' },
    { objetivo: 2, pregunta: '¿Qué proporción tuvo reacciones digestivas en los estudios de manejo del peso?', respuesta: 'El 67,9 %.' },
    { objetivo: 2, pregunta: '¿Cuánto subió el riesgo de enfermedad biliar en el metaanálisis de 76 ensayos?', respuesta: 'Un 37 %; más del doble en los ensayos para bajar de peso.' },
    { objetivo: 3, pregunta: '¿Qué encontró la cohorte nórdica sobre el cáncer de tiroides?', respuesta: 'No encontró más riesgo: cociente de 0,93 en 145 410 usuarios.' },
    { objetivo: 3, pregunta: '¿Qué hacer si la frecuencia cardiaca en reposo sube de forma sostenida y relevante?', respuesta: 'La ficha de manejo del peso indica suspender la liraglutida.' },
    { objetivo: 4, pregunta: '¿Desde cuándo rige la Resolución 2024015321 de 2024?', respuesta: 'Desde el 1 de marzo de 2025; reemplazó a la Resolución 9455 de 2004.' },
    { objetivo: 4, pregunta: '¿Por qué medio reporta el titular de registro sanitario?', respuesta: 'Por eReporting Industria, en español y con MedDRA y WHODrug.' },
  ],
  resumen: [
    'La única contraindicación es la hipersensibilidad; no se usa en el embarazo, la lactancia ni la diabetes tipo 1 [2,3].',
    'Los efectos digestivos son los más frecuentes y disminuyen con el tiempo; el riesgo a vigilar es la deshidratación [2,3].',
    'Ante sospecha de pancreatitis se suspende y, si se confirma, no se reinicia; los problemas de vesícula son más frecuentes con la clase [2,6].',
    'Sobre tiroides los datos no coinciden, y sobre el ánimo no se demostró relación causal: se informa sin minimizar ni alarmar [8,9,10,11].',
    'En Colombia, un evento serio se reporta al INVIMA en 15 días calendario y uno no serio en 90; el visitador lo entrega de inmediato a farmacovigilancia [12].',
  ],
  presentaciones: SEGURIDAD,
  referencias: [JALLEH_VACIAMIENTO, EMA_DIABETES, EMA_PESO, MULLER, LIU, HE, EL_BOGHDADLY, PASTERNAK, BEZIN, UEDA, EMA_PRAC, INVIMA_RES_2024015321, INVIMA_FV],
  keywords: ['contraindicaciones de la liraglutida', 'efectos adversos de la liraglutida', 'liraglutida y pancreatitis', 'liraglutida y vesícula', 'liraglutida y cáncer de tiroides', 'liraglutida en el embarazo', 'liraglutida y anestesia', 'farmacovigilancia en Colombia', 'Resolución 2024015321 de 2024', 'reporte de eventos adversos INVIMA', 'eReporting Industria', 'evento adverso serio'],
};
