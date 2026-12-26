/**
 * Unidad 2, clase 6. Esquemas de uso descritos en la literatura.
 *
 * Leídos en PMC: Sripawadkul y otros, 2023, resumen, resultados y discusión;
 * Shields y otros, 2021, resultados; Ghaffari y otros, 2021, métodos y
 * resultados; Meel y otros, 2021, resumen y resultados; Bakal y otros, 2025,
 * resumen; Geng y otros, 2022, métodos; Alvarado-Castillo y otros, 2023,
 * métodos y resultados con sus figuras 2 y 3; Cione y otros, 2026, caso y
 * discusión; Yeoh y otros, 2022, apartado 3.3.1; Bansal y Honavar, 2025,
 * apartado de interferón y tabla 4; Corgiolu y otros, 2025, sección 4.
 *
 * Todos los esquemas se presentan como descritos en la literatura, no como
 * indicaciones de registro: el colirio es una preparación magistral. Las
 * series tienen diseños distintos y la clase advierte que sus cifras no se
 * comparan entre sí. La seguridad detallada va en la unidad 3.
 *
 * Marcela y el oftalmólogo son personajes ficticios.
 */
import { ALVARADO, BANSAL, YEOH, CORGIOLU, SRIPAWADKUL, GHAFFARI, MEEL, SHIELDS, GENG, BAKAL, CIONE } from './fuentes.mjs';

export default {
  titulo: 'Esquemas de uso descritos en la literatura',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la sexta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella cierras la segunda unidad. Ya conoces la molécula y su preparación. Hoy vas a ver cómo se usa en la práctica publicada: qué concentración, cuántas veces al día y durante cuánto tiempo.',
  },
  objetivo: 'Al terminar vas a poder describir los esquemas de instilación y la duración del tratamiento descritos en la literatura, con sus cifras y sus límites.',
  gancho: {
    titulo: 'La pregunta de los tres meses',
    texto: 'Marcela presenta los resultados de una serie a un oftalmólogo. Él escucha y hace una sola pregunta: «¿y cuándo se suspende?». Marcela responde que cuando la lesión desaparece. El especialista niega con la cabeza y dice que así es como vuelven. La respuesta correcta tiene dos partes, y la segunda es la que casi nadie cuenta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ossn-antes-y-despues-mmc-interferon.webp', ancho: 650, alto: 805,
      credito: { fuente: 'Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, et al. BMC Ophthalmol. 2023;23:335, figura 2', url: 'https://doi.org/10.1186/s12886-023-03092-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Ocho fotografías de ojos en dos columnas. La columna izquierda muestra la lesión al inicio y la derecha el mismo ojo tras la quimioterapia tópica. Los dos primeros casos recibieron mitomicina C y los dos últimos, interferón alfa-2b.',
      pie: 'Cuatro pacientes antes y después del tratamiento tópico. Los dos primeros con mitomicina C, en 84 y 56 días. Los dos últimos con interferón, en 98 y 126 días [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/ossn-curva-de-resolucion-mmc-interferon.webp', ancho: 669, alto: 470,
      credito: { fuente: 'Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, et al. BMC Ophthalmol. 2023;23:335, figura 3', url: 'https://doi.org/10.1186/s12886-023-03092-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfica con dos curvas escalonadas que bajan del 100 % al 0 %. El eje horizontal marca semanas hasta 40. La curva de la mitomicina C desciende antes y llega a cero cerca de la semana 14. La del interferón desciende después y llega a cero cerca de la semana 34.',
      pie: 'Porcentaje de pacientes que todavía tienen lesión a lo largo del seguimiento. Las dos curvas llegan a cero: los dos tratamientos resolvieron, pero el interferón tardó más [1].',
    },
  ],
  activacion: [
    { pregunta: 'Si una lesión ya no se ve, ¿por qué seguir aplicando gotas?', respuesta: 'Porque pueden quedar células que el ojo no muestra, y suspender temprano se asocia con recurrencias.' },
    { pregunta: '¿Qué hace que una serie de 143 ojos pese más que un caso bien contado?', respuesta: 'El número de pacientes y la duración del seguimiento, que permiten estimar resolución y recurrencia.' },
  ],
  objetivos: [
    'Describir la concentración y la frecuencia más usadas en la literatura.',
    'Indicar cuánto tarda la resolución y por qué el tratamiento continúa después de ella.',
    'Reconocer las variantes del esquema y cuándo se describen.',
    'Explicar los factores prácticos que condicionan el cumplimiento del esquema.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'Millón de unidades internacionales', definicion: 'Unidad con que se mide la actividad biológica del interferón en la solución.' },
    { icono: 'Target', termino: 'Resolución clínica', definicion: 'Desaparición completa de la lesión en la exploración con lámpara de hendidura.' },
    { icono: 'Timer', termino: 'Tratamiento de consolidación', definicion: 'Periodo que se mantiene después de la resolución para reducir el riesgo de recurrencia.' },
    { icono: 'Shuffle', termino: 'Vía perilesional', definicion: 'Inyección del medicamento alrededor de la lesión, como alternativa a las gotas.' },
    { icono: 'Users', termino: 'Serie retrospectiva', definicion: 'Estudio que revisa historias ya registradas, sin asignación al azar.' },
  ],
  mapa: {
    centro: 'El esquema',
    ramas: [
      { titulo: 'La dosis', icono: 'Ruler', nodos: ['Un millón por mililitro', 'Cuatro veces al día', 'Sin pausas'] },
      { titulo: 'El tiempo', icono: 'Clock', nodos: ['Tres a cinco meses', 'Controles periódicos', 'Uno a tres meses más'] },
      { titulo: 'Las variantes', icono: 'Shuffle', nodos: ['Tres millones', 'Inyección perilesional', 'Combinación con 5-fluorouracilo'] },
      { titulo: 'Lo práctico', icono: 'Scale', nodos: ['Costo', 'Refrigeración', 'Disponibilidad', 'Constancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'El esquema más publicado',
      parrafos: [
        'Las concentraciones descritas son tres: uno, tres y cinco millones de unidades internacionales por mililitro. La estándar es la de un millón [2].',
        'El esquema más repetido es sencillo. Una gota cuatro veces al día, sin pausas, hasta que la lesión desaparece [2].',
        'Esa continuidad lo separa de la quimioterapia tópica. El 5-fluorouracilo se aplica en ciclos de una semana con descansos de varias semanas, porque la superficie necesita recuperarse [2].',
        'Surge entonces la pregunta de la dosis. Un estudio comparativo en 35 ojos no encontró diferencias entre un millón y tres millones por mililitro [2]. Una revisión concluye lo mismo y añade que la concentración menor produce menos efectos adversos [3].',
        'La revisión de efectos adversos coincide: no se hallaron diferencias significativas entre las dos concentraciones [4]. Con esa evidencia, subir la dosis no se justifica de entrada.',
        'Conviene recordar de dónde sale todo esto. Son series clínicas y revisiones, no una indicación de registro sanitario. En la visita, la frase correcta sigue siendo «según la literatura». Decirlo no debilita tu argumento: lo ubica en su sitio y evita que alguien te corrija delante del especialista.',
      ],
    },
    {
      titulo: 'Cuánto tarda en resolverse',
      parrafos: [
        'La serie más grande con seguimiento largo reunió 143 ojos de 138 pacientes tratados con un millón por mililitro cuatro veces al día. La resolución llegó al 80,4 % [5].',
        'El tiempo medio hasta la resolución fue de 4,2 meses, con un rango que va de medio mes a más de doce [5]. Esa dispersión es parte del mensaje: no hay un plazo único.',
        'Otras series dan cifras parecidas. En 92 tumores tratados en Irán, la resolución completa alcanzó el 96,73 %, con una mediana de cinco meses [6]. En India, 27 casos mostraron regresión completa en el 80 %, con una mediana de tres meses en los tratados con gotas [7].',
        'La forma del tumor también influye. En 64 tumores el control fue del 95 %, sin diferencia entre las planas y las elevadas. Lo que sí cambió fue la duración del tratamiento: 3,7 meses en las planas y 6,3 en las elevadas [8].',
        'No conviertas estas cifras en una tabla de posiciones. Vienen de países distintos, con tumores distintos y criterios distintos. Lo que comparten es el orden de magnitud: meses, no semanas.',
        'Y hay un dato que debes llevar siempre. En la serie grande, las alteraciones del sistema inmune redujeron la probabilidad de resolución, con un cociente de riesgos de 0,37 [5]. Al excluir a esos pacientes, la resolución subió al 86 % [5].',
      ],
    },
    {
      titulo: 'El mes que falta contar',
      parrafos: [
        'Vuelve a la pregunta del oftalmólogo. El tratamiento no termina cuando la lesión desaparece.',
        'Una revisión del manejo describe el protocolo más usado con las dos partes juntas: cuatro veces al día hasta la resolución y al menos uno a tres meses más [3].',
        'Las series lo aplican con variaciones. En China se añadieron cuatro semanas después de la resolución completa, para prevenir la recurrencia [9]. En India se continuó tres meses después de la regresión [10].',
        'El esquema iraní fue más largo y más detallado. Se mantuvo un mes después de la resolución y luego se bajó a dos veces al día durante dos meses adicionales [6].',
        'Una revisión reciente lo resume como un mes de mantenimiento tras documentar la resolución clínica [2]. Otra lo describe como uno a dos meses [4]. No hay una cifra única, y decirlo es parte del rigor.',
        'El caso publicado de una paciente italiana matiza la regla. Recibió tres millones por mililitro cuatro veces al día, con doce semanas previstas. A las ocho semanas estaba en remisión completa y el tratamiento se interrumpió porque el medicamento dejó de conseguirse. No hubo recaída en tres años de seguimiento [11]. Es un solo caso y sus autores piden estudios para saber cuál es la duración óptima.',
      ],
    },
    {
      titulo: 'Las variantes del esquema',
      parrafos: [
        'No todo es la gota de un millón. La literatura describe alternativas que conviene conocer antes de que te pregunten por ellas.',
        'La primera es la concentración mayor. Una serie iraní usó tres millones por mililitro cuatro veces al día y añadió inyecciones perilesionales cada dos semanas cuando no había regresión [6].',
        'La segunda es la vía de inyección. Se describen aplicaciones perilesionales de tres millones por medio centímetro cúbico cada semana, o de diez millones cada mes [3].',
        'Esa vía resuelve un problema logístico concreto. En India se reservó para pacientes que no podían mantener la cadena de frío en casa [7].',
        'La tercera variante es la combinación. Un grupo chino alternó interferón con 5-fluorouracilo y mantuvo cuatro semanas más tras la resolución [9].',
        'Ninguna de estas variantes es un esquema que tú propongas. Son opciones descritas que el especialista valora. Tu papel es conocerlas y citar su fuente con precisión.',
      ],
    },
    {
      titulo: 'Más lento que la mitomicina',
      parrafos: [
        'Hay un ensayo que conviene leer completo, porque es de los pocos aleatorizados y porque no favorece al interferón en todo.',
        'Se asignaron 17 pacientes con neoplasia intraepitelial conjuntival a mitomicina C al 0,04 % o a interferón de un millón por mililitro cuatro veces al día [1].',
        'Todos respondieron, en los dos grupos. La diferencia estuvo en el tiempo: 59,1 días de media con mitomicina y 143,5 días con interferón [1].',
        'El análisis de supervivencia muestra lo mismo con otra mirada. La mediana fue de diez semanas con mitomicina y de veinte con interferón, y el tumor más lento del grupo del interferón tardó 34 semanas [1].',
        'Ese estudio es pequeño y de un solo centro. Aun así, confirma algo que ya sabías por la unidad anterior: el interferón es mejor tolerado y más lento [4].',
        'Llevar este dato a la visita te protege. Si el médico espera una respuesta en seis semanas y no la ve, puede concluir que el tratamiento falló. Un plazo realista evita suspensiones tempranas.',
      ],
    },
    {
      titulo: 'Lo que decide el cumplimiento',
      parrafos: [
        'Un esquema solo funciona si el paciente puede sostenerlo. Aquí entran cuatro factores prácticos, y conviene revisarlos antes de iniciar, no cuando el tratamiento ya falló.',
        'El primero es el costo. En Estados Unidos, el gasto mensual de bolsillo se estimó en unos 800 dólares para el interferón, frente a 200 de la mitomicina y 50 del 5-fluorouracilo [5]. En otros países se considera una opción eficiente en costo [5]. Una serie india comparó el gasto real y encontró que el interferón costó 813 veces más que el 5-fluorouracilo [10].',
        'El segundo es la refrigeración, que ya estudiaste y que una revisión reciente señala como la diferencia práctica frente a la mitomicina [2].',
        'El tercero es la disponibilidad. El caso italiano terminó antes de tiempo porque el medicamento dejó de conseguirse [11]. No es un problema teórico.',
        'El cuarto es la constancia. Cuatro aplicaciones diarias durante varios meses son difíciles de sostener, y la literatura reconoce que la adherencia limita el uso de las gotas [3]. Por eso en la serie grande los controles se hicieron cada dos meses [5].',
        'Marcela ya tiene su respuesta completa. Se suspende cuando la lesión desaparece y pasa el periodo de consolidación que indique el especialista. Y agrega la parte que nadie pregunta: que el paciente necesita nevera, dinero y varios meses de disciplina.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Cuatro series con el esquema tópico',
      alt: 'Tabla con cuatro series publicadas de interferón alfa-2b tópico: número de ojos o tumores, concentración, resolución alcanzada y tiempo hasta la resolución.',
      columnas: ['Serie', 'Casos', 'Concentración', 'Resolución', 'Tiempo'],
      filas: [
        ['Estados Unidos, 2023', '143 ojos', 'Un millón por mililitro', '80,4 %', 'Media de 4,2 meses'],
        ['Irán, 2021', '92 tumores', 'Tres millones por mililitro', '96,73 %', 'Mediana de 5 meses'],
        ['India, 2021', '27 casos', 'Un millón por mililitro', '80 %', 'Mediana de 3 meses'],
        ['Estados Unidos, 2021', '64 tumores', 'Un millón por mililitro', '95 % de control', 'Tratamiento de 3,7 y 6,3 meses'],
      ],
      fuente: 'Sripawadkul y otros, 2023 [5]; Ghaffari y otros, 2021 [6]; Meel y otros, 2021 [7], y Shields y otros, 2021 [8]. Son diseños distintos y no se comparan entre sí.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'El curso de un tratamiento típico',
      alt: 'Línea de tiempo del tratamiento con interferón tópico, desde el inicio hasta el alta, con los controles, la resolución y el periodo de consolidación.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Inicio', texto: 'Una gota cuatro veces al día, sin pausas [2].', tono: 'normal' },
        { cuando: 'Cada dos meses', titulo: 'Control', texto: 'Revisión con lámpara de hendidura para medir la respuesta [5].', tono: 'normal' },
        { cuando: 'Meses 3 a 5', titulo: 'Resolución', texto: 'La lesión desaparece en la exploración clínica [5,6].', tono: 'bien' },
        { cuando: 'Uno a tres meses más', titulo: 'Consolidación', texto: 'El tratamiento continúa después de la resolución [3,9].', tono: 'alerta' },
      ],
      nota: 'Los plazos varían entre series. El esquema concreto lo define el especialista.',
      fuente: 'Yeoh y otros, 2022 [3], y las series citadas en esta clase.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Días hasta la resolución en el ensayo aleatorizado',
      alt: 'Dos barras con los días promedio hasta la resolución: 59,1 días con mitomicina C al 0,04 % y 143,5 días con interferón de un millón de unidades por mililitro.',
      eje: 'Días promedio hasta la resolución',
      barras: [
        { etiqueta: 'Mitomicina C al 0,04 %', valor: 59, rotulo: '59,1 días', tono: 'bien' },
        { etiqueta: 'Interferón de un millón', valor: 144, rotulo: '143,5 días', tono: 'alerta' },
      ],
      nota: 'Todos los pacientes respondieron en los dos grupos. El estudio incluyó 17 pacientes en un solo centro.',
      fuente: 'Alvarado-Castillo y otros, 2023 [1].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Dos partes, no una',
      texto: 'El esquema descrito tiene tratamiento hasta la resolución y consolidación después de ella. Contar solo la primera parte invita a suspender temprano.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué concentración se considera estándar en la literatura?',
      opciones: [
        { texto: 'Cinco millones de unidades por mililitro, por su mayor potencia.', correcta: false, retro: 'Se describe, pero no es la estándar ni ha mostrado ventaja.' },
        { texto: 'Un millón de unidades por mililitro, cuatro veces al día.', correcta: true, retro: 'Correcto. Tres millones no mostraron mejores resultados [2,3].' },
        { texto: 'La que decida el preparador según el tamaño de la lesión.', correcta: false, retro: 'La concentración la indica el especialista y sigue los esquemas publicados.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un médico pregunta cuándo se suspende el colirio. ¿Qué respondes?',
      opciones: [
        { texto: 'En cuanto la lesión deja de verse en la lámpara de hendidura.', correcta: false, retro: 'Las series continúan el tratamiento después de la resolución.' },
        { texto: 'Tras la resolución y un periodo adicional de consolidación.', correcta: true, retro: 'Correcto. Se describen de uno a tres meses más [3,9].' },
        { texto: 'Cuando se cumplen seis meses exactos desde el inicio.', correcta: false, retro: 'No hay un plazo fijo igual para todos los pacientes.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué dato ayuda a evitar una suspensión temprana por supuesta falla?',
      opciones: [
        { texto: 'Que la respuesta suele tomar meses y no semanas.', correcta: true, retro: 'Correcto. La media fue de 143,5 días en el ensayo aleatorizado [1].' },
        { texto: 'Que el interferón actúa más rápido que la mitomicina C.', correcta: false, retro: 'El ensayo muestra lo contrario.' },
        { texto: 'Que la lesión debe desaparecer antes del segundo control.', correcta: false, retro: 'Ninguna serie describe ese plazo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Ordena las cifras que vas a citar', texto: 'Escribe en una tarjeta la concentración, la frecuencia, el tiempo medio de resolución y el periodo de consolidación, cada uno con su fuente. Llévala a la visita.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Prepárate para la unidad 3', texto: 'La siguiente unidad trata la evidencia y la seguridad. Repasa cómo se detectan y reportan los efectos adversos antes de entrar en ella.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Marcela arma la respuesta completa',
    enunciado: 'Marcela quiere responder la pregunta del oftalmólogo sin exagerar ni quedarse corta. Separa la respuesta en cinco pasos.',
    pasos: [
      { titulo: 'Fijar la dosis', accion: 'Dice un millón por mililitro, cuatro veces al día, sin pausas.', porque: 'Es la concentración estándar descrita [2].' },
      { titulo: 'Dar el plazo esperado', accion: 'Menciona una media de 4,2 meses en la serie más grande.', porque: 'Evita que se interprete como falla una respuesta lenta [5].' },
      { titulo: 'Añadir la consolidación', accion: 'Explica que se continúa de uno a tres meses tras la resolución.', porque: 'Así lo describen la revisión y las series [3,9].' },
      { titulo: 'Reconocer la variabilidad', accion: 'Aclara que los esquemas difieren entre centros.', porque: 'Una serie bajó a dos veces al día durante dos meses más [6].' },
      { titulo: 'Poner la condición práctica', accion: 'Pregunta si el paciente tiene nevera y puede sostener el esquema.', porque: 'El costo, el frío y la constancia limitan el uso real [2,5].' },
    ],
    conclusion: 'El oftalmólogo pide la referencia de la serie grande. Marcela la tiene a mano, con el año y la revista, y la conversación pasa de la promesa al dato.',
  },
  practica: {
    titulo: 'Tres frases para revisar',
    objetivo: [1, 2, 3],
    enunciado: 'Un borrador de material dice: «se aplica hasta que la lesión desaparezca», «tres millones funcionan mejor que uno» y «es más rápido que la mitomicina».',
    preguntas: [
      '¿Qué le falta a la primera frase?',
      '¿Es cierto que tres millones funcionan mejor?',
      '¿Qué dice el ensayo aleatorizado sobre la velocidad?',
    ],
    pistas: [
      'Piensa en lo que ocurre después de la resolución.',
      'Busca el estudio comparativo entre concentraciones.',
      'Compara los días promedio de cada grupo.',
    ],
    solucion: [
      'Falta la consolidación: se continúa de uno a tres meses después de la resolución [2,3].',
      'No. Un estudio comparativo no halló diferencias, y la concentración menor produce menos efectos adversos [3,4].',
      'Lo contrario: 143,5 días con interferón frente a 59,1 con mitomicina C [1].',
    ],
  },
  caso: {
    titulo: 'El paciente sin nevera',
    objetivo: [3, 4],
    contexto: 'Un oftalmólogo quiere iniciar interferón en un paciente que vive en una zona rural sin refrigeración confiable. Te pregunta qué alternativas describe la literatura.',
    pregunta: '¿Qué respuesta es la más precisa?',
    opciones: [
      { texto: 'Que el colirio se puede guardar a temperatura ambiente si se usa rápido.', correcta: false, retro: 'Las series mantuvieron la refrigeración durante todo el tratamiento.' },
      { texto: 'Que se describe la vía perilesional para quienes no pueden mantener el frío.', correcta: true, retro: 'Correcto. Una serie india la reservó para esos pacientes [3,7].' },
      { texto: 'Que conviene duplicar la concentración para compensar las pérdidas.', correcta: false, retro: 'No hay evidencia que respalde ese ajuste.' },
    ],
  },
  errores: [
    { error: 'Citar solo la fase de tratamiento y omitir la consolidación.', correccion: 'Las fuentes describen de uno a tres meses adicionales tras la resolución [3,9].' },
    { error: 'Proponer tres millones por mililitro como esquema mejor.', correccion: 'No se hallaron diferencias frente a un millón, que produce menos efectos adversos [3,4].' },
    { error: 'Presentar al interferón como el tratamiento tópico más rápido.', correccion: 'En el ensayo aleatorizado tardó 143,5 días frente a 59,1 de la mitomicina C [1].' },
    { error: 'Comparar porcentajes de resolución entre series distintas.', correccion: 'Tienen diseños, poblaciones y criterios diferentes [5,6].' },
    { error: 'Omitir que las alteraciones inmunes reducen la respuesta.', correccion: 'El cociente de riesgos fue de 0,37 en la serie más grande [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es el esquema tópico más descrito?', respuesta: 'Un millón de unidades por mililitro, una gota cuatro veces al día, sin pausas.' },
    { objetivo: 1, pregunta: '¿Qué mostró la comparación entre un millón y tres millones?', respuesta: 'Respuesta equivalente, con menos efectos adversos en la concentración menor.' },
    { objetivo: 2, pregunta: '¿Cuánto tardó la resolución en la serie más grande?', respuesta: 'Una media de 4,2 meses, con un rango de medio mes a más de doce.' },
    { objetivo: 2, pregunta: '¿Qué se hace después de la resolución clínica?', respuesta: 'Se continúa el tratamiento de uno a tres meses como consolidación.' },
    { objetivo: 3, pregunta: '¿Qué variantes del esquema describe la literatura?', respuesta: 'Concentraciones mayores, inyecciones perilesionales y combinación con 5-fluorouracilo.' },
    { objetivo: 3, pregunta: '¿Para quién se reservó la vía perilesional en una serie india?', respuesta: 'Para pacientes que no podían mantener la cadena de frío en casa.' },
    { objetivo: 4, pregunta: '¿Qué cuatro factores condicionan el cumplimiento?', respuesta: 'El costo, la refrigeración, la disponibilidad del medicamento y la constancia del paciente.' },
  ],
  resumen: [
    'El esquema estándar es un millón de unidades por mililitro, cuatro veces al día y sin pausas [2].',
    'La resolución toma meses: la media fue de 4,2 en la serie más grande [5].',
    'El tratamiento continúa de uno a tres meses después de la resolución [3,9].',
    'En el ensayo aleatorizado el interferón fue más lento que la mitomicina C [1].',
    'El costo, el frío, la disponibilidad y la constancia deciden si el esquema se cumple [5,11].',
  ],
  referencias: [ALVARADO, BANSAL, YEOH, CORGIOLU, SRIPAWADKUL, GHAFFARI, MEEL, SHIELDS, GENG, BAKAL, CIONE],
  keywords: ['interferón alfa-2b', 'esquema de tratamiento', 'neoplasia escamosa de la superficie ocular', 'colirio', 'resolución clínica', 'adherencia'],
};
