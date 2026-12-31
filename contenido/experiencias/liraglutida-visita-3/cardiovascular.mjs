/**
 * Unidad 3, clase 7. La evidencia cardiovascular de la liraglutida.
 *
 * Leídos completos: la ficha técnica europea de la liraglutida para diabetes
 * tipo 2, secciones 4.1, 4.4 y 5.1 con el estudio LEADER, y la de manejo del
 * peso, sección 5.1. En PMC: Giugliano y otros, 2021, con sus figuras 3 y 4 y
 * su tabla 1; Shaman y otros, 2022, con su figura 1. Resúmenes completos de
 * Sattar y otros, 2021, y de Badve y otros, 2025.
 *
 * Las diferencias absolutas y el número de pacientes que hay que tratar son
 * cuentas propias con los porcentajes de la figura 2 de la ficha: se dicen como
 * cálculo y redondeados. LEADER se hizo con hasta 1,8 mg en diabetes tipo 2: la
 * clase no lo extiende a la dosis de 3,0 mg para manejo del peso.
 *
 * La indicación colombiana sale del concepto del INVIMA de 2026: reducir el
 * riesgo de muerte cardiovascular, no el infarto ni el ataque cerebrovascular
 * no fatales.
 *
 * Camilo y los profesionales de esta clase son ficticios.
 */
import { GIUGLIANO, EMA_DIABETES, EMA_PESO, SATTAR, BADVE, SHAMAN, INVIMA_DIABETES_2026 } from './fuentes.mjs';
import { CARDIOVASCULAR } from './presentaciones.mjs';

export default {
  titulo: 'La evidencia cardiovascular de la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la séptima clase del Curso de liraglutida para visitadores médicos. Empieza la unidad de evidencia y seguridad. Hoy lees el estudio que cambió la conversación sobre la liraglutida: LEADER. Vas a aprender a decir sus resultados con números exactos, en relativo y en absoluto. Y vas a saber dónde termina lo que el estudio permite afirmar.',
  },
  objetivo: 'Al terminar vas a poder interpretar los resultados cardiovasculares de la liraglutida y explicar lo que permiten afirmar sobre la muerte cardiovascular, sin exagerarlos.',
  gancho: {
    titulo: 'La pregunta de la internista',
    texto: 'Camilo visita a una internista en Bucaramanga. Ella atiende a muchos pacientes con diabetes tipo 2 que ya tuvieron un infarto. Antes de que él termine de saludar, le hace una pregunta directa. ¿La liraglutida reduce los infartos, sí o no? Y agrega: si me dice que sí, le voy a pedir el dato. Camilo tiene el estudio en la cabeza. La respuesta correcta es más precisa que un sí, y hoy vas a ver por qué.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/mace-en-ocho-estudios-de-agonistas-de-glp-1.webp', ancho: 784, alto: 389,
      credito: { fuente: 'Giugliano D, Scappaticcio L, Longo M, et al. Cardiovasc Diabetol. 2021;20:189, figura 3', url: 'https://doi.org/10.1186/s12933-021-01366-8', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de bosque con ocho estudios. Cada uno tiene un cuadrado y una línea horizontal con su intervalo de confianza. LEADER, de liraglutida, marca 0,87, de 0,78 a 0,97. El rombo del total marca 0,86, de 0,79 a 0,94, a la izquierda de la línea vertical de 1.',
      pie: 'Cociente de riesgo de eventos cardiovasculares mayores en los ocho grandes estudios de agonistas del receptor de GLP-1 frente a placebo. LEADER, el de la liraglutida, marca 0,87; el conjunto, 0,86 [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/mace-con-y-sin-enfermedad-cardiovascular-previa.webp', ancho: 784, alto: 591,
      credito: { fuente: 'Giugliano D, Scappaticcio L, Longo M, et al. Cardiovasc Diabetol. 2021;20:189, figura 4', url: 'https://doi.org/10.1186/s12933-021-01366-8', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos gráficos de bosque, uno encima del otro. El de pacientes con enfermedad cardiovascular previa muestra LEADER en 0,83, de 0,74 a 0,93, y un total de 0,84. El de pacientes sin enfermedad previa muestra LEADER en 1,20, de 0,86 a 1,67, y un total de 0,94 que cruza la línea de 1.',
      pie: 'Eventos cardiovasculares mayores en seis estudios, separados según hubiera o no enfermedad cardiovascular previa. En LEADER, el cociente fue 0,83 con enfermedad previa y 1,20 sin ella [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/albuminuria-con-liraglutida-en-leader.webp', ancho: 800, alto: 464,
      credito: { fuente: 'Shaman AM, Bain SC, Bakris GL, et al. Circulation. 2022;145(8):575–85, figura 1', url: 'https://doi.org/10.1161/CIRCULATIONAHA.121.055459', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres gráficos de líneas del cociente albúmina-creatinina en orina a lo largo del tiempo: análisis combinado, SUSTAIN 6 y LEADER. En LEADER, la línea roja de liraglutida 1,8 mg queda por debajo de la gris de placebo durante 48 meses. La tabla inferior da para liraglutida un cociente de 0,77 a los dos años.',
      pie: 'Albuminuria con liraglutida, semaglutida y placebo en LEADER y SUSTAIN 6. A los dos años, la liraglutida la redujo un 23 % frente a placebo; la semaglutida de 1,0 mg la redujo más [6].',
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento reduce el riesgo relativo un 13 %, ¿significa que 13 de cada 100 pacientes evitan un evento?', respuesta: 'No. En LEADER, ese 13 % relativo equivale a 1,9 puntos porcentuales menos de eventos en el seguimiento: unos 19 eventos menos por cada 1000 pacientes tratados [2].' },
    { pregunta: '¿Crees que un estudio en diabetes tipo 2 con 1,8 mg sirve para hablar del producto de 3,0 mg para el peso?', respuesta: 'No. Es otra población y otra dosis. Para el manejo del peso solo hay un análisis exploratorio con pocos eventos [3].' },
  ],
  objetivos: [
    'Explicar para qué sirve un estudio de desenlaces cardiovasculares y cómo se diseñó LEADER.',
    'Interpretar los resultados de LEADER en riesgo relativo y absoluto, incluida la muerte cardiovascular.',
    'Identificar en qué pacientes se demostró el beneficio y qué añaden los metaanálisis de la clase.',
    'Distinguir lo que la evidencia permite afirmar en la visita de lo que no permite.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Estudio de desenlaces cardiovasculares', definicion: 'Ensayo grande contra placebo que mide muerte cardiovascular, infarto y ataque cerebrovascular, como piden las agencias reguladoras para los medicamentos de la diabetes [1].' },
    { icono: 'Target', termino: 'Evento cardiovascular mayor', definicion: 'Desenlace combinado de muerte cardiovascular, infarto no fatal o ataque cerebrovascular no fatal. Fue el desenlace principal de LEADER [2].' },
    { icono: 'Scale', termino: 'No inferioridad y superioridad', definicion: 'Primero se prueba que el medicamento no aumenta el riesgo; después, si lo reduce. LEADER cumplió las dos pruebas [2].' },
    { icono: 'Percent', termino: 'Cociente de riesgo', definicion: 'Compara la velocidad con que ocurren los eventos en dos grupos. Un cociente de 0,87 significa un 13 % menos de riesgo relativo [2].' },
    { icono: 'Calculator', termino: 'Diferencia absoluta', definicion: 'Resta entre los porcentajes de pacientes con eventos. En el desenlace principal de LEADER fue de 1,9 puntos porcentuales [2].' },
  ],
  mapa: {
    centro: 'Evidencia cardiovascular de la liraglutida',
    ramas: [
      { titulo: 'El estudio LEADER', icono: 'ClipboardList', nodos: ['9340 pacientes con diabetes tipo 2', 'Hasta 1,8 mg o placebo', 'De 3,5 a 5 años'] },
      { titulo: 'Resultados', icono: 'BarChart3', nodos: ['Eventos mayores: 0,87', 'Muerte cardiovascular: 0,78', 'Muerte por cualquier causa: 0,85'] },
      { titulo: 'Para quién', icono: 'Users', nodos: ['Enfermedad cardiovascular establecida', 'Sin enfermedad previa: no demostrado', 'Metaanálisis de la clase'] },
      { titulo: 'Riñón y otros', icono: 'Droplets', nodos: ['Menos albuminuria', 'Retinopatía sin diferencia', 'Más 2 a 3 latidos por minuto'] },
      { titulo: 'Límites del mensaje', icono: 'ShieldCheck', nodos: ['No es el producto para el peso', 'Infarto y ataque cerebrovascular solos: no demostrado', 'Manda el registro sanitario'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué se hacen estudios de desenlaces cardiovasculares',
      parrafos: [
        'Bajar la glucosa no garantiza que el paciente viva más ni que tenga menos infartos. Por eso las agencias reguladoras piden estudios de seguridad cardiovascular para los medicamentos de la diabetes. Su desenlace principal combina muerte cardiovascular, infarto no fatal y ataque cerebrovascular no fatal [1].',
        'Ocho de esos estudios evaluaron agonistas del receptor de GLP-1 frente a placebo. Sumaron 60 080 adultos con diabetes tipo 2 y se publicaron entre 2015 y 2021. Todos fueron doble ciego y su duración media fue de 1,3 a 5,4 años [1]. El de la liraglutida se llama LEADER.',
        'Estos estudios siguen una lógica en dos pasos. Primero deben mostrar no inferioridad: que el medicamento no aumenta el riesgo cardiovascular frente a placebo. Si lo logran, se prueba la superioridad: que lo reduce. LEADER cumplió las dos condiciones [2].',
        'Hay un detalle que el visitador debe entender bien. Todos los pacientes recibían su tratamiento habitual para la glucosa y los factores de riesgo. La liraglutida o el placebo se sumaban a ese cuidado estándar [2]. Por eso el resultado mide lo que añade la liraglutida, no lo que logra sola.',
      ],
    },
    {
      titulo: 'LEADER: quiénes entraron y cómo se hizo',
      parrafos: [
        'LEADER asignó al azar a 9340 personas con diabetes tipo 2: 4668 a liraglutida y 4672 a placebo. La observación duró como mínimo 3,5 años y como máximo 5. Se conoció el desenlace o el estado vital al final en más del 99 % de cada grupo [2].',
        'Los participantes eran de alto riesgo. La edad media era de 64 años, el índice de masa corporal medio de 32,5 y la diabetes llevaba 12,8 años en promedio [2]. El 72,4 % ya tenía enfermedad cardiovascular establecida, y el seguimiento fue de unos 3,8 años [1].',
        'La ficha de manejo del peso describe la misma población. Dice que la gran mayoría tenía enfermedad cardiovascular establecida y que la dosis fue de hasta 1,8 mg al día [3]. Esa dosis es la del esquema de diabetes, no la de 3,0 mg.',
        'También entraron grupos que suelen quedar fuera de los ensayos. Hubo 4329 personas de 65 años o más y 836 de 75 años o más. Hubo 1934 con insuficiencia renal moderada y 224 con insuficiencia renal grave [2]. Esa amplitud le da peso al estudio en la consulta real de un internista.',
      ],
    },
    {
      titulo: 'Los resultados, en relativo y en absoluto',
      parrafos: [
        'El desenlace principal ocurrió en el 13,0 % del grupo con liraglutida y en el 14,9 % del grupo con placebo. El cociente de riesgo fue de 0,87, con un intervalo de confianza de 0,78 a 0,97. Es un 13 % menos de riesgo relativo [2]. Visto por tiempo, fueron 3,41 frente a 3,90 eventos por cada 100 pacientes al año [3].',
        'La muerte cardiovascular bajó de 6,0 % a 4,7 %, con un cociente de 0,78. La muerte por cualquier causa bajó de 9,6 % a 8,2 %, con un cociente de 0,85. Los dos intervalos de confianza quedaron por debajo de 1 [2].',
        'Ahora lo que no alcanzó diferencia por sí solo. El infarto no fatal tuvo un cociente de 0,88, con un intervalo de 0,75 a 1,03. El ataque cerebrovascular no fatal, de 0,89, con un intervalo de 0,72 a 1,11. La hospitalización por insuficiencia cardíaca, de 0,87, con un intervalo de 0,73 a 1,05 [2]. Ninguno es significativo por separado.',
        'Pasa todo a números absolutos y la conversación cambia. Con los porcentajes de la ficha, la diferencia en el desenlace principal es de 1,9 puntos. En muerte cardiovascular es de 1,3 puntos y en muerte por cualquier causa, de 1,4 [2]. Dicho de otro modo: hay que tratar unas 53 personas durante el seguimiento para evitar un evento mayor.',
        'Ese cálculo no le resta valor al estudio. Le da al médico un dato que puede comparar con otros tratamientos y con la realidad de su paciente. Un visitador que habla en absoluto gana credibilidad, porque no infla el beneficio.',
      ],
    },
    {
      titulo: 'Para quién quedó demostrado el beneficio',
      parrafos: [
        'Seis de los ocho estudios separaron a los pacientes según tuvieran o no enfermedad cardiovascular previa. Con enfermedad previa, el riesgo bajó un 16 %. Sin ella, bajó un 6 %, y ese resultado no fue significativo [1].',
        'En LEADER, el cociente fue de 0,83 con enfermedad previa, con un intervalo de 0,74 a 0,93. En quienes solo tenían factores de riesgo fue de 1,20, con un intervalo de 0,86 a 1,67 [1]. Los autores advierten que la diferencia entre los dos grupos no fue significativa. Aun así, el beneficio solo quedó demostrado en quienes ya tenían la enfermedad.',
        'Los metaanálisis de la clase confirman la dirección del efecto. Uno de 2021 sumó ocho estudios. Los agonistas redujeron un 14 % los eventos mayores, un 12 % la muerte por cualquier causa y un 11 % la hospitalización por insuficiencia cardíaca [4].',
        'Otro de 2025 sumó 11 estudios con 85 373 participantes. En diabetes tipo 2, el cociente para eventos mayores fue de 0,87 y para la falla renal, de 0,84. No hubo más eventos adversos serios que con placebo, pero los abandonos por efectos adversos fueron un 51 % más frecuentes [5]. Recuerda que son datos de toda la clase, no de la liraglutida sola.',
      ],
    },
    {
      titulo: 'Riñón, retina, presión y frecuencia cardiaca',
      parrafos: [
        'LEADER también midió eventos microvasculares. El cociente para el primer evento fue de 0,84. Para el primer evento renal fue de 0,78 [2]. Para el primer evento de retinopatía fue de 1,15, con un intervalo de 0,87 a 1,52: no hubo diferencia demostrada [2].',
        'Un análisis posterior juntó LEADER con SUSTAIN 6, el estudio de la semaglutida. A los dos años, la albuminuria fue un 23 % menor con liraglutida que con placebo. La filtración glomerular estimada se perdió más despacio: 0,26 mililitros por minuto menos al año [6]. El mismo análisis mostró un efecto mayor con semaglutida de 1,0 mg [6]. Y por ser posterior, genera hipótesis más que certezas.',
        'En la glucosa, la hemoglobina glicosilada bajó 1,16 puntos con liraglutida y 0,77 con placebo a los 36 meses. En quienes no usaban insulina al inicio, la necesidad de añadirla se redujo un 48 % [2]. En los estudios de fase 3, la presión sistólica bajó de 2,3 a 6,7 milímetros de mercurio [2].',
        'La frecuencia cardiaca subió en promedio de 2 a 3 latidos por minuto. En LEADER, ese aumento no se tradujo en más eventos cardiovasculares a largo plazo [2]. Hay un límite que la ficha marca con claridad: no hay experiencia en insuficiencia cardíaca clase IV, y en esos pacientes no se recomienda [2].',
      ],
    },
    {
      titulo: 'Lo que puedes afirmar en la visita',
      parrafos: [
        'Puedes decir que, en adultos con diabetes tipo 2 y alto riesgo cardiovascular, la liraglutida redujo un 13 % los eventos cardiovasculares mayores. También que redujo la muerte cardiovascular y la muerte por cualquier causa [2]. Siempre con la población, la dosis de hasta 1,8 mg y el tiempo de seguimiento. La indicación en Colombia es más estrecha que el estudio. El INVIMA la aprobó para reducir el riesgo de muerte cardiovascular en esos pacientes, junto con otras medidas [7].',
        'No puedes decir que reduce los infartos ni los ataques cerebrovasculares no fatales. Por separado, ninguno fue significativo [2]. El INVIMA lo escribió en la misma indicación: esa eficacia no se ha demostrado [7]. Tampoco que el beneficio aplica igual a todo paciente con diabetes. En quienes no tenían enfermedad previa no se demostró [1].',
        'Y no puedes llevar LEADER al producto de 3,0 mg para manejo del peso. En los estudios de ese programa hubo 6 eventos mayores con liraglutida y 10 con placebo [3]. Son tan pocos eventos que el dato es exploratorio y no sostiene un mensaje de protección cardiovascular.',
        'Queda una regla para toda la unidad. Las fichas que cita esta clase son las europeas del producto de referencia. En Colombia, lo que se puede afirmar de cada producto depende de su registro sanitario. Vuelve a la internista de Bucaramanga: Camilo responde que en el infarto por sí solo la diferencia no fue significativa, pero en la muerte cardiovascular sí, y le muestra el número.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'LEADER, desenlace por desenlace',
      alt: 'Tabla con siete desenlaces de LEADER: porcentaje con liraglutida, porcentaje con placebo, cociente de riesgo con su intervalo y si la diferencia fue significativa.',
      columnas: ['Desenlace', 'Liraglutida', 'Placebo', 'Cociente de riesgo', '¿Significativo?'],
      filas: [
        ['Eventos cardiovasculares mayores', '13,0 %', '14,9 %', '0,87, de 0,78 a 0,97', 'Sí'],
        ['Muerte cardiovascular', '4,7 %', '6,0 %', '0,78, de 0,66 a 0,93', 'Sí'],
        ['Muerte por cualquier causa', '8,2 %', '9,6 %', '0,85, de 0,74 a 0,97', 'Sí'],
        ['Infarto no fatal', '6,0 %', '6,8 %', '0,88, de 0,75 a 1,03', 'No'],
        ['Ataque cerebrovascular no fatal', '3,4 %', '3,8 %', '0,89, de 0,72 a 1,11', 'No'],
        ['Hospitalización por insuficiencia cardíaca', '4,7 %', '5,3 %', '0,87, de 0,73 a 1,05', 'No'],
        ['Desenlace ampliado', '20,3 %', '22,7 %', '0,88, de 0,81 a 0,96', 'Sí'],
      ],
      fuente: 'Ficha técnica europea de la liraglutida para diabetes tipo 2, figura 2 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Eventos evitados por cada 1000 pacientes tratados',
      alt: 'Barras horizontales: eventos cardiovasculares mayores, 19; muerte por cualquier causa, 14; muerte cardiovascular, 13.',
      eje: 'Eventos menos por cada 1000 pacientes durante el seguimiento',
      barras: [
        { etiqueta: 'Eventos cardiovasculares mayores', valor: 19, rotulo: '19', tono: 'bien' },
        { etiqueta: 'Muerte por cualquier causa', valor: 14, rotulo: '14', tono: 'bien' },
        { etiqueta: 'Muerte cardiovascular', valor: 13, rotulo: '13', tono: 'bien' },
      ],
      nota: 'Cálculo propio: diferencia entre los porcentajes de la ficha multiplicada por 10. El seguimiento fue de 3,5 a 5 años. El infarto y el ataque cerebrovascular no fatales no están: su diferencia no fue significativa.',
      fuente: 'Ficha técnica europea de la liraglutida para diabetes tipo 2 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Lo que el estudio no mostró',
      texto: 'El infarto no fatal, el ataque cerebrovascular no fatal y la hospitalización por insuficiencia cardíaca no fueron significativos por separado. El beneficio está en el desenlace combinado y en la mortalidad [2].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Antes de decir una frase sobre el corazón',
      alt: 'Flujo de tres preguntas: si la frase habla de diabetes tipo 2 o del producto para el peso, si nombra un desenlace significativo y si da la población y el número absoluto.',
      preguntas: [
        {
          pregunta: '¿La frase habla de diabetes tipo 2 o del producto de 3,0 mg para el peso?',
          respuestas: [
            { cuando: 'Diabetes tipo 2', hacer: 'LEADER la sostiene, con hasta 1,8 mg [2].', tono: 'bien' },
            { cuando: 'Manejo del peso', hacer: 'No uses LEADER: el dato de ese programa es exploratorio [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Nombra un desenlace que fue significativo?',
          respuestas: [
            { cuando: 'Combinado o mortalidad', hacer: 'Puedes decirlo con su cociente de riesgo [2].', tono: 'bien' },
            { cuando: 'Infarto o ataque cerebrovascular solos', hacer: 'No fueron significativos y el INVIMA lo aclara en la indicación: no los afirmes [2,7].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Dice la población y el número absoluto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es un mensaje completo y verificable.', tono: 'bien' },
            { cuando: 'No', hacer: 'Agrega alto riesgo cardiovascular y la diferencia de 1,9 puntos [1,2].', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué dosis máxima de liraglutida recibieron los pacientes de LEADER?',
      opciones: [
        { texto: 'Hasta 3,0 mg al día.', correcta: false, retro: 'Esa es la dosis del manejo del peso. LEADER usó hasta 1,8 mg [3].' },
        { texto: 'Hasta 1,8 mg al día.', correcta: true, retro: 'Correcto. Es la dosis máxima del esquema de diabetes tipo 2 [3].' },
        { texto: 'Hasta 1,2 mg al día.', correcta: false, retro: 'No. La dosis llegaba hasta 1,8 mg al día [3].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En LEADER, ¿cuánto bajó la muerte cardiovascular en números absolutos?',
      opciones: [
        { texto: 'Un 22 %, de 6,0 a 4,7 de cada 100.', correcta: false, retro: 'El 22 % es la reducción relativa. La absoluta es de 1,3 puntos [2].' },
        { texto: 'De 6,0 % a 4,7 %: 1,3 puntos menos.', correcta: true, retro: 'Exacto. Son unas 13 muertes cardiovasculares menos por cada 1000 tratados en el seguimiento [2].' },
        { texto: 'De 14,9 % a 13,0 %: 1,9 puntos menos.', correcta: false, retro: 'Esos son los porcentajes del desenlace combinado, no de la muerte cardiovascular [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿En qué pacientes de LEADER quedó demostrado el beneficio cardiovascular?',
      opciones: [
        { texto: 'En quienes solo tenían factores de riesgo.', correcta: false, retro: 'En ese grupo el cociente fue de 1,20, con un intervalo amplio que cruza el 1 [1].' },
        { texto: 'En todos por igual, tuvieran o no enfermedad.', correcta: false, retro: 'El beneficio solo quedó demostrado con enfermedad cardiovascular previa [1].' },
        { texto: 'En quienes ya tenían enfermedad cardiovascular.', correcta: true, retro: 'Correcto. El cociente fue de 0,83, con un intervalo de 0,74 a 0,93 [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa la insuficiencia cardíaca', texto: 'Abre el caso clínico de insuficiencia cardíaca y fíjate en cómo se clasifica la gravedad: la ficha no recomienda la liraglutida en la clase IV.', boton: 'Ver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'Pon a prueba tu lectura', texto: 'Resuelve el examen de farmacología cardiovascular y repasa cómo se leen un cociente de riesgo y su intervalo de confianza.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Camilo convierte un cociente de riesgo en un número para la consulta',
    enunciado: 'La internista le pide a Camilo que le diga, en pacientes concretos, qué significa el cociente de 0,78 para la muerte cardiovascular.',
    pasos: [
      { titulo: 'Tomar los porcentajes', accion: 'Busca la muerte cardiovascular en la ficha: 6,0 % con placebo y 4,7 % con liraglutida.', porque: 'El cociente solo dice cuánto baja en proporción; los porcentajes dicen cuántos [2].' },
      { titulo: 'Restar', accion: 'Calcula 6,0 menos 4,7: 1,3 puntos porcentuales.', porque: 'Esa es la diferencia absoluta durante el seguimiento [2].' },
      { titulo: 'Llevar a 1000 pacientes', accion: 'Multiplica por 10: unas 13 muertes cardiovasculares menos por cada 1000 tratados.', porque: 'Es una cifra que el médico puede imaginar en su consulta.' },
      { titulo: 'Poner el marco', accion: 'Aclara que fueron adultos con diabetes tipo 2 de alto riesgo, con hasta 1,8 mg, seguidos de 3,5 a 5 años.', porque: 'Sin la población y el tiempo, el número se malinterpreta [2].' },
    ],
    conclusion: 'Camilo dice el mismo resultado de tres formas: cociente, diferencia absoluta y pacientes. La internista decide con un dato completo.',
  },
  practica: {
    titulo: 'Los números de la mortalidad total',
    objetivo: [2, 4],
    enunciado: 'Un médico familiar le pide a Camilo que le explique el resultado de muerte por cualquier causa de LEADER y si aplica a su paciente con obesidad sin diabetes.',
    preguntas: [
      '¿Cuál es la diferencia absoluta en muerte por cualquier causa?',
      '¿Cuántas personas hay que tratar, más o menos, para evitar una muerte en el seguimiento?',
      '¿Puede usar ese dato para su paciente con obesidad sin diabetes?',
    ],
    pistas: [
      'Los porcentajes fueron 9,6 % con placebo y 8,2 % con liraglutida.',
      'Divide 100 entre la diferencia absoluta.',
      'Revisa quiénes entraron a LEADER y con qué dosis.',
    ],
    solucion: [
      '1,4 puntos porcentuales: de 9,6 % a 8,2 % [2].',
      'Unas 71 personas: 100 dividido entre 1,4.',
      'No. LEADER incluyó personas con diabetes tipo 2 y hasta 1,8 mg; para el manejo del peso solo hay un análisis exploratorio [3].',
    ],
  },
  caso: {
    titulo: 'El cardiólogo y el producto para el peso',
    objetivo: [3, 4],
    contexto: 'Un cardiólogo le dice a Camilo que piensa formular liraglutida de 3,0 mg a un paciente con obesidad, sin diabetes, que tuvo un infarto. Le pregunta si puede contar con la protección cardiovascular de LEADER.',
    pregunta: '¿Qué responde Camilo?',
    opciones: [
      { texto: 'Sí: LEADER mostró un 13 % menos de eventos mayores con liraglutida.', correcta: false, retro: 'LEADER fue en diabetes tipo 2 y con hasta 1,8 mg. No se traslada a otra población ni a otra dosis [2,3].' },
      { texto: 'LEADER fue en diabetes con 1,8 mg; para el peso solo hay datos exploratorios.', correcta: true, retro: 'Correcto. Camilo da el dato que existe y su límite. La decisión clínica es del cardiólogo [3].' },
      { texto: 'Que mejor use 1,8 mg, porque esa dosis sí protege el corazón.', correcta: false, retro: 'Camilo no puede sugerir otra dosis ni otra indicación: eso lo decide el médico con la ficha [2].' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida reduce los infartos o los ataques cerebrovasculares.', correccion: 'En LEADER, el infarto no fatal tuvo un cociente de 0,88 y el ataque cerebrovascular no fatal, de 0,89, con intervalos que cruzan el 1. Lo que bajó fue el desenlace combinado y la muerte cardiovascular [2]. El INVIMA lo aclara en la indicación [7].' },
    { error: 'Dar solo el 13 % de reducción relativa.', correccion: 'Acompáñalo de la diferencia absoluta: 1,9 puntos durante un seguimiento de 3,5 a 5 años [2].' },
    { error: 'Usar LEADER para promover el producto de 3,0 mg para el peso.', correccion: 'LEADER usó hasta 1,8 mg en diabetes tipo 2. En el programa de peso hubo apenas 16 eventos mayores en total [3].' },
    { error: 'Afirmar que el beneficio es igual en todo paciente con diabetes.', correccion: 'Quedó demostrado con enfermedad cardiovascular previa. Sin ella, el cociente fue de 1,20 y no fue significativo [1].' },
    { error: 'Decir que protege la retina.', correccion: 'La retinopatía tuvo un cociente de 1,15, sin diferencia demostrada frente a placebo [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres eventos forman el desenlace principal de LEADER?', respuesta: 'Muerte cardiovascular, infarto no fatal y ataque cerebrovascular no fatal.' },
    { objetivo: 1, pregunta: '¿Cuántos pacientes incluyó LEADER y cuánto duró la observación?', respuesta: '9340 pacientes, observados entre 3,5 y 5 años.' },
    { objetivo: 2, pregunta: '¿Cuál fue el cociente de riesgo del desenlace principal?', respuesta: '0,87, con un intervalo de confianza de 0,78 a 0,97.' },
    { objetivo: 2, pregunta: '¿Cuánto bajó la muerte por cualquier causa?', respuesta: 'De 9,6 % a 8,2 %, con un cociente de 0,85.' },
    { objetivo: 3, pregunta: '¿Qué cociente tuvo LEADER en pacientes sin enfermedad cardiovascular previa?', respuesta: '1,20, con un intervalo de 0,86 a 1,67: no significativo.' },
    { objetivo: 3, pregunta: '¿Cuánto redujeron los agonistas de la clase los eventos mayores en el metaanálisis de 2021?', respuesta: 'Un 14 %, en ocho estudios.' },
    { objetivo: 4, pregunta: '¿Cuántos eventos mayores hubo en el programa de manejo del peso?', respuesta: '6 con liraglutida y 10 con placebo: un dato exploratorio.' },
    { objetivo: 4, pregunta: '¿Qué decide lo que se puede afirmar de un producto en Colombia?', respuesta: 'La información aprobada en su registro sanitario. Para el corazón, el INVIMA aprobó reducir el riesgo de muerte cardiovascular en adultos con diabetes tipo 2 y alto riesgo.' },
  ],
  resumen: [
    'LEADER comparó liraglutida de hasta 1,8 mg con placebo en 9340 adultos con diabetes tipo 2 de alto riesgo, sumada al cuidado estándar [2].',
    'Redujo los eventos cardiovasculares mayores con un cociente de 0,87, la muerte cardiovascular con 0,78 y la muerte por cualquier causa con 0,85 [2].',
    'En absoluto fueron 1,9 puntos menos de eventos mayores: unas 53 personas tratadas para evitar uno durante el seguimiento [2].',
    'El beneficio quedó demostrado en enfermedad cardiovascular establecida; el infarto no fatal, el ataque cerebrovascular no fatal y la retinopatía, por separado, no mostraron diferencia [1,2].',
    'LEADER no se traslada al producto de 3,0 mg para el peso [3]. En Colombia, la indicación es reducir el riesgo de muerte cardiovascular, sin eficacia demostrada para el infarto ni el ataque cerebrovascular no fatales [7].',
  ],
  presentaciones: CARDIOVASCULAR,
  referencias: [GIUGLIANO, EMA_DIABETES, EMA_PESO, SATTAR, BADVE, SHAMAN, INVIMA_DIABETES_2026],
  keywords: ['liraglutida y riesgo cardiovascular', 'estudio LEADER', 'LEADER liraglutida resultados', 'muerte cardiovascular', 'eventos cardiovasculares mayores', 'liraglutida diabetes tipo 2', 'agonistas del receptor de GLP-1', 'cociente de riesgo', 'reducción absoluta del riesgo', 'liraglutida y riñón', 'visita médica basada en evidencia'],
};
