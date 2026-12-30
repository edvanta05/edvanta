/** Lo que comparten las doce unidades de Inglés A1 para químicos farmacéuticos. */

/** Los ocho momentos de toda clase. `parte`: la de Nation a la que suma. */
export const MOMENTOS = [
  { id: 'recuerda', nombre: 'Recuerda y prueba', min: 3, parte: 'fluidez' },
  { id: 'escucha', nombre: 'Escucha para entender', min: 8, parte: 'escuchar' },
  { id: 'frases', nombre: 'Mira las frases', min: 5, parte: 'lengua' },
  { id: 'sonido', nombre: 'Afina el oído y la voz', min: 6, parte: 'lengua' },
  { id: 'guiada', nombre: 'Practica con ayuda', min: 4, parte: 'hablar' },
  { id: 'conversa', nombre: 'Conversa con la tutora', min: 8, parte: 'hablar' },
  { id: 'vueltas', nombre: 'Tres vueltas', min: 8, parte: 'fluidez' },
  { id: 'otra', nombre: 'Otra escena', min: 3, parte: 'escuchar' },
];

/**
 * La clase 6 de las unidades 2 a 12: mismas partes, otra misión.
 * `completa` y `formas` son lo que se mira en esa misión.
 */
export const cierre = ({ titulo, es = 'Repaso y prueba de la unidad', mision, completa, formas, escucha, compara, pasa }) => ({
  n: 6, titulo, es,
  partes: [
    { nombre: 'Calienta', min: 5, que: 'Diez frases de la unidad y dos de las anteriores, de español a inglés y sin mirar.' },
    { nombre: 'Escucha', min: 8, que: 'Una conversación nueva con las frases de la unidad: cinco preguntas, dos escuchas.' },
    { nombre: 'La misión', min: 15, que: mision },
    { nombre: 'Compara', min: 5, que: compara || 'Grabas otra vez la tarea de la clase 1 y oyes las dos grabaciones.' },
    { nombre: 'Tu plan', min: 7, que: 'Ves qué lograste y qué repasar. Si falta algo, haces solo esa parte y repites la misión con otra situación.' },
  ],
  escucha,
  criterios: [
    ['Se entiende', 'Una persona que no te conoce entiende cada frase, aunque tengas acento.'],
    ['Está completa', completa],
    ['Usa las formas', formas],
    ['Conversa', 'Respondes sin leer y pides que repitan cuando no entiendes.'],
  ],
  pasa: pasa || 'Pasas a la unidad siguiente con 8 de 10 frases, 4 de 5 respuestas de escucha y los cuatro criterios logrados en la misión.',
});
