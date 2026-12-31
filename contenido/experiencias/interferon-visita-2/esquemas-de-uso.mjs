/**
 * Unidad 2, clase 6. Esquemas de uso descritos en la literatura.
 *
 * Leídos en el texto completo de PMC: Yeoh y otros, 2022, sección 3.3.1 y
 * figura 3; Alvarez y otros, 2021, sección del interferón; Vilaltella y
 * Huerva, 2022, con su figura 1; Ghaffari y otros, 2021; Sripawadkul y
 * otros, 2023; Geng y otros, 2022; Kozma y otros, 2022. Leídos en el
 * resumen de PubMed: San Román Llorens y otros, 2024; Daryabari y otros,
 * 2026; Park y otros, 2022. Shields y otros, 2021: métodos y resultados.
 *
 * La clase describe lo publicado. Quien decide la dosis y la duración es el
 * oftalmólogo; el visitador no recomienda esquemas.
 */
import { VILALTELLA, YEOH, ALVAREZ, SHIELDS, GHAFFARI, SRIPAWADKUL, GENG, SAN_ROMAN, DARYABARI, KOZMA, PARK } from './fuentes.mjs';

export default {
  titulo: 'Esquemas de uso descritos en la literatura',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la sexta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella cierras la segunda unidad. Ya sabes cómo actúa el interferón y cómo se prepara el colirio. Hoy vas a ver cómo lo han usado los estudios publicados: cuántas gotas, durante cuánto tiempo y con qué resultados. Al final sabrás describir esos esquemas con precisión, sin convertirlos en una recomendación tuya.',
  },
  objetivo: 'Al terminar vas a poder describir los esquemas de instilación y duración publicados para el interferón alfa-2b en colirio.',
  gancho: {
    titulo: 'La pregunta de los quince días',
    texto: 'Un oftalmólogo de Envigado llama a Andrés preocupado. Su paciente lleva quince días con el colirio de interferón y la lesión parece más grande. «¿Lo suspendo?», pregunta. Andrés recuerda que un estudio español vio justo eso en dos pacientes, y que ambos terminaron con la lesión resuelta [1]. Pero antes de contarlo necesita tener claro qué esquemas se han publicado y cuánto tardan. De eso trata esta clase.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/medicion-de-la-lesion-al-inicio-y-a-los-15-dias.webp', ancho: 694, alto: 463,
      credito: { fuente: 'Vilaltella M, Huerva V. Arq Bras Oftalmol. 2022;85(2):109–14, figura 1', url: 'https://doi.org/10.5935/0004-2749.20220018', licencia: 'CC BY 4.0' },
      alt: 'Cuatro fotos del mismo ojo con una lesión blanquecina en el borde de la córnea. En la fila superior, el día uno; en la inferior, el día quince. En las fotos de la izquierda una línea amarilla cruza la córnea; en las de la derecha una línea amarilla rodea la lesión.',
      pie: 'Así se mide una lesión durante el tratamiento. Las fotos de la fila superior son del primer día y las de la inferior, del día 15. En las de la izquierda, la línea amarilla cruza la córnea de un borde blanco al otro. Esa medida, que ronda los 11 milímetros, sirve de regla. En las de la derecha, la línea rodea la lesión y un programa calcula su área. Con fotos repetidas cada dos semanas, el equipo siguió cuánto tardaba en desaparecer. Una foto sola no dice si el tratamiento funciona: hace falta compararla con las siguientes [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/esquemas-publicados-de-interferon-y-fluorouracilo-topicos.webp', ancho: 794, alto: 355,
      credito: { fuente: 'Yeoh CHY, Lee JJR, Lim BXH, et al. Int J Mol Sci. 2022;24(1):713, figura 3', url: 'https://doi.org/10.3390/ijms24010713', licencia: 'CC BY 4.0', cambios: 'Recorte de la parte central' },
      alt: 'Tres recuadros de un algoritmo en inglés. A la izquierda, el interferón alfa-2b en inyección; en el centro, el interferón alfa-2b en gotas; a la derecha, el fluorouracilo en gotas. Sobre cada uno, sus ventajas y desventajas, y dentro, su dosis.',
      pie: 'Tres opciones de manejo médico, tomadas del algoritmo de una revisión de 2022. En el centro, el interferón alfa-2b en gotas: 1 millón de unidades por mililitro cuatro veces al día, hasta uno a tres meses después de la resolución. Encima dice que tiene menos efectos adversos y que requiere nevera. A la izquierda, la inyección de interferón junto a la lesión, semanal o mensual. A la derecha, el fluorouracilo en ciclos. La abreviatura inglesa que acompaña las dosis significa cuatro veces al día. El algoritmo es una propuesta de los autores, no una guía oficial [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántas veces al día crees que se aplica el colirio de interferón en la mayoría de los estudios?', respuesta: 'Cuatro veces al día. Es el esquema más repetido en la literatura [2,5].' },
    { pregunta: '¿Crees que el tratamiento se suspende el mismo día en que la lesión desaparece?', respuesta: 'No. La mayoría de los esquemas siguen entre uno y tres meses más después de la resolución [2,5].' },
  ],
  objetivos: [
    'Describir el esquema de instilación más usado en los estudios publicados.',
    'Explicar cuánto tarda la lesión en desaparecer y por qué se sigue después.',
    'Diferenciar el uso en gotas, en inyección, combinado y después de la cirugía.',
    'Interpretar los resultados de los estudios sin convertirlos en promesas.',
    'Describir los esquemas al médico respetando que él decide la dosis.',
  ],
  conceptos: [
    { icono: 'Droplet', termino: 'Esquema de instilación', definicion: 'Cuántas gotas, cuántas veces al día y durante cuánto tiempo se aplica el colirio [2].' },
    { icono: 'CheckCircle', termino: 'Resolución completa', definicion: 'Desaparición de la lesión al examen del ojo, a veces confirmada con tomografía [3].' },
    { icono: 'Repeat', termino: 'Recurrencia', definicion: 'Reaparición de la lesión después de haber desaparecido por completo [3].' },
    { icono: 'Syringe', termino: 'Inyección perilesional', definicion: 'Aplicación del interferón con aguja bajo la conjuntiva, alrededor de la lesión [2,4].' },
    { icono: 'Scissors', termino: 'Tratamiento adyuvante', definicion: 'Medicamento que se da después de la cirugía para reducir el riesgo de que la lesión vuelva [2].' },
  ],
  mapa: {
    centro: 'Esquemas publicados de interferón alfa-2b',
    ramas: [
      { titulo: 'En gotas', icono: 'Droplet', nodos: ['1 millón por mililitro', 'Cuatro veces al día', 'Uno a tres meses más'] },
      { titulo: 'Tiempos', icono: 'Clock', nodos: ['Unos cuatro meses', 'Lesiones grandes tardan más', 'Seguimiento con fotos'] },
      { titulo: 'Otras formas', icono: 'Syringe', nodos: ['Inyección', 'Combinado', 'Después de cirugía'] },
      { titulo: 'Resultados', icono: 'BarChart3', nodos: ['Ocho o más de cada diez', 'Pocas recurrencias', 'Efectos leves'] },
      { titulo: 'Tu papel', icono: 'Stethoscope', nodos: ['Describir', 'Citar', 'No prescribir'] },
    ],
  },
  secciones: [
    {
      titulo: 'El esquema más repetido',
      parrafos: [
        'Si lees varias revisiones, encontrarás casi siempre el mismo esquema. El colirio se prepara a 1 millón de unidades por mililitro y se aplica cuatro veces al día [2,5]. Se sigue hasta que la lesión desaparece y luego entre uno y tres meses más [2,5]. En promedio, la lesión tarda unos cuatro meses en desaparecer [2].',
        'También se han usado concentraciones mayores. Un estudio iraní usó 3 millones por mililitro, cuatro veces al día [4]. Pero un estudio que comparó las dos concentraciones no encontró diferencias en el resultado [2,5]. Con la menor hubo menos efectos adversos [2]. Por eso el esquema más usado es el de 1 millón por mililitro [2].',
        '¿Por qué seguir después de que la lesión desaparece? Porque el examen del ojo puede no ver células anormales que quedan en la superficie. Las gotas bañan toda la superficie del ojo y alcanzan esa enfermedad que no se ve [5]. Por eso los esquemas publicados no se detienen el día de la resolución [2,5].',
      ],
    },
    {
      titulo: 'Cuánto tarda en verse el resultado',
      parrafos: [
        'Los estudios coinciden en que el interferón actúa despacio. En un grupo de Miami con 143 pacientes, la lesión desapareció en ocho de cada diez, con un promedio de algo más de cuatro meses [3]. En un estudio iraní con 92 tumores, el tiempo típico fue de cinco meses y el tratamiento completo duró cerca de nueve [4]. En un hospital español, con 15 pacientes, todas las lesiones desaparecieron, en promedio a los 77 días [1].',
        'El tamaño y la forma pesan. En el estudio iraní, los tumores más grandes tardaron más en desaparecer [4]. En un estudio de Filadelfia, los tumores abultados necesitaron casi el doble de tratamiento que los planos: unos seis meses frente a unos cuatro [6]. Aun así, más de nueve de cada diez quedaron controlados en los dos grupos [6]. En el estudio español, en cambio, el tamaño inicial no predijo el tiempo [1].',
        'Ahora vuelve al gancho. En el estudio español, dos pacientes tenían una lesión más grande a los quince días de empezar [1]. Ninguno suspendió y ambos terminaron con la lesión resuelta [1]. Ese dato no prueba que todo aumento sea inofensivo. En la serie de Miami, una de cada cinco lesiones no resolvió y pasó a otras gotas o a cirugía [3]. Si no hay respuesta, el oftalmólogo la reevalúa. Pero el dato español sí muestra por qué los médicos siguen al paciente con fotos y no juzgan por una sola visita [1].',
      ],
    },
    {
      titulo: 'Otras formas de usar el interferón',
      parrafos: [
        'Las gotas no son la única forma. El interferón también se inyecta bajo la conjuntiva, alrededor de la lesión [2,5]. Las dosis publicadas son 3 millones de unidades semanales o 10 millones mensuales [2,5]. La inyección logra una respuesta más rápida y asegura el cumplimiento, pero puede causar síntomas parecidos a una gripe pasajera [2].',
        'El grupo de Miami considera la inyección cuando el paciente tiene problemas para cumplir con las gotas o para conseguir el preparado magistral [3]. También cuando la lesión está en la parte superior del ojo o compromete el párpado [3]. En el estudio iraní, ocho pacientes que no respondían bien a las gotas recibieron inyecciones alrededor de la lesión [4]. Tres de ellos tampoco respondieron a tres o cuatro inyecciones y necesitaron cirugía [4].',
        'Otra estrategia es combinar medicamentos. Un grupo chino aplicó interferón cuatro veces al día y añadió ciclos de fluorouracilo [7]. La lesión desapareció en casi nueve de cada diez ojos, con un tiempo típico de seis semanas [7]. El interferón se usó en total entre ocho y quince semanas [7]. Es un estudio pequeño, así que conviene presentarlo como una opción descrita y no como el estándar.',
        'Una opción más reciente es el interferón alfa-2a pegilado, que dura más. Un grupo coreano lo usó en gotas en ocho pacientes y todas las lesiones desaparecieron [8]. Pero ocho pacientes no bastan para recomendarlo de rutina.',
      ],
    },
    {
      titulo: 'Después de la cirugía',
      parrafos: [
        'El interferón también se usa como tratamiento adyuvante, es decir, después de operar. Cuando el patólogo informa que los bordes de la pieza tienen células tumorales, el riesgo de que la lesión vuelva es mayor [2]. En un estudio citado por una revisión de 2022, el interferón en gotas durante dos meses bajó la recurrencia de 13 a 4 de cada 100 [2]. Quedó en un nivel parecido al de los pacientes con bordes limpios [2].',
        'Un hospital de Madrid comparó el interferón con el fluorouracilo como adyuvantes en 54 pacientes [9]. Ambos fueron eficaces y bien tolerados. El fluorouracilo causó algo más de molestias en el ojo, pero costó mucho menos: unos 166 euros frente a unos 1.025 del interferón [9]. Por eso los autores lo consideraron más costo-efectivo [9]. Es un dato que un oftalmólogo puede conocer. Ocultarlo sería dar información incompleta.',
        'Un protocolo de 2026, armado con una revisión sistemática y un panel de expertos, resume cuándo se prefiere cada camino [10]. Recomienda la cirugía si el diagnóstico es dudoso, si hay pocos recursos o si el paciente no puede cumplir con las gotas [10]. En los demás casos prefiere el interferón o el fluorouracilo, según sus efectos adversos y su disponibilidad [10]. Y aconseja tratamiento adyuvante cuando los bordes quirúrgicos están comprometidos [10].',
      ],
    },
    {
      titulo: 'Cómo describir los resultados sin prometer',
      parrafos: [
        'Las revisiones resumen así los resultados del interferón en gotas: la lesión desaparece en el 81 a 100 % de los pacientes y vuelve en el 0 a 5 % [2]. En el grupo de Miami, la recurrencia fue de cero al año, de 2 de cada 100 a los dos años y de 3 de cada 100 a los cinco [3]. Un metaanálisis de 2022 no encontró diferencias entre las gotas y la cirugía en éxito ni en recurrencia [11].',
        'Esas cifras vienen de estudios con pacientes elegidos, en centros con experiencia. Muchos son retrospectivos y algunos son pequeños [1,11]. Además, en el estudio de Miami dos autores declararon una patente en trámite y uno entró al consejo asesor de una empresa de biotecnología [3]. Nada de eso invalida los resultados, pero sí obliga a citarlos con su contexto.',
        'También conviene saber qué incomoda al paciente durante esos meses. En el grupo de Miami, los efectos más comunes fueron ojo rojo leve, en cerca de 19 de cada 100, y dolor, en unos 11 [3]. Además, el colirio requiere nevera y no es barato: en Estados Unidos ronda los 800 dólares al mes [5]. Un tratamiento de varios meses exige constancia. Y la constancia depende de que el paciente entienda por qué debe seguir.',
        'Por eso la fórmula correcta es «según la literatura». Andrés puede decir: «En los estudios publicados, el esquema más usado es una gota cuatro veces al día, y la lesión tarda en promedio unos cuatro meses». No puede decir: «Úselo cuatro meses y el paciente se cura». La primera frase informa. La segunda prescribe y promete, y ninguna de las dos cosas le corresponde.',
        'Con esto, Andrés le responde al oftalmólogo del gancho. Le cuenta lo que vio el estudio español a los quince días y que las lesiones tardan meses [1,3]. Le recuerda que si la lesión no responde hay que reevaluarla, y que seguir o suspender lo decide él, con base en su examen. Y le ofrece enviarle los artículos para que los revise.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Cinco estudios, cinco esquemas',
      alt: 'Tabla con cinco estudios del interferón alfa-2b en colirio: lugar, esquema, tiempo hasta la resolución y resultado.',
      columnas: ['Estudio', 'Esquema', 'Tiempo hasta resolver', 'Resultado'],
      filas: [
        ['Miami, 143 pacientes [3]', '1 millón por mililitro, 4 veces al día', 'Algo más de 4 meses en promedio', '8 de cada 10 resueltas'],
        ['Irán, 92 tumores [4]', '3 millones por mililitro, 4 veces al día', 'Unos 5 meses', 'Casi todas resueltas; 8 necesitaron inyección'],
        ['Filadelfia, 64 tumores [6]', '4 veces al día hasta un mes después', 'Unos 5 a 6 meses', 'Más de 9 de cada 10 controladas'],
        ['España, 15 pacientes [1]', '1 millón por mililitro, 4 veces al día', '77 días en promedio', 'Todas resueltas'],
        ['China, 27 ojos [7]', 'Interferón más ciclos de fluorouracilo', 'Unas 6 semanas', 'Casi 9 de cada 10 resueltas'],
      ],
      nota: 'Son estudios distintos en pacientes distintos. No se comparan entre sí como si fueran un ensayo.',
      fuente: 'Sripawadkul 2023; Ghaffari 2021; Shields 2021; Vilaltella 2022; Geng 2022.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'El recorrido típico en los estudios',
      alt: 'Línea de tiempo con cuatro momentos: el inicio de las gotas, los controles con fotos, la resolución hacia los cuatro meses y la continuación por uno a tres meses más.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Inicio', texto: 'Una gota cuatro veces al día, según la fórmula [2].', tono: 'normal' },
        { cuando: 'Semanas', titulo: 'Controles', texto: 'Fotos y examen para comparar con el inicio [1].', tono: 'alerta' },
        { cuando: 'Unos 4 meses', titulo: 'Resolución', texto: 'La lesión desaparece en la mayoría [2,3].', tono: 'bien' },
        { cuando: '1 a 3 meses más', titulo: 'Continuación', texto: 'Se sigue después de que la lesión desaparece [2,5].', tono: 'normal' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Describir no es prescribir',
      texto: 'Puedes contar qué esquemas se han publicado y con qué resultados. La dosis, la duración y la decisión de suspender son del oftalmólogo [2,10].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál es el esquema más repetido del interferón alfa-2b en gotas?',
      opciones: [
        { texto: '1 millón por mililitro, una vez al día.', correcta: false, retro: 'La frecuencia habitual es mayor: cuatro veces al día [2].' },
        { texto: '1 millón por mililitro, cuatro veces al día.', correcta: true, retro: 'Correcto. Es el esquema que repiten las revisiones [2,5].' },
        { texto: '10 millones por mililitro, cada hora.', correcta: false, retro: 'Esa no es una pauta publicada para las gotas [2].' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué vio el estudio español en dos pacientes a los quince días?',
      opciones: [
        { texto: 'Una lesión más grande que luego se resolvió.', correcta: true, retro: 'Exacto. Por eso se sigue al paciente con fotos y no por una sola visita [1].' },
        { texto: 'Una reacción alérgica que obligó a suspender.', correcta: false, retro: 'No. Ninguno suspendió y ambos terminaron con la lesión resuelta [1].' },
        { texto: 'Una lesión que desapareció en ese momento.', correcta: false, retro: 'El tiempo promedio de ese estudio fue de 77 días, no de quince [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuándo se usa el interferón como tratamiento adyuvante?',
      opciones: [
        { texto: 'Antes de confirmar el diagnóstico con biopsia.', correcta: false, retro: 'El adyuvante va después de la cirugía, no antes del diagnóstico [2].' },
        { texto: 'Solo en pacientes que nunca tuvieron lesión.', correcta: false, retro: 'La indicación descrita son los bordes quirúrgicos comprometidos [2,10].' },
        { texto: 'Tras operar, si los bordes están comprometidos.', correcta: true, retro: 'Correcto. Así lo describen una revisión de 2022 y un protocolo de 2026 [2,10].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce la otra opción tópica', texto: 'Repasa la monografía del fluorouracilo para entender por qué algunos médicos lo prefieren y cómo se usa en ciclos.', boton: 'Ver fluorouracilo', ruta: '/vademecum/fluorouracilo' },
    { titulo: 'Pon a prueba tu criterio', texto: 'Practica con preguntas de farmacología oncológica antes de pasar a la unidad sobre la visita médica.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés responde la pregunta de los quince días',
    enunciado: 'Andrés prepara su respuesta al oftalmólogo que vio crecer la lesión a los quince días.',
    pasos: [
      { titulo: 'Recordar el esquema publicado', accion: 'Menciona que el esquema más usado es cuatro veces al día hasta la resolución y uno a tres meses más.', porque: 'Es lo que repiten las revisiones [2,5].' },
      { titulo: 'Recordar los tiempos', accion: 'Explica que la lesión tarda en promedio unos cuatro meses en desaparecer.', porque: 'Lo muestran el estudio de Miami y las revisiones [2,3].' },
      { titulo: 'Citar el dato concreto', accion: 'Cuenta que en un estudio español dos pacientes tuvieron una lesión más grande a los quince días y luego se resolvieron.', porque: 'Es el dato publicado más cercano a su pregunta [1].' },
      { titulo: 'Devolver la decisión', accion: 'Aclara que seguir, suspender o reevaluar la lesión depende de su examen, y ofrece enviarle el artículo.', porque: 'La prescripción es del médico; el visitador informa [10].' },
    ],
    conclusion: 'El oftalmólogo recibe datos publicados y concretos, y la decisión sigue siendo suya.',
  },
  practica: {
    titulo: 'La paciente que no puede cumplir con las gotas',
    objetivo: [3, 5],
    enunciado: 'Una oftalmóloga tiene una paciente de 85 años que vive sola y no logra aplicarse las gotas cuatro veces al día. Le pregunta a Andrés qué alternativas describe la literatura [3,4].',
    preguntas: [
      '¿Qué forma de aplicar el interferón no depende de que la paciente se ponga gotas?',
      '¿Qué dosis de esa forma se han publicado?',
      '¿Qué otra situación menciona el grupo de Miami para considerarla?',
    ],
    pistas: [
      'Piensa en lo que se aplica con aguja.',
      'Recuerda la dosis semanal y la mensual.',
      'Piensa en el preparado magistral.',
    ],
    solucion: [
      'La inyección de interferón bajo la conjuntiva, alrededor de la lesión [2,3].',
      '3 millones de unidades semanales o 10 millones mensuales [2,5].',
      'La dificultad para conseguir el preparado magistral, o una lesión en la parte superior del ojo o en el párpado [3].',
    ],
  },
  caso: {
    titulo: 'La frase para el folleto',
    objetivo: [4, 5],
    contexto: 'El área de mercadeo propone un folleto con la frase «Resuelve la lesión en 4 meses». Le piden a Andrés su opinión antes de imprimirlo [2,3].',
    pregunta: '¿Qué debería responder Andrés?',
    opciones: [
      { texto: 'Que la frase promete; mejor citar el promedio publicado con su fuente.', correcta: true, retro: 'Correcto. Cuatro meses es un promedio de estudios, no una garantía para cada paciente [2,3].' },
      { texto: 'Que la frase está bien porque es el promedio de los estudios.', correcta: false, retro: 'Un promedio no es una promesa. Dos de cada diez no se resolvieron en Miami [3].' },
      { texto: 'Que es mejor decir «en 77 días», el dato más rápido.', correcta: false, retro: 'Elegir el dato más favorable y quitarle el contexto también engaña [1].' },
    ],
  },
  errores: [
    { error: 'Decir que el tratamiento se suspende cuando la lesión desaparece.', correccion: 'Los esquemas publicados siguen entre uno y tres meses más [2,5].' },
    { error: 'Afirmar que más concentración da mejor resultado.', correccion: 'Un estudio no halló diferencia entre 1 y 3 millones por mililitro, y con 1 hubo menos efectos adversos [2].' },
    { error: 'Prometer la resolución en un número fijo de semanas.', correccion: 'Cuatro meses es un promedio; las lesiones grandes o abultadas tardan más [4,6].' },
    { error: 'Ocultar que el fluorouracilo cuesta menos.', correccion: 'Un estudio español lo halló más costo-efectivo como adyuvante. Callarlo es dar información incompleta [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué concentración es la más usada en los estudios?', respuesta: '1 millón de unidades por mililitro.' },
    { objetivo: 1, pregunta: '¿Cuántas veces al día se aplica en el esquema más repetido?', respuesta: 'Cuatro veces al día.' },
    { objetivo: 2, pregunta: '¿Cuánto tarda en promedio la lesión en desaparecer?', respuesta: 'Unos cuatro meses.' },
    { objetivo: 2, pregunta: '¿Qué tumores necesitaron más tiempo de tratamiento en Filadelfia?', respuesta: 'Los abultados, frente a los planos.' },
    { objetivo: 3, pregunta: '¿Cuáles son las dosis publicadas de la inyección?', respuesta: '3 millones de unidades semanales o 10 millones mensuales.' },
    { objetivo: 4, pregunta: '¿Qué dato de conflicto de interés tiene el estudio de Miami?', respuesta: 'Dos autores declararon una patente en trámite y uno entró al consejo asesor de una empresa de biotecnología.' },
    { objetivo: 5, pregunta: '¿Qué fórmula usa Andrés para describir los esquemas?', respuesta: '«Según la literatura», con el dato y su fuente, sin prescribir.' },
  ],
  resumen: [
    'El esquema más repetido es 1 millón de unidades por mililitro, cuatro veces al día, hasta la resolución y uno a tres meses más [2,5].',
    'La lesión tarda en promedio unos cuatro meses en desaparecer; las grandes o abultadas tardan más [2,4,6].',
    'El interferón también se usa en inyección, combinado con fluorouracilo y después de la cirugía con bordes comprometidos [2,3,7].',
    'Los resultados se describen «según la literatura», con su contexto; la dosis la decide el oftalmólogo [3,10].',
  ],
  referencias: [VILALTELLA, YEOH, SRIPAWADKUL, GHAFFARI, ALVAREZ, SHIELDS, GENG, PARK, SAN_ROMAN, DARYABARI, KOZMA],
  keywords: ['esquema del interferón alfa-2b en colirio', 'dosis del interferón en gotas', 'duración del tratamiento con interferón', 'interferón subconjuntival', 'interferón y fluorouracilo', 'interferón adyuvante', 'neoplasia escamosa de la superficie ocular', 'visitador médico', 'según la literatura'],
};
