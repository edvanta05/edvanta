/**
 * Clase 6. Fuentes: Paoletti 2025 (figura 1), Papazova 2025 (resumen y figura), Frey 2026 y
 * Xia 2024 (resumen), Stokel-Walker 2024; Resolución 1896 de 2023, artículos 3, 5, 15 y 17.
 *
 * Piezas reales de Claude: claude/6.respuesta.md. Los conteos de palabras se comprobaron.
 * Claude avisó que la pista de la cama y la fiebre no tenía respaldo; la figura de Paoletti
 * respalda la picazón y los días, y por eso el equipo cambia la idea.
 */
import { FREY, PAOLETTI, PAPAZOVA, RES1896, STOKEL, XIA, revista } from './fuentes.mjs';

export default {
  titulo: 'Una idea, cuatro piezas: visita, correo, redes y mostrador',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Ya tienes el hallazgo y la evidencia. Hoy vas a producir. Una sola idea se vuelve guion de visita, correo, historia de Instagram y cartel de mostrador. Y vas a aprender a pedir imágenes que ayuden, sin inventar pacientes ni médicos.' },
  objetivo: 'Al terminar, vas a poder adaptar un mensaje a cuatro canales con un solo encargo, separar lo educativo de lo publicitario y pedir una imagen honesta.',
  gancho: {
    titulo: 'La misma frase en todas partes',
    texto: 'Lunes de la segunda semana. La agencia anterior tomó el texto del folleto y lo pegó igual en el correo, en la historia y en el cartel. Cincuenta y tres palabras en un cartel que la gente mira tres segundos. Yuliana lo pegó en la pared de la oficina y le preguntó a la señora de los tintos qué decía. Ella miró, dudó y respondió: **«Que… ¿lea la etiqueta?»**.',
  },
  ilustraciones: [
    revista('rinitis-o-resfriado-en-la-farmacia', 0,
      'Esquema para farmacias: a la derecha el resfriado, sin picazón y de 5 a 10 días; en el centro la rinitis alérgica; a la izquierda, señales para remitir.',
      'Un esquema para farmacias. En el centro, la rinitis alérgica: secreción, estornudos, picazón, y puede durar meses. A la derecha, el resfriado: de 5 a 10 días y sin picazón. A la izquierda, señales para mandar al médico, como dolor en la cara o sangrado repetido [1]. De aquí sale la frase de toda la campaña.',
      'Recorte: solo la parte superior.'),
    revista('imagenes-de-ia-con-estigma', 4,
      'Cuatro imágenes hechas con IA sobre salud mental: un corredor oscuro con rejas, una sala fría, un dibujo alegre de flores y una escena de reanimación.',
      'Cuatro imágenes que hizo una IA al pedirle escenas sobre enfermedad mental y su tratamiento. Mira la primera: rejas, cadenas y una persona sola. Nadie pidió eso. La herramienta repitió el prejuicio que encontró en otras imágenes [5]. Con «persona alérgica» o «paciente pobre» pasa algo parecido.'),
  ],
  activacion: [
    { pregunta: '¿Cuántos segundos miras tú un cartel mientras esperas que te atiendan?', respuesta: 'Muy pocos. Por eso un cartel lleva una idea y no un folleto.' },
    { pregunta: 'De la clase 4: ¿cuál fue el hallazgo que cambió la campaña?', respuesta: 'Hay personas que compran antigripales durante semanas porque no saben que una alergia también da mocos y estornudos.' },
  ],
  objetivos: [
    'Escribir una idea central que la evidencia respalde.',
    'Pedir cuatro piezas en un solo encargo, cada una con su medida.',
    'Separar la pieza educativa de la que nombra el producto.',
    'Pedir una imagen con inteligencia artificial sin engañar a nadie.',
  ],
  conceptos: [
    { icono: 'Lightbulb', termino: 'Idea central', definicion: 'La frase que debe quedar en la cabeza de la persona, aunque olvide todo lo demás.' },
    { icono: 'BookOpen', termino: 'Pieza educativa', definicion: 'Habla del tema de salud. No nombra ni sugiere un medicamento [2].' },
    { icono: 'Tag', termino: 'Pieza publicitaria', definicion: 'Nombra o sugiere el producto. Lleva las leyendas y se informa al Invima antes de salir [2].' },
    { icono: 'Hand', termino: 'Llamado', definicion: 'Lo que quieres que la persona haga después: preguntar, leer, responder.' },
  ],
  mapa: {
    centro: 'Una idea, cuatro piezas',
    ramas: [
      { titulo: 'Visita', icono: 'Users', nodos: ['90 segundos', 'Abre con pregunta', 'Lleva advertencias'] },
      { titulo: 'Correo', icono: 'FileText', nodos: ['Asunto corto', 'Una pantalla', 'Una respuesta'] },
      { titulo: 'Historia', icono: 'Eye', nodos: ['Tres pantallas', 'Solo educativa', 'Sin producto'] },
      { titulo: 'Cartel', icono: 'MapPin', nodos: ['Siete palabras', 'Una frase', 'Cinco leyendas'] },
    ],
  },
  secciones: [
    {
      titulo: 'La idea antes que las piezas',
      parrafos: [
        'Yuliana empezó con esta frase: «No toda nariz que gotea es gripa. Si estornudas al tender la cama y no tienes fiebre, pregunta si es alergia». Suena bien. La sacó de los comentarios.',
        'Claude escribió las cuatro piezas. Al final, en la lista «Para revisar», dejó un aviso: la relación entre tender la cama, la fiebre y la alergia **no está en los archivos. Hace falta una referencia médica**.',
        'La doctora Ledesma buscó. Encontró un esquema para farmacias que separa el resfriado de la alergia por dos cosas: **la picazón y los días**. El resfriado dura de 5 a 10 días y no pica [1]. De la fiebre y de la cama no dice nada.',
        'La idea cambió ese mismo día: **«No toda nariz que gotea es gripa. Si pica y ya pasaron diez días, pregunta si es alergia»**. Más sencilla y con respaldo. Fíjate en el orden: primero gustó la frase, después se buscó el soporte y ganó el soporte.',
        'También ganó una advertencia. El esquema dice qué señales son para el médico: molestia de un solo lado, dolor en la cara, moco con pus o sangrado repetido [1]. La doctora pidió que estuvieran en el guion de la visita. Un regente las necesita más que cualquier frase bonita.',
      ],
    },
    {
      titulo: 'Un encargo, cuatro medidas',
      parrafos: [
        'Las cuatro piezas se pidieron en un solo encargo. Cada una con su público, su medida y su llamado.',
        '**Visita.** Noventa segundos para el regente. Abre con una pregunta de verdad: «Cuando alguien te pide algo para la gripa porque le gotea la nariz, ¿qué le preguntas primero?». Después, silencio. En el guion dice *[Escucha la respuesta]*, y esa es la parte más difícil de aprender.',
        '**Correo.** Asunto de máximo 45 caracteres. Claude dio uno de 32: «No toda nariz que gotea es gripa». El cuerpo quedó en 83 palabras y termina con algo que se contesta en un segundo: «¿Quieres material para tu mostrador? Responde este correo».',
        '**Historia.** Tres pantallas de máximo doce palabras. La gente las pasa con el pulgar.',
        '**Cartel.** Titular de siete palabras o menos, una frase y las leyendas. Nada más.',
        'Contamos todo: palabras y caracteres. Cumplió las medidas. Cuéntalas tú también, porque a veces se pasa y lo dice con mucha seguridad.',
        'Después de contar, léelas como quien las recibe. El guion, de pie y con cronómetro. El correo, en el celular y con una mano. La historia, sin volver atrás. El cartel, pegado en la pared y desde la puerta. Cada pieza se aprueba en el lugar donde va a vivir.',
      ],
    },
    {
      titulo: 'Educar o anunciar: hay que escoger',
      parrafos: [
        '¿Te acuerdas de la pregunta que quedó abierta en la clase 2? El texto para distinguir gripa de alergia estaba aprobado para piezas educativas. ¿Se podía poner en un post que nombra la loratadina?',
        'Saúl abrió la norma. **Una campaña educativa no puede mencionar un medicamento ni aludir a él** [2]. Si aparece el nombre, la caja o el logo del producto, ya es publicidad. Lleva las cinco leyendas y su número de identificación, y se informa antes al Invima.',
        'La decisión fue partir en dos. La historia de Instagram enseña a distinguir y **no nombra nada**. El cartel y el correo nombran el producto y dicen **solo lo que dice la ficha**. Los dos mundos no se mezclan en la misma pieza.',
        'Claude puso en la historia una nota útil: «No pongas foto de la caja, enlace al producto ni etiqueta con su nombre». Un enlace también es una mención. Es por donde más se escapa.',
      ],
    },
    {
      titulo: 'Que suene a persona',
      parrafos: [
        'Un texto hecho con IA se reconoce. Todo mide lo mismo, todo es «importante» y siempre hay tres adjetivos. Léelo en voz alta. Donde te trabes, corta.',
        'Dos maneras de arreglarlo. Dale una frase real de un cliente y pide que la use. Y pide que quite lo que podría decir cualquier marca. Si la frase le sirve también a la competencia, no te sirve a ti.',
        '¿Convence menos lo que escribe una IA? Depende. En un estudio con mensajes sobre la vacuna del papiloma, los de una IA fueron más persuasivos en unos temas y los de personas en otros [3]. No hay ganador fijo. Lo sano es escribir dos versiones y **probarlas con cinco personas** antes de imprimir.',
        'Probar es fácil. Muestra el cartel tres segundos, tápalo y pregunta: «¿Qué decía? ¿Qué harías?». Si contestan otra cosa, el problema es del cartel. Los materiales educativos hechos con IA quedan bastante claros cuando se piden bien, y aun así sus autores recomiendan revisarlos siempre [4].',
      ],
    },
    {
      titulo: 'Imágenes sin trampa',
      parrafos: [
        'Claude escribe, ordena y arma documentos. Para fotos o ilustraciones se usan otras herramientas. El encargo se hace igual: qué se ve, para qué canal, con qué estilo y qué no puede aparecer.',
        'Hay cuatro cosas que no se hacen. **Un médico inventado** que recomienda. Un paciente falso con su historia. Un «antes y después». Y **la cara o la voz de alguien real** sin permiso. Ya hay estafas con videos falsos de médicos conocidos que venden productos [6], y la norma colombiana no permite apoyarse en recomendaciones de profesionales de la salud [2].',
        'Cuidado también con lo que la imagen dice sin querer. Una IA repite los prejuicios que ha visto [5]. Pide personas de edades y oficios distintos, en lugares que tu cliente reconozca. Una sala de Tunja no se parece a una de Miami.',
        'Lo que mejor funcionó en el cartel no fue una persona. Fue un calendario con diez días tachados y una nariz roja. La señora de los tintos lo miró tres segundos y dijo: **«Ah, que si ya van diez días, pregunte»**.',
      ],
    },
    {
      titulo: 'Cinco consejos para producir más rápido',
      parrafos: [
        '**Uno: aprueba una pieza antes de pedir las otras.** Empieza por el cartel, que es la más corta. Cuando la idea quede clara ahí, pide: «Con esta misma idea, escribe el correo y el guion». Corriges una vez y no cuatro.',
        '**Dos: pide el guion en dos columnas.** «A la izquierda lo que digo, a la derecha lo que hago». El visitador sabe cuándo callar, cuándo mostrar y cuándo entregar.',
        '**Tres: prepara las respuestas a los comentarios.** «Dame diez comentarios que podría recibir esta historia. Clasifícalos en verde, amarillo y rojo, y propone respuesta solo para los verdes». Los amarillos y los rojos los escribe una persona, y se aprueban antes.',
        '**Cuatro: cuida la tilde y el número.** Lee al final solo los nombres, las cifras y las tildes, de atrás para adelante. Así el ojo no adivina. Una IA escribe con buena ortografía, y el diseñador que copia a mano puede perder una coma.',
        '**Cinco: piensa en quien no ve bien.** «Describe esta imagen en una frase para una persona ciega» te da el texto alternativo de tu publicación. Y pide letra grande y buen contraste en el cartel. Muchos de tus clientes pasan de los sesenta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'De la idea a las cuatro piezas',
      alt: 'Una idea respaldada se divide en cuatro: la visita, el correo y el cartel nombran el producto; la historia es solo educativa.',
      origen: '«Si pica y ya pasaron diez días, pregunta si es alergia»',
      nodos: [
        { icono: 'Users', titulo: 'Visita al regente', efecto: 'Nombra el producto', texto: '90 segundos. Pregunta, escucha, indicación y advertencias.', tono: 'alerta' },
        { icono: 'FileText', titulo: 'Correo a droguerías', efecto: 'Nombra el producto', texto: 'Asunto de 32 caracteres, cuerpo de 83 palabras.', tono: 'alerta' },
        { icono: 'Eye', titulo: 'Historia de Instagram', efecto: 'Solo educativa', texto: 'Tres pantallas. Sin caja, sin enlace, sin nombre.', tono: 'bien' },
        { icono: 'MapPin', titulo: 'Cartel de mostrador', efecto: 'Nombra el producto', texto: 'Titular de 6 palabras y las cinco leyendas.', tono: 'alerta' },
      ],
      resultado: 'La persona oye la misma idea en cuatro lugares, con las palabras de cada lugar.',
      nota: 'Las piezas completas están en el Excel de esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las medidas que se piden',
      alt: 'La visita dura 90 segundos, el correo tiene 45 caracteres de asunto y 90 palabras, la historia 12 palabras por pantalla y el cartel 7 de titular.',
      columnas: ['Pieza', 'Quién la ve y cuándo', 'Medida', 'Llamado'],
      filas: [
        ['Visita', 'Un regente, de pie, con gente esperando', '90 segundos y una pregunta', '«¿Te sirve un cartel?»'],
        ['Correo', 'Dueño de droguería, en el celular', 'Asunto de 45 caracteres, cuerpo de 90 palabras', '«Responde este correo»'],
        ['Historia', 'Alguien que descansa y pasa rápido', '3 pantallas de 12 palabras', '«Pregúntale a tu médico o en tu farmacia»'],
        ['Cartel', 'Quien hace fila, a dos metros', 'Titular de 7 palabras y una frase', '«Pregunta aquí»'],
      ],
      nota: 'Medidas que usamos en el caso. Ajústalas a tus canales y anótalas en la biblioteca.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Es educativa o es publicidad?',
      alt: 'Si se ve o se nombra el producto es publicidad; si lleva a una página que lo vende también; si no, puede ser educativa y lo confirma regulatorio.',
      preguntas: [
        { pregunta: '¿Aparece el nombre, la caja o la marca del medicamento?', respuestas: [
          { cuando: 'Sí', hacer: 'Es publicidad. Ficha, leyendas y trámite.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Un enlace, una etiqueta o el perfil llevan al producto?', respuestas: [
          { cuando: 'Sí', hacer: 'También lo menciona. Trátala como publicidad.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Lo que enseña tiene respaldo aprobado por el área médica?', respuestas: [
          { cuando: 'No', hacer: 'Espera. Falta la referencia.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Puede ser educativa. Lo confirma regulatorio.', tono: 'bien' },
        ] },
      ],
      nota: 'Guía de esta clase, a partir de la Resolución 1896 [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'La prueba de los tres segundos',
      texto: 'Muestra la pieza **tres segundos**, tápala y pregunta: «¿Qué decía? ¿Qué harías?». Hazlo con cinco personas que no trabajen en salud. Cuesta un tinto y te ahorra una reimpresión.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'El área médica no encuentra respaldo para tu frase favorita. ¿Qué haces?',
      opciones: [
        { texto: 'La dejo con un «puede ser».', correcta: false, retro: 'Suavizarla no le da respaldo. Sigue diciendo algo que nadie puede sostener.' },
        { texto: 'Escribo otra con lo que sí está respaldado.', correcta: true, retro: 'Así salió la frase de los diez días. Quedó más corta y más fácil de recordar.' },
        { texto: 'Le pido a la IA una referencia que la apoye.', correcta: false, retro: 'Es buscar la prueba después de la sentencia. Ya viste cómo termina.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una historia explica qué es la alergia. En la última pantalla hay un enlace a la página del producto. ¿Qué es?',
      opciones: [
        { texto: 'Educativa: no dice el nombre.', correcta: false, retro: 'El enlace lo dice por ti. Quien lo toca llega al medicamento.' },
        { texto: 'Publicidad, por el enlace.', correcta: true, retro: 'Así es. O le quitas el enlace, o le pones leyendas y haces el trámite.' },
        { texto: 'Mitad y mitad, según quién la vea.', correcta: false, retro: 'No hay mitades. Si alude al medicamento, es publicidad para todos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas imágenes le pedirías a una IA para el cartel?',
      opciones: [
        { texto: 'Una doctora sonriente con la caja en la mano.', correcta: false, retro: 'Es una recomendación médica inventada. No se puede.' },
        { texto: 'Un calendario con diez días tachados.', correcta: true, retro: 'Dice la idea sin prometer nada y sin inventar a nadie.' },
        { texto: 'Una mujer enferma y la misma, feliz, al lado.', correcta: false, retro: 'Es un «antes y después». Promete un resultado que la ficha no promete.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Conoce a quien vas a hablarle', texto: 'Antes de escribir el guion de visita, mira qué preguntas resuelve un regente cada día.', boton: 'Practicar en el mostrador', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Revisa las advertencias', texto: 'Una pieza corta también lleva lo importante. Repasa qué cuidados tiene este antialérgico.', boton: 'Leer sobre la loratadina', ruta: '/vademecum/loratadina' },
  ],
  ejemploResuelto: {
    titulo: 'El cartel, de la primera a la última versión',
    enunciado: 'Claude escribió: titular, «¿Estornudas al tender la cama? Pregunta»; frase, la indicación aprobada; y las leyendas pendientes. El equipo lo lleva a la versión final. ¿Qué cambia y por qué?',
    pasos: [
      { titulo: 'La idea', accion: 'Titular nuevo: «¿Diez días con la nariz goteando? Pregunta».', porque: 'Lo de la cama no tenía respaldo. Lo de los días, sí.' },
      { titulo: 'La mezcla', accion: 'Se quita la explicación para distinguir gripa y alergia. Queda en la historia.', porque: 'El cartel nombra el producto: es publicidad. Lo educativo va aparte.' },
      { titulo: 'Las leyendas', accion: 'Entran las cinco, copiadas del archivo de Saúl, y el espacio para el número de identificación.', porque: 'Sin ellas no sale. Y deben leerse, no adivinarse.' },
      { titulo: 'La advertencia', accion: '«Puede producir somnolencia en algunas personas» sube y queda más grande.', porque: 'El hallazgo del turno de noche mostró que es lo que la gente más necesita saber.' },
      { titulo: 'La prueba', accion: 'Cinco personas lo miran tres segundos. Cuatro dicen «que pregunte».', porque: 'La quinta leyó «gripa». Se cambia la palabra más grande y se repite.' },
    ],
    conclusion: 'El cartel terminó con menos palabras que el primero. Lo que más trabajo tomó fue decidir qué dejar por fuera.',
  },
  practica: {
    titulo: 'Tu idea en cuatro lugares', objetivo: [1, 2, 3],
    enunciado: 'Una cadena de droguerías de Pereira quiere hablar de protección solar para gente que trabaja al aire libre: vendedores, mensajeros y obreros. El protector es un cosmético. La idea del jefe: «Cuida tu piel, luce radiante».',
    preguntas: [
      '¿Qué le falta a esa idea para esas personas? Escribe otra.',
      'Escribe el titular del cartel, en siete palabras.',
      'Escribe la pantalla 1 de una historia, sin nombrar el producto.',
      '¿Qué imagen pedirías?',
    ],
    pistas: [
      'Un mensajero no quiere lucir radiante. ¿Qué le molesta al final del día?',
      'Cuenta las palabras con los dedos.',
      'Empieza con algo que le pasa.',
      'Un lugar que reconozcan, sin modelo de revista.',
    ],
    solucion: [
      '**La idea** habla de belleza a quien le preocupa quemarse. Una mejor: «Si trabajas bajo el sol, el protector se repite». Antes de usarla, busca el respaldo en la ficha: cada cuánto y cómo se aplica.',
      '**Cartel:** «¿Trabajas al sol? El protector se repite». Son siete.',
      '**Historia, pantalla 1:** «Ocho horas en la moto. ¿Y tu cuello?». Siete palabras, un lugar del cuerpo y nada de producto.',
      '**Imagen:** la nuca de un mensajero con casco en la mano, luz de mediodía, calle de ciudad intermedia, sin logos. Sin promesas de «antes y después».',
      'Si tu idea fue otra, pásale esta prueba: ¿la diría un mensajero con sus palabras?',
    ],
  },
  caso: {
    titulo: 'La doctora que no existe', objetivo: [3, 4],
    contexto: 'La agencia presenta un video. Una mujer de bata blanca, muy convincente, dice: «En mi consulta la recomiendo todos los días». Es una persona creada con inteligencia artificial. «Así no hay que pagar derechos», explican. «Y abajo ponemos *imagen generada con IA*».',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que está bien, porque lleva el aviso.', correcta: false, retro: 'El aviso no arregla lo que dice. Sigue siendo una profesional de la salud que recomienda, y además no existe.' },
      { texto: 'Que cambien la bata por ropa de calle.', correcta: false, retro: 'Dice «en mi consulta». Se entiende que es médica. Sería un testimonio falso con otra ropa.' },
      { texto: 'Que no: ni médicos ni testimonios inventados.', correcta: true, retro: 'La norma no permite apoyarse en recomendaciones de profesionales de la salud. Pide un video que muestre la pregunta de los diez días, sin nadie que recomiende.' },
      { texto: 'Que usen a un médico real y famoso.', correcta: false, retro: 'Peor. Una recomendación real tampoco se puede usar en publicidad para el público.' },
    ],
  },
  errores: [
    { error: 'Pegar el mismo texto en todos los canales.', correccion: 'La idea es una. Las medidas y las palabras cambian.' },
    { error: 'Poner lo educativo y el producto en la misma pieza.', correccion: 'Sepáralos. Lo educativo no nombra ni enlaza el medicamento.' },
    { error: 'Dejar las leyendas para el final, en letra diminuta.', correccion: 'Resérvales espacio desde el primer boceto. Deben leerse sin esfuerzo.' },
    { error: 'Pedir «una foto de un paciente feliz».', correccion: 'Pide un objeto, un lugar o una situación que cuente la idea.' },
    { error: 'Aprobar el texto sin leerlo en voz alta.', correccion: 'Lo que cuesta decir también cuesta leer.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué cambió la frase de la cama por la de los diez días?', respuesta: 'Porque el respaldo hablaba de la picazón y de los días. De la cama y la fiebre, no.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas se piden para cada pieza?', respuesta: 'Quién la ve, cuánto mide y qué debe hacer la persona después.' },
    { objetivo: 3, pregunta: '¿Un enlace al producto convierte una pieza educativa en publicidad?', respuesta: 'Sí. Aludir al medicamento también cuenta.' },
    { objetivo: 4, pregunta: 'Nombra dos imágenes que no se le piden a una IA.', respuesta: 'Un médico inventado que recomienda y un «antes y después». Tampoco la cara de alguien real sin permiso.' },
    { objetivo: 2, pregunta: '¿Cómo se hace la prueba de los tres segundos?', respuesta: 'Muestras la pieza, la tapas y preguntas qué decía y qué harían.' },
  ],
  resumen: [
    'Primero **la idea con respaldo**. Después, las piezas.',
    'Un encargo puede pedir cuatro piezas si cada una lleva **público, medida y llamado**.',
    'Lo educativo **no nombra ni enlaza** el medicamento. Si lo hace, es publicidad [2].',
    'Nada de **médicos, pacientes o testimonios inventados**, aunque lleven aviso.',
    'Prueba con **cinco personas y tres segundos** antes de imprimir.',
  ],
  referencias: [PAOLETTI, RES1896, XIA, FREY, PAPAZOVA, STOKEL],
  keywords: ['contenido farmacéutico con IA', 'guion de visita médica', 'material para punto de venta en farmacia', 'publicidad de medicamentos de venta libre', 'imágenes con inteligencia artificial', 'campaña educativa en salud'],
};
