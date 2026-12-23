/**
 * Unidad 3, clase 3. Visual aids y materiales: cómo apoyan sin reemplazar la
 * conversación.
 *
 * Fuentes leídas en esta tarea: Brick y otros, 2020, ensayo aleatorizado de
 * cajas de datos frente a texto, con su figura 1; Garcia-Retamero y otros,
 * 2012, revisión sobre ayudas visuales y omisión del denominador; Iordatii y
 * otros, 2015, presentación objetiva de medicamentos nuevos, con su figura 2;
 * Vilhelmsson y otros, 2016, fallos del Reino Unido por promoción fuera de
 * indicación; Anthierens y otros, 2017, y Langaas y otros, 2024, materiales de
 * dos programas de visita académica; Resolución 1896 de 2023, artículo 3.
 *
 * Molina y el pediatra son personajes ficticios.
 */
import { BRICK, GARCIA, VILHELMSSON, ANTHIERENS, LANGAAS, IORDATII, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Visual aids y materiales: cómo apoyan sin reemplazar la conversación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 3 del Curso de Visita Médica y Comunicación Basada en Evidencia. Las ayudas visuales, o visual aids, son los folletos, tablas y pantallas que acompañan la visita. En esta clase vas a ver qué formatos ayudan a entender, cuáles confunden y cómo usar uno sin leerlo ni exagerarlo.',
  },
  objetivo: 'Al terminar vas a poder usar un material de apoyo para aclarar una idea sin leerlo ni exagerarlo.',
  gancho: {
    titulo: 'Veinte diapositivas para ocho minutos',
    texto: 'Molina es visitadora médica en Valledupar. El laboratorio le entregó una tableta con veinte diapositivas sobre un antibiótico. Su próxima visita es con un pediatra que le da ocho minutos. Si las muestra todas, no habrá conversación. Si no muestra ninguna, el pediatra no verá los datos.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/caja-de-datos-de-beneficios-y-danos.webp', ancho: 731, alto: 916,
      credito: { fuente: 'Brick C, McDowell M, Freeman ALJ. R Soc Open Sci. 2020;7(3):190876, figura 1', url: 'https://doi.org/10.1098/rsos.190876', licencia: 'CC BY 4.0' },
      alt: 'Dos tablas en inglés llamadas cajas de datos: una compara antibiótico y placebo en niños con otitis media aguda; la otra, vacuna contra la influenza y placebo en adultos mayores.',
      pie: 'Cada caja de datos, fact box, pone los beneficios, benefits, y los daños, harms, en la misma escala: de cada 100 niños o de cada 1000 adultos. Arriba, con antibiótico, menos niños tuvieron dolor entre el cuarto y el séptimo día, 9 frente a 11, pero más tuvieron efectos adversos, 26 frente a 19 [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/presentacion-objetiva-de-un-medicamento-nuevo.webp', ancho: 567, alto: 552,
      credito: { fuente: 'Iordatii M, Venot A, Duclos C. BMC Med Inform Decis Mak. 2015;15:42, figura 2', url: 'https://doi.org/10.1186/s12911-015-0158-2', licencia: 'CC BY 2.0' },
      alt: 'Pantalla en inglés de un prototipo que resume un medicamento nuevo para médicos, con botones sobre qué es nuevo, qué otras opciones hay y su impacto en eficacia, seguridad y facilidad de uso.',
      pie: 'Los botones preguntan qué es nuevo, what is new; qué otras opciones hay, other options; y cuál es su impacto en eficacia, seguridad y facilidad de uso. Abajo aparece el comparador y la mejora del beneficio frente a lo existente, que la agencia calificó como nivel V, sin mejora [6].',
    },
  ],
  activacion: [
    { pregunta: 'Si tuvieras que explicar en un minuto cuántos pacientes se benefician y cuántos sufren un efecto adverso, ¿usarías texto o una tabla?', respuesta: 'En un ensayo con 2305 personas, las cajas de datos, que son tablas breves, se entendieron mejor que el mismo contenido en texto.' },
  ],
  objetivos: [
    'Explicar para qué sirve un material de apoyo en la visita y qué no debe reemplazar.',
    'Usar una caja de datos o una matriz de iconos para mostrar beneficios y daños en la misma escala.',
    'Reconocer cuándo un material exagera o se sale de lo aprobado.',
    'Planear el uso de un material en una visita corta sin leerlo.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Caja de datos', definicion: 'Tabla breve que compara beneficios y daños de dos opciones en la misma escala, pensada para leerse rápido [1].' },
    { icono: 'Users', termino: 'Matriz de iconos', definicion: 'Gráfico de figuras que representan a todas las personas en riesgo y marcan a las afectadas, para que se vea el denominador [2].' },
    { icono: 'AlertTriangle', termino: 'Omisión del denominador', definicion: 'Tendencia a fijarse en cuántos pacientes tuvieron un evento sin mirar de cuántos en total [2].' },
    { icono: 'FileCheck', termino: 'Material que se deja', definicion: 'Material impreso que el visitador deja al final de la visita como recordatorio [3].' },
  ],
  mapa: {
    centro: 'Material de apoyo',
    ramas: [
      { titulo: 'Para qué sirve', icono: 'Lightbulb', nodos: ['Resumir', 'Mostrar un dato', 'Recordar'] },
      { titulo: 'Formatos', icono: 'BarChart3', nodos: ['Caja de datos', 'Matriz de iconos', 'Folleto resumen'] },
      { titulo: 'Riesgos', icono: 'AlertTriangle', nodos: ['Fuera de indicación', 'Solo beneficios', 'Leer en voz alta'] },
      { titulo: 'Uso', icono: 'Hand', nodos: ['Una figura por mensaje', 'Señalar y preguntar', 'Dejar y explicar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué sirve un material de apoyo',
      parrafos: [
        'En la visita académica de Bélgica, los mensajes clave se convirtieron en una presentación y un folleto [4]. El folleto cumplía tres funciones: resumen, ayuda visual durante la visita y recordatorio para el médico [4].',
        'Ese resumen se explicaba en la visita y se dejaba como recordatorio [4]. No se entregaba en lugar de la conversación.',
        'En Noruega, el mismo contenido se preparó en dos formatos. Para la visita individual, un folleto de cuatro páginas; para la reunión en grupo, una presentación estándar [5]. El material cambia según el formato, pero los mensajes son los mismos. Con los dos, el uso de metformina subió de forma parecida al año, sin diferencia significativa entre ellos [5].',
        'La idea de fondo es simple. El material apoya una conversación que ya tiene objetivo y mensajes. Si no hay mensajes claros, ninguna diapositiva los reemplaza.',
      ],
    },
    {
      titulo: 'La caja de datos: beneficios y daños en una tabla',
      parrafos: [
        'Una caja de datos es una tabla breve que compara los resultados esperados de dos opciones [1]. Está pensada para leerse rápido y entenderse incluso con poca habilidad numérica [1].',
        'Un ensayo aleatorizado la puso a prueba con 2305 residentes del Reino Unido, ponderados para parecerse a la población según el censo [1]. La mitad recibió la caja de datos y la otra mitad el mismo contenido en texto [1]. Se probaron dos temas: un tratamiento, los antibióticos para la otitis en niños, y una medida preventiva, la vacuna contra la influenza en adultos mayores [1].',
        'Las cajas de datos produjeron mejor comprensión de beneficios y daños, y un recuerdo algo mayor seis semanas después [1]. El efecto se mantuvo en los dos temas y en todos los niveles de habilidad numérica y de educación [1]. Además, las cajas resultaron más atractivas que el texto [1]. Los autores explican que en una tabla la información es más fácil de ubicar y de extraer [1].',
        'Un hallazgo importa para la visita. No hubo diferencias en las decisiones de tratamiento, en la sensación de estar informado ni en la confianza [1]. Un buen formato ayuda a entender; no empuja hacia una decisión.',
        'La figura de portada muestra por qué funciona. Pone beneficios y daños en filas separadas y en la misma escala. Con la vacuna, de cada 1000 adultos mayores, 31 tuvieron influenza confirmada frente a 85 sin vacuna; pero 130 tuvieron dolor en el brazo frente a 37 [1].',
      ],
    },
    {
      titulo: 'Ver el denominador',
      parrafos: [
        'Mucha gente comete un error al leer proporciones. Se fija en cuántos pacientes murieron y no mira de cuántos en total. Se llama omisión del denominador [2].',
        'Una revisión de estudios encontró que este error es más común en personas con poca habilidad numérica [2]. También en quienes reciben la información en un idioma que no dominan [2]. La revisión incluyó muestras nacionales de Estados Unidos y Alemania, inmigrantes polacos en el Reino Unido y estudiantes universitarios en España [2].',
        'La matriz de iconos ayuda. Agregar figuras que representan a todos los pacientes, con los afectados marcados, mejora la estimación de la reducción del riesgo [2]. En uno de esos estudios, las matrices tenían 100 u 800 círculos, y los pacientes fallecidos aparecían como círculos negros al final [2]. Funciona porque muestra a la vez a los afectados y a todos los que estaban en riesgo [2].',
        'Pero no sirve igual para todos. Las personas con poca habilidad para leer gráficos se benefician menos y pueden necesitar analogías o una explicación adicional [2]. Por eso el material se señala y se explica; no se deja solo.',
      ],
    },
    {
      titulo: 'Información objetiva sobre un medicamento nuevo',
      parrafos: [
        'Los médicos reciben la mayor parte de la información sobre medicamentos nuevos de los representantes de la industria [6]. Según los autores, esa información influye mucho en lo que prescriben los médicos generales [6]. La ficha técnica y los informes de las agencias son más completos, pero largos y difíciles de leer [6].',
        'Un grupo de investigadores diseñó un prototipo para resumir esa información oficial de forma objetiva [6]. La pantalla responde preguntas concretas: qué es nuevo, qué otras opciones hay para la misma indicación y cuál es el impacto en eficacia, seguridad y facilidad de uso [6]. Solo usa textos de las agencias de medicamentos publicados al salir el producto al mercado [6]. Quien consulta puede elegir tres niveles de detalle, del más sintético al más detallado [6].',
        'Unas tablas comparan el medicamento nuevo con los existentes para la misma indicación [6]. Diez médicos lo evaluaron y le dieron una puntuación media de usabilidad de 82, que corresponde a una interfaz buena [6]. Les pareció fácil de entender y no sugirieron agregar otra información importante [6].',
        'La segunda figura muestra un detalle valioso. El resumen incluye el comparador y la calificación de la agencia, aunque diga que no hubo mejora [6]. Un material honesto muestra también lo que el producto no aporta.',
      ],
    },
    {
      titulo: 'Cuando el material exagera',
      parrafos: [
        'En el Reino Unido, el organismo de autorregulación de la industria emitió 74 fallos por promoción fuera de indicación entre 2003 y 2012 [3]. Involucraron a 43 empresas y 65 medicamentos [3]. Diecinueve empresas fueron sancionadas más de una vez, y diez, tres veces o más [3].',
        'Casi todos, 72 de 74, buscaban influir en quienes prescriben, y en 70 de esos 72 se usó material impreso [3]. La mitad buscaba ampliar el uso a indicaciones no aprobadas, el 39 % a enfermedades distintas de las aprobadas y el 38 % a esquemas de dosis no aprobados [3]. En cambio, solo el 4 % describía prácticas dirigidas a pacientes [3].',
        'Un caso muestra el riesgo de una frase. El material de un opioide de liberación prolongada prometía una dosis sencilla y una dosis inicial para pacientes con daño renal o hepático [3]. Pero el producto estaba contraindicado en daño hepático moderado a grave y en daño renal grave [3].',
        'Llama la atención quién denunciaba. La mayoría de las quejas vino de empresas competidoras, el 57 %, y solo el 22 % de quienes prescriben [3]. Las sanciones fueron bajas: en diez años, las empresas pagaron en conjunto unas 260.000 libras en cargos administrativos [3].',
        'En Colombia, la regla es clara. La promoción debe ser precisa, equilibrada, honesta, objetiva, completa y entendible [7]. Y debe corresponder con lo aprobado en el registro sanitario y su inserto [7]. Si compara con la competencia, debe sujetarse a la verdad frente a productos de características semejantes [7].',
      ],
    },
    {
      titulo: 'Mostrar sin leer',
      parrafos: [
        'Leer las diapositivas en voz alta convierte la visita en un monólogo. El material funciona mejor cuando apoya un mensaje que ya se dijo.',
        'Molina decide usar una sola figura por mensaje. Elige una caja de datos con beneficios y daños del antibiótico en la misma escala. La muestra, señala la fila que importa y pregunta qué le llama la atención al pediatra. Si él prefiere los números, ella los dice; si prefiere el gráfico, lo señala y lo explica.',
        'Al final deja el resumen impreso y lo explica en una frase, como en la visita académica belga [4]. Las otras diecinueve diapositivas quedan para cuando el pediatra pida más.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Qué formato usar y para qué',
      alt: 'Tabla con tres formatos de material de apoyo, para qué sirve cada uno y su principal precaución.',
      columnas: ['Formato', 'Para qué sirve', 'Precaución'],
      filas: [
        ['Caja de datos', 'Comparar beneficios y daños en la misma escala', 'Incluir los daños, no solo los beneficios'],
        ['Matriz de iconos', 'Ver cuántos se afectan de cuántos en total', 'Explicarla a quien lee poco los gráficos'],
        ['Folleto resumen', 'Recordar los mensajes después de la visita', 'Explicarlo antes de dejarlo'],
      ],
      fuente: 'Elaborada con base en Brick y otros, 2020 [1], Garcia-Retamero y otros, 2012 [2], y Anthierens y otros, 2017 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Vacuna contra la influenza en adultos mayores: beneficio y daño',
      alt: 'Barras con eventos por cada 1000 adultos mayores en un año: influenza confirmada 85 con placebo y 31 con vacuna; dolor en el brazo 37 con placebo y 130 con vacuna.',
      eje: 'Personas por cada 1000',
      barras: [
        { etiqueta: 'Influenza, placebo', valor: 85, rotulo: '85', tono: 'normal' },
        { etiqueta: 'Influenza, vacuna', valor: 31, rotulo: '31', tono: 'normal' },
        { etiqueta: 'Dolor en el brazo, placebo', valor: 37, rotulo: '37', tono: 'alerta' },
        { etiqueta: 'Dolor en el brazo, vacuna', valor: 130, rotulo: '130', tono: 'alerta' },
      ],
      nota: 'Cifras de la caja de datos usada en el ensayo; adultos de 60 años o más seguidos durante un año.',
      fuente: 'Brick y otros, 2020 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Este material está listo para la visita?',
      alt: 'Flujo de dos preguntas para revisar si un material de apoyo coincide con lo aprobado y muestra beneficios y daños.',
      preguntas: [
        {
          pregunta: '¿Coincide con lo aprobado en el registro sanitario y el inserto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'No se usa [7].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Muestra beneficios y daños en la misma escala?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Úsalo para apoyar un mensaje, no para leerlo.', tono: 'bien' },
            { cuando: 'No', hacer: 'Complétalo o elige otro formato, como una caja de datos [1].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'info',
      titulo: 'Una figura por mensaje',
      texto: 'El material apoya un mensaje que ya dijiste. Muestra una figura, señala lo que importa, pregunta y escucha. Lo demás queda para cuando el profesional lo pida.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En la visita académica belga, ¿cómo se usó el folleto resumen?',
      opciones: [
        { texto: 'Se dejaba en el consultorio en lugar de hacer la visita.', correcta: false, retro: 'El folleto no reemplazaba la conversación.' },
        { texto: 'Se explicaba durante la visita y se dejaba como recordatorio.', correcta: true, retro: 'Correcto [4].' },
        { texto: 'Se leía completo en voz alta antes de empezar la visita.', correcta: false, retro: 'Servía como resumen y ayuda visual, no como guion.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué mejoró con las cajas de datos frente al mismo contenido en texto?',
      opciones: [
        { texto: 'La comprensión de los beneficios y los daños del tratamiento.', correcta: true, retro: 'Exacto, sin cambiar las decisiones ni la confianza [1].' },
        { texto: 'La proporción de personas que decidió usar el tratamiento.', correcta: false, retro: 'No hubo diferencias en las decisiones.' },
        { texto: 'La confianza de las personas en quien daba la información.', correcta: false, retro: 'No hubo diferencias en la confianza.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En los fallos británicos por promoción fuera de indicación, ¿qué medio aparecía en casi todos los casos?',
      opciones: [
        { texto: 'Las redes sociales y los sitios web de las empresas.', correcta: false, retro: 'Casi no aparecieron prácticas dirigidas al público.' },
        { texto: 'El material impreso dirigido a quienes prescriben.', correcta: true, retro: 'Correcto: en 70 de los 72 casos dirigidos a prescriptores [3].' },
        { texto: 'Las llamadas telefónicas de los representantes.', correcta: false, retro: 'El medio predominante fue el material impreso.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Arma una caja de datos', texto: 'Revisa el caso clínico de faringoamigdalitis y piensa qué filas de beneficios y daños pondrías en una caja de datos sobre el antibiótico.', boton: 'Ver el caso', ruta: '/casos-clinicos/faringoamigdalitis' },
    { titulo: 'Repasa los antibióticos', texto: 'Para mostrar bien un beneficio y un daño, hay que conocer el medicamento. El examen de antibióticos te ayuda a repasarlo.', boton: 'Ir al examen', ruta: '/examenes/examen-de-antibioticos' },
  ],
  ejemploResuelto: {
    titulo: 'Molina prepara sus ocho minutos',
    enunciado: 'Molina tiene veinte diapositivas sobre un antibiótico y ocho minutos con un pediatra.',
    pasos: [
      { titulo: 'Revisar', accion: 'Comprueba que cada diapositiva coincida con el registro sanitario y el inserto.', porque: 'La promoción debe corresponder con lo aprobado [7].' },
      { titulo: 'Elegir', accion: 'Escoge una caja de datos con beneficios y daños en la misma escala.', porque: 'Las cajas de datos mejoraron la comprensión frente al texto [1].' },
      { titulo: 'Mostrar', accion: 'Señala la fila de efectos adversos y pregunta qué ve el pediatra en su consulta.', porque: 'El material apoya la conversación; no la reemplaza [4].' },
      { titulo: 'Dejar', accion: 'Deja el resumen impreso y lo explica en una frase.', porque: 'Así se usó el folleto en la visita académica belga [4].' },
    ],
    conclusion: 'Molina usó una figura, conversó siete minutos y dejó un resumen que el pediatra puede consultar después.',
  },
  practica: {
    titulo: 'El folleto nuevo',
    objetivo: [2, 3, 4],
    enunciado: 'El laboratorio le entrega a Molina un folleto que dice «reduce el riesgo a la mitad», sin cifras absolutas ni efectos adversos, y menciona un uso que no está en el inserto.',
    preguntas: [
      '¿Qué problema tiene el uso no aprobado?',
      '¿Qué le falta al folleto para mostrar bien el beneficio?',
      '¿Cómo lo usaría en una visita corta?',
    ],
    pistas: [
      'Recuerda qué exige la Resolución 1896 de 2023.',
      'Piensa en la misma escala para beneficios y daños.',
      'Una figura por mensaje.',
    ],
    solucion: [
      'La promoción debe corresponder con lo aprobado en el registro sanitario y el inserto; ese uso no puede promoverse [7].',
      'Las cifras absolutas de beneficio y de daño en la misma escala, como en una caja de datos [1].',
      'No lo usaría hasta corregirlo; luego mostraría una sola figura, la explicaría y preguntaría.',
    ],
  },
  caso: {
    titulo: 'El gráfico que nadie entendió',
    objetivo: [2],
    contexto: 'Molina muestra una matriz de iconos a una médica que dice que no le gustan los gráficos.',
    pregunta: '¿Qué hace Molina?',
    opciones: [
      { texto: 'Insiste con el gráfico, porque siempre mejora la comprensión.', correcta: false, retro: 'Quien lee poco los gráficos se beneficia menos de ellos.' },
      { texto: 'Explica el gráfico con palabras y una analogía sencilla.', correcta: true, retro: 'Correcto: algunas personas necesitan analogías o explicación adicional [2].' },
      { texto: 'Guarda el gráfico y da solo el porcentaje de reducción relativa.', correcta: false, retro: 'Sin el denominador, el riesgo se entiende peor.' },
    ],
  },
  errores: [
    { error: 'Leer el material en voz alta.', correccion: 'El material apoya un mensaje que ya se dijo [4].' },
    { error: 'Mostrar solo los beneficios.', correccion: 'Una caja de datos pone beneficios y daños en la misma escala [1].' },
    { error: 'Usar un material que promueve un uso no aprobado.', correccion: 'La promoción debe corresponder con el registro sanitario y el inserto [7].' },
    { error: 'Dar por hecho que todos leen bien los gráficos.', correccion: 'Quien lee poco los gráficos se beneficia menos y necesita explicación [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres funciones cumplía el folleto en la visita académica belga?', respuesta: 'Resumen, ayuda visual durante la visita y recordatorio después.' },
    { objetivo: 2, pregunta: '¿Qué error ayuda a evitar una matriz de iconos?', respuesta: 'La omisión del denominador: mirar los afectados sin ver el total en riesgo.' },
    { objetivo: 3, pregunta: '¿Qué proporción de los fallos británicos buscaba ampliar el uso a indicaciones no aprobadas?', respuesta: 'La mitad.' },
    { objetivo: 4, pregunta: '¿Cuántas figuras conviene mostrar por cada mensaje en una visita corta?', respuesta: 'Una, señalando lo que importa y preguntando al profesional.' },
  ],
  resumen: [
    'El material de apoyo resume, muestra un dato y recuerda; no reemplaza la conversación [4].',
    'Las cajas de datos mejoraron la comprensión de beneficios y daños sin empujar decisiones [1].',
    'Las matrices de iconos ayudan a ver el denominador, pero deben explicarse [2].',
    'El material debe corresponder con lo aprobado; el impreso fue el medio de casi toda la promoción fuera de indicación sancionada [3,7].',
  ],
  referencias: [BRICK, GARCIA, VILHELMSSON, ANTHIERENS, LANGAAS, IORDATII, RES1896],
  keywords: ['visual aids', 'material de apoyo en la visita médica', 'cajas de datos', 'matriz de iconos', 'promoción fuera de indicación', 'visitador médico'],
};
