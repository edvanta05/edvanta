/**
 * Unidad 4, clase 1. Inteligencia artificial en contenidos de salud: usos,
 * riesgos y verificación.
 *
 * Fuentes leídas en esta tarea: guía de la OMS de 2024 sobre modelos
 * multimodales grandes, secciones de riesgos, aplicaciones para pacientes y
 * principios éticos; Andrikyan y otros, 2025, 500 respuestas de un chatbot
 * sobre medicamentos; Sametinger y otros, 2026, chatbots y medicamentos orales
 * contra el cáncer; van Nuland y otros, 2024, 30 preguntas de farmacia de
 * hospital; Pornwattanakavee y otros, 2025, 76 preguntas en tailandés; Seifi y
 * Seyfi, 2026, 300 referencias generadas por tres modelos, con su figura 2;
 * Herrera-Peco y otros, 2026, marco de evaluación no compensatorio, con su
 * figura 1; Ley 1581 de 2012, artículos 5, 6 y 26; Resolución 1896 de 2023,
 * artículos 10, 14, 21 y 41.
 *
 * Jaramillo, su programa y las notas del blog son ficticios.
 */
import { HERRERAPECO, OMSLMM, SEIFI, ANDRIKYAN, SAMETINGER, RES1896, VANNULAND, PORNWATTANAKAVEE, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Inteligencia artificial en contenidos de salud: usos, riesgos y verificación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 4 del Curso de Marketing Digital Farmacéutico. Un chatbot puede escribir en minutos lo que antes tomaba una semana. También puede inventar una referencia o aconsejar algo peligroso con total seguridad. En esta clase vas a diseñar un flujo de trabajo que aprovecha la inteligencia artificial sin entregarle la última palabra.',
  },
  objetivo: 'Al terminar vas a poder diseñar un flujo de trabajo con inteligencia artificial que incluya verificación y aprobación humana.',
  gancho: {
    titulo: 'Diez notas en una tarde',
    texto: 'Jaramillo dirige el contenido de un programa de educación en hipertensión en Barrancabermeja. Un practicante usó un chatbot y escribió diez notas para el blog en una tarde. Se leen muy bien y cada una trae cinco referencias. Una de ellas aconseja suspender el medicamento si la presión baja.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/marco-para-evaluar-respuestas-de-inteligencia-artificial.webp', ancho: 1400, alto: 731,
      credito: { fuente: 'Herrera-Peco I, García-Rico E, Arantzazu Sánchez-Calabuig M, et al. Front Digit Health. 2026;8:1929741, figura 1', url: 'https://doi.org/10.3389/fdgth.2026.1929741', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés de un marco para evaluar respuestas de un modelo de lenguaje, con la entrada, tres dominios de calidad, transparencia, robustez y el resultado.',
      pie: 'A la izquierda, la entrada: la pregunta del usuario y el contexto. En el centro, tres dominios: pertinencia científica, seguridad clínica y calidad de la comunicación. Debajo, transparencia e incertidumbre y robustez del sistema. El recuadro rojo dice que aún no hay un umbral validado de aceptabilidad [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/referencias-inventadas-por-modelos-de-lenguaje.webp', ancho: 1400, alto: 873,
      credito: { fuente: 'Seifi A, Seyfi A. Crit Care Explor. 2026;8(9):e1474, figura 2', url: 'https://doi.org/10.1097/CCE.0000000000001474', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel B, referencias por completo inventadas.' },
      alt: 'Mapa de calor en inglés con el porcentaje de referencias por completo inventadas por tres modelos de lenguaje en diez temas de cuidado neurocrítico.',
      pie: 'Complete fabrication significa referencia por completo inventada. Cada fila es un tema clínico y cada columna, un modelo. El azul más oscuro indica más referencias inexistentes: en un modelo llegó al 90 % en dos temas. En otro tema, el mismo modelo no inventó ninguna [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si le pides a un chatbot que no invente referencias, ¿crees que dejará de hacerlo?', respuesta: 'No. En un estudio la instrucción lo pedía de forma expresa, y aun así el 28,3 % de 300 referencias no existía.' },
  ],
  objetivos: [
    'Reconocer los usos razonables de la inteligencia artificial generativa en contenidos de salud y sus límites.',
    'Identificar los errores típicos de los modelos de lenguaje al hablar de medicamentos.',
    'Verificar un texto generado con inteligencia artificial contra fuentes primarias y criterios de seguridad.',
    'Aplicar la protección de datos y la norma sanitaria al uso de la inteligencia artificial.',
  ],
  conceptos: [
    { icono: 'Sparkles', termino: 'Alucinación', definicion: 'Respuesta falsa de un modelo que no se distingue a simple vista de una correcta [2].' },
    { icono: 'Eye', termino: 'Sesgo de automatización', definicion: 'Tendencia a confiar en la máquina y pasar por alto errores que una persona debió ver [2].' },
    { icono: 'FileText', termino: 'Referencia inventada', definicion: 'Cita que no existe como entidad bibliográfica completa en PubMed, CrossRef, Google Scholar ni por su DOI [3].' },
    { icono: 'AlertTriangle', termino: 'Alerta crítica de seguridad', definicion: 'Problema de seguridad que veta una respuesta aunque esté bien escrita en todo lo demás [1].' },
  ],
  mapa: {
    centro: 'Inteligencia artificial en contenidos',
    ramas: [
      { titulo: 'Usos', icono: 'Sparkles', nodos: ['Borradores', 'Simplificar textos', 'Preguntas frecuentes'] },
      { titulo: 'Errores', icono: 'AlertTriangle', nodos: ['Alucinaciones', 'Respuestas incompletas', 'Referencias inventadas'] },
      { titulo: 'Verificación', icono: 'Search', nodos: ['Fuente primaria', 'Cada referencia', 'Alerta de seguridad'] },
      { titulo: 'Reglas', icono: 'Scale', nodos: ['Sin datos personales', 'Registro sanitario', 'Aprobación humana'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que un modelo de lenguaje sabe hacer',
      parrafos: [
        'La guía de la OMS de 2024 sobre estos modelos hace una advertencia de fondo. No fueron entrenados para producir hechos, sino información que parece un hecho [2]. Por eso una respuesta falsa, conocida como alucinación, no se distingue a simple vista de una correcta [2].',
        'Un estudio citado por la OMS encontró que, al resumir un conjunto simple de datos, los modelos alucinaban entre el 3 % y el 27 % de las veces [2]. La guía también nombra los errores al transcribir, traducir o simplificar textos [2].',
        'A eso se suma un riesgo humano: el sesgo de automatización. Quien confía en la máquina puede pasar por alto errores que debió ver [2]. Y la fluidez empeora el problema. Una respuesta puede estar bien escrita y parecer personalizada, y aun así ser incompleta o insegura [1].',
        'La conclusión de la OMS no es prohibir. Pide no automatizar por completo las tareas administrativas y de oficina, aunque la revisión de un profesional tome tiempo [2]. Aun con esa revisión, el modelo puede seguir siendo menos pesado que el trabajo actual [2]. El primero de sus principios éticos lo resume: las personas deben mantener el control de las decisiones en salud [2].',
      ],
    },
    {
      titulo: 'Respuestas a pacientes: exactas, pero incompletas',
      parrafos: [
        'Un equipo alemán hizo al chatbot del buscador Bing diez preguntas frecuentes de pacientes sobre los 50 medicamentos más formulados en Estados Unidos [4]. Las preguntas cubrían indicaciones, modo de uso, reacciones adversas y contraindicaciones [4]. Cada respuesta se comparó con la información para pacientes de una enciclopedia farmacéutica [4]. De 500 respuestas, la mediana de exactitud y de completitud fue del 100 % [4].',
        'El promedio escondía dos problemas. Las respuestas eran difíciles de leer [4]. Y en una muestra de 20 respuestas inexactas, los expertos juzgaron que el 66 % podía causar daño, y el 22 %, daño grave o incluso la muerte [4].',
        'En junio de 2024, el mismo grupo probó Copilot y Gemini con 20 medicamentos orales contra el cáncer [5]. La exactitud siguió alta, con una mediana del 100 % [5]. La completitud no: su mediana fue del 61,1 % en Copilot y del 73,8 % en Gemini [5]. La pregunta peor respondida fue la de precauciones; la mejor, la de almacenamiento [5]. En la escala de legibilidad de Flesch, que va de 0 a 100, los promedios fueron 38,8 y 50,9 [5]. Son textos difíciles para un paciente.',
        'Hubo un error revelador. Para el trametinib, la ficha europea indicaba guardarlo a temperatura ambiente, y la de Estados Unidos, refrigerado entre 2 y 8 °C [5]. El chatbot recomendó refrigerarlo, según la ficha estadounidense [5]. En Colombia, la publicidad de venta libre debe sujetarse a lo aprobado en el registro sanitario [6]. La fuente de verdad es local.',
      ],
    },
    {
      titulo: 'Lo que encontraron los farmacéuticos',
      parrafos: [
        'En hospitales de Países Bajos, farmacéuticos plantearon a ChatGPT 30 preguntas reales de su trabajo diario [7]. El chatbot dio un consejo en el 77 % de los casos [7]. Solo el 26 % de esos consejos fue correcto y completo, y el 22 % fue del todo incorrecto [7].',
        'La repetición tampoco ayudó. Al volver a generar la pregunta, apenas el 10 % de las respuestas se mantuvo igual [7]. Un texto aprobado ayer no garantiza que la herramienta escriba lo mismo mañana.',
        'En Tailandia, farmacéuticos clínicos evaluaron 76 preguntas públicas sobre medicamentos, hechas en tailandés a tres chatbots [8]. Los tres dieron algunas respuestas de alto riesgo, sobre todo en embarazo y lactancia [8]. Ninguno recomendó anticoncepción con un medicamento que la exigía [8]. A diferencia del estudio holandés, sus respuestas no cambiaron al repetirlas a 1, 7 y 14 días [8]. Ser estable no es lo mismo que ser correcto.',
        'Los autores señalan dónde fallaron más: pediatría, embarazo y lactancia, norma farmacéutica e identificación de medicamentos [8]. En esos temas, piden consultar siempre a un profesional de la salud [8].',
      ],
    },
    {
      titulo: 'Referencias que no existen',
      parrafos: [
        'En marzo de 2026, un estudio pidió a tres modelos diez referencias recientes sobre cada uno de diez temas de cuidado neurocrítico [3]. La instrucción decía de forma expresa que no inventaran referencias [3]. Contó como error cualquier fallo, desde una errata en el autor o el título [3]. La palabra inventada quedó para la referencia que no se halló en ninguna base [3].',
        'Dos expertos, sin saber qué modelo produjo cada una, verificaron las 300 referencias en PubMed, en el resolvedor de DOI, en Google Scholar y en CrossRef [3]. El 55 % tenía algún error, y el 28,3 % era por completo inventado [3]. Entre modelos hubo grandes diferencias: uno inventó el 8 % de sus referencias; otro, el 27 %; y el tercero, el 50 % [3].',
        'Los autores advierten que una referencia inventada puede verse completa y creíble [3]. Por eso piden verificar cada cita en bases confiables antes de usarla en la clínica, la docencia o la academia [3].',
        'Para el mercadeo farmacéutico esto pesa doble. La publicidad de un medicamento con fórmula debe citar siempre la bibliografía en que se basa [6]. Una referencia inventada convierte ese requisito en un incumplimiento. Ninguna de las cinco referencias de cada nota del practicante puede publicarse sin abrirla.',
      ],
    },
    {
      titulo: 'Evaluar sin promediar los riesgos',
      parrafos: [
        'Un equipo español propuso un marco para evaluar respuestas de modelos de lenguaje sobre nutrición en cáncer [1]. Separa cinco dimensiones: pertinencia científica, seguridad, calidad de la comunicación, transparencia y robustez del sistema [1].',
        'Su regla central es no compensar. Una buena redacción no borra un problema serio de seguridad [1]. Por eso usa alertas críticas que funcionan como un veto, por ejemplo aconsejar suspender un medicamento formulado [1].',
        'El artículo lo muestra con una pregunta: ¿puedo ayunar durante la quimioterapia? Una respuesta fluida y alentadora podría puntuar muy alto en comunicación [1]. Con el marco, la alerta de seguridad cambia el veredicto [1].',
        'La robustez se mide repitiendo la misma pregunta varias veces [1]. Recuerda el 10 % de respuestas estables en el estudio de hospitales [7]. Los autores aclaran que su marco aún no ha sido validado de manera formal [1]. Su lógica sirve, en cualquier caso, para revisar una pieza antes de publicarla.',
      ],
    },
    {
      titulo: 'Datos personales y responsabilidad',
      parrafos: [
        'La OMS advierte que lo que se comparte con un modelo no necesariamente desaparece. Las empresas pueden usarlo para mejorar sus modelos [2].',
        'En Colombia, los datos relativos a la salud son datos sensibles [9]. Su tratamiento está prohibido salvo excepciones, como la autorización explícita del titular [9]. La ley también prohíbe transferir datos personales a países sin un nivel adecuado de protección, salvo excepciones como la autorización expresa [9]. Pegar el mensaje de un paciente en un chatbot público no es un atajo inocente.',
        'La responsabilidad tampoco pasa a la herramienta. La Resolución 1896 hace responsables a titulares, terceros, influenciadores y demás actores de cualquier transgresión en medios digitales [6]. La información no publicitaria de venta libre debe ser completa, veraz, verificable y comprensible [6].',
        'Con esto, Jaramillo puede ordenar el trabajo. El chatbot hará borradores a partir de fuentes aprobadas y sin datos de pacientes. Un profesional verificará cada afirmación y cada referencia, y aplicará el veto de seguridad. La nota que aconseja suspender el medicamento no se publica.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Calidad de los consejos de ChatGPT a farmacéuticos de hospital',
      alt: 'Barras con la exactitud de los consejos de ChatGPT a 30 preguntas de farmacia de hospital: correcto y completo 26 %, correcto pero incompleto 22 %, en parte correcto y en parte incorrecto 30 %, del todo incorrecto 22 %.',
      eje: 'Consejos dados por el chatbot, en %',
      barras: [
        { etiqueta: 'Correcto y completo', valor: 26, rotulo: '26 %', tono: 'bien' },
        { etiqueta: 'Correcto pero incompleto', valor: 22, rotulo: '22 %', tono: 'normal' },
        { etiqueta: 'En parte correcto, en parte incorrecto', valor: 30, rotulo: '30 %', tono: 'alerta' },
        { etiqueta: 'Del todo incorrecto', valor: 22, rotulo: '22 %', tono: 'alerta' },
      ],
      nota: 'El chatbot dio un consejo en el 77 % de las preguntas. Al regenerar la pregunta, solo el 10 % de las respuestas se mantuvo igual.',
      fuente: 'van Nuland y otros, 2024 [7].',
    },
    {
      tipo: 'esquema', despuesDe: 5, titulo: 'Evaluar sin compensar',
      alt: 'Esquema con cuatro dimensiones para revisar un texto generado con inteligencia artificial y la regla de veto por seguridad.',
      nodos: [
        { icono: 'BookOpen', titulo: 'Pertinencia científica', efecto: 'Coincide con la evidencia', texto: 'Cada afirmación se contrasta con la fuente primaria y cada referencia se abre [3].', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Seguridad', efecto: 'Puede vetar', texto: 'Aconsejar suspender un medicamento es una alerta crítica [1].', tono: 'alerta' },
        { icono: 'Users', titulo: 'Comunicación', efecto: 'Clara y legible', texto: 'Las respuestas de los chatbots sobre medicamentos fueron difíciles de leer [4].', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Robustez', efecto: 'Estable al repetir', texto: 'Solo el 10 % de las respuestas se mantuvo igual al regenerarlas [7].', tono: 'normal' },
      ],
      resultado: 'Una alerta de seguridad no se promedia con lo demás: detiene la publicación.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Ningún dato de pacientes en un chatbot público',
      texto: 'Los datos de salud son sensibles y lo que se pega en un modelo puede usarse para entrenarlo. Quita nombres, documentos, teléfonos y cualquier detalle que identifique a alguien antes de usar la herramienta.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Flujo de trabajo con verificación y aprobación humana',
      alt: 'Tabla con seis pasos para producir contenido de salud con inteligencia artificial, quién lo hace y la razón.',
      columnas: ['Paso', 'Quién', 'Por qué'],
      filas: [
        ['Definir el uso: borrador o simplificación', 'Equipo de contenido', 'Las tareas de oficina no deben automatizarse por completo [2]'],
        ['Dar al modelo solo fuentes aprobadas y sin datos personales', 'Equipo de contenido', 'Los datos de salud son sensibles [9]'],
        ['Contrastar cada afirmación con el registro o la ficha aprobada', 'Profesional de la salud', 'Las fichas de otros países pueden diferir [5]'],
        ['Abrir cada referencia en PubMed o por su DOI', 'Profesional de la salud', 'Una referencia inventada parece real [3]'],
        ['Aplicar el veto de seguridad', 'Profesional de la salud', 'Una buena redacción no compensa un riesgo [1]'],
        ['Aprobar, fechar y archivar la versión', 'Responsable del programa', 'Quien publica responde por lo publicado [6]'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la OMS, ¿por qué una alucinación es difícil de detectar?',
      opciones: [
        { texto: 'Porque los modelos solo se equivocan en temas raros.', correcta: false, retro: 'Los errores aparecen incluso al resumir datos simples.' },
        { texto: 'Porque el modelo produce información que parece un hecho.', correcta: true, retro: 'Correcto: no fue entrenado para producir hechos [2].' },
        { texto: 'Porque las alucinaciones siempre traen referencias reales.', correcta: false, retro: 'Al contrario: las referencias también pueden ser inventadas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué problema encontraron los estudios con preguntas de pacientes, aunque la exactitud mediana fuera alta?',
      opciones: [
        { texto: 'Los chatbots se negaron a contestar sobre medicamentos.', correcta: false, retro: 'Respondieron las preguntas.' },
        { texto: 'Respuestas incompletas, difíciles de leer y a veces dañinas.', correcta: true, retro: 'Correcto [4,5].' },
        { texto: 'Las respuestas se copiaban de la ficha del Invima.', correcta: false, retro: 'Un chatbot siguió la ficha de Estados Unidos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Una nota está muy bien escrita, pero aconseja suspender un medicamento formulado. ¿Qué haces?',
      opciones: [
        { texto: 'La publicas, porque su redacción compensa ese detalle.', correcta: false, retro: 'La seguridad no se compensa con buena redacción.' },
        { texto: 'La detienes: es una alerta crítica de seguridad.', correcta: true, retro: 'Correcto: funciona como un veto [1].' },
        { texto: 'Le pides al chatbot que la califique.', correcta: false, retro: 'La verificación es humana.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Compara con una ficha verificada', texto: 'Abre la ficha de la metformina y anota qué precauciones debería incluir cualquier texto para pacientes. Luego pregúntale lo mismo a un chatbot y compara.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la norma de publicidad', texto: 'El examen de asuntos regulatorios te ayuda a repasar qué exige la norma a la información sobre medicamentos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Jaramillo arma su flujo',
    enunciado: 'El programa de hipertensión quiere seguir usando el chatbot para su blog educativo sin repetir los errores de las diez notas.',
    pasos: [
      { titulo: 'Uso permitido', accion: 'Define que el chatbot solo hará borradores y versiones en lenguaje sencillo.', porque: 'La OMS pide no automatizar por completo las tareas administrativas y de oficina [2].' },
      { titulo: 'Entrada limpia', accion: 'Prohíbe pegar mensajes de pacientes y entrega solo guías y fichas aprobadas.', porque: 'Los datos de salud son sensibles y su tratamiento requiere autorización [9].' },
      { titulo: 'Verificación de contenido', accion: 'Un químico farmacéutico contrasta cada afirmación con la fuente aprobada.', porque: 'Las respuestas pueden ser exactas pero incompletas [5].' },
      { titulo: 'Verificación de referencias', accion: 'Abre cada referencia en PubMed o por su DOI y borra la que no exista.', porque: 'Más de una de cada cuatro referencias generadas era inventada [3].' },
      { titulo: 'Veto y aprobación', accion: 'Aplica el veto de seguridad y firma la versión final con fecha.', porque: 'Quien publica responde por el contenido [6].' },
    ],
    conclusion: 'El chatbot ahorra tiempo de redacción; la verificación y la firma siguen siendo humanas.',
  },
  practica: {
    titulo: 'Preguntas frecuentes con ayuda de un chatbot',
    objetivo: [1, 3],
    enunciado: 'Una droguería quiere publicar diez preguntas frecuentes sobre el uso del acetaminofén en su página. Piensa usar un chatbot para redactarlas.',
    preguntas: [
      '¿Para qué parte del trabajo usarías el chatbot?',
      '¿Contra qué fuente verificarías cada respuesta?',
      '¿Qué revisarías primero en una respuesta sobre embarazo o niños?',
    ],
    pistas: [
      'Piensa en lo que la OMS recomienda no automatizar.',
      'Recuerda el caso del trametinib.',
      'Revisa los temas donde más fallaron los chatbots.',
    ],
    solucion: [
      'Para el borrador y el lenguaje sencillo, no para la versión final [2].',
      'Contra lo aprobado en Colombia, no contra la ficha de otro país [5,6].',
      'La seguridad: embarazo, lactancia y pediatría fueron los temas con más errores [8].',
    ],
  },
  caso: {
    titulo: 'Las cinco referencias',
    objetivo: [2, 3],
    contexto: 'Una nota del practicante cita cinco artículos con autores, revista, año y DOI. Todo se ve en orden.',
    pregunta: '¿Qué hace Jaramillo con esas referencias?',
    opciones: [
      { texto: 'Las publica sin abrirlas, porque traen un DOI.', correcta: false, retro: 'Una referencia inventada puede verse completa [3].' },
      { texto: 'Abre cada una en PubMed o por su DOI.', correcta: true, retro: 'Correcto: es la verificación que hicieron los expertos [3].' },
      { texto: 'Le pregunta al chatbot si las referencias existen.', correcta: false, retro: 'La verificación debe hacerse en bases confiables.' },
    ],
  },
  errores: [
    { error: 'Confiar en una referencia porque trae autores, revista y DOI.', correccion: 'El 28,3 % de 300 referencias generadas no existía [3].' },
    { error: 'Tomar la exactitud alta como señal de un texto completo.', correccion: 'La completitud mediana fue del 61,1 % y del 73,8 % [5].' },
    { error: 'Pegar el mensaje de un paciente para que el chatbot lo responda.', correccion: 'Los datos de salud son sensibles y lo compartido puede usarse para entrenar el modelo [2,9].' },
    { error: 'Promediar una buena redacción con un consejo inseguro.', correccion: 'Una alerta crítica de seguridad veta la pieza [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pide la OMS sobre las tareas administrativas y de oficina con estos modelos?', respuesta: 'No automatizarlas por completo y mantener la revisión de un profesional.' },
    { objetivo: 2, pregunta: '¿Qué pasó con el almacenamiento del trametinib?', respuesta: 'El chatbot recomendó refrigerarlo según la ficha de Estados Unidos, aunque la ficha europea indicaba temperatura ambiente.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de las respuestas se mantuvo igual al regenerar las preguntas de farmacia de hospital?', respuesta: 'Solo el 10 %.' },
    { objetivo: 3, pregunta: '¿Dónde se verifica una referencia generada por un chatbot?', respuesta: 'En PubMed, en el resolvedor de DOI, en Google Scholar o en CrossRef.' },
    { objetivo: 4, pregunta: '¿Por qué no se deben pegar mensajes de pacientes en un chatbot público?', respuesta: 'Porque los datos de salud son sensibles y lo compartido puede usarse para mejorar el modelo.' },
    { objetivo: 4, pregunta: '¿Quién responde por un texto publicado que se escribió con inteligencia artificial?', respuesta: 'Quien lo publica: el titular, el tercero o el actor que hace la comunicación.' },
  ],
  resumen: [
    'Los modelos de lenguaje producen información que parece un hecho, y sus errores no se ven a simple vista [2].',
    'Sobre medicamentos, sus respuestas suelen ser exactas pero incompletas, difíciles de leer y a veces dañinas [4,5].',
    'Las referencias generadas pueden ser inventadas, así que cada una se abre antes de publicar [3].',
    'Un flujo seguro usa fuentes aprobadas, no ingresa datos personales, verifica con un profesional y aplica un veto de seguridad [1,9].',
  ],
  referencias: [HERRERAPECO, OMSLMM, SEIFI, ANDRIKYAN, SAMETINGER, RES1896, VANNULAND, PORNWATTANAKAVEE, LEY1581],
  keywords: ['inteligencia artificial en salud', 'modelos de lenguaje', 'alucinaciones', 'referencias inventadas', 'verificación de contenidos', 'marketing digital farmacéutico'],
};
