/**
 * Unidad 3, clase 3. Comunidades de pacientes y programas de apoyo.
 *
 * Fuentes leídas en esta tarea: Katsarava y otros, 2015, programa CARE en
 * esclerosis múltiple, con su figura 2 y su declaración de intereses;
 * Bujanda-Sainz de Murieta y otros, 2024, comunidades en línea de personas
 * con diabetes tipo 2; Khabsa y otros, 2020, relaciones financieras de
 * representantes y organizaciones de pacientes; Mulinari y otros, 2020,
 * pagos a organizaciones de pacientes en Suecia; Pashley y otros, 2022,
 * transparencia en los países nórdicos, con su figura 1; Resolución 1896 de
 * 2023, definición y artículos 19 a 21; Resolución 2881 de 2018, artículos
 * 5 y 7; Ley 1581 de 2012, artículos 5 y 6.
 *
 * Escobar, su laboratorio y el programa de Riohacha son ficticios.
 */
import { KATSARAVA, RES1896, BUJANDA, RES2881, LEY1581, KHABSA, MULINARI, PASHLEY } from './fuentes.mjs';

export default {
  titulo: 'Comunidades de pacientes y programas de apoyo',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 3 del Curso de Marketing Digital Farmacéutico. Un programa de apoyo puede ayudar a un paciente a entender su enfermedad y a seguir su tratamiento. También puede convertirse en un canal de promoción disfrazado. En esta clase vas a diseñar un programa que eduque sin promocionar.',
  },
  objetivo: 'Al terminar vas a poder diseñar un programa de apoyo a pacientes que eduque sin promocionar.',
  gancho: {
    titulo: 'Un grupo de pacientes muy tentador',
    texto: 'Escobar trabaja en el área médica de un laboratorio que fabrica una insulina. Con una clínica de Riohacha prepara un programa para pacientes con diabetes tipo 2 que empiezan a inyectarse. Mercadeo propone usar el grupo en línea del programa para enviar cupones de descuento y recordar la marca. Además, quiere financiar a la asociación de pacientes de la ciudad.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/adherencia-en-un-programa-de-apoyo-a-pacientes.webp', ancho: 556, alto: 371,
      credito: { fuente: 'Katsarava Z, Ehlken B, Limmroth V, et al. BMC Neurol. 2015;15:170, figura 2', url: 'https://doi.org/10.1186/s12883-015-0426-x', licencia: 'CC BY 4.0', cambios: 'Se quitó el título del eje vertical, que tenía una errata.' },
      alt: 'Barras en inglés con la calificación media de adherencia a los 3, 6, 9 y 12 meses en pacientes con esclerosis múltiple que participaron o no en un programa de apoyo.',
      pie: 'Negro son los participantes, participants; gris, los que no participaron, non-participants. El eje vertical es la calificación de adherencia del neurólogo: 1 es excelente y 10 muy mala, así que más bajo es mejor. La diferencia no fue estadísticamente significativa [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/palabras-en-descripciones-de-pagos-a-organizaciones-de-pacientes.webp', ancho: 740, alto: 364,
      credito: { fuente: 'Pashley D, Ozieranski P, Mulinari S. Int J Health Serv. 2022;52(3):347–62, figura 1', url: 'https://doi.org/10.1177/00207314221083871', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con el porcentaje de descripciones de pagos a organizaciones de pacientes según su número de palabras en Dinamarca, Finlandia, Noruega y Suecia entre 2017 y 2019.',
      pie: 'Cada color es un país: DEN Dinamarca, FIN Finlandia, NOR Noruega y SWE Suecia. El eje horizontal, word count, es el número de palabras con que la empresa describió cada pago. Suecia explicaba sus pagos con más detalle [8].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que la mayoría de las organizaciones de pacientes que reciben dinero de la industria lo dice en su página web?', respuesta: 'No. En una revisión, entre las organizaciones con evidencia de financiación de la industria, la mediana que lo reconocía en su sitio web fue apenas el 29 %.' },
  ],
  objetivos: [
    'Distinguir un programa de apoyo a pacientes de una acción de promoción.',
    'Definir los componentes educativos y de seguimiento de un programa de apoyo.',
    'Valorar con cautela los resultados de un programa y de una comunidad en línea.',
    'Aplicar las reglas de transparencia y de datos a la relación con organizaciones de pacientes.',
  ],
  conceptos: [
    { icono: 'Hand', termino: 'Programa de apoyo a pacientes', definicion: 'Programa que da al paciente diagnosticado y con prescripción herramientas para entender su enfermedad o su tratamiento, sin publicidad ni promoción [2].' },
    { icono: 'Users', termino: 'Comunidad en línea de pacientes', definicion: 'Espacio virtual donde personas con la misma condición interactúan, observan cómo actúan otros y se apoyan [3].' },
    { icono: 'Landmark', termino: 'Organización de pacientes', definicion: 'Entidad que agrupa y representa a pacientes o cuidadores; en Colombia es receptora de transferencias de valor que se reportan [4].' },
    { icono: 'ShieldCheck', termino: 'Dato sensible', definicion: 'Dato que afecta la intimidad de una persona, como los relativos a su salud; su tratamiento exige autorización explícita [5].' },
  ],
  mapa: {
    centro: 'Programas de apoyo y comunidades',
    ramas: [
      { titulo: 'Qué es', icono: 'Hand', nodos: ['Educación', 'Seguimiento', 'Sin promoción'] },
      { titulo: 'Componentes', icono: 'ClipboardList', nodos: ['Entrenamiento', 'Mismo profesional', 'Contacto periódico'] },
      { titulo: 'Evidencia', icono: 'Search', nodos: ['Estudios observacionales', 'Comunidades en línea', 'Quién financia'] },
      { titulo: 'Transparencia', icono: 'Eye', nodos: ['Reporte de pagos', 'Organizaciones de pacientes', 'Datos sensibles'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es un programa de apoyo y qué no es',
      parrafos: [
        'La norma colombiana define el programa de apoyo a pacientes en materia de medicamentos [2]. Es el que pone a disposición del paciente diagnosticado y con prescripción las herramientas para entender su enfermedad o su tratamiento [2].',
        'Debe basarse en la educación, la concientización y el seguimiento farmacoterapéutico [2]. Su fin es que el comportamiento del paciente coincida con las recomendaciones del médico o del personal de salud [2]. En estos programas no se puede hacer publicidad ni promoción de medicamentos [2].',
        'El programa es información no publicitaria. Lo realiza un prestador de servicios de salud acompañado del titular del registro sanitario [2]. Puede buscar el uso racional del medicamento, mejorar la adherencia o dar pautas sobre almacenamiento, administración y disposición final [2].',
        'La norma es tajante: en la información no publicitaria, el titular no puede incluir bajo ninguna premisa mensajes promocionales [2]. Un cupón de descuento o un recordatorio de marca dentro del programa rompe esa regla.',
      ],
    },
    {
      titulo: 'Cómo se ve un programa por dentro',
      parrafos: [
        'Un ejemplo documentado es el programa CARE para pacientes alemanes con esclerosis múltiple que se aplicaban interferón beta una vez por semana [1]. Ofrecía entrenamiento personal para la inyección, asesoría por teléfono o en persona, educación y espacios para compartir experiencias [1].',
        'El programa se apoyaba en enfermeras especializadas en esclerosis múltiple [1]. Ellas educaban sobre la enfermedad, el tratamiento y la motivación para seguirlo [1]. En las primeras semanas entrenaban la técnica de inyección y daban consejos para tolerarla mejor [1].',
        'Después del entrenamiento, la misma enfermera acompañaba a cada paciente, lo motivaba y vigilaba su adherencia [1]. Lo hacía en reuniones periódicas o por teléfono [1]. El programa se ofrecía en la primera visita, y cada paciente decidía si participaba [1].',
        'Ese diseño tiene tres piezas que sirven de modelo: entrenar en lo difícil, mantener a la misma persona de referencia y hacer contacto periódico. Ninguna necesita mencionar la marca para funcionar.',
      ],
    },
    {
      titulo: 'Qué resultados se pueden esperar',
      parrafos: [
        'El estudio de CARE siguió a 731 pacientes, y 640 completaron doce meses [1]. A los doce meses, el 37 % había participado de forma continua en el programa, el 19 % de forma temporal y el 40 % no había participado [1].',
        'Los participantes fueron calificados como adherentes con más frecuencia: 84,2 % frente a 79,6 % [1]. Pero la diferencia no fue estadísticamente significativa [1]. Las recaídas anuales bajaron 58 % tanto en quienes participaron como en quienes no [1]. En todo el grupo, la tasa pasó de 1,3 recaídas por año antes del estudio a 0,4 durante el seguimiento [1]. Al año, el 96,3 % de los pacientes con datos seguía siendo adherente [1].',
        'Donde sí hubo diferencia fue en los costos. A los seis meses, el costo por paciente bajó 2151 euros en los participantes y 1131 euros en los demás [1]. Los autores concluyen que participar se asoció con mejor adherencia y menores costos [1].',
        'Hay que leer esto con cautela. Era un estudio observacional, sin asignación al azar, y los pacientes elegían si participaban [1]. Además, cinco autores eran empleados del laboratorio que fabricaba el medicamento, y ese laboratorio financió la evaluación económica [1].',
      ],
    },
    {
      titulo: 'Las comunidades en línea',
      parrafos: [
        'Las personas con diabetes deben vigilarse a diario y tomar muchas decisiones, y a veces necesitan más apoyo del que les dan los profesionales [3]. Las comunidades en línea ofrecen apoyo entre pares [3].',
        'Una revisión buscó estudios sobre comunidades en línea de personas con diabetes tipo 2 [3]. De 1821 documentos, solo 6 cumplieron los criterios [3]. La evidencia es todavía escasa.',
        'El único ensayo con grupo de comparación incluyó a 89 pacientes en Corea del Sur [3]. En esa comunidad, enfermeras publicaban información de autocuidado y daban apoyo interactivo [3]. En quienes no usaban insulina, la hemoglobina glicosilada fue más baja a los tres y a los seis meses: 6,31 % frente a 7,28 % al sexto mes [3].',
        'Otro estudio, sin grupo de comparación, mostró resultados mixtos. El 37,5 % bajó más de 0,5 puntos su hemoglobina glicosilada, pero el 20,8 % la subió [3]. El resultado más sólido de la revisión vino de una comunidad guiada por enfermeras.',
        'Aun con pocos estudios, los autores destacan el valor de estas comunidades para comunicarse, manejar mejor la diabetes y sentirse mejor [3]. Algunas funcionan en grupos de Facebook; otra la creó una organización sin ánimo de lucro y tiene un grupo en español [3]. Piden estudios más largos para saber si el efecto se sostiene [3].',
      ],
    },
    {
      titulo: 'El dinero detrás de las organizaciones de pacientes',
      parrafos: [
        'Las organizaciones de pacientes suelen recibir dinero de la industria. Una revisión sistemática reunió 23 estudios [6]. En las encuestas, la mediana de organizaciones que reportó financiación de la industria fue del 62 %; en las revisiones de sus sitios web, del 75 % [6].',
        'Pocas lo hacen visible. Entre las organizaciones con evidencia de esa financiación, la mediana que lo reconocía en su sitio web fue del 29 % [6]. En dos estudios sobre procesos regulatorios, el 25 % y el 19 % de los representantes que hablaron tenían relaciones financieras con la industria [6]. Los autores concluyen que estas relaciones son comunes, pueden no declararse y necesitan reglas más estrictas [6].',
        'En Suecia, entre 2014 y 2018, 46 empresas reportaron pagos por 6.449.224 euros a 77 organizaciones de pacientes [7]. Diez empresas aportaron el 67 % [7]. Las empresas financiaban sobre todo a organizaciones de enfermedades ligadas a sus propios medicamentos [7]. Cáncer, enfermedades endocrinas y metabólicas, e infecciones concentraron el 63 % de los medicamentos nuevos y el 56 % del dinero [7]. Predominaron los pagos pequeños, muchos para cubrir eventos de las organizaciones [7].',
        'Reportar no siempre basta. En Noruega y Finlandia, los datos de financiación eran difíciles de encontrar y a veces parecían incompletos [8]. En Suecia, el 95,4 % de las descripciones de pago tenía más de cinco palabras; en Finlandia y Noruega, poco menos de la mitad [8]. Los autores proponen que los reportes sean fáciles de encontrar, accesibles, comparables y reutilizables [8].',
      ],
    },
    {
      titulo: 'Diseñar sin promocionar en Colombia',
      parrafos: [
        'En Colombia, las organizaciones de pacientes o cuidadores son receptoras de transferencias de valor [4]. El financiamiento de programas de pacientes es una de las modalidades que se reportan, incluidos los que hace directamente la empresa [4]. Se reporta cuando la suma supera un salario mínimo mensual [4].',
        'Un programa de apoyo maneja datos de salud. La ley los considera datos sensibles, y su tratamiento está prohibido salvo excepciones como la autorización explícita del titular [5]. Por eso el registro al programa necesita esa autorización desde el primer día.',
        'El programa puede tener un sitio web oficial con información no publicitaria para pacientes y cuidadores [2]. Esa información debe corresponder a lo aprobado en el registro sanitario [2]. El titular debe informar antes al Invima el sitio web o el material impreso que usará, para que la autoridad haga su control posterior [2].',
        'Con esto, Escobar decide. El programa lo opera la clínica, con educación, entrenamiento y llamadas de una enfermera. El grupo en línea lo modera esa enfermera y no recibe cupones ni recordatorios de marca. El apoyo a la asociación se reporta y la asociación lo publica.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Programa de apoyo o promoción',
      alt: 'Tabla que compara cinco rasgos de un programa de apoyo a pacientes con los de una acción de promoción.',
      columnas: ['Rasgo', 'Programa de apoyo', 'Promoción'],
      filas: [
        ['Para quién', 'Paciente ya diagnosticado y con prescripción', 'Cualquier consumidor'],
        ['Contenido', 'Enfermedad, tratamiento y su uso adecuado', 'Beneficios del producto'],
        ['Quién lo opera', 'Un prestador de salud con el titular', 'El área comercial'],
        ['Mensajes de marca', 'No se permiten', 'Son el centro'],
        ['Fin', 'Que el paciente siga las recomendaciones', 'Que compre el producto'],
      ],
      fuente: 'Resolución 1896 de 2023 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cuánto bajó el costo por paciente en seis meses',
      alt: 'Barras con la reducción del costo por paciente a los seis meses: 2151 euros en participantes del programa y 1131 euros en no participantes.',
      eje: 'Reducción del costo por paciente, en euros',
      barras: [
        { etiqueta: 'Participantes', valor: 2151, rotulo: '2151 €', tono: 'bien' },
        { etiqueta: 'No participantes', valor: 1131, rotulo: '1131 €', tono: 'normal' },
      ],
      nota: 'Estudio observacional en Alemania; el laboratorio fabricante financió la evaluación económica.',
      fuente: 'Katsarava y otros, 2015 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Esta acción cabe en el programa de apoyo?',
      alt: 'Flujo de dos preguntas para decidir si una acción puede formar parte de un programa de apoyo a pacientes.',
      preguntas: [
        {
          pregunta: '¿Incluye un mensaje de marca, un precio o un descuento?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Queda fuera del programa [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Ayuda a entender la enfermedad, usar bien el tratamiento o seguirlo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Cabe, con autorización para los datos y con reporte de los pagos [4,5].', tono: 'bien' },
            { cuando: 'No', hacer: 'Replantéala o déjala fuera.', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'info',
      titulo: 'Financiar no es malo; ocultarlo sí',
      texto: 'Apoyar a una organización de pacientes es legítimo. Lo que daña la confianza es no reportarlo y no hacerlo visible. En Colombia, ese financiamiento se reporta como transferencia de valor.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la norma colombiana, ¿qué no puede hacerse en un programa de apoyo a pacientes?',
      opciones: [
        { texto: 'Educar al paciente sobre su enfermedad.', correcta: false, retro: 'La educación es la base del programa.' },
        { texto: 'Hacer publicidad o promoción de medicamentos.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Hacer seguimiento farmacoterapéutico.', correcta: false, retro: 'El seguimiento es parte del programa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué hay que leer con cautela los resultados del programa CARE?',
      opciones: [
        { texto: 'Porque solo incluyó a un puñado de pacientes durante un mes.', correcta: false, retro: 'Siguió a 731 pacientes hasta por un año.' },
        { texto: 'Porque era observacional y lo respaldó el fabricante.', correcta: true, retro: 'Exacto: los pacientes elegían participar, y cinco autores eran empleados del laboratorio [1].' },
        { texto: 'Porque las recaídas subieron en quienes sí participaron.', correcta: false, retro: 'Las recaídas bajaron 58 % en ambos grupos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Entre las organizaciones de pacientes con financiación de la industria, ¿qué mediana lo reconocía en su sitio web?',
      opciones: [
        { texto: 'El 29 %.', correcta: true, retro: 'Correcto [6].' },
        { texto: 'Cerca del 90 % de ellas.', correcta: false, retro: 'Fue mucho menos.' },
        { texto: 'Todas, porque era una obligación.', correcta: false, retro: 'La mayoría no lo hacía visible.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Piensa en el entrenamiento', texto: 'Abre la ficha de la metformina y anota qué dudas de uso podría resolver una enfermera en la primera semana de un programa de apoyo.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la atención farmacéutica', texto: 'El seguimiento farmacoterapéutico es la base de un programa de apoyo. El examen de atención farmacéutica te ayuda a repasarlo.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El programa de Escobar',
    enunciado: 'Escobar debe decidir qué entra en el programa para pacientes que empiezan insulina en Riohacha.',
    pasos: [
      { titulo: 'Quién opera', accion: 'La clínica opera el programa y el laboratorio lo acompaña.', porque: 'Así lo define la norma para este tipo de información no publicitaria [2].' },
      { titulo: 'Componentes', accion: 'Entrenamiento en la inyección, una enfermera de referencia y llamadas periódicas.', porque: 'Son las piezas de un programa documentado [1].' },
      { titulo: 'Comunidad', accion: 'El grupo en línea lo modera la enfermera, sin cupones ni recordatorios de marca.', porque: 'El resultado más sólido vino de una comunidad guiada por enfermeras, y el programa no admite promoción [2,3].' },
      { titulo: 'Datos y dinero', accion: 'Pide autorización explícita para los datos y reporta el apoyo a la asociación.', porque: 'Los datos de salud son sensibles, y ese apoyo se reporta como transferencia de valor [4,5].' },
    ],
    conclusion: 'El programa educa y acompaña; la marca y el descuento quedan fuera.',
  },
  practica: {
    titulo: 'Un programa para pacientes con asma',
    objetivo: [1, 2],
    enunciado: 'Un laboratorio que fabrica un inhalador quiere crear con una IPS un programa de apoyo para pacientes con asma.',
    preguntas: [
      '¿Qué componentes incluirías?',
      '¿Qué acción propuesta por mercadeo dejarías fuera?',
      '¿Quién debería operar el programa?',
    ],
    pistas: [
      'Piensa en lo que hacían las enfermeras de CARE.',
      'Recuerda qué no admite la información no publicitaria.',
      'Revisa el primer tipo de información no publicitaria.',
    ],
    solucion: [
      'Entrenamiento en la técnica del inhalador, una persona de referencia y contacto periódico [1].',
      'Cualquier mensaje de marca, precio o descuento [2].',
      'La IPS, acompañada del titular del registro [2].',
    ],
  },
  caso: {
    titulo: 'La invitación a la asociación',
    objetivo: [3, 4],
    contexto: 'El laboratorio de Escobar paga el evento anual de la asociación de pacientes con diabetes de Riohacha. La asociación pregunta si debe mencionarlo.',
    pregunta: '¿Qué le responde Escobar?',
    opciones: [
      { texto: 'Que no hace falta, porque es una donación pequeña.', correcta: false, retro: 'Ocultarlo es lo que daña la confianza [6].' },
      { texto: 'Que el laboratorio lo reportará y la asociación debería publicarlo.', correcta: true, retro: 'Correcto: es una transferencia de valor que se reporta, y hacerlo visible protege a ambos [4,6].' },
      { texto: 'Que a cambio el evento debe mostrar la marca de la insulina.', correcta: false, retro: 'Eso convierte el apoyo en promoción.' },
    ],
  },
  errores: [
    { error: 'Usar el grupo del programa para enviar cupones o recordar la marca.', correccion: 'En la información no publicitaria no caben mensajes promocionales [2].' },
    { error: 'Presentar los resultados de un estudio observacional como prueba de efecto.', correccion: 'En CARE la diferencia de adherencia no fue significativa y el estudio lo respaldó el fabricante [1].' },
    { error: 'Financiar a una organización de pacientes sin reportarlo.', correccion: 'El financiamiento de programas de pacientes se reporta como transferencia de valor [4].' },
    { error: 'Registrar pacientes sin autorización para sus datos de salud.', correccion: 'Son datos sensibles y requieren autorización explícita [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué debe basarse un programa de apoyo a pacientes según la norma?', respuesta: 'En la educación, la concientización y el seguimiento farmacoterapéutico.' },
    { objetivo: 2, pregunta: '¿Qué hacían las enfermeras del programa CARE después del entrenamiento?', respuesta: 'Acompañaban a cada paciente, lo motivaban y vigilaban su adherencia, en reuniones o por teléfono.' },
    { objetivo: 3, pregunta: '¿Cuántos estudios encontró la revisión sobre comunidades en línea de personas con diabetes tipo 2?', respuesta: 'Seis, de 1821 documentos.' },
    { objetivo: 4, pregunta: '¿Qué parte de la financiación a organizaciones de pacientes en Suecia aportaron diez empresas?', respuesta: 'El 67 %.' },
    { objetivo: 4, pregunta: '¿Cuándo se reporta en Colombia el financiamiento de un programa de pacientes?', respuesta: 'Cuando la suma supera un salario mínimo mensual.' },
  ],
  resumen: [
    'Un programa de apoyo educa y acompaña al paciente diagnosticado, sin publicidad ni promoción [2].',
    'Entrenar, mantener una persona de referencia y hacer contacto periódico son piezas de un buen programa [1].',
    'La evidencia de programas y comunidades es prometedora pero limitada, y hay que mirar quién la financia [1,3].',
    'El apoyo a organizaciones de pacientes es común y poco visible; en Colombia se reporta [4,6].',
  ],
  referencias: [KATSARAVA, RES1896, BUJANDA, RES2881, LEY1581, KHABSA, MULINARI, PASHLEY],
  keywords: ['programas de apoyo a pacientes', 'comunidades de pacientes', 'organizaciones de pacientes', 'información no publicitaria', 'transferencias de valor', 'marketing digital farmacéutico'],
};
