/**
 * El método de las clases cortas para visitadores médicos: 15 minutos, siete
 * momentos. Es el del curso de inglés (contenido/idiomas/metodologia.mjs)
 * llevado a la visita: menos lectura y más sacar de la memoria y decirlo.
 *
 * Una clase: titulo, es, de [unidad, clase larga], dibujo, puedo[2], recuerda, escena,
 * dialogo[6][quien, dice], preguntas[3][p, r], datos[5][cifra, frase con [n]],
 * mira {tipo: tabla|barras|pasos|escalera|intervalos}, pares[3][no digas, di,
 * por qué], practica[3][p, r], conversa[3][tutora, pista], dilo, repaso[4], tarea.
 */
export const MOMENTOS = [
  { id: 'recuerda', nombre: 'Recuerda y prueba', min: 1, que: 'Sacas de la memoria la clase anterior y arriesgas una respuesta.' },
  { id: 'escucha', nombre: 'Escucha la visita', min: 3, que: 'Una visita corta, en seis turnos, y tres preguntas.' },
  { id: 'datos', nombre: 'Cinco datos que debes dominar', min: 3, que: 'Solo las cifras que un médico pregunta, con su fuente.' },
  { id: 'mira', nombre: 'Míralo', min: 2, que: 'La idea central en una tabla o una gráfica.' },
  { id: 'fijate', nombre: 'Fíjate', min: 2, que: 'Lo que no debes decir, lo que sí y por qué.' },
  { id: 'practica', nombre: 'Practica y conversa', min: 3, que: 'Respondes tres casos y conversas con la tutora virtual.' },
  { id: 'dilo', nombre: 'Dilo sin leer', min: 1, que: 'El mensaje completo, en voz alta y de memoria.' },
];

/** Rostros del elenco ficticio, en public/img/clases/laminas/visitadores-cara-*.webp. */
export const CARAS = { Daniela: 'daniela', Camilo: 'camilo', Marta: 'marta', 'Dra. Rojas': 'dra-rojas', 'Dra. Vélez': 'dra-velez', 'Dr. Mejía': 'dr-mejia', 'Dra. Ospina': 'dra-ospina' };
