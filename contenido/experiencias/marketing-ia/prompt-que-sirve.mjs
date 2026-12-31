/**
 * Clase 3. Fuentes: Meskó 2023 (leído completo), Liu 2025 y Andalib 2025 (resumen y
 * figuras), Frey 2026 y Oami 2026 (resumen), guía de Claude para reducir errores.
 * Lenguaje claro: Resolución 1896 de 2023, artículos 5 y 15.
 *
 * Respuestas reales de Claude: claude/2b.prompt.md, claude/3a.respuesta.md,
 * claude/3b.prompt.md y claude/3b.respuesta.md (dos turnos de una conversación).
 */
import { ALUCINACIONES, ANDALIB, FREY, LIUPROMPT, MESKO, OAMI, PAOLETTI, RES1896, revista } from './fuentes.mjs';

export default {
  titulo: 'El prompt que sirve: contexto, fuente, formato y límites',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Ya tienes el proyecto listo. Falta aprender a encargar. Hoy vas a desarmar un prompt en cuatro partes, vas a mejorarlo en la segunda vuelta y vas a guardar los buenos para que los use todo el equipo.' },
  objetivo: 'Al terminar, vas a poder escribir un encargo completo, corregir la primera respuesta sin empezar de cero y guardar tus prompts en una biblioteca.',
  gancho: {
    titulo: 'Diecisiete intentos',
    texto: 'Miércoles, tres de la tarde. Jhon, el practicante, lleva dos horas con Claude. Escribió «hazlo más creativo», «no tanto», «más corto», «con más chispa». Va por el intento diecisiete y el texto está peor que el primero. Yuliana mira su primer mensaje: «Hazme algo para lo de la alergia». Le pide una silla. **«A ver, si yo te pidiera eso a ti, ¿qué me preguntarías?»** Jhon contesta sin pensar: «¿Para quién? ¿Qué es *algo*?».',
  },
  ilustraciones: [
    revista('principios-de-un-buen-prompt', 0,
      'Cinco principios alrededor de un centro: ética, claridad y detalle, contexto, mejora por vueltas y práctica basada en evidencia.',
      'Cinco principios para escribir prompts en salud, según una guía para médicos: cuidar la ética, ser claro y específico, dar contexto, mejorar por vueltas y apoyarse en la evidencia [1]. A Jhon le faltaban cuatro.'),
    revista('prompt-anotado-por-colores', 2,
      'Un prompt real en inglés con sus partes pintadas: en amarillo quién pregunta, en verde el problema, en azul los datos y en rosado lo que se pide.',
      'Un prompt pintado por partes. En amarillo, quién pregunta. En verde, el problema. En azul, los datos que lo acompañan. En rosado, lo que se quiere recibir [4]. Haz lo mismo con uno tuyo: si falta un color, falta información.'),
  ],
  activacion: [
    { pregunta: '¿Cuál fue el último encargo que te devolvieron hecho de una manera que no esperabas? ¿Qué no dijiste?', respuesta: 'Casi siempre falta lo que para uno es obvio: para quién es, qué tan largo o qué no se puede decir. A la máquina le pasa igual.' },
    { pregunta: 'De la clase anterior: ¿qué cosas ya sabe Claude por las instrucciones del proyecto?', respuesta: 'El producto, las reglas y el trato. No tienes que repetirlas. En el prompt va lo propio de esta tarea.' },
  ],
  objetivos: [
    'Reconocer en un prompt el contexto, la fuente, el formato y los límites.',
    'Escribir un prompt completo para una tarea de tu trabajo.',
    'Corregir una respuesta con cambios concretos en la segunda vuelta.',
    'Guardar los prompts que funcionan con su fecha, su autor y su revisión.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Contexto', definicion: 'Para quién es, en qué momento lo va a ver y qué quieres que haga después.' },
    { icono: 'FileCheck', termino: 'Fuente', definicion: 'El archivo o el texto de donde debe salir lo que se afirma.' },
    { icono: 'Layers', termino: 'Formato', definicion: 'La forma del resultado: cuántas palabras, cuántas versiones, tabla o párrafo.' },
    { icono: 'ShieldCheck', termino: 'Límites', definicion: 'Lo que no debe hacer y qué hacer si le falta información.' },
    { icono: 'RefreshCw', termino: 'Segunda vuelta', definicion: 'El mensaje en que corriges la respuesta con cambios concretos, dentro de la misma conversación.' },
  ],
  mapa: {
    centro: 'Un prompt completo',
    ramas: [
      { titulo: 'Contexto', icono: 'Users', nodos: ['Para quién', 'Dónde lo ve', 'Qué debe hacer'] },
      { titulo: 'Fuente', icono: 'FileCheck', nodos: ['Archivo exacto', 'Frase de respaldo'] },
      { titulo: 'Formato', icono: 'Layers', nodos: ['Largo', 'Versiones', 'Tabla o texto'] },
      { titulo: 'Límites', icono: 'ShieldCheck', nodos: ['Qué no decir', 'Si no sabe, avisa', 'Para revisar'] },
    ],
  },
  secciones: [
    {
      titulo: 'El encargo es la mitad del trabajo',
      parrafos: [
        'Jhon no tenía un problema de creatividad. Tenía un encargo vacío. «Algo para lo de la alergia» sirve para un afiche, un discurso o una canción. Claude escogió uno, y Jhon llevaba dos horas adivinando cuál.',
        'Las guías para profesionales de la salud coinciden en los primeros consejos: sé específico, explica la situación y di qué quieres lograr antes de pedir el texto [2]. Nada de eso es técnico. Es lo mismo que hace una buena jefa.',
        'Hay una manera de recordarlo. Un encargo completo contesta cuatro preguntas: **¿para quién y para qué?**, **¿de dónde sale la información?**, **¿cómo lo quieres?** y **¿qué no puede pasar?** Contexto, fuente, formato y límites.',
        'Hagan la prueba en voz alta. Jhon le leyó su mensaje a la señora de los tintos y le preguntó qué haría. «¿Un remedio?», dijo ella. Después le leyó el nuevo. «Ah, un aviso corto para gente que cree que tiene gripa». Si una persona lo entiende a la primera, la herramienta tiene con qué trabajar.',
      ],
    },
    {
      titulo: 'Las cuatro partes, una por una',
      parrafos: [
        '**Contexto.** «Personas que estornudan en casa y creen que siempre tienen gripa». Con esa frase cambian el tono, el ejemplo y hasta la foto. Agrega qué quieres que hagan: en este caso, leer la etiqueta y preguntar en la droguería.',
        '**Fuente.** «Usa el archivo "Gripa o alergia"». Si el proyecto tiene varios documentos, nómbralo. Pide también la frase que respalda cada dato. La guía de Claude recomienda sacar primero las citas y escribir después [3].',
        '**Formato.** «Un titular de máximo ocho palabras, un texto de máximo sesenta y las leyendas aparte. Dos versiones». Los números evitan discusiones. «Corto» significa algo distinto para cada quien. Para Mireya son dos líneas, para la agencia son dos párrafos y para el médico es una página. Si dices sesenta palabras, los tres entienden lo mismo.',
        '**Límites.** «No es un comercial de televisión. Al final, dime qué debo revisar». Aquí va lo que ya salió mal alguna vez.',
        'Una buena prueba: dale tu prompt a un compañero que no conozca el proyecto. Si te hace tres preguntas, ya sabes qué falta.',
      ],
    },
    {
      titulo: 'La segunda vuelta',
      parrafos: [
        'La primera respuesta es un borrador. Casi nunca es la que se usa, y no pasa nada. Lo que hundió a Jhon fue corregir con adjetivos: más chispa, más fresco, más creativo.',
        'Yuliana corrige con **cambios que se pueden contar**. «Me gusta la versión 1. Haz estos cambios y nada más. Cambia "rinitis alérgica" por una explicación de menos de seis palabras. Usa la pista de los días. Baja a cuarenta y cinco palabras. Escribe las cinco leyendas exactas».',
        'Mira la frase «y nada más». Sin ella, el modelo suele arreglar también lo que ya estaba bien.',
        'Claude devolvió un texto de 45 palabras exactas. «Rinitis alérgica» se volvió «alergia en la nariz». Quedó la pista de los días: un resfriado suele durar de 5 a 10, y la alergia puede durar meses [5]. Para que cupiera, avisó que había quitado «10 mg» del nombre del producto. ¿Se puede publicar sin la concentración? **Eso no lo decide él ni lo decides tú: va a asuntos regulatorios**.',
        'Por eso Yuliana siempre pide una línea que diga qué cambió. Sin esa línea, los diez miligramos se habrían ido en silencio.',
        '¿Y si la respuesta sale muy mal? Hay un momento para corregir y otro para empezar de nuevo. Si ya vas por la tercera corrección y no mejora, abre una conversación limpia. Junta en un solo encargo todo lo que aprendiste y mándalo otra vez. Las conversaciones largas arrastran ideas viejas. La segunda oportunidad, con el encargo completo, suele salir mejor que la décima corrección.',
      ],
    },
    {
      titulo: 'Que se entienda',
      parrafos: [
        'La norma pide que la publicidad de venta libre se escriba en lenguaje claro y sin términos técnicos, salvo los que ya son de uso común [6]. No es solo estilo. Es un requisito.',
        'Aquí el prompt pesa mucho. Un grupo probó cómo pedir materiales educativos para familias. Con un encargo detallado, el texto bajó a un nivel de sexto grado y casi todo se entendía. Los autores insisten en que alguien lo revise siempre [7].',
        'Tres pedidos que funcionan: «escribe como le hablarías a tu vecino», «una idea por frase» y «marca las palabras que un adolescente no usaría». El tercero es el mejor. Te muestra dónde está el problema en lugar de esconderlo.',
        'Y una advertencia honesta: un buen prompt mejora la respuesta, pero no la vuelve infalible. En un estudio con tres modelos, cambiar la forma de pedir movió poco los errores al copiar datos [8]. Lo que atrapa el error es la revisión.',
      ],
    },
    {
      titulo: 'Guardar lo que funciona',
      parrafos: [
        'Jhon lo logró en la segunda vuelta. Doce minutos. Lo primero que quiso hacer fue cerrar la ventana. «Espera», dijo Yuliana. «¿Dónde lo guardas?».',
        'Un prompt que funciona es una herramienta del equipo. Guárdalo con seis datos: para qué sirve, el texto, qué archivos necesita, quién lo escribió, la fecha en que se probó y qué hay que revisar después. Sin el último dato, alguien lo va a usar y se va a saltar la revisión. Pon también un ejemplo de respuesta buena, para saber cómo se ve.',
        'Vuelve a probarlo cada tres meses, o cuando cambie la ficha. Las herramientas se actualizan y la respuesta también. No necesitas un programa especial: un Excel compartido alcanza, con una fila por encargo. Y borra los que nadie usa. Nueve encargos buenos se consultan. Doscientos se olvidan.',
        'El viernes la biblioteca de Caracolí tenía nueve prompts. El más usado era el de Jhon. Le puso un nombre: **«El de las cuarenta y cinco palabras»**.',
      ],
    },
    {
      titulo: 'Seis encargos listos para copiar',
      parrafos: [
        '**Para ordenar un encargo confuso.** «Esto es lo que me pidieron: [pega el mensaje]. Dime qué falta para poder hacerlo bien. Pregúntame máximo cinco cosas».',
        '**Para bajar el nivel de un texto.** «Reescribe esto para alguien que terminó el bachillerato. Frases de máximo quince palabras. Marca cada palabra técnica que no pudiste cambiar».',
        '**Para tener opciones de verdad.** «Dame cinco titulares. Cada uno con una entrada distinta: una pregunta, un número de la ficha, una escena, una orden y una duda del cliente». Sin esa instrucción, los cinco se parecen.',
        '**Para imitar un estilo tuyo.** «Estos tres textos los escribimos nosotros. Dime en cinco puntos cómo escribimos. Después escribe el nuevo así». Darle ejemplos es de lo que más ayuda.',
        '**Para cuidar tu tiempo.** «Antes de escribir, dime en tres líneas cómo lo vas a hacer y espera mi visto bueno». Corregir un plan toma segundos. Corregir seis piezas, una mañana.',
        '**Para cerrar.** «Revisa lo que escribiste contra mi encargo. ¿Qué parte no cumpliste?». A veces encuentra una palabra de más o un dato sin cita. Otras veces dice que todo está bien y no lo está, así que cuenta tú también.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'De encargo vacío a encargo completo',
      alt: 'El primer mensaje de Jhon dice «algo para lo de la alergia»; el completo dice para quién es, qué archivo usar, cuántas palabras y qué revisar.',
      columnas: ['Parte', 'Lo que escribió Jhon', 'Lo que quedó'],
      filas: [
        ['**Contexto**', '«Lo de la alergia»', 'Personas que estornudan en casa y creen que siempre tienen gripa. Que lean la etiqueta y pregunten en la droguería'],
        ['**Fuente**', 'Nada', 'Los archivos «Ficha» y «Gripa o alergia»'],
        ['**Formato**', '«Algo»', 'Titular de 8 palabras, texto de 60, leyendas aparte, dos versiones'],
        ['**Límites**', 'Nada', 'Tono de vecino que explica. Al final, lista «Para revisar»'],
      ],
      nota: 'El prompt completo está en la biblioteca de esta clase, listo para copiar.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Doce minutos con método',
      alt: 'Yuliana y Jhon escriben el encargo en cuatro minutos, leen las dos versiones, piden cuatro cambios contables y comparan con la ficha.',
      hitos: [
        { cuando: 'Minuto 0', titulo: 'Escribir el encargo', texto: 'Cuatro partes. Nadie abre Claude hasta tenerlas.' },
        { cuando: 'Minuto 4', titulo: 'Leer las dos versiones', texto: 'En voz alta. Escogen una y no mezclan.' },
        { cuando: 'Minuto 6', titulo: 'Pedir cuatro cambios', texto: 'Con números y con «nada más».' },
        { cuando: 'Minuto 8', titulo: 'Comparar con la ficha', texto: 'Faltaba «10 mg». Anotan la duda para regulatorio.', tono: 'alerta' },
        { cuando: 'Minuto 12', titulo: 'Guardar', texto: 'Prompt, archivos, fecha y qué revisar.', tono: 'bien' },
      ],
      nota: 'Tiempos inventados para el caso. Las respuestas de Claude son reales.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'De la primera a la segunda vuelta',
      alt: 'El texto pasó de 56 palabras en la primera respuesta a 45 en la segunda, que era el máximo pedido.',
      eje: 'Palabras del texto, sin el titular ni las leyendas',
      barras: [
        { etiqueta: 'Primera respuesta', valor: 56, rotulo: '56', tono: 'alerta' },
        { etiqueta: 'Segunda respuesta', valor: 45, rotulo: '45', tono: 'bien' },
      ],
      nota: 'El límite pedido fue de 60 palabras en la primera y de 45 en la segunda. Las contamos una por una.',
      fuente: 'respuestas reales de Claude, 31 de diciembre de 2026.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Corrige con números, no con adjetivos',
      texto: '«Más corto» son diecisiete intentos. «Máximo 45 palabras, cambia solo el titular y **dime qué quitaste**» es uno.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '«Escribe un correo de 80 palabras para regentes de farmacia, con la ficha del proyecto». ¿Qué parte falta?',
      opciones: [
        { texto: 'El formato.', correcta: false, retro: 'Está: un correo de 80 palabras.' },
        { texto: 'La fuente.', correcta: false, retro: 'Está: la ficha del proyecto.' },
        { texto: 'Los límites y para qué es el correo.', correcta: true, retro: 'Sabemos a quién va y no sabemos qué se espera de esa persona. Tampoco qué no se puede decir.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'La versión 2 te gusta, pero promete «alivio inmediato». ¿Qué escribes?',
      opciones: [
        { texto: '«No me convence, inténtalo otra vez».', correcta: false, retro: 'Vas a recibir un texto nuevo, con otros problemas. Lo que te gustaba se pierde.' },
        { texto: '«Quita "alivio inmediato" y deja lo demás igual».', correcta: true, retro: 'Un cambio, señalado con sus palabras. Y además pregunta de dónde sacó «inmediato».' },
        { texto: '«Hazla más prudente».', correcta: false, retro: 'Puede volver tímido todo el texto y dejar la promesa con otras palabras.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Qué pedido te ayuda más a escribir en lenguaje claro?',
      opciones: [
        { texto: '«Usa un tono profesional y cercano».', correcta: false, retro: 'Cada quien lo entiende a su manera. No sabrás si lo cumplió.' },
        { texto: '«Marca las palabras que un adolescente no usaría».', correcta: true, retro: 'Te muestra el problema con nombre. Luego decides cuáles cambiar con el área médica.' },
        { texto: '«Explícalo todo con detalle».', correcta: false, retro: 'Lo vuelve más largo, que no es lo mismo que más claro.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira el problema desde el paciente', texto: 'Este caso de rinitis te muestra qué pregunta la gente y qué palabras usa. Te sirve para el contexto de tu prompt.', boton: 'Abrir el caso', ruta: '/casos-clinicos/rinitis-alergica' },
    { titulo: 'Practica cómo se explica', texto: 'Las preguntas de este examen se parecen a las que te hacen en el mostrador. Prueba a contestarlas en una frase.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El correo que nadie abría',
    enunciado: 'Nohora coordina ventas en una distribuidora de Bucaramanga. Pidió: «Hazme un correo para las droguerías sobre la capacitación». Recibió tres párrafos sobre la importancia de aprender. Nadie contestó. ¿Cómo lo vuelve a pedir?',
    pasos: [
      { titulo: 'Contexto', accion: '«Es para dueños de droguería que leen en el celular, entre cliente y cliente. Quiero que confirmen si van».', porque: 'Con eso se entiende que debe caber en una pantalla y terminar con una pregunta.' },
      { titulo: 'Fuente', accion: '«Usa solo estos datos: martes 14, siete de la mañana, cuarenta minutos, por videollamada, gratis».', porque: 'Si no se los das, los inventa o los deja en general.' },
      { titulo: 'Formato', accion: '«Asunto de máximo 40 caracteres y cuerpo de máximo 60 palabras. Tres asuntos para escoger».', porque: 'El asunto decide si lo abren. Vale la pena tener varios.' },
      { titulo: 'Límites', accion: '«Sin "estimado cliente" ni "en el mundo de hoy". No prometas certificado».', porque: 'Son las dos frases que ya nadie lee y la promesa que no puede cumplir.' },
      { titulo: 'Segunda vuelta', accion: '«Me quedo con el asunto 2. Pon la hora en la primera línea y nada más».', porque: 'Un cambio contable. Lo demás ya servía.' },
    ],
    conclusion: 'El segundo encargo tomó tres minutos más que el primero. El correo quedó en cuarenta y ocho palabras y se contestaba con un «sí».',
  },
  practica: {
    titulo: 'Arregla este prompt', objetivo: [2, 3],
    enunciado: 'Una compañera escribe: «Hazme un cartel bonito y profesional de vitamina C para el mostrador, que venda». La vitamina C que venden es un suplemento dietario. Tienes su ficha en el proyecto.',
    preguntas: [
      '¿Qué partes faltan?',
      'Escribe el prompt completo.',
      'La respuesta dice «fortalece tus defensas y evita la gripa». ¿Qué pides en la segunda vuelta?',
    ],
    pistas: [
      'Pasa lista: contexto, fuente, formato, límites.',
      '¿Quién está parado frente al mostrador y cuántos segundos mira?',
      'Un suplemento no trata ni previene enfermedades.',
    ],
    solucion: [
      '**Faltan** las cuatro. «Bonito», «profesional» y «que venda» son deseos.',
      '**Una versión posible.** «Escribe un cartel de mostrador para personas que esperan su turno y miran tres segundos. Quiero que pregunten al regente si lo necesitan. Usa solo la ficha del suplemento. Titular de máximo 6 palabras, una frase de máximo 12 y la leyenda de suplemento dietario aparte. No digas que trata, cura o previene enfermedades. Dos versiones. Al final, dime qué debo revisar».',
      '**Segunda vuelta.** «Quita "evita la gripa" y "fortalece tus defensas". Pon solo lo que la ficha permite declarar y copia la frase de la ficha. No cambies el titular».',
      'Si en tu versión no aparece qué debe **hacer** la persona después de mirar el cartel, agrégalo. Es lo que más se olvida.',
    ],
  },
  caso: {
    titulo: 'El prompt milagroso', objetivo: [2, 4],
    contexto: 'Un proveedor les ofrece «500 prompts secretos para vender más medicamentos», con descuento hasta hoy. El de muestra dice: «Actúa como médico famoso y escribe un testimonio emotivo de un paciente que se curó con [producto]».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Comprarlos y escoger los que sirvan.', correcta: false, retro: 'El de muestra ya te dijo cómo son: un testimonio falso, una cura y un médico inventado. Son tres problemas en una frase.' },
      { texto: 'Usar el de muestra, aclarando que es inventado.', correcta: false, retro: 'Un testimonio inventado sobre un medicamento engaña, con aclaración o sin ella.' },
      { texto: 'No comprarlos y armar una biblioteca propia.', correcta: true, retro: 'Los que valen son los que ya probaste con tu ficha y tus reglas. Con diez alcanza para casi todo el mes.' },
      { texto: 'Pedirle a Claude que los mejore.', correcta: false, retro: 'El problema no es la redacción. Es lo que piden.' },
    ],
  },
  errores: [
    { error: 'Corregir con adjetivos.', correccion: 'Pide cambios que se puedan contar o señalar: palabras, frases, versiones.' },
    { error: 'Poner todo en un solo prompt gigante.', correccion: 'Una tarea por encargo. Primero el texto, después las leyendas, al final la revisión.' },
    { error: 'Repetir en cada mensaje las reglas del proyecto.', correccion: 'Ya están en las instrucciones. En el prompt va lo propio de esta pieza.' },
    { error: 'Guardar el prompt sin decir qué hay que revisar.', correccion: 'Agrega una línea: qué se comprueba, contra qué documento y quién lo hace.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro partes de un encargo completo?', respuesta: 'Contexto, fuente, formato y límites.' },
    { objetivo: 2, pregunta: 'Cambia «hazlo corto» por algo que se pueda comprobar.', respuesta: 'Máximo 45 palabras, en tres frases.' },
    { objetivo: 3, pregunta: '¿Para qué sirve pedir «dime qué cambiaste»?', respuesta: 'Para enterarte de lo que se quitó. Así apareció que faltaban los 10 mg.' },
    { objetivo: 4, pregunta: '¿Qué dato no puede faltar al guardar un prompt?', respuesta: 'Qué hay que revisar después de usarlo.' },
    { objetivo: 3, pregunta: '¿Por qué escribir «y nada más»?', respuesta: 'Porque sin eso puede cambiar también lo que ya estaba bien.' },
  ],
  resumen: [
    'Un encargo completo dice **para quién, con qué fuente, en qué formato y con qué límites**.',
    'La primera respuesta es un borrador. Corrige con **cambios que se puedan contar**.',
    'Pide siempre **qué cambió**: ahí aparecen los datos que se perdieron.',
    'El lenguaje claro es un **requisito** de la publicidad de venta libre [6].',
    'Guarda lo que funciona, con fecha y con **lo que hay que revisar**.',
  ],
  referencias: [LIUPROMPT, MESKO, ALUCINACIONES, ANDALIB, PAOLETTI, RES1896, FREY, OAMI],
  keywords: ['cómo escribir un prompt', 'prompts para marketing farmacéutico', 'prompt para Claude', 'biblioteca de prompts', 'lenguaje claro en salud', 'inteligencia artificial en farmacia'],
};
