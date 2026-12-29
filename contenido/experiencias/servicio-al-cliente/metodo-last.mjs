/**
 * Unidad 3, clase 1. Leído completo: artículos 14, 15, 32 y 33 de la Ley 1755
 * de 2015 y la nota de Schenkel (UMEM, 2025). Leído en resumen y resultados:
 * Reader 2014, Gillespie y Reader 2016, Prothero y Morse 2017 y Marques 2026.
 * De Steinman 2013 (método BLAST) y Masud 2026 se leyó el resumen. No se
 * encontró un estudio que pruebe LAST en farmacias: la clase lo dice. Doña
 * Amparo y Wilmer son ficticios.
 */
import { MASUD, SCHENKEL, READER, MARQUES, STEINMAN, PROTHERO, LEY1755, RES1403, HCAT } from './fuentes.mjs';

export default {
  titulo: 'Manejo de clientes difíciles y quejas: el método LAST paso a paso',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida de nuevo al Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy alguien llega molesto y tú tienes un plan. Son cuatro verbos: escuchar, disculparte, solucionar y agradecer. Vas a practicarlos hasta que salgan solos.' },
  objetivo: 'Atender una queja con los cuatro pasos de LAST, registrarla en un formato y convertirla en un cambio que evite la próxima.',
  gancho: {
    titulo: 'Es la tercera vez que vengo',
    texto: 'Doña Amparo pone el recibo en el mostrador con un golpe seco. «Es la tercera vez que vengo por lo mismo. ¡La tercera!». Wilmer, el auxiliar, siente que le arden las orejas. Él ni siquiera trabajaba los otros dos días. Tiene la frase lista: «Señora, eso no es culpa mía». ¿La dice o se la guarda?',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-juego-de-roles.webp', ancho: 606, alto: 418, credito: { fuente: 'Masud AA, Chowdhury KIA, Walpola RL, et al. Health Expect. 2026;29(4):e70822, fotografía 3', url: 'https://doi.org/10.1111/hex.70822', licencia: 'CC BY 4.0' }, alt: 'Fotografía de un taller en Bangladesh: dos personas de pie representan una escena, una de ellas con un micrófono, con los rostros difuminados.', pie: 'Un taller en Bangladesh ensaya una escena de atención con juego de roles [1]. Las quejas también se practican antes de que lleguen.' },
    { tipo: 'revista', despuesDe: 1, src: '/img/clases/servicio-motivos-de-queja.webp', ancho: 992, alto: 488, credito: { fuente: 'Marques M, Barbosa BO, Encarnação C, et al. Port J Public Health. 2026 Oct 8. Online ahead of print, figura 3', url: 'https://doi.org/10.1159/pjp/aekag005', licencia: 'CC BY 4.0', cambios: 'Recortada para mostrar solo el panel b' }, alt: 'Gráfico en inglés con los motivos de queja de un servicio de urgencias pediátricas en Portugal; el tiempo de espera es la categoría más grande.', pie: 'Motivos de queja en urgencias pediátricas de Portugal, en inglés [4]. El tiempo de espera supera por mucho a todos los demás.' },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/servicio-espina-de-pescado.webp', ancho: 606, alto: 454, credito: { fuente: 'Masud AA, Chowdhury KIA, Walpola RL, et al. Health Expect. 2026;29(4):e70822, fotografía 5', url: 'https://doi.org/10.1111/hex.70822', licencia: 'CC BY 4.0' }, alt: 'Fotografía de un grupo alrededor de una mesa que arma un diagrama de espina de pescado con flechas de papel naranja y notas adhesivas amarillas.', pie: 'Un diagrama de causas hecho con papel y notas adhesivas en el mismo taller [1]. Es lo único que necesitas para buscar por qué se repite una queja.' },
  ],
  activacion: [
    { pregunta: '¿Cuál es tu primera reacción cuando alguien te reclama algo que no hiciste?', respuesta: 'Defenderte. Es humano y es automático. El método de hoy te da algo distinto que hacer en esos primeros diez segundos, que son los que deciden cómo termina la conversación.' },
  ],
  objetivos: [
    'Aplicar los cuatro pasos de LAST en orden.',
    'Pedir disculpas sin buscar culpables ni prometer imposibles.',
    'Registrar una queja con los datos que permiten responderla.',
    'Encontrar la causa que se repite y proponer un cambio.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'LAST', definicion: 'Sigla en inglés de cuatro pasos para atender un reclamo: escuchar, disculparse, solucionar y agradecer [2].' },
    { icono: 'ClipboardList', termino: 'PQRS', definicion: 'Peticiones, quejas, reclamos y sugerencias. Es el canal formal para que la inconformidad quede escrita y tenga respuesta.' },
    { icono: 'Scale', termino: 'Queja y reclamo', definicion: 'En el uso corriente, la queja habla del trato y el reclamo, de un servicio que falló. Las dos se registran.' },
    { icono: 'GitBranch', termino: 'Causa raíz', definicion: 'La razón de fondo por la que un problema se repite, aunque cada vez se resuelva.' },
  ],
  mapa: {
    centro: 'De la queja al cambio',
    ramas: [
      { titulo: 'Escuchar', icono: 'Users', nodos: ['Sin interrumpir', 'Repetir con tus palabras', 'Preguntar qué necesita'] },
      { titulo: 'Disculparse', icono: 'Hand', nodos: ['Nombrar lo que pasó', 'Sin «pero»', 'Sin culpar a otro'] },
      { titulo: 'Solucionar', icono: 'Wrench', nodos: ['Qué', 'Quién', 'A qué hora'] },
      { titulo: 'Agradecer', icono: 'Award', nodos: ['Por avisar', 'Decir qué va a cambiar'] },
      { titulo: 'Aprender', icono: 'GitBranch', nodos: ['Registrar', 'Agrupar', 'Buscar la causa', 'Cambiar algo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que hay detrás de una queja',
      parrafos: [
        'Nadie sale de su casa con ganas de pelear en una droguería. Cuando alguien reclama, casi siempre hay una expectativa rota y algo en juego: el dolor de un hijo, el dinero del bus, un permiso del trabajo. La queja es la parte visible.',
        'La investigación ayuda a ver de qué se queja la gente. Una revisión analizó más de ochenta y ocho mil quejas de pacientes en 59 estudios. Se repartieron en tres grupos parecidos: la atención clínica, la organización del servicio y la relación con el personal [3]. Es decir, dos de cada tres no hablan de la parte clínica. Hablan de esperas, trámites y trato.',
        'Un ejemplo reciente lo confirma. En unas urgencias pediátricas de Portugal, seis de cada diez quejas fueron por el tiempo de espera [4]. Eran otras puertas y otros pacientes, pero en tu mostrador suena conocido.',
        'Hay otra cosa que conviene recordar. Quien se queja te está dando una segunda oportunidad. El que de verdad te cuesta es el que no dice nada, sale y no vuelve.',
        'Por eso conviene cambiar una palabra. En lugar de «cliente difícil», piensa «momento difícil». La persona no es el problema. El problema es lo que le pasó, y eso sí lo puedes mover.',
      ],
    },
    {
      titulo: 'Escuchar hasta que termine',
      parrafos: [
        'La L de LAST viene del inglés «listen», escuchar. Es el paso más corto de explicar y el más difícil de hacer. Consiste en dejar que la persona termine, sin interrumpir ni corregir [2]. Cuesta porque uno quiere aclarar. Pero si interrumpes para aclarar, ella vuelve a empezar, y más fuerte.',
        'Deja lo que tienes en las manos y mírala. Asiente. Si hay público, ofrécele un lugar aparte: «Venga, hablemos aquí con calma». No es para esconderla. Es para que no tenga que ganar frente a la fila.',
        'Cuando termine, demuestra que oíste. «A ver si entendí: vino el lunes y el miércoles, le dijeron que hoy estaba, y no está». Esa frase vale oro. La persona baja el tono porque ya no necesita convencerte. Si algo faltó, te lo corrige sin pelear.',
        'Cierra con una pregunta: «¿Qué necesita que resolvamos hoy?». A veces esperas un pleito y te piden algo sencillo, como una llamada o una fecha cierta.',
      ],
    },
    {
      titulo: 'Disculparse sin justificarse',
      parrafos: [
        'La A es de «apologize», disculparse. Aquí Wilmer se pregunta: ¿por qué me voy a disculpar si yo no fui? Porque no hablas por ti. Hablas por la droguería. La disculpa es por la expectativa que no se cumplió, y no una confesión personal [2].',
        'La investigación sobre disculpas en salud describe cuatro partes: reconocer lo que pasó, expresar pesar, explicar y reparar [5]. En el mostrador cabe en dos frases. «Usted vino tres veces y no le cumplimos. Lo siento mucho». Lo que viene después es la reparación.',
        'Tres palabras arruinan una disculpa. «Pero» borra todo lo anterior: «Lo siento, pero hay mucha gente». «Si» la vuelve dudosa: «Si se sintió mal, disculpe». Y «ellos» reparte culpas: «Eso es que los del otro turno no avisan». Quítalas y la frase queda limpia.',
        'Una precaución. Si la queja incluye un posible daño a la salud, atiende primero a la persona y llama de inmediato al profesional a cargo. Discúlpate por lo ocurrido, y no des explicaciones técnicas que todavía nadie ha revisado.',
        'Practica la frase en voz alta antes de necesitarla. Dila tres veces frente al espejo: «No le cumplimos. Lo siento mucho». Suena raro al principio. El día que alguien golpee el mostrador, va a salir sin temblar.',
      ],
    },
    {
      titulo: 'Solucionar y agradecer',
      parrafos: [
        'La S es de «solve», solucionar. Ofrece lo mejor que puedas cumplir, no lo mejor que se te ocurra [2]. Una solución completa dice qué, quién y a qué hora. «Ya llamo a la bodega. Yo mismo le aviso antes de las cuatro, y si no llega le digo en qué droguería lo hay». Compara eso con «vamos a mirar».',
        'Da dos opciones cuando se pueda. Quien viene de sentirse ignorado recupera algo de control al elegir. «¿Prefiere que se lo mandemos esta tarde o que le consiga hoy dónde comprarlo?». Y si no está en tus manos, dilo y lleva a la persona hasta quien sí puede. No la mandes a contar todo de nuevo: cuéntalo tú.',
        'Después cumple la hora, incluso si no tienes la solución. «Le dije que la llamaba antes de las cuatro. Todavía no llega, pero ya salió de la bodega». Una llamada sin novedades vale más que un silencio con buenas razones.',
        'La T es de «thank», agradecer. «Gracias por decírnoslo, así lo corregimos». Agradece al final, cuando ya hay solución. Si lo dices al comienzo, suena a que quieres salir del paso.',
        '¿Está probado este método? Seamos honestos. LAST viene de la práctica del servicio y se enseña también en medicina. Hay una variante, BLAST, que agrega un paso inicial: creerle a la persona [6]. No encontramos un estudio que mida LAST en droguerías. Lo que sí tiene respaldo es cada pieza: escuchar, disculparse bien y reparar.',
      ],
    },
    {
      titulo: 'De la queja al sistema',
      parrafos: [
        'Resolverle a doña Amparo, con todo y llamada, es la mitad del trabajo. La otra mitad es que no le pase a nadie más. Para eso la queja tiene que quedar escrita. La norma pide que el servicio farmacéutico tenga mecanismos para recibir quejas, reclamos y sugerencias [7]. Un cuaderno, un formato o un correo sirven, siempre que alguien los lea.',
        'Anota siete datos: fecha, canal, qué pasó, qué pidió la persona, qué se le ofreció, quién responde y cuándo. Pide el contacto y no escribas diagnósticos si no hacen falta. Lo hablado también vale: la ley permite presentar peticiones de forma verbal, y debe quedar constancia [8].',
        '¿En cuánto tiempo se responde? La ley estatutaria fija un plazo general de quince días para las peticiones, y de diez cuando piden documentos o información. Si no alcanza, hay que avisar antes del vencimiento, con el motivo y un nuevo plazo. Esas reglas se aplican en lo pertinente a las instituciones de la seguridad social, y a otras organizaciones privadas cuando se trata de garantizar derechos fundamentales [8]. Revisa con tu asesor legal cuál caso es el tuyo. Como regla de servicio, no esperes quince días para llamar.',
        'Una vez al mes reúne las quejas y agrúpalas. Hay una herramienta publicada que las ordena en siete temas, entre ellos esperas, comunicación y respeto [9]. Elige el tema que más se repite y pregunta «¿por qué?» varias veces, hasta llegar a algo que puedas cambiar.',
        'Así suena en la práctica. ¿Por qué vino tres veces? Porque nadie le avisó que no había llegado. ¿Por qué nadie le avisó? Porque nadie revisa la lista de pendientes. ¿Por qué? Porque no tiene responsable. Ahí está: ya no buscas a quién regañar, buscas a quién asignarle la lista.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: atiende la queja y ciérrala',
    intro: 'Trabaja en trío: quien reclama, quien atiende y quien observa con la lista. Cuatro minutos por ronda. Quien reclama no se calma hasta oír un resumen correcto de lo que dijo.',
    pasos: [
      { titulo: 'Respira y recibe', icono: 'Hand', detalle: 'Suelta lo que tienes en las manos, mira a la persona y di: «Cuénteme qué pasó». Si hay público, invítala a un lugar más tranquilo.', evidencia: 'Primera frase sin defensa ni excusa.' },
      { titulo: 'Escucha sin interrumpir', icono: 'Users', detalle: 'Deja que termine. No corrijas fechas ni nombres. Si se repite, es que todavía no se siente oída.', evidencia: 'La persona termina sin cortes.' },
      { titulo: 'Resume lo que oíste', icono: 'Repeat', detalle: '«A ver si entendí». Di los hechos con tus palabras y pregunta qué necesita que se resuelva hoy.', evidencia: 'Ella responde «sí, eso es».' },
      { titulo: 'Discúlpate en dos frases', icono: 'UserCheck', detalle: 'Nombra lo que pasó y di que lo sientes. Sin «pero», sin «si» y sin «ellos».', evidencia: 'Disculpa sin las tres palabras.' },
      { titulo: 'Ofrece qué, quién y cuándo', icono: 'Wrench', detalle: 'Da una o dos opciones que puedas cumplir. Pon tu nombre y una hora. Si depende de otra persona, acompaña y explica tú el caso.', evidencia: 'Compromiso con hora y responsable.' },
      { titulo: 'Agradece y registra', icono: 'ClipboardCheck', detalle: 'Da las gracias por avisar. Llena los siete datos del formato antes de atender a alguien más.', evidencia: 'Formato completo con contacto.' },
      { titulo: 'Cumple y confirma', icono: 'CheckCircle2', detalle: 'Llama a la hora prometida, aunque todavía no haya solución. Pregunta si quedó resuelto y anota la respuesta.', evidencia: 'Llamada hecha y caso cerrado.' },
      { titulo: 'Busca la causa', icono: 'GitBranch', detalle: 'Al cierre del mes agrupa las quejas, elige la más repetida y pregunta por qué hasta cinco veces. Propón un cambio con responsable.', evidencia: 'Un cambio acordado por mes.' },
    ],
  },
  figuras: [
    { tipo: 'grafico', despuesDe: 1, titulo: 'De qué se quejan los pacientes', alt: 'Gráfico de barras: de las quejas de pacientes, 35 por ciento son de organización del servicio, 34 por ciento de atención clínica y 29 por ciento de la relación con el personal.', eje: 'Porcentaje de quejas en 59 estudios', barras: [
      { etiqueta: 'Organización del servicio', valor: 35.1, rotulo: '35 %', tono: 'alto' },
      { etiqueta: 'Atención clínica', valor: 33.7, rotulo: '34 %', tono: 'alerta' },
      { etiqueta: 'Relación con el personal', valor: 29.1, rotulo: '29 %', tono: 'alerta' },
    ], fuente: 'Reader y colaboradores, 2014 [3].', nota: 'Son servicios de salud en general, no solo farmacias. No suma cien por el redondeo y otras categorías.' },
    { tipo: 'esquema', despuesDe: 4, titulo: 'LAST en cuatro bloques', alt: 'Esquema de los cuatro pasos de LAST con su frase: escuchar, disculparse, solucionar y agradecer.', nodos: [
      { icono: 'Users', titulo: 'L: escuchar', efecto: '«Cuénteme qué pasó»', texto: 'Sin interrumpir. Luego, un resumen.', tono: 'normal' },
      { icono: 'UserCheck', titulo: 'A: disculparse', efecto: '«No le cumplimos, lo siento»', texto: 'Por la expectativa rota.', tono: 'normal' },
      { icono: 'Wrench', titulo: 'S: solucionar', efecto: '«Yo le llamo antes de las cuatro»', texto: 'Qué, quién y a qué hora.', tono: 'bien' },
      { icono: 'Award', titulo: 'T: agradecer', efecto: '«Gracias por avisarnos»', texto: 'Al final, con la solución en marcha.', tono: 'bien' },
    ], resultado: 'El orden importa: una solución antes de escuchar suena a que quieres salir del paso.' },
    { tipo: 'tabla', despuesDe: 3, titulo: 'Frases que encienden y frases que apagan', alt: 'Tabla con cinco frases que empeoran una queja y la versión que ayuda, como cambiar eso no es culpa mía por cuénteme qué pasó.', columnas: ['Enciende', 'Apaga'], filas: [
      ['«Eso no es culpa mía»', '«Cuénteme qué pasó»'],
      ['«Cálmese, señora»', '«Entiendo que esté molesta»'],
      ['«Lo siento, pero hay mucha gente»', '«Esperó mucho. Lo siento»'],
      ['«Es política de la empresa»', '«Le explico por qué y qué sí puedo hacer»'],
      ['«Vamos a mirar»', '«Yo le llamo hoy antes de las cuatro»'],
    ], nota: 'La segunda columna funciona si después cumples.' },
    { tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Primero el resumen, luego la respuesta', texto: 'Mientras la persona no se sienta oída, ninguna solución le va a sonar bien.' },
    { tipo: 'tabla', despuesDe: 5, titulo: 'El formato de queja lleno', alt: 'Ejemplo de registro de una queja con siete datos: fecha, canal, qué pasó, qué pidió, qué se ofreció, responsable y fecha de respuesta.', columnas: ['Dato', 'Ejemplo'], filas: [
      ['Fecha y canal', '12 de marzo, mostrador'],
      ['Qué pasó', 'Tres visitas por un pendiente que no llegó'],
      ['Qué pidió', 'El medicamento hoy o saber dónde conseguirlo'],
      ['Qué se ofreció', 'Domicilio esta tarde o dirección de otra sede'],
      ['Quién responde', 'Auxiliar de turno, con copia a la administradora'],
      ['Cuándo', 'Llamada antes de las 4 de la tarde'],
      ['Contacto y cierre', 'Teléfono de la clienta. Resuelto a las 3:40'],
    ], fuente: 'Ejemplo didáctico.', nota: 'No escribas diagnósticos si no son necesarios para responder.' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: 'La persona lleva un minuto hablando y dijo mal una fecha. ¿Qué haces?', opciones: [
      { texto: 'Esperas a que termine y luego resumes lo que oíste.', correcta: true, retro: 'Correcto. La fecha se aclara después, cuando ya se siente escuchada.' },
      { texto: 'La corriges de una vez para que no quede la confusión.', correcta: false, retro: 'Va a sentir que discutes un detalle y vuelve a empezar.' },
      { texto: 'Buscas el recibo en el sistema mientras ella habla.', correcta: false, retro: 'Parece eficiente, pero ella ve que no la miras.' },
    ] },
    { despuesDe: 3, objetivo: 2, pregunta: '¿Cuál disculpa está completa?', opciones: [
      { texto: '«Lo siento, pero el proveedor nos quedó mal».', correcta: false, retro: 'El «pero» la convierte en una excusa.' },
      { texto: '«Si le causamos alguna molestia, disculpe».', correcta: false, retro: 'El «si» pone en duda que algo haya pasado.' },
      { texto: '«Vino tres veces y no le cumplimos. Lo siento».', correcta: true, retro: 'Correcto. Nombra el hecho y expresa pesar, sin culpables [5].' },
    ] },
    { despuesDe: 5, objetivo: 3, pregunta: 'Alguien se queja de palabra y no quiere llenar nada. ¿Qué haces?', opciones: [
      { texto: 'No lo registras, porque la queja debe venir por escrito.', correcta: false, retro: 'También se puede presentar de forma verbal y dejar constancia [8].' },
      { texto: 'Llenas tú el formato y le lees lo que quedó escrito.', correcta: true, retro: 'Correcto. Queda constancia y la persona confirma que está bien.' },
      { texto: 'Le das un número de teléfono para que llame después.', correcta: false, retro: 'La obligas a contar todo otra vez.' },
    ] },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'De quejas a indicadores', texto: 'Lee cómo se define un indicador y escribe uno para la queja que más se repite en tu droguería.', boton: 'Leer el artículo', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Manos a la obra: tu video de LAST', texto: 'Graba tres minutos atendiendo una queja con los cuatro pasos. Llena el formato de siete datos con ese mismo caso y guárdalo en PDF. Las dos piezas son la primera parte de la actividad de la unidad.', boton: 'Analizar riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
  ],
  ejemploResuelto: {
    titulo: 'Wilmer se guarda la frase',
    enunciado: 'Doña Amparo acaba de golpear el mostrador. Wilmer respira, deja el esfero y empieza.',
    pasos: [
      { titulo: 'Escucha', accion: '«Cuénteme qué pasó». Ella habla casi dos minutos. Él no la corta.', porque: 'Si la interrumpe, vuelve a empezar más fuerte.' },
      { titulo: 'Resume', accion: '«A ver si entendí: vino el lunes y el miércoles por las gotas de los ojos, le dijeron que hoy estaban, y no están».', porque: 'Al oír su historia completa, ella baja la voz.' },
      { titulo: 'Se disculpa', accion: '«Le hicimos perder tres viajes. Lo siento mucho». No menciona a sus compañeros.', porque: 'Habla por la droguería y no por él [2].' },
      { titulo: 'Soluciona', accion: 'Llama a otra sede, encuentra el producto y ofrece dos opciones. Ella pide que se lo lleven esa tarde. Él anota la hora y su nombre.', porque: 'Qué, quién y cuándo. Una promesa que se puede cumplir.' },
      { titulo: 'Agradece, registra y pregunta por qué', accion: 'Llena el formato. A fin de mes el equipo ve once quejas por pendientes. Nadie llamaba a avisar, porque nadie era responsable de la lista.', porque: 'La causa no era el proveedor. Era una tarea sin dueño.' },
    ],
    conclusion: 'La frase se guarda. «No es culpa mía» era cierto, y aun así habría perdido a la clienta. Hoy la lista de pendientes tiene un responsable cada tarde.',
  },
  practica: {
    titulo: 'El cobro doble',
    objetivo: [1, 2, 3],
    enunciado: 'Un cliente llega con dos comprobantes: le cobraron dos veces la misma compra. Viene de otra ciudad y su bus sale en cuarenta minutos. La devolución solo la autoriza la administradora, que está en el banco.',
    preguntas: ['Escribe tu resumen y tu disculpa.', '¿Qué solución ofreces con qué, quién y cuándo?', '¿Qué anotas en el formato?'],
    pistas: ['Nombra los hechos: dos cobros y un viaje.', 'Piensa en lo que sí está en tus manos ahora mismo.', 'Recuerda los siete datos.'],
    solucion: ['«Le cobramos dos veces y encima tiene un bus en cuarenta minutos. Lo siento mucho».', '«Llamo ya a la administradora para que autorice la devolución a su cuenta. Si no se puede antes de su bus, le firmo un recibo con el valor y le escribo hoy antes de las cinco con el comprobante».', 'Fecha, mostrador, cobro doble con los números de los comprobantes, pide la devolución hoy, la opción ofrecida, tu nombre y la administradora, la hora de respuesta y su contacto.'],
  },
  caso: {
    titulo: 'Once quejas iguales',
    objetivo: [4],
    contexto: 'En la reunión del mes aparecen once quejas por esperas largas. Todas ocurrieron entre las cinco y las siete de la tarde. A esa hora sale a comer una de las dos personas de caja.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Pedir al equipo que atienda más rápido en la tarde.', correcta: false, retro: 'Es un deseo. La causa sigue igual mañana a las cinco.' },
      { texto: 'Poner un letrero que pida paciencia a los clientes.', correcta: false, retro: 'Reconoce el problema, pero no lo toca.' },
      { texto: 'Mover el descanso fuera de la hora de más gente.', correcta: true, retro: 'Correcto. Ataca la causa, tiene fecha y se puede comprobar contando quejas.' },
    ],
  },
  errores: [
    { error: 'Decir «cálmese».', correccion: 'Suena a orden y enciende más. Reconoce la molestia y escucha.' },
    { error: 'Ofrecer la solución antes de que termine de hablar.', correccion: 'Escucha y resume primero. Quizá necesita algo distinto de lo que crees.' },
    { error: 'Prometer para salir del paso.', correccion: 'Ofrece solo lo que puedes cumplir, con hora y responsable [2].' },
    { error: 'Resolver y no registrar.', correccion: 'Sin registro no hay patrón, y la misma queja vuelve la otra semana.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significa cada letra de LAST?', respuesta: 'Escuchar, disculparse, solucionar y agradecer.' },
    { objetivo: 2, pregunta: '¿Qué tres palabras arruinan una disculpa?', respuesta: '«Pero», «si» y «ellos».' },
    { objetivo: 3, pregunta: '¿Qué siete datos lleva el registro de una queja?', respuesta: 'Fecha, canal, qué pasó, qué pidió, qué se ofreció, quién responde y cuándo, con el contacto de la persona.' },
    { objetivo: 3, pregunta: '¿Cuál es el plazo general para responder una petición?', respuesta: 'Quince días, y diez cuando pide documentos o información.' },
    { objetivo: 4, pregunta: '¿Qué haces con las quejas al final del mes?', respuesta: 'Las agrupo, elijo la más repetida, busco la causa y propongo un cambio con responsable.' },
  ],
  resumen: [
    'Dos de cada tres quejas hablan de organización y trato, no de la parte clínica [3].',
    'Escucha completo, resume y solo entonces responde.',
    'Discúlpate por lo que pasó, sin «pero», sin «si» y sin «ellos».',
    'Una solución dice qué, quién y a qué hora.',
    'Registra y agrupa: la queja repetida señala qué cambiar.',
  ],
  referencias: [MASUD, SCHENKEL, READER, MARQUES, PROTHERO, STEINMAN, RES1403, LEY1755, HCAT],
  keywords: ['método LAST', 'manejo de quejas', 'clientes difíciles', 'PQRS', 'recuperación del servicio', 'causa raíz'],
};
