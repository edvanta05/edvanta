/**
 * Unidad 4, clase 1. Planificación del territorio y frecuencia de visita.
 *
 * Fuentes leídas en esta tarea: Schaffer y otros, 2023, concentración de la
 * prescripción de opioides y grupos de médicos en Nueva Gales del Sur, con
 * sus figuras 1 y 2; Worthington y otros, 2017, programa de visitas y
 * muestras de atorvastatina genérica en Manitoba; Lieb y Scheurich, 2014,
 * frecuencia de visitas y prescripción en Baviera; Rome y otros, 2025,
 * revisión de visita académica; Larkin y otros, 2017; Lee y otros, 2024;
 * Ley 1581 de 2012, artículos 4 y 9.
 *
 * Osorio, su laboratorio y su territorio de Boyacá son ficticios.
 */
import { SCHAFFER, LEE, WORTHINGTON, LARKIN, LIEB, ROME, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Planificación del territorio y frecuencia de visita',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la unidad 4 del Curso de Visita Médica y Comunicación Basada en Evidencia. En esta clase vas a decidir a quién visitar y con qué frecuencia, con criterios que puedas escribir y defender.',
  },
  objetivo: 'Al terminar vas a poder priorizar un territorio con criterios explícitos y planear una frecuencia razonable.',
  gancho: {
    titulo: 'Treinta nombres, cada semana',
    texto: 'Osorio visita médicos en Sogamoso y Duitama para un laboratorio de antihipertensivos. Su lista tiene 210 profesionales y su mes alcanza para unas 160 visitas. La nueva gerente le pide algo simple: ver a los 30 que más recetan, todas las semanas. Osorio no está seguro de que eso sea un buen plan.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/concentracion-de-la-prescripcion-entre-medicos.webp', ancho: 709, alto: 528,
      credito: { fuente: 'Schaffer AL, Gisev N, Blyth FM, et al. Drug Alcohol Rev. 2023;42(6):1472–81, figura 1', url: 'https://doi.org/10.1111/dar.13675', licencia: 'CC BY 4.0' },
      alt: 'Curva en inglés que muestra qué proporción de los opioides recetados corresponde a cada proporción de médicos, ordenados de menor a mayor prescripción.',
      pie: 'Curva de Lorenz de los opioides recetados en Nueva Gales del Sur, Australia, en 2018. En el eje horizontal, la proporción de médicos, proportion of practitioners; en el vertical, la proporción de la dosis total de opioides expresada como morfina, proportion of OMEs. El 50 % que menos receta suma el 1 % y el 1 % que más receta suma el 15 % [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/grupos-de-medicos-segun-su-patron-de-prescripcion.webp', ancho: 709, alto: 1049,
      credito: { fuente: 'Schaffer AL, Gisev N, Blyth FM, et al. Drug Alcohol Rev. 2023;42(6):1472–81, figura 2', url: 'https://doi.org/10.1111/dar.13675', licencia: 'CC BY 4.0' },
      alt: 'Mapa de calor en inglés con cuatro grupos de médicos en columnas y sus características de prescripción y de pacientes en filas.',
      pie: 'Cada columna es un grupo, cluster, de médicos; cada fila, una característica. El rojo indica un valor más alto que el promedio y el azul, uno más bajo. El grupo 4 se distingue por pacientes con cáncer, hospitalizados y fallecidos; el grupo 3, por pacientes nuevos con una sola dispensación [1].',
    },
  ],
  activacion: [
    { pregunta: 'Si solo pudieras visitar a la mitad de tu lista, ¿con qué criterio escogerías?', respuesta: 'Con criterios escritos: necesidad de los pacientes, brecha con la guía y volumen, no solo con el volumen.' },
  ],
  objetivos: [
    'Explicar por qué la prescripción se concentra en pocos profesionales y qué limita el volumen como criterio.',
    'Priorizar un territorio con criterios explícitos y escritos.',
    'Planear una frecuencia de visita ligada a un motivo concreto para visitar.',
    'Revisar el plan con indicadores de cobertura y de resultado.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Territorio', definicion: 'Conjunto de instituciones y profesionales asignado a quien visita, con sus reglas de acceso.' },
    { icono: 'BarChart3', termino: 'Concentración de la prescripción', definicion: 'Fenómeno por el que pocos profesionales suman una gran parte de las recetas de un grupo de medicamentos [1].' },
    { icono: 'ClipboardList', termino: 'Criterio explícito', definicion: 'Regla escrita y igual para todos con la que se decide a quién visitar primero.' },
    { icono: 'CalendarClock', termino: 'Frecuencia de visita', definicion: 'Número de visitas a un profesional en un periodo, decidido según el motivo que hay para visitarlo.' },
  ],
  mapa: {
    centro: 'Plan de territorio',
    ramas: [
      { titulo: 'Concentración', icono: 'BarChart3', nodos: ['Pocos recetan mucho', 'Volumen no es necesidad', 'Grupos distintos'] },
      { titulo: 'Criterios', icono: 'ClipboardList', nodos: ['Pacientes', 'Brecha con la guía', 'Reglas de acceso'] },
      { titulo: 'Frecuencia', icono: 'CalendarClock', nodos: ['Motivo para volver', 'Niveles A, B y C', 'Sin saturar'] },
      { titulo: 'Revisión', icono: 'Gauge', nodos: ['Cobertura', 'Resultados', 'Lista actualizada'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos preguntas: a quién y cada cuánto',
      parrafos: [
        'Planear un territorio es responder dos preguntas. A quién visitar primero y cada cuánto volver. Osorio tiene más nombres que visitas posibles, así que tiene que escoger.',
        'Escoger por intuición tiene un riesgo. En la unidad 1 viste cómo una empresa de opioides buscó a los profesionales con menos con qué contrastar la información [2]. Ese es un criterio, pero dañino.',
        'Un criterio explícito está escrito, se aplica igual a todos y se puede revisar. Si la gerente pregunta por qué un médico está en la lista, Osorio puede responder con el criterio.',
      ],
    },
    {
      titulo: 'Pocos profesionales recetan mucho',
      parrafos: [
        'Un estudio australiano midió cuánto recetó cada médico de Nueva Gales del Sur. En 2018, 23.408 profesionales recetaron opioides [1]. El 1 % que más recetó sumó el 15,1 % de la dosis total dispensada [1].',
        'El 10 % que más recetó sumó el 63,9 %, y la mitad que menos recetó apenas el 1 % [1]. Los autores encontraron el mismo patrón en todos los años estudiados [1]. En números, el 1 % que más recetó eran 329 personas y la mitad que menos recetó, 16.438 [1].',
        'En Manitoba, Canadá, un programa promovió la atorvastatina genérica con visitas y muestras desde 2011 [3]. Los visitadores llegaron al 31 % de los médicos que recetaban estatinas, 651 de 2103 [3]. Ese grupo recetaba el 61 % de las estatinas dispensadas en la provincia [3]. Los autores reconocen que los visitadores, de una firma comercial, supieron encontrar a quienes más recetaban [3].',
        'Por eso el volumen es el primer criterio que muchos usan. Con pocas visitas se llega a gran parte de las recetas. Pero el volumen dice cuánto receta alguien, no qué necesita saber.',
      ],
    },
    {
      titulo: 'Volumen no es lo mismo que necesidad',
      parrafos: [
        'El mismo estudio australiano agrupó a 14.874 médicos con al menos diez pacientes según su forma de recetar [1]. Encontró cuatro grupos muy distintos [1].',
        'El grupo más grande reunía al 23,7 % de los médicos y recetaba el 76,4 % de la dosis [1]. Sus pacientes eran mayores y una parte recibía además antidepresivos, pregabalina o benzodiacepinas [1]. Un tercio de los médicos de este grupo estaba entre el 10 % que más recetaba [1].',
        'Otro grupo, con el 17,1 % de los médicos, recetaba solo el 1,6 % de la dosis [1]. Atendía pacientes más jóvenes con uso agudo: el 36 % había tenido un procedimiento con anestesia general y el 92 % eran usuarios nuevos [1]. Un grupo pequeño, el 4 %, se distinguía por más pacientes con cáncer y hospitalizados [1].',
        'El cuarto grupo, con el 18,7 % de los médicos, recetaba opioides a casi la mitad de los pacientes estudiados, el 47,2 % [1]. A la mayoría de sus pacientes les recetaba opioides una sola vez y usaba sobre todo codeína y oxicodona [1].',
        'Los autores advierten que la práctica del médico es solo uno de los factores del uso de opioides; algunos pacientes reciben recetas de varios médicos [1]. Aun así, cada grupo necesita una conversación diferente. Los autores concluyen que, como pocos médicos recetan tanto, pueden hacer falta intervenciones más dirigidas o enfoques diferentes [1].',
        'Por eso Osorio no ordena su lista solo por volumen. Suma otros criterios: cuántos pacientes con hipertensión atiende cada profesional, si su práctica se aleja de la guía y qué preguntas dejó pendientes. También pesan las reglas de cada institución, que cambian a quién se puede visitar [4].',
      ],
    },
    {
      titulo: 'Más visitas no siempre suman',
      parrafos: [
        'En Baviera, Alemania, una encuesta se envió a 1388 médicos y la respondió el 11,5 %: 160 médicos contaron cada cuánto los visitaban los representantes [5]. El 84 % recibía visitas al menos una vez por semana y el 14,6 % a diario [5]. Casi la mitad, el 48,7 %, las recibía dos o tres veces por semana [5]. El 42 % creía que esas visitas influían en su prescripción de forma ocasional o frecuente [5].',
        'Los autores compararon esas respuestas con las recetas reales de cada consultorio [5]. Al tener en cuenta el número de pacientes, los consultorios más visitados no recetaban más por paciente [5]. Las visitas parecían seguir al tamaño del consultorio, no a la forma de recetar.',
        'Manitoba muestra lo mismo desde otro ángulo. Entre junio de 2011 y febrero de 2013 se hicieron 5154 visitas; cada médico recibió en promedio 7,9, más o menos una cada tres meses [3]. Un médico llegó a recibir 30 [3]. El 61 % de los médicos visitados recibió tarjetas de muestras gratuitas, 394 de 651 [3].',
        'El programa no cambió el uso total de estatinas, ni su costo, ni el paso de pacientes a la genérica [3]. Solo subió un 2,6 % la participación de la atorvastatina en las recetas nuevas [3]. La llegada previa de la genérica ya había movido la prescripción [3]. Los autores añaden otra explicación: las farmacias ya debían dispensar la genérica en lugar de la marca equivalente, salvo indicación contraria del médico [3].',
      ],
    },
    {
      titulo: 'Una frecuencia con motivo',
      parrafos: [
        'La frecuencia no tiene una cifra universal. En la revisión de visita académica, un programa en Nepal hizo cuatro sesiones mensuales individuales de menos de 30 minutos [6]. Otro, en Boston, hizo una sola sesión individual sobre opioides [6]. En Carolina del Norte hubo una charla inicial y cuatro sesiones grupales de una hora, una cada seis meses [6].',
        'Cada programa ajustó la frecuencia a su objetivo. Osorio hace lo mismo y propone tres niveles. Nivel A: profesionales con muchos pacientes y una brecha clara con la guía; visita mensual mientras haya algo nuevo que decir. Nivel B: visita cada tres meses. Nivel C: contacto por canales digitales y una visita al año.',
        'Cada visita necesita un motivo: evidencia nueva, información de seguridad, una pregunta pendiente o el seguimiento del objetivo. Sin motivo, la visita se cambia por otro canal.',
        'El plan guarda nombres, datos de contacto y notas de cada profesional. Son datos personales: su tratamiento requiere una autorización previa e informada, obtenida por un medio que se pueda consultar después [7]. La finalidad debe informarse al profesional [7].',
      ],
    },
    {
      titulo: 'Revisar el plan con datos',
      parrafos: [
        'Contar visitas no basta. Manitoba evaluó su programa con datos de reclamaciones de seguros enlazados con el número de visitas de cada médico [3]. El estudio siguió a 152.020 usuarios de estatinas entre 2008 y 2013 y comparó la tendencia antes y después del programa [3]. Así descubrió que muchas visitas no cambiaron casi nada.',
        'Osorio revisa su plan cada trimestre con tres indicadores. Cobertura: qué porcentaje del nivel A visitó. Motivo: qué porcentaje de visitas llevó algo nuevo. Seguimiento: cuántas preguntas respondió a tiempo.',
        'Con esos datos actualiza la lista. Sube a quien muestra una brecha nueva, baja a quien ya cerró la suya y agrega a los profesionales que llegaron al territorio. A la gerente le entrega el plan y los criterios escritos.',
        'Los datos del plan también se cuidan. La ley exige que la información sea veraz, completa, exacta y actualizada, y prohíbe tratar datos parciales o que induzcan a error [7]. Una lista vieja, con profesionales que ya se fueron, incumple ese principio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 2, variante: 'info',
      titulo: 'Concentrado no quiere decir parecido',
      texto: 'Pocos profesionales suman muchas recetas, pero dentro de ese grupo hay necesidades muy distintas. El volumen ordena la lista; no define el mensaje.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Criterios explícitos para priorizar',
      alt: 'Tabla con seis criterios para priorizar profesionales, qué mide cada uno y de dónde sale el dato.',
      columnas: ['Criterio', 'Qué mide', 'De dónde sale el dato'],
      filas: [
        ['Pacientes con la condición', 'Cuántas personas se benefician si la práctica mejora', 'Perfil de la institución y conversación con el profesional'],
        ['Brecha con la guía', 'Distancia entre la práctica y la recomendación', 'Lo que el profesional cuenta y las guías vigentes'],
        ['Volumen', 'Cuánto receta del grupo terapéutico', 'Datos de la empresa, con su base legal'],
        ['Preguntas pendientes', 'Si hay una respuesta que llevar', 'Registro de visitas anteriores'],
        ['Reglas de acceso', 'Si la institución permite la visita y cómo', 'Política de la institución'],
        ['Exclusión', 'Nunca priorizar por menor acceso a otras fuentes', 'Código de ética de la empresa'],
      ],
      fuente: 'Elaboración propia a partir de Schaffer y otros [1], Larkin y otros [4] y Lee y otros [2].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cada cuánto recibían visitas 160 médicos de Baviera',
      alt: 'Barras con la frecuencia de visitas de representantes: 14,6 % a diario, 48,7 % dos o tres veces por semana, 22,2 % una vez por semana y el resto menos.',
      eje: 'Médicos, en %',
      barras: [
        { etiqueta: 'A diario', valor: 14.6, rotulo: '14,6 %', tono: 'alerta' },
        { etiqueta: '2 o 3 veces por semana', valor: 48.7, rotulo: '48,7 %', tono: 'alerta' },
        { etiqueta: 'Una vez por semana', valor: 22.2, rotulo: '22,2 %', tono: 'normal' },
        { etiqueta: 'Dos veces al mes', valor: 3.8, rotulo: '3,8 %', tono: 'normal' },
        { etiqueta: 'Ocasionalmente', valor: 5.1, rotulo: '5,1 %', tono: 'normal' },
        { etiqueta: 'Nunca', valor: 5.7, rotulo: '5,7 %', tono: 'bien' },
      ],
      nota: 'Frecuencia declarada por los médicos para los doce meses anteriores.',
      fuente: 'Lieb y Scheurich, 2014 [5].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Decidir si toca visitar',
      alt: 'Flujo de decisión con tres preguntas para decidir si se visita a un profesional, se usa otro canal o se espera.',
      preguntas: [
        {
          pregunta: '¿Hay un motivo concreto para volver?',
          respuestas: [
            { cuando: 'Sí: evidencia nueva, seguridad o una pregunta pendiente', hacer: 'Pasa a la siguiente pregunta', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Usa otro canal o espera al próximo motivo', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿La institución permite la visita?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta', tono: 'bien', sigue: true },
            { cuando: 'No o con restricciones', hacer: 'Sigue la regla de la institución', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Qué nivel tiene el profesional?',
          respuestas: [
            { cuando: 'Nivel A', hacer: 'Visita este mes', tono: 'bien' },
            { cuando: 'Nivel B o C', hacer: 'Agenda según su frecuencia o usa el canal digital', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En Nueva Gales del Sur, ¿qué parte de la dosis total de opioides recetó el 10 % de médicos que más recetó?',
      opciones: [
        { texto: 'Cerca del 64 %.', correcta: true, retro: 'Correcto: el 63,9 % [1].' },
        { texto: 'Cerca del 10 %.', correcta: false, retro: 'La prescripción no se reparte por igual.' },
        { texto: 'Cerca del 15 %.', correcta: false, retro: 'Eso sumó el 1 % que más recetó.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En el estudio de Baviera, ¿qué pasó al tener en cuenta el número de pacientes?',
      opciones: [
        { texto: 'Los consultorios más visitados recetaban mucho más.', correcta: false, retro: 'La diferencia desapareció al ajustar por pacientes.' },
        { texto: 'No recetaban más por paciente.', correcta: true, retro: 'Correcto: las visitas seguían al tamaño [5].' },
        { texto: 'Recetaban menos genéricos de marca.', correcta: false, retro: 'El hallazgo fue sobre la frecuencia y el tamaño.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: '¿Qué criterio nunca debe usarse para priorizar a un profesional?',
      opciones: [
        { texto: 'Que tenga muchos pacientes con la condición.', correcta: false, retro: 'Ese es un criterio legítimo.' },
        { texto: 'Que tenga menos acceso a otras fuentes.', correcta: true, retro: 'Correcto: es buscar al más expuesto [2].' },
        { texto: 'Que haya dejado una pregunta pendiente.', correcta: false, retro: 'Es un buen motivo para volver.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el caso de hipertensión', texto: 'Para preparar los motivos de visita de un antihipertensivo, revisa un caso clínico completo de hipertensión arterial.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Pon a prueba tu farmacología', texto: 'Un plan de territorio sirve si cada visita lleva información correcta. Repasa con el examen de farmacología general.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'El plan de Osorio',
    enunciado: 'Osorio tiene 210 profesionales y unas 160 visitas al mes. Debe responder a la propuesta de visitar cada semana a los 30 que más recetan.',
    pasos: [
      { titulo: 'Criterios', accion: 'Escribe cinco criterios y uno de exclusión, y los aplica a toda la lista.', porque: 'Un criterio escrito se puede explicar y revisar.' },
      { titulo: 'Niveles', accion: 'Clasifica 40 profesionales en nivel A, 90 en B y 80 en C.', porque: 'El volumen ordena, pero la necesidad define el mensaje [1].' },
      { titulo: 'Frecuencia', accion: 'Planea visita mensual al nivel A, trimestral al B y canal digital al C.', porque: 'Más visitas sin motivo no cambian la práctica [3,5].' },
      { titulo: 'Motivos', accion: 'Anota para cada visita del nivel A qué evidencia, dato de seguridad o respuesta llevará.', porque: 'Sin motivo, la visita se cambia por otro canal.' },
      { titulo: 'Revisión', accion: 'Define cobertura, motivo y seguimiento como indicadores trimestrales.', porque: 'Contar visitas no muestra si el plan funciona [3].' },
    ],
    conclusion: 'La gerente recibe un plan con criterios escritos, en lugar de una visita semanal a 30 nombres.',
  },
  practica: {
    titulo: 'Prioriza tu propio territorio',
    objetivo: [2, 3],
    enunciado: 'Toma una lista real o simulada de 20 profesionales y arma tu plan de territorio para un mes.',
    preguntas: [
      '¿Qué criterios usarás para ordenar la lista?',
      '¿Qué criterio de exclusión escribirás?',
      '¿Qué frecuencia darás a cada nivel?',
    ],
    pistas: [
      'Piensa en pacientes, brecha con la guía, volumen, preguntas y reglas de acceso.',
      'Piensa en lo que hizo la empresa de opioides de la unidad 1.',
      'Piensa en el motivo que tendrás para volver.',
    ],
    solucion: [
      'Pacientes con la condición, brecha con la guía, volumen, preguntas pendientes y reglas de la institución.',
      'Nunca priorizar a alguien por tener menos acceso a otras fuentes de información [2].',
      'Nivel A mensual mientras haya motivo, nivel B trimestral y nivel C por canal digital.',
    ],
  },
  caso: {
    titulo: 'El médico que nunca pregunta',
    objetivo: [3, 4],
    contexto: 'Un médico del nivel A recibe a Osorio cada mes desde hace un año. En las últimas cuatro visitas no hubo preguntas, su práctica no cambió y Osorio no tenía nada nuevo que llevarle.',
    pregunta: '¿Qué debería hacer Osorio en la revisión trimestral?',
    opciones: [
      { texto: 'Visitarlo cada semana para insistir con el mismo mensaje.', correcta: false, retro: 'Más visitas sin motivo no suelen cambiar la práctica [5].' },
      { texto: 'Bajarlo de nivel hasta tener un motivo nuevo.', correcta: true, retro: 'Correcto: la frecuencia sigue al motivo [3].' },
      { texto: 'Sacarlo de la lista sin revisar a sus pacientes.', correcta: false, retro: 'Antes hay que revisar los criterios con datos.' },
    ],
  },
  errores: [
    { error: 'Ordenar la lista solo por volumen de prescripción.', correccion: 'El volumen se combina con la necesidad de los pacientes y la brecha con la guía [1].' },
    { error: 'Visitar más a quien ya recibe más visitas.', correccion: 'La frecuencia depende de que haya algo nuevo que llevar [5].' },
    { error: 'Priorizar a quien tiene menos acceso a otras fuentes.', correccion: 'Ese criterio busca al más expuesto y debe excluirse [2].' },
    { error: 'Medir el plan solo por el número de visitas.', correccion: 'Se mide cobertura, motivo y seguimiento, y se revisa con datos [3].' },
    { error: 'Guardar datos de los profesionales sin autorización.', correccion: 'Se pide una autorización previa e informada y se explica la finalidad [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué parte de la dosis total recetó la mitad de médicos que menos recetó en Nueva Gales del Sur?', respuesta: 'El 1 %.' },
    { objetivo: 1, pregunta: '¿Por qué el volumen no basta como criterio?', respuesta: 'Porque dentro de quienes más recetan hay grupos con pacientes y necesidades muy distintas.' },
    { objetivo: 2, pregunta: 'Nombra tres criterios explícitos para priorizar un territorio.', respuesta: 'Pacientes con la condición, brecha con la guía y reglas de acceso de la institución.' },
    { objetivo: 3, pregunta: '¿Qué resultado tuvo el programa de Manitoba sobre el uso total de estatinas?', respuesta: 'No lo cambió; solo subió un poco la participación de la genérica en las recetas nuevas.' },
    { objetivo: 3, pregunta: '¿Qué motivos justifican volver a visitar?', respuesta: 'Evidencia nueva, información de seguridad, una pregunta pendiente o el seguimiento del objetivo.' },
    { objetivo: 4, pregunta: '¿Qué tres indicadores usa Osorio para revisar su plan?', respuesta: 'Cobertura del nivel A, visitas con motivo y preguntas respondidas a tiempo.' },
  ],
  resumen: [
    'Pocos profesionales suman gran parte de las recetas, pero tienen necesidades distintas [1].',
    'Un territorio se prioriza con criterios escritos, incluido uno de exclusión.',
    'Más visitas no suman si no hay un motivo nuevo para volver [3,5].',
    'La frecuencia se decide por niveles y por el motivo de cada visita.',
    'El plan se revisa cada trimestre con cobertura, motivo y seguimiento.',
  ],
  referencias: [SCHAFFER, LEE, WORTHINGTON, LARKIN, LIEB, ROME, LEY1581],
  keywords: ['planificación de territorio visita médica', 'frecuencia de visita médica', 'priorización de médicos', 'concentración de la prescripción', 'visitador médico', 'plan de visitas'],
};
