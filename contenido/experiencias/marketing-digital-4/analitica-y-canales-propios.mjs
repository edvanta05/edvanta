/**
 * Unidad 4, clase 2. Analítica digital y canales propios: métricas que
 * importan.
 *
 * Fuentes leídas en esta tarea: Chan y otros, 2020, revisión de métricas en
 * 17 campañas de control del tabaco, con su marco conceptual y sus principios;
 * Fundingsland y otros, 2022, tutorial de analítica web para sitios de salud;
 * Baldwin y otros, 2023, primer año del sitio Your COVID Recovery, con su
 * figura 2; Arshanapally y otros, 2022, campaña pagada para una aplicación de
 * los CDC; Rayward y otros, 2019, campaña en redes del programa 10,000 Steps,
 * con su figura 2; Ley 1581 de 2012, artículos 4, 5 y 9.
 *
 * Forero, su laboratorio y el informe mensual son ficticios.
 */
import { BALDWIN, FUNDINGSLAND, CHAN, RAYWARD, ARSHANAPALLY, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Analítica digital y canales propios: métricas que importan',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 4 del Curso de Marketing Digital Farmacéutico. Un sitio web, un boletín o una aplicación generan cientos de números cada mes. Pocos dicen si alguien aprendió algo o cambió lo que hace. En esta clase vas a construir un tablero que mida lo que de verdad importa en un canal propio.',
  },
  objetivo: 'Al terminar vas a poder construir un tablero con métricas de resultado para un canal propio.',
  gancho: {
    titulo: 'El informe que no responde',
    texto: 'Forero dirige el sitio de educación en asma de un laboratorio en Apartadó. El informe de la agencia trae 120.000 impresiones, 8.000 «me gusta» y un rebote del 70 %. La gerente pregunta algo simple: ¿cuántos pacientes aprendieron a usar mejor su inhalador? Nadie lo sabe.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/usuarios-diarios-de-un-sitio-de-salud-y-casos.webp', ancho: 800, alto: 453,
      credito: { fuente: 'Baldwin MM, Daynes E, Chaplin E, et al. JMIR Form Res. 2023;7:e37811, figura 2', url: 'https://doi.org/10.2196/37811', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de puntos en inglés con los usuarios diarios del sitio Your COVID Recovery y los casos nuevos de COVID-19 en el Reino Unido entre agosto de 2020 y julio de 2021.',
      pie: 'Los puntos negros son usuarios diarios del sitio, website users, en el eje izquierdo. Los grises son casos nuevos de COVID-19, new cases, en el eje derecho. El uso subió con la segunda ola, en enero, pero no bajó tanto como los casos después [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/abandono-de-usuarios-captados-por-una-campana.webp', ancho: 754, alto: 570,
      credito: { fuente: 'Rayward AT, Vandelanotte C, Corry K, et al. Int J Environ Res Public Health. 2019;16(24):5076, figura 2', url: 'https://doi.org/10.3390/ijerph16245076', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel a, curvas de Kaplan-Meier sin ajustar.' },
      alt: 'Curvas en inglés con la proporción de usuarios que siguen activos según los días desde el registro, para los captados por una campaña en redes y los del año anterior.',
      pie: 'Proportion remaining active users es la proporción que sigue registrando pasos; days, los días desde el registro. La línea negra, SMC group, son los captados por la campaña en redes; la roja punteada, los del mismo periodo del año anterior. Los de la campaña cayeron antes [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si una campaña duplica los registros en un programa digital de salud, ¿crees que esos nuevos usuarios lo usarán tanto como los anteriores?', respuesta: 'No necesariamente. En un programa australiano, los captados por una campaña en redes tuvieron un 39 % más de riesgo de dejar de usarlo.' },
  ],
  objetivos: [
    'Distinguir las métricas de proceso, de compromiso y de resultado de un canal digital.',
    'Interpretar las métricas básicas de analítica web según el objetivo del sitio.',
    'Elegir métricas alineadas con el objetivo del programa y atribuibles a cada canal.',
    'Construir un tablero con datos agregados que respete la protección de datos personales.',
  ],
  conceptos: [
    { icono: 'BarChart3', termino: 'Analítica web', definicion: 'Medición, recolección, análisis y reporte de datos de internet sobre la interacción directa de los usuarios con un sitio [2].' },
    { icono: 'Target', termino: 'Tasa de conversión', definicion: 'Usuarios que cumplen la meta de la página, como llenar un formulario, sobre el total de usuarios [2].' },
    { icono: 'Route', termino: 'Atribución', definicion: 'Saber en qué canal o medio vio la persona la campaña, por ejemplo con códigos de seguimiento únicos por anuncio [3].' },
    { icono: 'Timer', termino: 'Abandono por falta de uso', definicion: 'Momento en que un usuario registrado deja de usar el programa digital [4].' },
  ],
  mapa: {
    centro: 'Métricas que importan',
    ramas: [
      { titulo: 'Niveles', icono: 'Layers', nodos: ['Proceso', 'Compromiso', 'Resultado'] },
      { titulo: 'Analítica web', icono: 'BarChart3', nodos: ['Rebote', 'Fuentes de tráfico', 'Conversión'] },
      { titulo: 'Campañas', icono: 'Target', nodos: ['Clics', 'Instalaciones', 'Permanencia'] },
      { titulo: 'Tablero', icono: 'Gauge', nodos: ['Alineado al objetivo', 'Métricas simples', 'Datos agregados'] },
    ],
  },
  secciones: [
    {
      titulo: 'Muchas métricas, pocas respuestas',
      parrafos: [
        'Una revisión de 2020 analizó cómo se evaluaron 17 campañas de control del tabaco que usaron medios digitales y tradicionales [3]. Reunió 51 artículos, 17 informes de mercadeo y 4 informes de literatura gris [3].',
        'Encontró tantas métricas distintas que era difícil comparar campañas [3]. La más usada fue la visita al sitio web, en 11 de las 17 [3]. Solo 7 intentaron saber en qué medio había visto la gente la campaña [3].',
        'Para ordenar el caos, los autores propusieron una escalera. El primer peldaño es la entrega de la campaña; luego, si la gente la vio; después, el compromiso, como visitas, clics o «me gusta» [3]. Siguen el conocimiento y las actitudes, los primeros intentos y, al final, el cambio de conducta [3].',
        'Los informes de mercadeo se quedaron sobre todo en los primeros peldaños [3]. Y los autores advierten un vacío: no se sabe si un «me gusta» se relaciona con el cambio de conducta [3]. Un contenido gracioso puede generar mucha interacción sin cambiar nada. Y un mensaje duro puede funcionar aunque nadie lo comparta [3].',
      ],
    },
    {
      titulo: 'Las métricas de un sitio, en su contexto',
      parrafos: [
        'Un tutorial para sitios de salud agrupa la analítica web en cinco categorías: compromiso, usuarios, adquisición, contenido y plataforma [2]. La adquisición dice cómo llega la gente; la plataforma, desde qué navegador y dispositivo [2].',
        'La tasa de rebote es el porcentaje de usuarios que entran y se van sin abrir otra página [2]. Un rebote alto parece malo. Pero si el sitio no busca que el usuario siga navegando, esa métrica no sirve [2]. Quien encuentra en una sola página cómo limpiar su inhalador y se va, cumplió su objetivo.',
        'Otra métrica compara los usuarios activos de un día con los de un mes [2]. Algunos inversionistas consideran favorable una razón por encima del 20 % y excelente por encima del 50 % [2]. El tutorial insiste en leerla según la meta del sitio: una página de consulta ocasional no tiene por qué tener visitas diarias [2].',
        'La métrica que más se acerca al propósito es la tasa de conversión. Mide cuántos usuarios cumplen la meta de la página sobre el total [2]. La meta la define el programa, no la herramienta.',
      ],
    },
    {
      titulo: 'Lo que enseña un sitio público',
      parrafos: [
        'En julio de 2020, el servicio de salud de Inglaterra lanzó el sitio Your COVID Recovery para orientar a quienes se recuperaban de la COVID-19 [1]. Un equipo usó la analítica integrada para estudiar su primer año [1].',
        'En ese año entraron 2.062.394 usuarios [1]. El 69,97 % llegó desde un buscador, el 14,09 % escribió la dirección directamente y el 13,05 % vino desde otros sitios [1]. Las redes sociales aportaron el 2,82 % y el correo, el 0,07 %; el sitio no tuvo anuncios pagados [1]. El 61,3 % de los usuarios estaba en el Reino Unido, y el 75,59 % entró desde un teléfono móvil [1].',
        'El uso diario siguió a la epidemia. El pico, con 15.298 usuarios, llegó el 18 de enero de 2021, durante la segunda ola [1]. Después de la página de inicio, las más vistas fueron tos, fatiga y dolor musculoesquelético [1]. La sesión promedio duró 1 minuto y 13 segundos [1].',
        'Los autores sacaron una conclusión práctica: los programas de rehabilitación deberían usar esos datos para ajustar su contenido a lo que la gente busca [1]. La analítica mostró demanda y temas prioritarios. No midió si alguien se recuperó mejor.',
      ],
    },
    {
      titulo: 'Pagar por atención: clics e instalaciones',
      parrafos: [
        'Entre 2018 y 2020, los CDC de Estados Unidos pagaron anuncios en Google y Facebook para promover su aplicación de seguimiento del desarrollo infantil [5]. Los mensajes estaban en inglés y en español [5]. En Google, los de inglés tuvieron más clics que los de español: 2,22 % frente a 1,03 % [5].',
        'En Google, los anuncios sumaron 4.879.722 impresiones y 73.956 clics, una tasa de clics del 1,52 % [5]. De esos clics salieron 13.707 instalaciones, a un costo promedio de 0,93 dólares por instalación [5]. El titular «Track your child’s development», que significa sigue el desarrollo de tu hijo, logró la tasa de clics más alta: 3,23 % [5]. En Facebook, los mensajes sumaron 2.434.320 impresiones, con una tasa de clics del 1,84 % [5]. Allí, los gráficos animados lograron más clics que los otros tipos de imagen [5].',
        'Después de cada fase, el equipo revisó los resultados y volvió a usar los mensajes que mejor funcionaron [5]. Esa forma de optimizar es una buena práctica. Pero la medición tuvo límites: los anuncios de Google solo se mostraron en Android, y el tráfico hacia la tienda de Apple no se registró [5].',
        'La revisión de campañas agrega una advertencia. Las tasas de clics han caído hasta un promedio del 0,1 % y no se han relacionado con la eficacia de un anuncio [3]. Un clic es un peldaño bajo de la escalera.',
      ],
    },
    {
      titulo: 'Registrarse no es quedarse',
      parrafos: [
        'En 2018, el programa australiano 10,000 Steps hizo una campaña de seis semanas en Facebook, Instagram y anuncios gráficos [4]. Su meta era llevar nuevos usuarios de Queensland a su sitio y su aplicación gratuitos [4].',
        'La campaña funcionó para atraer. Se registraron 1242 nuevos usuarios, frente a 210 en las seis semanas anteriores y 415 en el mismo periodo del año previo [4]. El alcance y los registros diarios fueron más altos durante la campaña [4].',
        'Lo que pasó después cambia la lectura. Los captados por la campaña tuvieron un 39 % más de riesgo de dejar de usar el programa que los del año anterior [4]. Al ajustar por la participación en retos, la diferencia bajó, pero se mantuvo [4]. Quienes no participaban en retos o torneos tuvieron 3,7 y 3,02 veces más riesgo de abandonar, respectivamente [4].',
        'La mitad de todos los usuarios dejó de registrar pasos a los 21 días [4]. Un tablero que solo cuenta registros celebra justo antes de que la mayoría se vaya. Por eso la permanencia debe estar en el tablero desde el primer día.',
      ],
    },
    {
      titulo: 'Un tablero que responde a un objetivo',
      parrafos: [
        'La revisión de campañas propone dos principios. Primero, cada métrica debe ser coherente con el objetivo: el alcance sirve para crear conciencia y las impresiones repetidas, para cambiar una conducta [3]. Segundo, conviene reportar la métrica más simple que entienda la mayoría [3].',
        'También pide evitar las cifras combinadas, como el total de impresiones de todos los medios, porque no se sabe cómo se calcularon [3]. Para atribuir resultados, un código de seguimiento distinto por canal ayuda, aunque los clics subestiman el impacto real [3].',
        'Un tablero también trata datos de personas. En Colombia, los datos de salud son sensibles [6]. Todo tratamiento debe tener una finalidad legítima que se informe al titular [6]. Y requiere su autorización previa e informada, obtenida por un medio que se pueda consultar después [6]. Saber que alguien se inscribió en un programa de asma ya revela un dato de salud.',
        'Con esto, Forero cambia el informe. Mantiene pocas métricas de proceso, mide la permanencia y agrega un resultado: el porcentaje que aprueba un cuestionario corto sobre el uso del inhalador. Todo se reporta en cifras agregadas, sin nombres.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'La escalera de las métricas',
      alt: 'Esquema con cuatro niveles de métricas de una campaña o canal digital, desde la entrega hasta el cambio de conducta.',
      nodos: [
        { icono: 'Package', titulo: 'Proceso', efecto: 'Se entregó y se vio', texto: 'Impresiones, alcance y recuerdo de la campaña [3].', tono: 'normal' },
        { icono: 'Hand', titulo: 'Compromiso', efecto: 'Alguien actuó', texto: 'Visitas al sitio, clics, «me gusta» o descargas [3].', tono: 'normal' },
        { icono: 'Lightbulb', titulo: 'Pasos previos', efecto: 'Cambió lo que sabe o piensa', texto: 'Conocimiento, actitudes e intención [3].', tono: 'bien' },
        { icono: 'Activity', titulo: 'Conducta', efecto: 'Cambió lo que hace', texto: 'Primeros intentos y cambio sostenido [3].', tono: 'bien' },
      ],
      resultado: 'Los informes de mercadeo suelen quedarse en los dos primeros niveles; el tablero debe subir la escalera.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cómo llegaron los usuarios a Your COVID Recovery',
      alt: 'Barras con las fuentes de tráfico de 2.062.394 usuarios del sitio Your COVID Recovery: buscador 69,97 %, dirección directa 14,09 %, otros sitios 13,05 %, redes sociales 2,82 % y correo 0,07 %.',
      eje: 'Usuarios del primer año, en %',
      barras: [
        { etiqueta: 'Buscador', valor: 69.97, rotulo: '69,97 %', tono: 'bien' },
        { etiqueta: 'Dirección directa', valor: 14.09, rotulo: '14,09 %', tono: 'normal' },
        { etiqueta: 'Otros sitios', valor: 13.05, rotulo: '13,05 %', tono: 'normal' },
        { etiqueta: 'Redes sociales', valor: 2.82, rotulo: '2,82 %', tono: 'normal' },
        { etiqueta: 'Correo', valor: 0.07, rotulo: '0,07 %', tono: 'normal' },
      ],
      nota: 'El sitio no tuvo anuncios pagados. Los tres sitios que más usuarios enviaron eran del servicio de salud, la BBC y la British Heart Foundation.',
      fuente: 'Baldwin y otros, 2023 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'info',
      titulo: 'Un clic no es un resultado',
      texto: 'La tasa de clics sirve para comparar mensajes dentro de una misma campaña. No dice si alguien entendió, aprendió o cambió algo. Úsala para optimizar, no para declarar éxito.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Tablero de Forero para el sitio de educación en asma',
      alt: 'Tabla con cinco métricas del tablero, el nivel de la escalera al que pertenece cada una y la razón para incluirla.',
      columnas: ['Métrica', 'Nivel', 'Por qué'],
      filas: [
        ['Usuarios por fuente de tráfico', 'Proceso', 'Dice por dónde llega la gente [1]'],
        ['Páginas más vistas', 'Compromiso', 'Muestra qué temas busca la gente [1]'],
        ['Tasa de conversión a la inscripción', 'Compromiso', 'Mide la meta definida por el programa [2]'],
        ['Usuarios activos a los 30 días', 'Permanencia', 'Registrarse no es quedarse [4]'],
        ['Aprobación del cuestionario sobre el inhalador', 'Pasos previos', 'Sube la escalera hacia el resultado [3]'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En la escalera de métricas, ¿en qué nivel están los «me gusta» y las visitas al sitio?',
      opciones: [
        { texto: 'En el cambio de conducta, el último peldaño.', correcta: false, retro: 'Están mucho más abajo.' },
        { texto: 'En el compromiso, un peldaño bajo.', correcta: true, retro: 'Correcto: indican interés, no un cambio [3].' },
        { texto: 'En los cambios de conocimiento y actitudes.', correcta: false, retro: 'Ese nivel se mide con encuestas o cuestionarios.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una página explica en una sola pantalla cómo limpiar el inhalador y tiene un rebote del 80 %. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que la página fracasó y hay que reemplazarla ya.', correcta: false, retro: 'El rebote depende del objetivo del sitio.' },
        { texto: 'Que el rebote no sirve si la meta cabe en una página.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Que el 80 % de los usuarios no entendió el texto.', correcta: false, retro: 'El rebote no mide comprensión.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Una campaña triplica los registros en un programa digital. ¿Qué métrica falta para saber si funcionó?',
      opciones: [
        { texto: 'El número de impresiones de los anuncios.', correcta: false, retro: 'Las impresiones están antes del registro.' },
        { texto: 'La permanencia de los nuevos usuarios en el tiempo.', correcta: true, retro: 'Correcto: los captados por campaña pueden abandonar antes [4].' },
        { texto: 'El costo por clic de cada uno de los anuncios.', correcta: false, retro: 'Sirve para optimizar, no para saber si funcionó.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 6, titulo: 'Piensa en el resultado clínico', texto: 'Revisa el caso clínico de asma y anota qué conducta del paciente debería mover un programa digital de educación.', boton: 'Ver el caso de asma', ruta: '/casos-clinicos/asma' },
    { titulo: 'Repasa la atención farmacéutica', texto: 'El examen de atención farmacéutica te ayuda a pensar qué resultados importan en la educación de un paciente.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Forero rehace el informe',
    enunciado: 'El sitio de educación en asma tiene un informe con impresiones, «me gusta» y rebote. La gerente quiere saber si el programa ayuda a los pacientes.',
    pasos: [
      { titulo: 'Objetivo', accion: 'Define la meta: que los pacientes usen mejor su inhalador.', porque: 'Cada métrica debe ser coherente con el objetivo [3].' },
      { titulo: 'Depuración', accion: 'Quita el total de impresiones sumadas de todos los medios.', porque: 'Las cifras combinadas son ambiguas [3].' },
      { titulo: 'Conversión', accion: 'Mide qué porcentaje de usuarios se inscribe en el curso corto del sitio.', porque: 'La conversión mide la meta de la página [2].' },
      { titulo: 'Permanencia', accion: 'Agrega los usuarios activos a los 30 días, por canal de origen.', porque: 'Los captados por campaña pueden abandonar antes [4].' },
      { titulo: 'Resultado y datos', accion: 'Mide la aprobación de un cuestionario y reporta solo cifras agregadas.', porque: 'Los datos de salud son sensibles [6].' },
    ],
    conclusion: 'El nuevo tablero tiene menos números, pero cada uno responde a una pregunta del programa.',
  },
  practica: {
    titulo: 'Un boletín sobre hipertensión',
    objetivo: [2, 3],
    enunciado: 'Una caja de compensación envía cada mes un boletín por correo con consejos para pacientes con hipertensión. Quiere saber si sirve.',
    preguntas: [
      '¿Qué métrica de proceso incluirías?',
      '¿Qué métrica de compromiso dice si el boletín interesa?',
      '¿Qué medirías para acercarte al resultado?',
    ],
    pistas: [
      'Piensa en los primeros peldaños de la escalera.',
      'Recuerda la tasa de conversión.',
      'Busca un cambio de conocimiento o de conducta.',
    ],
    solucion: [
      'Cuántos correos se entregaron: es el primer peldaño, la entrega [3].',
      'Cuántos lectores cumplen la meta del enlace, como abrir la guía de toma de presión [2].',
      'Un cuestionario breve de conocimiento o la conducta declarada, como medirse la presión en casa [3].',
    ],
  },
  caso: {
    titulo: 'La base de inscritos',
    objetivo: [3, 4],
    contexto: 'La agencia propone cruzar la lista de inscritos al curso de asma con los clics de cada anuncio. Quiere un informe con el nombre de cada persona y el anuncio que la trajo.',
    pregunta: '¿Qué hace Forero?',
    opciones: [
      { texto: 'Lo acepta, porque así la atribución será exacta.', correcta: false, retro: 'Inscribirse en un programa de asma revela un dato de salud [6].' },
      { texto: 'Pide códigos por canal y reportes agregados sin nombres.', correcta: true, retro: 'Correcto: atribuye por canal sin exponer a nadie [3,6].' },
      { texto: 'Elimina la atribución y mide solo el total de impresiones.', correcta: false, retro: 'Las cifras combinadas son ambiguas [3].' },
    ],
  },
  errores: [
    { error: 'Declarar éxito por el número de «me gusta».', correccion: 'No se sabe si el compromiso se relaciona con el cambio de conducta [3].' },
    { error: 'Juzgar todo rebote alto como un fracaso.', correccion: 'Si la meta cabe en una página, el rebote no es útil [2].' },
    { error: 'Contar registros sin medir la permanencia.', correccion: 'La mitad de los usuarios de un programa dejó de usarlo a los 21 días [4].' },
    { error: 'Reportar el total de impresiones de todos los medios.', correccion: 'Las cifras combinadas son ambiguas sobre cómo se calcularon [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los niveles de la escalera de métricas?', respuesta: 'Entrega y conciencia, compromiso, conocimiento y actitudes, primeros intentos y cambio de conducta.' },
    { objetivo: 2, pregunta: '¿Qué mide la tasa de conversión?', respuesta: 'Cuántos usuarios cumplen la meta de la página sobre el total de usuarios.' },
    { objetivo: 2, pregunta: '¿Por dónde llegó la mayoría de usuarios al sitio Your COVID Recovery?', respuesta: 'Por un buscador: el 69,97 %.' },
    { objetivo: 3, pregunta: '¿Qué pasó con los usuarios captados por la campaña de 10,000 Steps?', respuesta: 'Tuvieron un 39 % más de riesgo de dejar de usar el programa.' },
    { objetivo: 3, pregunta: '¿Para qué sirve un código de seguimiento distinto por canal?', respuesta: 'Para atribuir los resultados al canal donde la persona vio el mensaje.' },
    { objetivo: 4, pregunta: '¿Qué exige la ley antes de tratar datos de los inscritos?', respuesta: 'Una finalidad legítima informada y la autorización previa e informada del titular.' },
  ],
  resumen: [
    'Las campañas usan muchas métricas, pero suelen quedarse en el proceso y el compromiso [3].',
    'Las métricas web se leen según la meta del sitio; la conversión es la más cercana al propósito [2].',
    'Atraer no es retener: los captados por una campaña pueden abandonar antes [4].',
    'Un buen tablero usa pocas métricas simples, sube hacia el resultado y reporta datos agregados [3,6].',
  ],
  referencias: [BALDWIN, FUNDINGSLAND, CHAN, RAYWARD, ARSHANAPALLY, LEY1581],
  keywords: ['analítica web', 'métricas de resultado', 'tablero de indicadores', 'canales propios', 'tasa de conversión', 'marketing digital farmacéutico'],
};
