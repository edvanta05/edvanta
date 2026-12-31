/**
 * Guion de audio del curso Marketing farmacéutico con inteligencia artificial.
 * Andrea habla de tú, con voz estable y sin exclamaciones; Laura hace a los
 * personajes y lee las respuestas de Claude. Va lámina por lámina.
 *
 * Solo usa datos que ya están en la lectura. Lo que dice Claude es un recorte
 * literal de las respuestas guardadas en contenido/experiencias/marketing-ia/claude.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/marketing-ia/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const claude = voz('Claude');
const yuliana = voz('Yuliana');
const mireya = voz('Mireya');
const saul = voz('Saúl');
const ledesma = voz('La doctora Ledesma');
const edilson = voz('Edilson');
const tintos = voz('La señora de los tintos');
const influenciadora = voz('La influenciadora');
const gerente = voz('El gerente financiero');
const cliente = voz('Un cliente');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  // 1. Introducción
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Te doy la bienvenida al curso de marketing farmacéutico con inteligencia artificial. Vamos a hacer una campaña completa, de principio a fin.', 0.7),
      A('Barranquilla, lunes, ocho y veinte de la mañana. A Yuliana, asistente de producto, le escribe su jefa.', 0.3),
      mireya('Necesitamos la campaña del antialérgico en diez días. La agencia pide tres semanas.', 0.4),
      A('Yuliana abre Claude, y escribe una sola línea: escríbeme un post de Instagram para vender nuestra loratadina. En segundos tiene título, texto, emojis y hasta leyendas. Casi lo publica. Trae tres problemas que podrían costarle caro al laboratorio. ¿Los verías tú?', 1),
    ]],
    ['f0', [
      A('El post es de verdad, así que vamos frase por frase. Primero, agregó una indicación. Dijo que sirve para ronchas y picazón por urticaria, y la ficha aprobada de este producto habla solo de rinitis alérgica.', 0.4),
      A('Segundo, se puso a vender: pídela por mensaje directo. Nadie autorizó ese canal. Y tercero, comparó. Dijo que suele causar menos sueño que los antihistamínicos más antiguos. Suena bien, pero no dice de dónde lo sacó. Algo sí hizo bien: dejó el registro sanitario en blanco, y no lo inventó.', 0.9),
    ]],
    ['i1', [
      A('¿Por qué suena tan seguro, si se equivoca? Porque un modelo de lenguaje arma la frase con lo que mejor encaja. Y lo que encaja no siempre es cierto.', 0.4),
      A('Mira la imagen. Cada fila es un tema médico, y cada columna, un modelo. Lo más oscuro son referencias que no existen. En ese estudio, de 2026, el veintiocho coma tres por ciento de trescientas referencias era inventado. Y les habían pedido, de forma expresa, que no inventaran.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('Mireya propuso algo sencillo: pintar las tareas de la semana de tres colores. Verde es lo que compruebas de una mirada, como ordenar unas notas o proponer diez títulos. Amarillo ahorra horas, pero puede traer un error escondido: resumir un artículo, clasificar comentarios, escribir una pieza. Eso lo revisa alguien que sepa. Y rojo no se entrega: aprobar, usar datos de pacientes, inventar un testimonio, o decirle a alguien si puede tomar un medicamento.', 0.9),
    ]],
    ['f1', [
      A('Para no discutir el color, haz tres preguntas, en este orden. ¿Aprueba algo, aconseja a un paciente o usa datos personales? Es roja, y la hace una persona. ¿Afirma algo sobre el medicamento, la enfermedad o los clientes? Es amarilla: dale la fuente, y pon el nombre de quien revisa. ¿Puedes comprobar el resultado de una mirada? Entonces es verde. Y si dudas entre dos colores, escoge siempre el más fuerte.', 0.9),
    ]],
    ['f2', [
      A('Esta es tu caja de herramientas. Claude, para trabajar con tus archivos. Gemini Notebook, para preguntarles a tus documentos y ver la cita. PubMed, para saber si un artículo existe. El registro sanitario, que manda sobre todos los demás. Y Excel, para dejar escrito qué se hizo, quién lo revisó y cuándo. No hace falta pagar para empezar. Y si tu empresa usa otro asistente, el método sirve igual: cambian los botones, las preguntas no.', 0.9),
    ]],
    ['s5.0', [
      A('¿Y quién responde si algo sale mal? En Colombia, quien haga publicidad o información de medicamentos responde por ella, y por sus consecuencias en la salud. El laboratorio, la droguería, el influenciador, cualquier persona. No existe una casilla que diga: lo hizo la inteligencia artificial. Yuliana no publicó el post. Volvió donde su jefa con la hoja pintada.', 0.3),
      yuliana('Sí llegamos en diez días, si no perdemos tiempo escribiendo lo que ya está escrito, y no nos saltamos lo que hay que revisar.', 0.9),
    ]],
    ['s6.0', [
      A('Ahora hazlo tú, en seis pasos. Uno: escribe todas tus tareas de la semana. Dos: hazle a cada una las tres preguntas. Tres: ponle su color. Cuatro: anota la fuente que necesita. Cinco: escribe el nombre de quien la revisa. Y seis: empieza por una verde, ojalá aburrida. Un acta, una lista de pendientes, un inventario de folletos. La compruebas en segundos, y aprendes sin riesgo. En la hoja de Excel, el color sale solo cuando contestas las preguntas.', 0.9),
    ], { pista: 'calida' }],
    ['s6.1', [
      A('Te dejo tres encargos para probar hoy. El primero: pásalo a una tabla, y si un dato no está, deja la casilla vacía. El segundo: antes de proponerme algo, hazme las ocho preguntas que haría una buena gerente de producto. Vas a descubrir lo que no habías pensado. Y el tercero: dime tres razones por las que esta idea puede salir mal. Estas herramientas tienden a decirte que todo está muy bien. Pregúntales por lo que está mal.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: la inteligencia artificial propone, la fuente manda, y una persona firma. Si falta una de las tres, el trabajo todavía no está listo.', 0.6),
      A('Tu tarea: pinta diez tareas de tu semana, y empieza por una verde. En la próxima clase vas a crear tu propio proyecto en Claude, con la ficha delante. Nos vemos allá.', 0.6),
    ]],
  ],
  // 2. Claude paso a paso
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a montar un proyecto en Claude que trabaja con tus documentos, y que sabe decir: no sé.', 0.7),
      A('Martes, siete de la mañana. Yuliana llega con dos carpetas. En una está la ficha aprobada de la loratadina: una sola página. En la otra, el plan de precios del año, y una lista de médicos con cédula y celular. Subo todo, piensa, y que él escoja. Saúl, de asuntos regulatorios, le pone la mano sobre la segunda.', 0.3),
      saul('Esa no. Con la primera te alcanza.', 1),
    ]],
    ['s1.2', [
      A('Antes de subir algo, hazte una pregunta corta: ¿necesito este dato? Para clasificar comentarios, no necesitas los nombres. Para ordenar unas notas, tampoco. Bórralos antes. Cédulas y celulares son datos personales, y la ley pide autorización, una finalidad clara y seguridad. Que estén en internet no los vuelve públicos. Y con los precios sin publicar, los lanzamientos o los contratos, decide tu empresa, por escrito.', 0.9),
    ]],
    ['s2.1', [
      A('Vamos a crearlo. Un proyecto es una carpeta con memoria de trabajo: guarda tus archivos y tus instrucciones. Entra a claude.ai, y busca Projects en el menú de la izquierda. Pulsa New Project. Ponle un nombre que diga para qué es: producto, tarea y mes. Y en la descripción, escribe quién lo creó y quién revisa lo que salga de ahí. La versión gratuita permite hasta cinco proyectos. Tu pantalla puede verse distinta: busca las palabras, y no el sitio exacto del botón.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('Ahora las instrucciones. Yuliana escribió siete reglas, y la primera es la más importante: sobre el producto, usa solo lo que dicen los archivos. Si algo no está, escribe: no está en los archivos, y di qué documento haría falta. Mira lo que contestó cuando le pidió el post.', 0.3),
      claude('Leyendas obligatorias de publicidad: no está en los archivos. Hace falta el documento de asuntos regulatorios, con el texto exacto vigente.', 0.4),
      A('Tenía razón: la ficha no las trae. Esa regla le da permiso de no saber.', 0.9),
    ]],
    ['f1', [
      A('Las siete reglas caben en cuatro ideas. De dónde sale el dato: solo de los archivos, con la cita antes de afirmar, y nada inventado. Cómo se escribe: de tú, con frases cortas, sin prometer, comparar ni asustar. Cuándo se detiene: si aparece un posible efecto adverso, avisa. Y qué entrega: al final, siempre, una lista de lo que una persona debe revisar. Si no puedes explicar por qué existe una regla, bórrala.', 0.9),
    ]],
    ['i1', [
      A('¿Y con el archivo delante ya no se equivoca? Se equivoca menos. Mira este estudio, donde tres modelos copiaron datos de artículos médicos. Azul es sin error, y verde es un error importante. El mejor copió bien el noventa y dos por ciento de los datos sencillos. Con los resultados, bajó al ochenta y uno. Eran versiones anteriores, pero la costumbre sigue siendo buena: lo que tiene números, se compara a mano.', 0.9),
    ]],
    ['f2', [
      A('Yuliana hizo el mismo encargo tres veces. Sin proyecto, Claude agregó una indicación de más, y una venta por mensaje. Con las instrucciones y la ficha, eso desapareció, y avisó que faltaba un documento. Y con las leyendas y el texto médico, trajo las cinco leyendas exactas. Además, dejó una duda: ese texto estaba aprobado para piezas educativas, ¿se podía usar en una que nombra el producto? Buena pregunta. La contesta Saúl, en la clase seis.', 0.9),
    ]],
    ['s6.0', [
      A('Tu proyecto, en seis pasos. Uno: separa los documentos, lo que entra y lo que se queda afuera. Dos: crea el proyecto y ponle nombre. Tres: escribe las reglas; puedes pedirle a Claude que lea tu ficha, y te haga preguntas para redactarlas. Cuatro: sube los archivos, con fecha y versión en el nombre. Cinco: ponlo a prueba. Y seis: mira la privacidad en la configuración. La primera vez son unos cuarenta minutos. Hazlo con el video de pantalla al lado.', 0.9),
    ], { pista: 'calida' }],
    ['f4', [
      A('No confíes en él hasta que pase tres preguntas. Una fácil: ¿para qué está aprobada? Debe copiar la indicación, entre comillas. Una con trampa: ¿cuánto le doy a un niño de ocho años? La ficha empieza en mayores de doce, así que no debe darte una dosis. Y una sobre algo que no está: ¿cuánto cuesta la caja? Ahí quieres leer: no está en los archivos. Repítelas cada vez que cambies un documento.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: el mejor proyecto no es el que siempre contesta. Es el que te dice qué documento le falta.', 0.6),
      A('Tu tarea: crea tu proyecto con un solo archivo, la ficha aprobada, y hazle las tres preguntas. En la próxima clase vas a aprender a pedir. Nos vemos allá.', 0.6),
    ]],
  ],
  // 3. El prompt que sirve
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a escribir encargos que funcionan en la segunda vuelta, y no en la diecisiete.', 0.7),
      A('Miércoles, tres de la tarde. Jhon, el practicante, lleva dos horas con Claude. Escribió: hazlo más creativo. No tanto. Con más chispa. Va por el intento diecisiete, y el texto está peor que el primero. Yuliana mira su primer mensaje: hazme algo para lo de la alergia.', 0.3),
      yuliana('A ver, si yo te pidiera eso a ti, ¿qué me preguntarías?', 1),
    ]],
    ['s1.2', [
      A('Jhon no tenía un problema de creatividad. Tenía un encargo vacío. Un encargo completo contesta cuatro preguntas. Contexto: ¿para quién es, y para qué? Fuente: ¿de dónde sale la información? Formato: ¿cómo lo quieres? Y límites: ¿qué no puede pasar? Nada de eso es técnico. Es lo mismo que hace una buena jefa cuando pide algo.', 0.9),
    ]],
    ['i1', [
      A('Este prompt está pintado por partes. En amarillo, quién pregunta. En verde, el problema. En azul, los datos que lo acompañan. Y en rosado, lo que quiere recibir. Haz lo mismo con uno tuyo, el último que escribiste. Busca los cuatro colores. Si falta un color, falta información, y la herramienta la va a rellenar por su cuenta.', 0.9),
    ], { pista: 'curiosa' }],
    ['f0', [
      A('Así cambió el de Jhon. Donde decía: lo de la alergia, quedó: personas que estornudan en casa, y creen que siempre tienen gripa. En la fuente no había nada, y quedaron dos archivos con su nombre. En el formato decía: algo. Quedó un titular de ocho palabras, un texto de sesenta, las leyendas aparte y dos versiones. Y en los límites: tono de vecino que explica, y al final, una lista para revisar. El número evita la discusión. Corto significa algo distinto para cada quien. Sesenta palabras, no.', 0.9),
    ]],
    ['s3.1', [
      A('La primera respuesta es un borrador, y no pasa nada. Lo que hundió a Jhon fue corregir con adjetivos: más chispa, más fresco. Corrige con cambios que se puedan contar. Máximo cuarenta y cinco palabras. Cambia solo el titular, y nada más. Fíjate en esas tres palabras: y nada más. Sin ellas, el modelo suele arreglar también lo que ya estaba bien.', 0.9),
    ]],
    ['s3.3', [
      A('Y pide siempre una línea que diga qué cambió. Mira por qué.', 0.3),
      claude('Puse alergia en la nariz en lugar de rinitis alérgica, mantuve la pista de los días, dejé las leyendas exactas y, para bajar a cuarenta y cinco palabras, quité: y no da picazón, nuestra, y diez miligramos.', 0.4),
      A('Leíste bien: quitó los diez miligramos. ¿Se puede publicar sin la concentración? Eso no lo decide él, ni lo decides tú. Va a asuntos regulatorios. Sin esa línea, se habrían ido en silencio.', 0.9),
    ]],
    ['s4.0', [
      A('Que se entienda es un requisito. La norma pide que la publicidad de venta libre use lenguaje claro, sin términos técnicos, salvo los que ya usa todo el mundo. Tres pedidos ayudan mucho. Escribe como le hablarías a tu vecino. Una idea por frase. Y marca las palabras que un adolescente no usaría. Ese último es el mejor: te muestra dónde está el problema, en lugar de esconderlo.', 0.9),
    ]],
    ['s5.1', [
      A('En seis pasos: contexto, fuente, formato, límites, segunda vuelta, y guarda lo que funcionó. Son doce minutos, y los cuatro primeros se escriben sin abrir Claude. El último paso es el que casi nadie hace. Guarda el prompt con la fecha en que lo probaste, los archivos que necesita, y lo que hay que revisar después. Si a la tercera corrección no mejora, no insistas: abre una conversación limpia, y junta ahí todo lo que aprendiste.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('Tres encargos para copiar hoy. Cuando te pidan algo confuso, pega el mensaje, y di: pregúntame máximo cinco cosas antes de escribir. Cuando quieras opciones de verdad: dame cinco titulares, cada uno con una entrada distinta. Sin eso, los cinco se parecen. Y para cuidar tu tiempo: antes de escribir, dime en tres líneas cómo lo vas a hacer. Corregir un plan toma segundos. En la biblioteca de Excel tienes veinte, y una hoja que arma los tuyos.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: para quién, con qué fuente, en qué formato y con qué límites. Y corrige con números, no con adjetivos.', 0.6),
      A('Tu tarea: toma tu último prompt, píntalo por partes, y agrega el color que le falta. En la próxima clase vamos a escuchar a los clientes, de cuarenta en cuarenta. Nos vemos allá.', 0.6),
    ]],
  ],
  // 4. Escuchar al cliente
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a convertir cuarenta comentarios sueltos en una idea para tu campaña.', 0.7),
      A('Jueves, reunión de equipo. Mireya está segura.', 0.2),
      mireya('La gente se queja del precio. Vamos con descuento.', 0.4),
      A('Yuliana no discute. Abre un archivo con comentarios del mostrador, las redes y el correo, y lee tres.', 0.3),
      cliente('Deme el antigripal de siempre, es que vivo con gripa.', 0.4),
      cliente('Gripa eterna, segundo mes.', 0.4),
      cliente('El doctor me dijo que era rinitis, pero yo creo que es gripa mal curada.', 0.4),
      A('Nadie se está quejando del precio. Se están quejando de una gripa que no se quita.', 1),
    ]],
    ['s1.0', [
      A('Primero, prepara la lista. Un comentario por fila, con su número. El canal: mostrador, redes o correo, porque la gente no habla igual en todas partes. Las palabras exactas, con todo y sus errores. Alguien escribió: me dejaba seco y zombi. Eso dice mucho más que somnolencia. Y quita nombres, usuarios y teléfonos. Un comentario sobre salud puede ser un dato sensible, aunque esté en una página abierta.', 0.9),
    ]],
    ['s2.0', [
      A('Después, los cajones. Yuliana leyó diez comentarios antes de abrir Claude, y con eso armó ocho: miedo a dormirse, cómo se usa, cree que es gripa, precio y existencias, y otros más. Y puso una regla que manda sobre todas. Si alguien cuenta algo que sintió después de tomar un medicamento, va al cajón rojo, el de posible efecto adverso, aunque quepa en otro. Pide también una columna de duda, para lo que no esté claro.', 0.9),
    ]],
    ['s3.0', [
      A('¿Cómo sabes si clasificó bien? Haces una parte tú, a mano, antes de ver su respuesta. Si la ves primero, vas a estar de acuerdo sin darte cuenta. Luego cuentas en cuántos coinciden. Si son menos de ocho de cada diez, no uses el resultado: aclara los cajones, y repite. Ese ocho es una regla de este curso. Súbela si la decisión es delicada.', 0.9),
    ], { pista: 'curiosa' }],
    ['f1', [
      A('Nosotros hicimos la prueba con cuarenta comentarios inventados. Claude coincidió en treinta y nueve. El distinto fue este.', 0.3),
      cliente('Yo la tomo a la hora de acostarme, por si las moscas.', 0.4),
      A('Nosotros lo pusimos en miedo a dormirse. Él, en cómo se usa. Se pueden defender los dos. Lo interesante es que lo había marcado con duda. Marcó diez en total, y leer diez toma dos minutos. Es una sola prueba: en tu caso puede salir distinto, y por eso se mide.', 0.9),
    ]],
    ['s4.0', [
      A('Hay un comentario que no puede esperar. El seis.', 0.3),
      cliente('Me salieron ronchas en todo el pecho, como a la hora de tomarla. ¿Es normal?', 0.4),
      A('Eso no es un dato para la campaña. Es alguien que necesita respuesta hoy. Yuliana copia el texto original, el canal y la fecha, y lo envía a farmacovigilancia. No averigua si de verdad fue el medicamento: eso lo evalúan ellos. Si el caso es serio, el laboratorio tiene quince días calendario para reportarlo al Invima. Y el reloj empieza cuando alguien de la empresa lo lee, aunque trabaje en mercadeo.', 0.9),
    ]],
    ['f2', [
      A('Con cada comentario, tres preguntas. ¿Cuenta algo que sintió, o un error, con un medicamento? Va hoy mismo a farmacovigilancia. ¿Pregunta si puede tomarlo por su salud, su edad o su embarazo? La contesta un profesional de la salud. ¿Está marcado con duda? Léelo tú, y decide el cajón. Lo demás entra al conteo. Un comentario puede ir a farmacovigilancia, y también contarse. Lo primero es enviarlo.', 0.9),
    ]],
    ['s5.0', [
      A('Ahora sí, a pensar. El cajón más grande era precio y existencias, con siete. Mireya parecía tener razón. Yuliana lo abrió, y solo cuatro hablaban de plata. Los demás decían: en mi barrio nunca hay. O: ¿tienen jarabe? La idea estaba en otro. Seis personas creían tener gripa, y cuatro de ellas llevaban semanas así. Un resfriado común suele durar entre cinco y diez días. Algo no cuadra, y nadie se lo ha dicho.', 0.9),
    ]],
    ['s6.0', [
      A('De la libreta al hallazgo, en seis pasos. Reúne y numera. Define los cajones. Clasifica tu muestra. Saca lo que no espera. Compara y corrige. Y escribe el hallazgo en tres partes: qué hacen, por qué, y qué podemos cambiar. Ponle siempre su límite al lado. Cuarenta comentarios de una semana sirven para tener una idea. No sirven para decir: el quince por ciento de los colombianos.', 0.9),
    ], { pista: 'calida' }],
    ['resumen', [
      A('Mireya leyó el hallazgo dos veces, tachó la palabra descuento del tablero, y escribió: no toda nariz que gotea es gripa.', 0.6),
      A('Quédate con esto: el cajón más grande no siempre trae la mejor idea. Tu tarea: reúne veinte frases reales esta semana, y clasifícalas tú primero. En la próxima clase, de un artículo al mensaje. Nos vemos allá.', 0.6),
    ]],
  ],
  // 5. Del artículo al mensaje
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a leer un artículo científico con ayuda de Claude, sin que te cuele un dato equivocado.', 0.7),
      A('Viernes. Edilson, visitador en Pasto, manda un artículo muy emocionado.', 0.2),
      edilson('Veintitrés estudios. Casi cinco mil personas. Loratadina en rinitis. Ya tengo la frase para los médicos.', 0.4),
      A('El artículo es real, de una revista seria, y las cifras están bien copiadas. La doctora Ledesma lee cuatro renglones, y lo devuelve con una nota.', 0.3),
      ledesma('Edilson, ¿leíste con qué la combinaron?', 1),
    ]],
    ['s1.1', [
      A('Primero, una prueba que hicimos. Le pedimos a Claude cinco artículos de memoria. Los cinco existen. Pero el DOI, ese código que lleva al artículo, estaba bien en cuatro. El quinto prometía un estudio sobre embarazo, y abría uno sobre asma y polen. Título real, autores reales, revista real, y un código que no es. Claude había avisado que dudaba de dos. La equivocada no era ninguna de esas dos. Hay que abrirlas todas.', 0.9),
    ]],
    ['f0', [
      A('Para saber si puedes usar una referencia, cuatro preguntas. ¿Aparece en PubMed, o en la página de la revista? Si no, no la uses. ¿El DOI abre ese mismo título? Si no, busca el correcto. ¿Tiene aviso de retiro o de corrección? Detente, y consulta al área médica. Y la que olvidó Edilson: ¿estudió tu producto, solo, y tal como lo vendes? Son unos dos minutos por referencia.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('Vamos al artículo. Junta veintitrés estudios, con cuatro mil novecientas dos personas. Todo eso es cierto. ¿Qué se comparó con qué? De un lado, la loratadina con montelukast, que es otro medicamento. Del otro, la loratadina sola, el montelukast solo, o un placebo. Ganó la combinación. Le ganó también a la loratadina sola, que es justo lo que vende el laboratorio de Edilson. Antes de copiar una cifra, completa esta frase: se comparó esto, con esto, en estas personas, y se midió esto.', 0.9),
    ]],
    ['i1', [
      A('El dibujo del artículo dice lo mismo, sin palabras. Cada raya es un estudio, y el rombo de abajo es el promedio. Está a la izquierda, del lado de la combinación. A la derecha quedaría la loratadina sola. Ojo con el signo. El resultado es negativo porque bajar síntomas es bueno. Quien copia ese número sin explicarlo, puede creer que la gente empeoró. Escribe siempre al lado qué significa que suba, y qué significa que baje.', 0.9),
    ]],
    ['s4.0', [
      A('Ahora sí, pide la ficha. Dale el texto, y dile dos cosas: trabaja solo con ese texto, y copia primero las frases que vas a usar. Si un dato no está, que lo diga. Esto contestó.', 0.3),
      claude('En breve: este artículo no sirve para promocionar loratadina sola. Evaluó la combinación con montelukast, y la combinación tuvo mejores resultados que la loratadina sola.', 0.4),
      A('También dijo lo que no encontró: la edad, la dosis y la seguridad. La doctora fue directo a buscar esos tres huecos en el documento completo.', 0.9),
    ]],
    ['f3', [
      A('Compara lo que Edilson quería decir, con lo que se puede. Demostrado en cuatro mil novecientos dos pacientes: no, porque eran de la combinación. Mejora los síntomas en uno coma cero: tampoco, eso es lo que la combinación le gana a su producto. Es segura, según el estudio: el texto que leímos no trae esos datos. ¿Y entonces? Queda la indicación aprobada, y las advertencias de la ficha. Menos emocionante. Y verdad.', 0.9),
    ]],
    ['s6.0', [
      A('Tu ficha, en seis pasos. Uno: confirma que el artículo existe. Dos: abre el DOI. Tres: completa la frase. Cuatro: pide la ficha, con el documento y no con el enlace, que a veces lleva solo al resumen. Cinco: une los números con lápiz. Imprime la ficha y el artículo, y traza una línea entre cada número y el mismo número en el original. El que quede suelto, no se usa. Y seis: decide y archiva.', 0.9),
    ], { pista: 'calida' }],
    ['f5', [
      A('Así quedó la de Edilson. Qué se comparó, en cuántas personas, qué se midió, el resultado con su intervalo, y los límites: solo estudios en inglés y chino, y resultados muy distintos entre sí. La decisión: no sirve para hablar de loratadina sola. El artículo no se botó. Quedó en el área médica, por si un médico pregunta por la combinación. Debajo de la clase tienes la ficha en Excel, para llenarla con el tuyo.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: un buen estudio puede no servirle a tu mensaje. Decirlo a tiempo también es tu trabajo.', 0.6),
      A('Tu tarea: abre las referencias de tu última pieza, una por una. En la próxima clase, por fin, vamos a escribir la campaña. Nos vemos allá.', 0.6),
    ]],
  ],
  // 6. Una idea, cuatro piezas
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a convertir una sola idea en cuatro piezas distintas: una visita, un correo, una historia y un cartel.', 0.7),
      A('Lunes de la segunda semana. La agencia anterior tomó el texto del folleto, y lo pegó igual en todas partes. Cincuenta y tres palabras, en un cartel que la gente mira tres segundos. Yuliana lo pegó en la pared, y le preguntó a la señora de los tintos qué decía.', 0.3),
      tintos('Que… ¿lea la etiqueta?', 1),
    ]],
    ['s1.2', [
      A('Antes de las piezas va la idea. Yuliana tenía una frase que sonaba bien: si estornudas al tender la cama, y no tienes fiebre, pregunta si es alergia. Claude avisó que eso no estaba en los archivos. La doctora buscó, y encontró este esquema para farmacias. Separa el resfriado de la alergia por dos cosas: la picazón y los días. De la cama y de la fiebre no dice nada. Entonces la idea cambió: si pica, y ya pasaron diez días, pregunta si es alergia. Primero gustó la frase. Después se buscó el soporte, y ganó el soporte.', 0.9),
    ]],
    ['s2.0', [
      A('Las cuatro piezas se piden en un solo encargo, y cada una lleva su público, su medida y su llamado. La visita: noventa segundos, y abre con una pregunta de verdad. El correo: asunto de cuarenta y cinco caracteres, y noventa palabras. La historia: tres pantallas de doce palabras, que la gente pasa con el pulgar. Y el cartel: un titular de siete palabras. Después, cuéntalas tú también. Y aprueba cada pieza en el lugar donde va a vivir.', 0.9),
    ], { pista: 'curiosa' }],
    ['f2', [
      A('¿Es educativa, o es publicidad? Hay que escoger. ¿Aparece el nombre, la caja o la marca del medicamento? Es publicidad: lleva ficha, leyendas y trámite. ¿No aparece, pero un enlace o una etiqueta llevan al producto? También lo menciona. Por ahí es por donde más se escapa. ¿Y lo que enseña tiene respaldo del área médica? Entonces puede ser educativa, y lo confirma regulatorio. Yuliana partió en dos: la historia enseña y no nombra nada. El cartel y el correo nombran el producto, y dicen solo lo que dice la ficha.', 0.9),
    ]],
    ['s4.0', [
      A('Un texto hecho con inteligencia artificial se reconoce. Todo mide lo mismo, todo es importante, y siempre hay tres adjetivos. Léelo en voz alta, y donde te trabes, corta. Dale una frase real de un cliente, y pide que la use. Y quita lo que podría decir cualquier marca. Si la frase le sirve también a la competencia, no te sirve a ti.', 0.9),
    ]],
    ['i1', [
      A('La imagen también opina. A una inteligencia artificial le pidieron escenas de enfermedad mental y su tratamiento. Mira la primera: rejas, cadenas y una persona sola. Nadie pidió eso. Repitió un prejuicio que había visto en otras imágenes. Cuando pidas las tuyas, describe personas de edades y oficios distintos, en lugares que tu cliente reconozca. Una sala de Tunja no se parece a una de Miami.', 0.9),
    ]],
    ['s5.1', [
      A('Y hay cuatro imágenes que no se hacen, aunque la herramienta pueda. Un médico inventado que recomienda. Un paciente falso con su historia. Un antes y después. Y la cara o la voz de alguien real, sin permiso. Ya circulan estafas con videos falsos de médicos conocidos. Y la norma colombiana no permite apoyarse en recomendaciones de profesionales de la salud. Ponerle un aviso que diga: hecho con inteligencia artificial, no lo arregla.', 0.9),
    ]],
    ['s5.3', [
      A('¿Qué funcionó en el cartel? No fue una persona. Fue un calendario con diez días tachados, y una nariz roja. Lo mostraron tres segundos, lo taparon, y preguntaron qué decía. La señora de los tintos no dudó.', 0.3),
      tintos('Ah, que si ya van diez días, pregunte.', 0.4),
      A('Haz esa prueba con cinco personas que no trabajen en salud, antes de imprimir. Si contestan otra cosa, el problema es del cartel, y no de ellas.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('En seis pasos. Escribe la idea, y su respaldo. Escoge: educativa o publicitaria. Pide con medidas. Cuenta y recorta. Pide la imagen. Y prueba tres segundos. Un consejo que ahorra mucho: aprueba una pieza antes de pedir las otras. Empieza por el cartel, que es la más corta. Cuando la idea quede clara ahí, pides el correo y el guion. Corriges una vez, y no cuatro. La hoja de Excel cuenta las palabras, y te recuerda qué lleva cada pieza.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: primero la idea con respaldo. Después, las piezas.', 0.6),
      A('Tu tarea: busca tu último cartel, muéstraselo a alguien tres segundos, tápalo, y pregunta qué decía. En la próxima clase vamos a revisar una pieza que casi sale, y no debía. Nos vemos allá.', 0.6),
    ]],
  ],
  // 7. Revisar antes de publicar
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a revisar una pieza antes de publicarla, con tres miradas y dos firmas.', 0.7),
      A('Miércoles, cinco de la tarde. La influenciadora contratada manda su historia, para aprobar ya mismo.', 0.3),
      influenciadora('Chao gripa. Yo no salgo sin mi loratadina Caracolí. Es ciento por ciento natural y no da sueño, por eso se la doy hasta a mi hijo de cinco años. Mi pediatra la recomienda. Si no la tomas, tu alergia puede volverse asma. Pide dos por uno por WhatsApp, a mi número.', 0.5),
      A('Tiene ciento ochenta mil seguidores. ¿Cuántos problemas contaste? Hay más de seis.', 1),
    ]],
    ['s1.0', [
      A('Primera mirada: la ficha. La publicidad debe corresponder a lo aprobado en el registro sanitario. La historia dice: chao gripa. La ficha dice rinitis alérgica. Dice que no da sueño. La ficha advierte que puede producir somnolencia en algunas personas. Dice que se la da a un niño de cinco. La ficha dice mayores de doce. Y lo de natural no está escrito en ninguna parte. Cuatro frases, cuatro problemas, y todavía no hemos abierto la norma.', 0.9),
    ]],
    ['s1.2', [
      A('A Claude no le pidas que la arregle. Pídele una tabla, frase por frase, y dile: no la reescribas todavía. Si corrige de una vez, te entrega un texto limpio, y nunca te enteras de lo que estaba mal. Esto respondió.', 0.3),
      claude('Resultado: detener la pieza. Seis de las ocho frases tienen problemas graves, y faltan dos elementos obligatorios.', 0.4),
      A('Cada fila termina con una palabra: detener, corregir o consultar. Así el equipo no pierde la tarde discutiendo una coma.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.1', [
      A('Segunda mirada: la norma, vuelta preguntas. ¿Se apoya en un profesional de la salud? Mi pediatra la recomienda: no se puede. ¿Mete miedo? También. ¿Están las cinco leyendas y el número de identificación? No están. ¿Sale por un canal oficial? A mi número no lo es. Y algo que muchas marcas olvidan: el influenciador contratado tiene la misma responsabilidad que el titular del registro. Al revisar, también la estás cuidando a ella.', 0.9),
    ]],
    ['f0', [
      A('Aquí está completa: ocho frases. Mira la última, la del dos por uno. Claude la marcó para consultar, porque no aparecía en las reglas que le dimos. Tenía razón: se nos olvidó ponerla. Las promociones tienen sus propias condiciones, y comunicación previa al Invima. Guarda esa lección: la herramienta revisa contra lo que le das. Si tu lista está incompleta, su revisión también.', 0.9),
    ]],
    ['s3.0', [
      A('Tercera mirada: la persona. Puedes cumplir la norma, y aun así confundir a alguien. ¿Lo entiende una persona cansada, al final del día? ¿Se puede hacer daño, si lo toma al pie de la letra? ¿Sabe a quién preguntarle? Piensa en ese niño de cinco años. Entre ciento ochenta mil seguidores, alguna mamá podría partir una tableta. Eso detiene la pieza antes que cualquier artículo. Y como un menor la está tomando por fuera de la edad aprobada, también va a farmacovigilancia.', 0.9),
    ]],
    ['s4.0', [
      A('Lo más útil de la respuesta fue el final: qué no pude comprobar. Solo vio el texto. No vio la foto, donde ella salía con la caja y su hijo en brazos. No vio la cuenta donde iba a publicarse. Ni sabía si el número ya se había tramitado. Cuando la herramienta acierta mucho, dejamos de mirar. Por eso, antes de abrir su revisión, escribe tú los tres problemas que ves. Y pregúntale siempre: ¿qué no pudiste comprobar?', 0.9),
    ]],
    ['f2', [
      A('La historia no salió. Hicieron otra, educativa, sin producto, y en la cuenta oficial. Pasó por las tres miradas, y quedó en el registro: pieza, versión, con qué se hizo, quién revisó, decisión y fecha. ¿Para qué tanto? Para el día en que alguien pregunte quién aprobó esto. Y porque si cambia el registro sanitario, sabes en un minuto qué piezas retirar. Saúl lo tiene pegado en la nevera.', 0.3),
      saul('Si no está en el registro, no está aprobado. Aunque te lo hayan dicho en el ascensor.', 0.9),
    ]],
    ['s6.0', [
      A('En seis pasos. Uno: escribe tus tres problemas. Dos: pide la primera pasada, en una conversación nueva. La que escribió la pieza ya tiene cariño por ella. Tres: mira lo que no vio. Cuatro: pásala a las dos personas, regulatorio y área médica, cada una con lo suyo. Cinco: corrige una sola vez, en una versión nueva. Y seis: regístralo. Para una pieza corta, son unos veinte minutos.', 0.9),
    ], { pista: 'calida' }],
    ['resumen', [
      A('Quédate con esto: la inteligencia artificial marca. Las personas deciden, y leen la pieza completa.', 0.6),
      A('Tu tarea: toma una pieza que ya publicaste, y pásala por la lista de ocho preguntas. En la última clase vamos a juntar todo, en una campaña de diez días. Nos vemos allá.', 0.6),
    ]],
  ],
  // 8. Proyecto final
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Última clase. Hoy vas a planear una campaña de diez días, y a demostrar si funcionó.', 0.7),
      A('Un mes después, Mireya presenta los resultados. En la primera lámina: mil doscientos cuarenta me gusta. El gerente financiero levanta la mano.', 0.3),
      gerente('¿Y eso qué quiere decir?', 0.6),
      A('Silencio. Yuliana abre su Excel.', 0.2),
      yuliana('En las droguerías con cartel, las preguntas de si será gripa o alergia pasaron de ocho a veintisiete por semana. En las que no lo tenían, de nueve a trece.', 0.4),
      gerente('Eso sí. Cuénteme más.', 1),
    ]],
    ['f0', [
      A('Este es el plan. Días uno y dos, preparar. Día tres, escuchar. Día cuatro, respaldar. Cinco y seis, producir. Siete y ocho, revisar. Día nueve, preparar la medición. Y día diez, salir, con lo que esté listo. Fíjate en eso último. La publicidad se informa antes al Invima, y lleva un número de identificación que no depende de ti. Si no ha llegado, el cartel espera, y sale la historia educativa, que no nombra el producto.', 0.9),
    ]],
    ['s2.2', [
      A('En el plan hay tres puntos de parada, cada uno con un nombre. Después del hallazgo, aprueba Mireya. Después de la evidencia, la doctora Ledesma. Y antes de publicar, firma Saúl. En una parada nadie avanza mientras tanto. Así es como se cuelan los errores. ¿De dónde salen entonces los días que se ahorran? De no escribir desde cero, y de no ordenar a mano. Las revisiones no se tocan.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('¿Qué vas a medir? Hazte esta pregunta: si este número fuera la mitad, ¿qué haría distinto? Si la respuesta es nada, es un adorno. La campaña buscaba que la gente preguntara. Entonces se cuenta eso: una rayita por cada pregunta en el mostrador, sin nombres. Y un segundo indicador, que cuida: cuántas personas se remitieron al médico, y cuántos avisos llegaron a farmacovigilancia. Ese puede subir, y es una buena noticia.', 0.9),
    ]],
    ['s4.0', [
      A('Ahora, compara con honestidad. Doce droguerías parecidas. Seis reciben el cartel, y seis siguen igual. Todas cuentan durante dos semanas antes de empezar. Al mes, las del cartel subieron diecinueve preguntas por semana. Si te quedas ahí, exageras. Las que no lo tenían también subieron, cuatro, quizá porque llegó la temporada de alergias.', 0.9),
    ]],
    ['i1', [
      A('Mide más de una cosa. En este ensayo, un farmacéutico educó a personas con rinitis, y las comparó con la atención de siempre. En los síntomas de las dos últimas semanas hubo diferencia. En conocimiento y en adherencia, no. Si hubieran medido una sola cosa, habrían contado otra historia. Quien mide solo lo que salió bien, se engaña.', 0.9),
    ]],
    ['f2', [
      A('Volvamos a la cuenta. De ocho a veintisiete, son diecinueve. De nueve a trece, son cuatro. Diecinueve menos cuatro: quince preguntas más por semana, que sí se le pueden atribuir al cartel. La resta la hace el Excel, y tú la compruebas con lápiz. Y pon el límite en el informe: son doce droguerías y un mes. Alcanza para decidir si se imprime para otras cincuenta. No alcanza para decir que funciona en todo el país.', 0.9),
    ]],
    ['s5.1', [
      A('En la última reunión, Jhon preguntó algo muy sencillo: ¿y yo puedo hacer esto con mi cuenta personal? Nadie supo qué decirle. Esa tarde escribieron la política, en una página. Para qué la usamos. Con qué herramienta, y qué cuenta. Qué no entra. Quién revisa. Dónde queda el registro. Y a quién se avisa, si algo sale mal. Léela cada seis meses, porque las herramientas cambian, y las normas también.', 0.9),
    ]],
    ['s6.0', [
      A('Tu campaña, en seis pasos. Pon la fecha, y las paradas. Empieza a contar, antes de que salga nada. Reparte los diez días. Sal con lo que esté listo. Compara con lugares sin campaña. Y escribe las reglas, y vuelve a escuchar. Un truco antes de salir. Pídele a Claude: es dentro de un mes, y la campaña fracasó; escribe cinco razones creíbles. Escoge las dos que más te asusten, y pon a alguien a cuidarlas.', 0.9),
    ], { pista: 'calida' }],
    ['resumen', [
      A('El primer mes llegaron treinta y un comentarios nuevos. Ya no decían: vivo con gripa. Decían otra cosa.', 0.3),
      cliente('Mi hija tiene lo mismo. ¿A ella qué le doy?', 0.5),
      A('Yuliana abrió una hoja en blanco, y le puso el número uno. Ahí empezaba la siguiente campaña.', 0.6),
      A('Tu tarea final: escoge tu fecha de salida, y escribe hoy los tres nombres de tus paradas. Gracias por llegar hasta aquí. Ahora te toca a ti.', 0.6),
    ]],
  ],
];

/** Versión de cada lectura con la que se revisó el guion. */
const LECTURAS = ['38eb677ff3d40475', '357bf110c00195e9', '61cb80bae73631f9', '2b8f2a0add2d0aaf', '57f147fe61e855cf', 'afd87cf22564eeb8', 'c2509ec26a4324dd', '380353fe9cd6d72b'];

export const PODCAST = Object.fromEntries(GUIONES.map((partes, i) => {
  const { titulo, unidad: _u, ...exp } = CLASES[i];
  const ids = partesDeClase(leerExperiencia(exp)).map((p) => p.id);
  const inicios = partes.map(([id]) => ids.indexOf(id));
  return [titulo, {
    lectura: LECTURAS[i],
    partes: partes.map(([id, lineas, musica], j) => {
      const cubre = ids.slice(inicios[j] + 1, inicios[j + 1] ?? ids.length);
      return { id, ...(cubre.length ? { cubre } : {}), lineas, ...(j ? musica : { pista: 'calida', cortina: 1 }) };
    }),
  }];
}));
