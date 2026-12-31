/**
 * Clase 4. Fuentes: Liu S 2024 y Klein 2026 (resumen y figuras), Goyanes 2026 (resumen),
 * Paoletti 2025 (figura 1), Resolución Invima 2024015321 (artículo 6), Ley 1581 y
 * Circular 002 de 2024 de la SIC.
 *
 * Los 40 comentarios son inventados: claude/comentarios.csv. La clasificación de Claude es
 * real: claude/4b.respuesta.md. La de referencia se hizo antes de pedírsela a Claude y
 * coincide en 39 de 40 (difieren en el comentario 39: la referencia dice 1; Claude, 3).
 */
import { GOYANES, KLEIN, LEY1581, LIUCOMENTARIOS, PAOLETTI, RES15321, SIC002, revista } from './fuentes.mjs';

export default {
  titulo: 'Escuchar al cliente con inteligencia artificial: de cuarenta comentarios a un hallazgo',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Hoy la campaña deja de hablar y se pone a escuchar. Tienes cuarenta comentarios de clientes y una hora. Vas a clasificarlos con Claude, vas a medir cuánto acertó y vas a sacar una sola frase que valga la campaña.' },
  objetivo: 'Al terminar, vas a poder convertir un montón de comentarios en un hallazgo que puedas defender, sin dejar pasar a la persona que tuvo una reacción con un medicamento.',
  gancho: {
    titulo: 'Lo que Mireya creía saber',
    texto: 'Jueves. Reunión de campaña. Mireya está segura: «La gente se queja del precio. Vamos con descuento». Yuliana no discute. Abre un archivo con cuarenta comentarios de mostrador, redes y correo. Lee tres en voz alta. *«Deme el antigripal de siempre, es que vivo con gripa»*. *«Gripa eterna, segundo mes»*. *«El doctor me dijo que era rinitis, pero yo creo que es gripa mal curada»*. **Nadie se está quejando del precio. Se están quejando de una gripa que no se quita.**',
  },
  ilustraciones: [
    revista('resumenes-de-comentarios-ia-y-personas', 0,
      'Dos paneles de barras con la opinión de cinco expertos. Los resúmenes de la IA salen mejor en no dejar temas por fuera.',
      'Cinco expertos calificaron resúmenes de comentarios escritos por una IA, arriba, y por médicos, abajo. Mira la segunda fila de cada panel: ¿quedó por fuera algún tema importante? Ahí la IA salió mejor [1]. Leer cientos de comentarios sin cansarse es lo suyo.'),
    revista('calificacion-de-resumenes-por-metodo', 3,
      'Barras con la calificación de cuatro formas de resumir publicaciones. La barra azul, la humana, es la más alta en fidelidad a los hechos.',
      'Aquí el resultado cambia. Se resumieron publicaciones sobre salud mental, donde pesan los matices. La barra azul es de las personas y ganó en fidelidad a los hechos [5]. La IA fue más completa y más genérica. Por eso clasifica ella e interpretas tú.'),
  ],
  activacion: [
    { pregunta: '¿Qué frase le has oído a un cliente que te hizo pensar «así no lo dicen en los estudios»?', respuesta: 'Escríbela tal como la dijo. Las campañas buenas suelen empezar con una frase así.' },
    { pregunta: 'De la clase 2: ¿qué hay que hacer con los comentarios antes de subirlos?', respuesta: 'Quitar nombre, usuario, teléfono y foto, y ponerles un número.' },
  ],
  objetivos: [
    'Preparar una lista de comentarios para clasificarla sin datos personales.',
    'Definir categorías claras, con una regla para los casos dudosos.',
    'Medir cuánto acierta la inteligencia artificial antes de usar su resultado.',
    'Separar y enviar a farmacovigilancia los posibles efectos adversos.',
    'Escribir un hallazgo en una frase, con su cifra y su límite.',
  ],
  conceptos: [
    { icono: 'Tag', termino: 'Categoría', definicion: 'El cajón donde va cada comentario. Un comentario, un cajón.' },
    { icono: 'Scale', termino: 'Regla de prioridad', definicion: 'La que decide cuando un comentario cabe en dos cajones.' },
    { icono: 'Percent', termino: 'Acuerdo', definicion: 'Cuántas veces coinciden tu clasificación y la de la IA, sobre el total.' },
    { icono: 'AlertTriangle', termino: 'Posible evento adverso', definicion: 'Cualquier cosa mala que alguien cuenta después de usar un medicamento. No hace falta probar que el medicamento la causó.' },
    { icono: 'Lightbulb', termino: 'Hallazgo', definicion: 'Una frase que explica por qué la gente hace algo y que te dice qué cambiar.' },
  ],
  mapa: {
    centro: 'De comentarios a hallazgo',
    ramas: [
      { titulo: 'Preparar', icono: 'ClipboardList', nodos: ['Numerar', 'Quitar nombres', 'Guardar el original'] },
      { titulo: 'Clasificar', icono: 'Tag', nodos: ['Ocho categorías', 'Una prioridad', 'Marcar la duda'] },
      { titulo: 'Comprobar', icono: 'CheckCircle2', nodos: ['Muestra a mano', 'Contar acuerdos', 'Leer las dudas'] },
      { titulo: 'Cuidar', icono: 'ShieldCheck', nodos: ['Efecto adverso', 'Farmacovigilancia', 'Hoy mismo'] },
      { titulo: 'Decidir', icono: 'Lightbulb', nodos: ['Una frase', 'Una cifra', 'Un límite'] },
    ],
  },
  secciones: [
    {
      titulo: 'Preparar la lista',
      parrafos: [
        'Un comentario por fila. Tres columnas: número, canal y texto. El número es la llave para volver al original si hace falta. El canal importa porque la gente no habla igual en el mostrador que en redes.',
        '**Quita nombres, usuarios y teléfonos.** Los comentarios sobre salud pueden ser datos sensibles, y la ley los protege [2]. Que alguien lo haya escrito en una página abierta no cambia eso [3].',
        'No corrijas la ortografía ni «limpies» las frases. *«Me dejaba seco y zombi»* dice mucho más que «somnolencia». Esas palabras son oro para la pieza que viene. Cópialas igual, con todo y sus errores.',
        'Una tentación que conviene evitar: pedirle a la IA que invente comentarios para completar. Una revisión de 58 estudios sobre encuestados artificiales concluye que pueden acompañar una investigación y no reemplazan a la gente [4]. Los de esta clase son inventados para practicar. Los de tu campaña deben ser reales.',
        '¿De dónde sacarlos? De tres sitios que ya tienes. Una libreta en el mostrador, donde el regente anota la frase apenas la oye. Los mensajes de las redes de la empresa. Y el correo de servicio al cliente. Pide una semana y no un año: con cuarenta o cincuenta ya se ve algo.',
      ],
    },
    {
      titulo: 'Ocho cajones y una regla',
      parrafos: [
        'Yuliana leyó diez comentarios antes de abrir Claude. Con eso armó ocho categorías: miedo a dormirse, cree que es gripa, cómo se usa, precio y existencias, qué dispara la alergia, necesita un profesional, posible efecto adverso y atención.',
        'Después escribió la regla de prioridad: **si alguien cuenta algo que sintió después de tomar un medicamento, va en la 7, aunque quepa en otra**. *«Tomé una antes de clase y me quedé dormida en el parcial»* habla de sueño. También cuenta algo que le pasó. Manda lo segundo.',
        'Pidió dos cosas más en el encargo. Una columna de **duda**, con un «sí» cuando el comentario quepa en dos cajones o tenga ironía. Y una orden: «no resumas ni saques conclusiones todavía». Primero se ordena. Después se piensa.',
        'Si vas a usar esto cada mes, guarda las ocho categorías con su definición y un ejemplo de cada una. Así enero y febrero se pueden comparar. Si cada vez cambias los cajones, nunca vas a saber si cambió la gente o cambiaste tú.',
      ],
    },
    {
      titulo: 'Medir antes de creer',
      parrafos: [
        '¿Cómo sabes si clasificó bien? Haces una parte tú, **antes** de ver su respuesta. Si la ves primero, vas a estar de acuerdo con ella sin darte cuenta.',
        'Para esta clase clasificamos los cuarenta a mano. Luego comparamos. Claude coincidió en **39 de 40**. El que quedó distinto era este: *«Yo la tomo a la hora de acostarme, por si las moscas»*. Nosotros lo pusimos en miedo a dormirse. Él, en cómo se usa. ¿Quién tiene razón? Cualquiera de los dos se puede defender.',
        'Y aquí viene lo bonito: ese comentario lo había marcado con duda. Marcó diez en total. Leer diez toma dos minutos. Leer cuarenta con el mismo cuidado, bastante más.',
        'Con cientos de comentarios no vas a clasificar todo a mano. Toma treinta al azar, hazlos tú y compara. Si coinciden en menos de ocho de cada diez, no uses el resultado. Aclara las categorías y repite. Ese ocho es una regla nuestra, para tener de dónde agarrarse. Ponla más alta si la decisión es delicada.',
      ],
    },
    {
      titulo: 'La persona detrás del comentario 6',
      parrafos: [
        '*«Me salieron ronchas en todo el pecho como a la hora de tomarla. ¿Es normal?»*. Eso no es un dato para la campaña. Es alguien que necesita respuesta hoy.',
        'Claude lo dijo antes de seguir: los comentarios 3, 6, 21 y 32 hablan de posibles efectos adversos, y el 38 cuenta que alguien recibió dos medicamentos con lo mismo. «Envíalos ya, sin esperar el resto del análisis».',
        'En Colombia, el laboratorio titular debe tener cómo recibir estos avisos. Si el caso es serio, tiene quince días calendario para reportarlo al Invima desde que lo conoce [6]. **El reloj empieza cuando alguien de la empresa lo lee**. Aunque ese alguien trabaje en mercadeo.',
        'Lo que hace Yuliana es simple. Copia el texto original, el canal y la fecha, y lo manda a farmacovigilancia. No pregunta si «de verdad» fue el medicamento. No contesta con un emoji. No lo borra. Y le contesta a la persona con el mensaje que el área médica ya tiene aprobado: le agradece, la invita a consultar y le da un teléfono donde contar su caso. Ese mensaje se escribe antes de necesitarlo.',
      ],
    },
    {
      titulo: 'De la tabla a la frase',
      parrafos: [
        'La categoría más grande fue precio y existencias, con siete comentarios. Mireya parecía tener razón. Entonces Yuliana abrió el cajón y leyó: *«en la droguería de mi barrio nunca hay»*, *«fui a tres droguerías y nada»*, *«¿tienen jarabe?»*. Solo cuatro hablaban de plata. El cajón más grande no siempre trae la mejor idea.',
        'La idea estaba en otro. Seis personas creían tener gripa. De esas seis, cuatro contaban que llevaban semanas así o que vivían con ella. Un resfriado común suele durar entre cinco y diez días [7]. Algo no cuadra, y a ellas nadie se lo ha dicho.',
        'Un hallazgo tiene tres partes: **lo que hacen, por qué y qué podemos cambiar**. Yuliana escribió: «Hay personas que compran antigripales durante semanas porque no saben que una alergia también da mocos y estornudos. Podemos darles una pregunta para distinguirlas».',
        'Le puso su límite al lado. Son cuarenta comentarios, de tres canales, de una semana. Sirven para tener una idea. No sirven para decir «el 15 % de los colombianos». Para eso se necesita un estudio con una muestra bien escogida.',
        'Mireya leyó la frase dos veces. Tachó «descuento» del tablero y escribió: **«No toda nariz que gotea es gripa»**.',
      ],
    },
    {
      titulo: 'Cinco consejos para escuchar mejor',
      parrafos: [
        '**Uno: pide las frases y no el resumen.** «De la categoría 2, copia las tres frases que mejor expliquen el problema, con su número». Con las palabras exactas puedes escribir un cartel. Con un resumen, no.',
        '**Dos: busca lo raro.** «¿Qué comentario no se parece a ninguno? ¿Por qué?». El de la gata que suelta pelo parecía un chiste. Terminó en una pregunta útil para el mostrador: «¿Tiene mascotas?».',
        '**Tres: compara canales.** «Haz una tabla con las categorías en las filas y los canales en las columnas». En el mostrador preguntan cómo se toma. En redes cuentan lo que ya les pasó. Son dos conversaciones distintas y piden dos piezas distintas.',
        '**Cuatro: pide lo que falta.** «¿Qué tipo de cliente no aparece en estos comentarios?». Los nuestros venían de gente que habla. Faltaban los que compran por domicilio y los que se van sin preguntar.',
        '**Cinco: pon a prueba tu hallazgo.** «Este es mi hallazgo. Busca en la lista los comentarios que lo contradicen». Si encuentra varios, todavía no es un hallazgo. Es lo que tú querías encontrar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los ocho cajones, con un ejemplo de cada uno',
      alt: 'Ocho categorías con una frase de ejemplo y cuántos comentarios quedaron en cada una: siete de precio, seis de gripa y cinco de posible efecto adverso.',
      columnas: ['Categoría', 'Así lo dijo alguien', 'Cuántos'],
      filas: [
        ['1. Miedo a dormirse', '«¿Esa no me pone a dormir? Yo manejo bus toda la tarde»', '6'],
        ['2. Cree que es gripa', '«Deme el antigripal de siempre, es que vivo con gripa»', '6'],
        ['3. Cómo se usa', '«¿Se toma de día o de noche?»', '6'],
        ['4. Precio y existencias', '«Fui a tres droguerías y nada»', '7'],
        ['5. Qué dispara la alergia', '«Mi gata y yo peleamos: ella suelta pelo y yo mocos»', '5'],
        ['6. Necesita un profesional', '«Estoy en embarazo y me la recomendó una amiga»', '4'],
        ['**7. Posible efecto adverso**', '«Desde que la tomo siento el corazón a mil»', '**5**'],
        ['8. Atención', '«El muchacho ni me miró, me tiró la caja»', '1'],
      ],
      nota: 'Comentarios inventados para la clase. Conteo de nuestra clasificación a mano.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto coincidió Claude con nosotros',
      alt: 'De cuarenta comentarios, Claude coincidió en 39, y pidió revisar diez; el único distinto estaba entre esos diez.',
      eje: 'Comentarios, de un total de 40',
      barras: [
        { etiqueta: 'Coincidieron', valor: 39, rotulo: '39', tono: 'bien' },
        { etiqueta: 'Marcados con duda', valor: 10, rotulo: '10', tono: 'alerta' },
        { etiqueta: 'Distintos', valor: 1, rotulo: '1', tono: 'alto' },
      ],
      nota: 'Una sola prueba, con cuarenta comentarios inventados. En tu caso puede salir distinto: por eso se mide.',
      fuente: 'clasificación real de Claude, 31 de diciembre de 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Qué hago con este comentario?',
      alt: 'Si cuenta algo que sintió con un medicamento va hoy a farmacovigilancia; si pide consejo de salud va a un profesional; lo demás entra al análisis.',
      preguntas: [
        { pregunta: '¿Cuenta algo que sintió, o un error, con un medicamento?', respuestas: [
          { cuando: 'Sí', hacer: 'Hoy mismo a farmacovigilancia, con el texto original.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Pregunta si puede tomarlo por su salud, su edad o su embarazo?', respuestas: [
          { cuando: 'Sí', hacer: 'La contesta un profesional de la salud.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Está marcado con duda?', respuestas: [
          { cuando: 'Sí', hacer: 'Léelo tú y decide el cajón.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entra al conteo.', tono: 'bien' },
        ] },
      ],
      nota: 'Un comentario puede ir a farmacovigilancia y también contarse. Lo primero es enviarlo.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'El posible efecto adverso no espera al informe',
      texto: 'Si lo leíste, ya lo sabe tu empresa. Copia el texto, el canal y la fecha, y **envíalo hoy**. No necesitas estar seguro de que lo causó el medicamento.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '«La otra me dejaba seco y zombi. ¿Esta es igual?». ¿En qué cajón va?',
      opciones: [
        { texto: 'Miedo a dormirse, porque habla de sueño.', correcta: false, retro: 'También cabe ahí. Pero cuenta algo que sintió con un medicamento, y la regla de prioridad manda.' },
        { texto: 'Posible efecto adverso, por la regla de prioridad.', correcta: true, retro: 'Así es. No importa que sea de otra marca: farmacovigilancia decide qué hacer.' },
        { texto: 'Cómo se usa, porque hace una pregunta.', correcta: false, retro: 'La pregunta es el final. Lo importante viene antes: lo que le pasó.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Comparas treinta comentarios y coinciden en 21. ¿Qué haces?',
      opciones: [
        { texto: 'Lo uso: siete de cada diez no está mal.', correcta: false, retro: 'Tres de cada diez quedarían en el cajón equivocado. Tu hallazgo puede salir de ahí.' },
        { texto: 'Miro dónde fallamos, aclaro las categorías y repito.', correcta: true, retro: 'Eso es. Casi siempre hay dos categorías que se parecen demasiado. A veces la que no estaba clara era la tuya.' },
        { texto: 'Le pido a la IA que se califique a sí misma.', correcta: false, retro: 'No tiene con qué compararse. Tu clasificación hecha antes es la referencia.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Practica cuándo se reporta', texto: '¿Es serio? ¿Se reporta aunque no estés seguro? Estas preguntas te dan confianza para el próximo comentario.', boton: 'Practicar farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Escucha un caso completo', texto: 'Una persona con rinitis cuenta lo que siente y lo que ha probado. Subraya las frases que usarías en un hallazgo.', boton: 'Abrir el caso', ruta: '/casos-clinicos/rinitis-alergica' },
  ],
  ejemploResuelto: {
    titulo: 'El hallazgo del turno de noche',
    enunciado: 'Yuliana abre el cajón de miedo a dormirse. Son seis: un conductor de bus, alguien con cuchillas, un conductor de tractomula, una persona con turno de noche, uno que repite lo que dice su mamá y el que la toma al acostarse. ¿Hay un hallazgo ahí?',
    pasos: [
      { titulo: 'Busca qué se repite', accion: 'Cuatro de seis hablan de su trabajo: manejar, cortar, trasnochar.', porque: 'El tema no es el sueño en general. Es dormirse donde no se puede.' },
      { titulo: 'Pregunta por qué', accion: 'Tienen miedo a un accidente o a perder el empleo.', porque: 'Con el porqué sabes qué decirles. Sin él, solo sabes que preguntan.' },
      { titulo: 'Mira qué permite la ficha', accion: 'Dice: «Puede producir somnolencia en algunas personas».', porque: 'No puedes prometer «no da sueño». La ficha dice lo contrario.' },
      { titulo: 'Escribe la frase', accion: '«Quienes manejan o usan máquinas necesitan saber del sueño antes de comprar, y hoy les toca preguntar».', porque: 'Lleva a algo concreto: que el regente lo diga primero.' },
    ],
    conclusion: 'El hallazgo no sirvió para un comercial. Sirvió para una línea en el guion del visitador: «Si maneja o usa máquinas, cuéntele que puede dar sueño en algunas personas».',
  },
  practica: {
    titulo: 'Diez reseñas de una droguería', objetivo: [2, 4, 5],
    enunciado: 'Una droguería de Popayán te pasa diez reseñas. Cuatro dicen que la fila es larga. Dos, que no contestan el teléfono. Una: «Me vendieron el jarabe vencido y mi hijo vomitó». Otra: «Excelente, gracias». Y dos: «Abren tarde».',
    preguntas: [
      '¿Qué categorías usarías?',
      '¿Qué haces primero?',
      'Escribe un hallazgo con su límite.',
    ],
    pistas: [
      'Con tres o cuatro cajones basta.',
      'Hay una que no puede esperar.',
      'Lo que hacen, por qué y qué podemos cambiar.',
    ],
    solucion: [
      '**Categorías:** espera, comunicación, horario, posible daño y elogio.',
      '**Primero la del jarabe.** Un producto vencido y un niño que vomitó. Se avisa ya al director técnico y a farmacovigilancia, y se busca a la familia. Todo lo demás espera.',
      '**Un hallazgo posible.** «La gente llega a hacer fila porque no logra confirmar por teléfono si hay lo que necesita. Podemos contestar por un canal escrito». Fíjate en que une dos cajones.',
      '**El límite:** son diez reseñas, y quien escribe una suele estar muy contento o muy molesto. Antes de cambiar algo, pregúntales a quienes están hoy en la fila.',
    ],
  },
  caso: {
    titulo: '«Bórralo antes de que lo vea alguien»', objetivo: [1, 4],
    contexto: 'Domingo, nueve de la noche. En la publicación del laboratorio alguien escribe: «Desde que la tomo siento el corazón a mil. ¿A alguien más le pasa?». Ya tiene veinte reacciones. La persona que maneja las redes te escribe: «¿Lo borro? El lunes nos matan».',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que lo borre y hablan el lunes.', correcta: false, retro: 'Borras el aviso y no el problema. Y la empresa ya lo sabe desde que ustedes lo leyeron.' },
      { texto: 'Que conteste «es normal, ya se le pasa».', correcta: false, retro: 'Nadie sabe si es normal. Esa respuesta puede hacer que una persona no busque ayuda.' },
      { texto: 'Que lo guarde, lo envíe hoy y use la respuesta aprobada.', correcta: true, retro: 'Una captura, el enlace y la fecha van a farmacovigilancia. La respuesta aprobada invita a la persona a consultar y le da un canal para contar su caso en privado.' },
      { texto: 'Que le pida a Claude un diagnóstico.', correcta: false, retro: 'Es rojo en el semáforo. A esa persona la orienta un profesional de la salud.' },
    ],
  },
  errores: [
    { error: 'Pedir de una vez «dame los hallazgos».', correccion: 'Primero la tabla, después la comprobación y al final la frase. Si saltas pasos, no sabes de dónde salió.' },
    { error: 'Mirar la respuesta de la IA antes de hacer la tuya.', correccion: 'Clasifica tu muestra primero. Así la comparación vale.' },
    { error: 'Quedarse con la categoría más grande.', correccion: 'Abre el cajón y lee. Siete comentarios de «precio» resultaron ser cuatro de plata y tres de existencias o presentación.' },
    { error: 'Convertir cuarenta comentarios en un porcentaje del país.', correccion: 'Escribe siempre cuántos son, de dónde salieron y de qué fechas.' },
    { error: 'Dejar el efecto adverso para el informe del viernes.', correccion: 'Se envía el mismo día. El plazo ya empezó.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres columnas lleva la lista?', respuesta: 'Número, canal y texto, sin nombres.' },
    { objetivo: 2, pregunta: '¿Para qué sirve la regla de prioridad?', respuesta: 'Para decidir cuando un comentario cabe en dos cajones. Aquí gana el posible efecto adverso.' },
    { objetivo: 3, pregunta: '¿Por qué clasificas tu muestra antes de ver la de la IA?', respuesta: 'Porque si la ves primero tiendes a darle la razón.' },
    { objetivo: 4, pregunta: '¿Cuándo empieza a correr el plazo para reportar un caso serio?', respuesta: 'Desde que la empresa lo conoce. Son quince días calendario.' },
    { objetivo: 5, pregunta: '¿Qué tres partes tiene un hallazgo?', respuesta: 'Lo que hacen, por qué lo hacen y qué podemos cambiar.' },
  ],
  resumen: [
    'Sube comentarios **numerados y sin nombres**, con las palabras exactas de la gente.',
    'Una categoría por comentario, **una regla de prioridad** y una columna de duda.',
    'Clasifica una muestra **antes** de ver la respuesta y cuenta en cuántos coinciden.',
    'El posible efecto adverso se envía **hoy** a farmacovigilancia [6].',
    'El hallazgo dice **qué hacen, por qué y qué cambiar**. Y siempre lleva su límite.',
  ],
  referencias: [LIUCOMENTARIOS, LEY1581, SIC002, GOYANES, KLEIN, RES15321, PAOLETTI],
  keywords: ['análisis de comentarios con IA', 'insights de clientes en farmacia', 'escucha social farmacéutica', 'clasificar comentarios con Claude', 'farmacovigilancia en redes sociales', 'investigación de mercados farmacéutica'],
};
