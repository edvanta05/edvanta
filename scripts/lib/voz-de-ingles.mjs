/** Cómo se le escribe el inglés a la voz. Lo usan los videos y la práctica con Megan: si cambia, las grabaciones dejan de coincidir. */
export const MODELO = 'eleven_v4';
const CIFRAS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const cifras = (n) => [...n].map((d) => CIFRAS[d]).join(', ');
/** Lo que se dice no siempre se escribe igual: letras sueltas y siglas. */
export const decir = (t) => t
  .replace(/\b[A-Z](?:-[A-Z])+\b/g, (x) => x.split('-').join('... '))
  .replace(/\b([A-Z])(\d{3})\b/g, (_, l, n) => `${l}, ${cifras(n)}`)
  .replace(/\b0(\d)\/0(\d)\/20(\d\d)\b/g, (_, x, y, z) => `oh ${CIFRAS[x]}, oh ${CIFRAS[y]}, twenty ${z}`)
  .replace(/\([^)]*\) ?/g, '').replace(/[«»]/g, '').replace(/ …|…/g, '').replace(/ — | \/ /g, ' ').replace(/ · /g, '. ');
/** Megan hace una sola pregunta aunque la lámina muestre «he» y «she». */
export const UNA_PREGUNTA = (en) => en.replace(/ \/ What does she do\?| \/ Where does she work\?/g, '');
