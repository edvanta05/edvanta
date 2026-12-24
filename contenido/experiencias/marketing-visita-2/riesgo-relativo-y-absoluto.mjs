/**
 * Unidad 2, clase 2. Riesgo relativo, riesgo absoluto y número necesario a
 * tratar.
 *
 * Fuentes leídas en esta tarea: Behrouzi y otros, 2022, metanálisis de seis
 * ensayos de vacunación contra la influenza y eventos cardiovasculares, con su
 * figura 2; Carling y otros, 2009 y 2010, dos ensayos sobre cómo el formato
 * del resultado cambia la decisión, con la figura 2 del segundo; Othman y
 * otros, 2010, sobre la presentación de riesgos en anuncios de revistas
 * médicas; la declaración CONSORT 2025; y la Resolución 1896 de 2023,
 * artículo 3, en la compilación del INVIMA.
 *
 * Peña y el internista son personajes ficticios.
 */
import { BEHROUZI, CONSORT, CARLING2009, CARLING2010, OTHMAN, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Riesgo relativo, riesgo absoluto y número necesario a tratar',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 2 del Curso de Visita Médica y Comunicación Basada en Evidencia. Un mismo resultado puede sonar enorme o modesto según cómo se cuente. En esta clase vas a calcular y explicar el riesgo relativo, el riesgo absoluto y el número necesario a tratar con datos reales.',
  },
  objetivo: 'Al terminar vas a poder calcular el riesgo relativo, la reducción absoluta del riesgo y el número necesario a tratar de un ensayo, y explicarlos a un médico sin exagerar el beneficio.',
  gancho: {
    titulo: '¿A cuántos tengo que vacunar?',
    texto: 'Peña es visitador en Bucaramanga. Presenta un estudio que dice que la vacuna contra la influenza se asocia con un 34 % menos de eventos cardiovasculares. El internista asiente y pregunta algo que Peña no esperaba: «¿A cuántos pacientes tengo que vacunar para evitar un evento?». La respuesta está en el mismo artículo, pero hay que saber sacarla.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/vacuna-de-influenza-y-eventos-cardiovasculares-por-subgrupo.webp', ancho: 1400, alto: 773,
      credito: { fuente: 'Behrouzi B, Bhatt DL, Cannon CP, et al. JAMA Netw Open. 2022;5(4):e228873, figura 2', url: 'https://doi.org/10.1001/jamanetworkopen.2022.8873', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque en inglés con ensayos de vacunación contra la influenza divididos en pacientes con síndrome coronario reciente y pacientes estables, con eventos, totales y razón de riesgo de cada ensayo.',
      pie: 'Esto es un gráfico de bosque, o forest plot. Cada fila es un ensayo: events son los eventos y total, los pacientes de cada grupo. Cada cuadro es una razón de riesgo, o risk ratio, y su línea es el intervalo de confianza. A la izquierda de la línea vertical favorece a la vacuna. Arriba están los pacientes con un síndrome coronario agudo reciente, ACS; abajo, los pacientes estables [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tres-formas-de-presentar-el-beneficio-de-un-antihipertensivo.webp', ancho: 633, alto: 620,
      credito: { fuente: 'Carling CLL, Kristoffersen DT, Oxman AD, et al. PLoS One. 2010;5(3):e9469, figura 2', url: 'https://doi.org/10.1371/journal.pone.0009469', licencia: 'CC BY 4.0' },
      alt: 'Texto en inglés con tres formas de presentar el beneficio de un antihipertensivo en 1000 personas: cuántas se libran de la enfermedad en 10 años, cuántas la tienen en 10 años y cuántas la tienen cada año.',
      pie: 'Son las tres versiones que vio cada grupo del ensayo. La primera, positive framing, cuenta cuántas de cada 1000 personas se libran de la enfermedad cardiovascular en 10 años: 930 sin tratamiento y 944 con él. La segunda, negative framing, cuenta cuántas la tienen: 70 y 56. La tercera lo cuenta por año. Es el mismo dato con tres caras [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si un fármaco reduce un riesgo en 50 %, ¿cuántos pacientes se benefician?', respuesta: 'Depende del riesgo inicial. Si el riesgo era de 2 en 100, pasa a 1 en 100: se beneficia 1 de cada 100 tratados.' },
  ],
  objetivos: [
    'Calcular el riesgo de cada grupo, el riesgo relativo y la reducción relativa del riesgo a partir de los eventos de un ensayo.',
    'Calcular la reducción absoluta del riesgo y el número necesario a tratar, con su horizonte de tiempo.',
    'Explicar por qué el mismo efecto relativo produce beneficios absolutos distintos según el riesgo basal.',
    'Presentar un resultado a un médico con medidas absolutas y relativas, sin exagerar el beneficio.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Riesgo', definicion: 'Proporción de personas de un grupo que presentan el evento en un periodo: eventos divididos entre el total del grupo [1].' },
    { icono: 'Scale', termino: 'Riesgo relativo', definicion: 'El riesgo del grupo tratado dividido entre el riesgo del grupo control; si es menor que 1, el tratamiento reduce el evento [1].' },
    { icono: 'Calculator', termino: 'Reducción absoluta del riesgo', definicion: 'La diferencia entre el riesgo del grupo control y el del grupo tratado, en puntos porcentuales [1].' },
    { icono: 'Users', termino: 'Número necesario a tratar', definicion: 'Cuántas personas hay que tratar durante un periodo para evitar un evento; es el inverso de la reducción absoluta [1].' },
  ],
  mapa: {
    centro: 'Medir un efecto',
    ramas: [
      { titulo: 'Relativo', icono: 'Scale', nodos: ['Riesgo relativo', 'Reducción relativa', 'Suena más grande'] },
      { titulo: 'Absoluto', icono: 'Calculator', nodos: ['Diferencia de riesgos', 'Puntos porcentuales', 'Depende del riesgo basal'] },
      { titulo: 'NNT', icono: 'Users', nodos: ['Inverso de la diferencia', 'Con horizonte de tiempo', 'Con intervalo'] },
      { titulo: 'Decisión', icono: 'Target', nodos: ['El formato cambia la elección', 'Anuncios solo relativos', 'Frecuencias naturales'] },
      { titulo: 'En la visita', icono: 'Lightbulb', nodos: ['Ambas medidas', 'Población y tiempo', 'Sin mal uso de estadísticas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un resultado, tres formas de contarlo',
      parrafos: [
        'El estudio de Peña es un metanálisis de seis ensayos que compararon la vacuna contra la influenza con placebo o control en 9001 adultos [1]. La edad media fue de 65,5 años y el 52,3 % tenía antecedentes cardíacos [1]. El seguimiento medio fue de 9 meses [1]. La mitad de los ensayos cumplía los criterios de alta calidad de Cochrane. Los demás eran de calidad incierta o baja [1].',
        'De 4510 vacunados, 162 tuvieron un evento cardiovascular mayor en el año de seguimiento, el 3,6 % [1]. De 4491 personas con placebo o control, lo tuvieron 242, el 5,4 % [1]. Con esos dos números se cuentan tres historias.',
        'La primera es relativa: el riesgo relativo fue 0,66, es decir, un 34 % menos de eventos [1]. La segunda es absoluta: la diferencia fue de 1,8 puntos porcentuales [1]. La tercera es el número necesario a tratar: hay que vacunar a 56 personas para evitar un evento en ese periodo [1].',
        'Las tres son correctas y salen de los mismos datos. Pero no suenan igual. «Un 34 % menos» impresiona más que «1,8 puntos menos». Esa diferencia es el centro de esta clase. Por eso la guía CONSORT pide presentar el efecto absoluto y el relativo en los resultados de sí o no [2].',
      ],
    },
    {
      titulo: 'Cómo se calcula cada medida',
      parrafos: [
        'El primer paso es el riesgo de cada grupo: eventos divididos entre el total. En el grupo vacunado, 162 entre 4510 da 3,6 %. En el grupo control, 242 entre 4491 da 5,4 % [1].',
        'El riesgo relativo divide el riesgo del grupo tratado entre el del control. La reducción relativa es 1 menos el riesgo relativo. El metanálisis estimó el riesgo relativo con un modelo que combina los ensayos, y obtuvo 0,66, con un intervalo de confianza del 95 % de 0,53 a 0,83 [1]. Por eso la reducción relativa es del 34 %.',
        'La reducción absoluta resta los riesgos: 5,4 menos 3,6 da 1,8 puntos, con un intervalo de 0,9 a 2,7 [1]. El número necesario a tratar es 100 dividido entre esa diferencia en puntos: 100 entre 1,8 da unos 56 [1]. Su intervalo fue de 38 a 107 [1].',
        'Dos detalles evitan errores frecuentes. El número necesario a tratar siempre va con su horizonte de tiempo: aquí, un año de seguimiento [1]. Y también tiene incertidumbre: con estos datos podría ser tan bajo como 38 o tan alto como 107. Decir «56» sin el periodo ni el intervalo es dar media información.',
      ],
    },
    {
      titulo: 'El riesgo basal lo cambia todo',
      parrafos: [
        'El efecto relativo no basta para saber cuánto gana un paciente. La ganancia absoluta depende de qué tan alto era su riesgo sin tratamiento. El mismo metanálisis lo muestra al separar a los pacientes en dos grupos [1].',
        'En pacientes con un síndrome coronario agudo reciente, el evento pasó del 11 % con placebo o control al 6,5 % con la vacuna [1]. El riesgo relativo fue 0,55, la reducción absoluta de 4,5 puntos y el número necesario a tratar de 23 [1].',
        'En pacientes estables, el evento fue del 1,7 % en ambos grupos y el riesgo relativo fue 1,00 [1]. Los autores encontraron que la diferencia entre los dos subgrupos fue estadísticamente significativa [1]. Como en todo análisis de subgrupos, conviene leerlo con la cautela que viste en la clase anterior.',
        'La lección es general. Un mismo porcentaje relativo se traduce en mucho beneficio cuando el riesgo basal es alto y en poco cuando es bajo. Por eso la pregunta del internista era la correcta: el número necesario a tratar le dice cuánto esfuerzo cuesta un beneficio en sus pacientes.',
      ],
    },
    {
      titulo: 'El formato cambia la decisión',
      parrafos: [
        'No es una discusión teórica. Un ensayo en internet asignó al azar a 2978 personas a ver el efecto de las estatinas en uno de seis formatos [3]. Con la reducción relativa, el 74 % decidió empezar a tomarlas [3]. Con los formatos absolutos, decidieron entre el 51 % y el 56 % [3].',
        'Los autores resumen revisiones sistemáticas previas: la reducción relativa hace percibir un efecto mayor y empuja más a aceptar el tratamiento que la reducción absoluta o el número necesario a tratar [3]. Curiosamente, los participantes prefirieron las frecuencias naturales, el 31 %, casi empatadas con la reducción relativa, el 30 % [3]. Y con ellas hubo más personas que calificaron bien su comprensión: el 86 % [3].',
        'Las frecuencias naturales son conteos sin convertir en porcentajes, como «de 1000 personas, 70 frente a 56» [3]. Otro ensayo del mismo grupo probó contar el beneficio de un antihipertensivo así, de forma positiva o negativa, en 1528 participantes [4].',
        'Con riesgos basales bajos, de 70 por 1000 en 10 años, ambas versiones llevaron a más personas a decidir tomar el medicamento que después de ver las tres presentaciones juntas [4]. Ver el dato completo, desde varios ángulos, cambió la decisión.',
      ],
    },
    {
      titulo: 'Lo que muestran los anuncios',
      parrafos: [
        'Un estudio comparó 85 anuncios de revistas médicas de cada uno de tres países, Australia, Malasia y Estados Unidos, publicados entre 2004 y 2006 [5]. Menos de un tercio de las afirmaciones eran inequívocas: el 30 % en Australia, el 17 % en Malasia y el 23 % en Estados Unidos [5]. Casi siempre se citaba un ensayo aleatorizado, una revisión sistemática o un metanálisis [5]. Pero en Estados Unidos el 17 % de las referencias eran datos de archivo, no publicados [5].',
        'Entre los anuncios que daban resultados numéricos de riesgo, el 86 % los presentaba solo como reducción relativa [5]. Los autores advierten que usar beneficios relativos en lugar de absolutos puede sobredimensionar el beneficio y dejar a los médicos expuestos a malinterpretarlo [5].',
        'En Colombia la regla es clara. La publicidad no puede hacer mal uso de las estadísticas para exagerar las afirmaciones sobre un producto [6]. Tampoco puede usar de forma incorrecta datos técnicos o citas de investigaciones científicas [6]. Y debe ser precisa, equilibrada, honesta, objetiva, completa y entendible [6].',
        'Dar solo la reducción relativa no es falso, pero sí incompleto. Y lo incompleto, cuando exagera la percepción del beneficio, choca con esos principios.',
      ],
    },
    {
      titulo: 'Cómo decirlo en la visita',
      parrafos: [
        'Una frase completa tiene cinco partes: la población, el tiempo, el riesgo sin tratamiento, el riesgo con tratamiento y el número necesario a tratar. Con el estudio de Peña quedaría así: en adultos de edad media 65 años seguidos un año, los eventos cardiovasculares mayores pasaron de 5,4 % a 3,6 % [1].',
        'Después viene el resto: hay que vacunar a unas 56 personas para evitar un evento, y a unas 23 si tuvieron un síndrome coronario reciente [1]. La reducción relativa puede ir al final, como dato complementario.',
        'Ese orden protege contra la exageración y responde lo que el médico quiere saber. También se ajusta a lo que pide CONSORT: efecto absoluto y relativo, con su precisión [2]. Y deja ver los límites del dato, que vienen de seis ensayos de calidad desigual [1].',
        'Por último, el beneficio nunca va solo. En la clase siguiente vas a ver cómo se habla de la seguridad con el mismo rigor con que se habla de la eficacia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las cuatro medidas con los datos del metanálisis',
      alt: 'Tabla con la fórmula y el resultado de cuatro medidas calculadas con los eventos del metanálisis de vacunación contra la influenza.',
      columnas: ['Medida', 'Cómo se calcula', 'Resultado'],
      filas: [
        ['Riesgo de cada grupo', 'Eventos divididos entre el total', '3,6 % vacunados; 5,4 % control'],
        ['Riesgo relativo', 'Riesgo tratado dividido entre riesgo control', '0,66; intervalo de 0,53 a 0,83'],
        ['Reducción absoluta', 'Riesgo control menos riesgo tratado', '1,8 puntos; intervalo de 0,9 a 2,7'],
        ['Número necesario a tratar', '100 dividido entre la reducción absoluta en puntos', '56 en un año; intervalo de 38 a 107'],
      ],
      fuente: 'Behrouzi y otros, 2022 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Mismo efecto relativo, distinto beneficio absoluto',
      alt: 'Tres barras con la reducción absoluta del riesgo en un año: 4,5 puntos en pacientes con síndrome coronario reciente, 1,8 en todos los pacientes y ninguna en pacientes estables.',
      eje: 'Reducción absoluta del riesgo en puntos porcentuales, un año',
      barras: [
        { etiqueta: 'Síndrome coronario reciente', valor: 4.5, rotulo: '4,5 puntos; NNT 23', tono: 'bien' },
        { etiqueta: 'Todos los pacientes', valor: 1.8, rotulo: '1,8 puntos; NNT 56', tono: 'normal' },
        { etiqueta: 'Pacientes estables', valor: 0, rotulo: 'Sin diferencia', tono: 'alerta' },
      ],
      nota: 'El efecto se expresa en puntos porcentuales de diferencia entre el grupo control y el vacunado.',
      fuente: 'Behrouzi y otros, 2022 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Personas que decidieron tomar estatinas según el formato',
      alt: 'Seis barras con el porcentaje que decidió empezar estatinas: 74 % con reducción relativa y entre 51 % y 55 % con los cinco formatos absolutos.',
      eje: 'Porcentaje que decidió empezar a tomar estatinas',
      barras: [
        { etiqueta: 'Reducción relativa', valor: 74, rotulo: '74 %', tono: 'alerta' },
        { etiqueta: 'Número necesario a tratar', valor: 55, rotulo: '55 %', tono: 'normal' },
        { etiqueta: 'Tabletas necesarias', valor: 55, rotulo: '55 %', tono: 'normal' },
        { etiqueta: 'Tasas de eventos', valor: 53, rotulo: '53 %', tono: 'normal' },
        { etiqueta: 'Frecuencias naturales', valor: 52, rotulo: '52 %', tono: 'normal' },
        { etiqueta: 'Reducción absoluta', valor: 51, rotulo: '51 %', tono: 'normal' },
      ],
      nota: 'Mismo efecto de las estatinas, contado de seis maneras a grupos asignados al azar.',
      fuente: 'Carling y otros, 2009, tabla 2 [3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'La fórmula del número necesario a tratar',
      texto: 'Divide 100 entre la reducción absoluta en puntos porcentuales. Si la diferencia es de 2 puntos, hay que tratar a 50 personas durante el periodo del estudio para evitar un evento.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Cómo presento este resultado?',
      alt: 'Flujo de tres preguntas para presentar un resultado: si tienes los riesgos de cada grupo, si conoces el horizonte de tiempo y si la población se parece a la del médico.',
      preguntas: [
        {
          pregunta: '¿Tienes el riesgo de cada grupo, no solo la reducción relativa?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Calcula la reducción absoluta y el número necesario a tratar.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Búscalo en los resultados antes de presentar la cifra [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Sabes en cuánto tiempo se midió el efecto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Dilo junto al número necesario a tratar.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'No des el número sin su horizonte de tiempo [1].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Los pacientes del médico tienen un riesgo basal parecido?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Presenta las medidas absolutas y la relativa.', tono: 'bien' },
            { cuando: 'No', hacer: 'Aclara que el beneficio absoluto será distinto [1].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En un ensayo, el evento pasa de 10 % a 6 % en dos años. ¿Cuál es el número necesario a tratar?',
      opciones: [
        { texto: '4 personas, porque la diferencia es de 4.', correcta: false, retro: 'Esa es la reducción absoluta en puntos, no el número.' },
        { texto: '25 personas durante dos años.', correcta: true, retro: 'Correcto. 100 dividido entre 4 puntos da 25, en el periodo del ensayo [1].' },
        { texto: '40 personas, porque la reducción es del 40 %.', correcta: false, retro: 'El 40 % es la reducción relativa; no sirve para el número.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un fármaco reduce un evento en 30 % relativo. ¿En quién evita más eventos?',
      opciones: [
        { texto: 'En quien tiene un riesgo basal bajo de presentarlo.', correcta: false, retro: 'Con riesgo bajo, el beneficio absoluto es pequeño.' },
        { texto: 'En quien tiene un riesgo basal alto de presentarlo.', correcta: true, retro: 'Exacto. El mismo efecto relativo da más beneficio absoluto con riesgo alto [1].' },
        { texto: 'En todos por igual, porque el porcentaje es el mismo.', correcta: false, retro: 'El porcentaje relativo es igual; el beneficio absoluto no.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué hace más completa la frase «reduce el riesgo en 34 %»?',
      opciones: [
        { texto: 'Repetirla en letra más grande en la diapositiva final.', correcta: false, retro: 'El tamaño no añade información.' },
        { texto: 'Añadir los riesgos, el tiempo y el número necesario a tratar.', correcta: true, retro: 'Correcto. Así el médico ve el beneficio absoluto [2].' },
        { texto: 'Cambiarla por «reduce mucho el riesgo cardiovascular» sin cifras.', correcta: false, retro: 'Una afirmación vaga es todavía menos útil.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Aplica el riesgo basal a un paciente', texto: 'Revisa el caso de hipertensión arterial y piensa qué riesgo basal tendría ese paciente. Así entrenas la traducción de un efecto relativo a un beneficio real.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Repasa la farmacología', texto: 'El examen de farmacología general te ayuda a afianzar los conceptos de eficacia que hay detrás de estas medidas.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Peña responde al internista',
    enunciado: 'Peña vuelve a la tabla del metanálisis para responder cuántos pacientes hay que vacunar.',
    pasos: [
      { titulo: 'Riesgos', accion: 'Calcula el riesgo de cada grupo: 162 entre 4510 y 242 entre 4491.', porque: 'Son 3,6 % y 5,4 % en un año [1].' },
      { titulo: 'Diferencia', accion: 'Resta los riesgos y obtiene 1,8 puntos porcentuales.', porque: 'Es la reducción absoluta del riesgo [1].' },
      { titulo: 'Número', accion: 'Divide 100 entre 1,8 y obtiene unas 56 personas en un año.', porque: 'Es el número necesario a tratar, con su intervalo de 38 a 107 [1].' },
      { titulo: 'Riesgo basal', accion: 'Añade que en pacientes con síndrome coronario reciente el número baja a 23.', porque: 'El riesgo basal más alto da más beneficio absoluto [1].' },
      { titulo: 'Frase final', accion: 'Presenta población, tiempo, riesgos, número y, al final, la reducción relativa.', porque: 'CONSORT pide efectos absolutos y relativos [2].' },
    ],
    conclusion: 'La respuesta de Peña no cambia los datos del estudio. Cambia cómo los ve el internista, y por eso es más útil.',
  },
  practica: {
    titulo: 'Dos estudios, una frase',
    objetivo: [1, 2, 3],
    enunciado: 'Dos estudios dicen que un fármaco reduce los eventos en 50 %. En el estudio A, el evento pasa de 20 % a 10 % en cinco años. En el estudio B, pasa de 2 % a 1 % en cinco años.',
    preguntas: [
      '¿Cuál es el riesgo relativo en cada estudio?',
      '¿Cuál es el número necesario a tratar en cada uno?',
      '¿Por qué la misma frase describe beneficios tan distintos?',
    ],
    pistas: [
      'Divide el riesgo tratado entre el riesgo control.',
      'Calcula la diferencia en puntos y divide 100 entre ella.',
      'Compara los riesgos basales de los dos estudios.',
    ],
    solucion: [
      'En ambos es 0,5, que corresponde a una reducción relativa del 50 % [1].',
      'En A, 100 entre 10 da 10 personas en cinco años; en B, 100 entre 1 da 100 personas [1].',
      'El riesgo basal de A es diez veces mayor; la reducción relativa oculta esa diferencia [3].',
    ],
  },
  caso: {
    titulo: 'El material del lanzamiento',
    objetivo: [4],
    contexto: 'El material de lanzamiento de un medicamento dice en grande «reduce el infarto en 40 %». En el ensayo, el infarto pasó de 2,5 % a 1,5 % en tres años.',
    pregunta: '¿Qué haces antes de usarlo en tus visitas?',
    opciones: [
      { texto: 'Lo uso tal cual, porque la cifra viene del ensayo.', correcta: false, retro: 'Es una cifra cierta, pero incompleta y puede exagerar el beneficio.' },
      { texto: 'Añado los riesgos, el tiempo y que hay que tratar a 100.', correcta: true, retro: 'Correcto. 1 punto de diferencia en tres años da un NNT de 100 [6].' },
      { texto: 'Cambio el 40 % por un 50 % para que destaque más.', correcta: false, retro: 'Eso sería falsear el dato, además de ilegal.' },
    ],
  },
  errores: [
    { error: 'Presentar solo la reducción relativa del riesgo.', correccion: 'Añade los riesgos de cada grupo y la reducción absoluta; CONSORT pide ambas medidas [2].' },
    { error: 'Dar el número necesario a tratar sin su periodo.', correccion: 'El número vale para el horizonte del estudio, como un año de seguimiento [1].' },
    { error: 'Confundir la reducción absoluta con el número necesario a tratar.', correccion: 'La reducción absoluta se mide en puntos; el número es 100 dividido entre esos puntos [1].' },
    { error: 'Suponer que el beneficio es igual en todos los pacientes.', correccion: 'Con el mismo efecto relativo, el beneficio absoluto crece con el riesgo basal [1].' },
    { error: 'Usar las estadísticas para hacer ver mayor el beneficio.', correccion: 'La norma prohíbe el mal uso de las estadísticas para exagerar afirmaciones [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se calcula el riesgo relativo?', respuesta: 'Dividiendo el riesgo del grupo tratado entre el riesgo del grupo control.' },
    { objetivo: 2, pregunta: '¿Cuál fue el número necesario a tratar del metanálisis de vacunación?', respuesta: 'Unas 56 personas en un año, con un intervalo de 38 a 107.' },
    { objetivo: 3, pregunta: '¿Qué pasó con el número necesario a tratar en pacientes con síndrome coronario reciente?', respuesta: 'Bajó a 23, porque su riesgo basal era más alto.' },
    { objetivo: 4, pregunta: '¿Qué porcentaje decidió tomar estatinas al ver la reducción relativa?', respuesta: 'El 74 %, frente a entre 51 % y 56 % con los formatos absolutos.' },
    { objetivo: 4, pregunta: '¿Cómo presentaban el riesgo la mayoría de anuncios con resultados numéricos?', respuesta: 'Solo como reducción relativa, en el 86 % de los casos.' },
  ],
  resumen: [
    'El riesgo relativo, la reducción absoluta y el número necesario a tratar salen de los mismos datos, pero no suenan igual [1].',
    'El número necesario a tratar es 100 dividido entre la reducción absoluta en puntos, y siempre va con su periodo e intervalo [1].',
    'La reducción relativa empuja más a aceptar un tratamiento, y los anuncios suelen usar solo esa medida [3,5].',
    'En la visita, presenta riesgos, tiempo y número necesario a tratar, sin mal uso de las estadísticas [2,6].',
  ],
  referencias: [BEHROUZI, CONSORT, CARLING2009, CARLING2010, OTHMAN, RES1896],
  keywords: ['riesgo relativo', 'reducción absoluta del riesgo', 'número necesario a tratar', 'riesgo basal', 'visita médica', 'comunicación de riesgos'],
};
