/**
 * Bases del concurso. La versión la guarda el servidor (`BASES` en
 * api/lib/aula/concurso.js) con cada aceptación: si cambia una regla de
 * fondo, hay que subirla allá.
 */
export const basesDelConcurso = ({ equipoMaximo, fuentes, palabras, meses }, premio) => [
  ['Quién participa', `Personas mayores de edad con cuenta en el Aula de Edvanta, solas o en equipos de hasta ${equipoMaximo}. Cada persona puede estar en un solo equipo. Quienes administran o califican no participan.`],
  ['Cuánto dura', `La convocatoria recibe artículos durante ${meses} meses desde su apertura. Puedes entregar varias veces y vale la última versión. Después del cierre no se reciben cambios.`],
  ['Qué se entrega', `Un artículo original e inédito en español, de al menos ${palabras.toLocaleString('es-CO')} palabras y ${fuentes} referencias con DOI, escrito en el espacio del equipo dentro del Aula. Las citas siguen la norma Vancouver.`],
  ['Qué investigación se acepta', 'Revisiones de literatura y análisis de datos o documentos públicos. No se aceptan estudios que recojan información de pacientes o de otras personas: necesitan la aprobación previa de un comité de ética (Resolución 8430 de 1993).'],
  ['Inteligencia artificial', 'Puedes usarla como apoyo si declaras cuál usaste y para qué. No puede figurar como autora. El equipo responde por todo el texto.'],
  ['Qué deja un artículo por fuera', 'Plagio, referencias que no existen, datos inventados, datos de pacientes o una autoría que no corresponde a quien hizo el trabajo.'],
  ['Cómo se califica', 'El jurado usa la rúbrica publicada, de 100 puntos, y lee cada artículo con un código, sin los nombres. Gana el puntaje más alto. Si hay empate, el jurado escoge entre los artículos empatados. El resultado se publica en esta página dentro de los 30 días siguientes al cierre.'],
  ['El premio', `Un solo premio de ${premio ? `$${premio.toLocaleString('es-CO')} pesos colombianos` : 'valor por anunciar'} para el equipo ganador, menos las retenciones que ordene la ley. Se transfiere a la cuenta de quien lidera dentro de los 30 días siguientes al resultado. Si ningún artículo entregado cumple las bases, el premio no se entrega.`],
  ['Dónde se publica tu artículo', 'Al entregar eliges una de tres opciones, y ninguna viene marcada: no publicarlo, publicar solo el resumen en las memorias, o postularlo para que el artículo completo quede alojado en la biblioteca de Edvanta. Postularlo no garantiza que se publique: antes pasa por la revisión de pares, la revisión clínica y la revisión editorial, y esa decisión no cambia tu puntaje en el concurso. Puedes cambiar de opción hasta el cierre.'],
  ['Derechos de autor', 'El artículo sigue siendo de sus autores. Si eliges publicarlo, le das a Edvanta permiso no exclusivo, sin pago y por tiempo indefinido para alojarlo, traducirlo y adaptarlo a otros formatos, siempre con tus nombres; «no exclusivo» significa que puedes publicarlo también en una revista. Lo que quede alojado en la biblioteca lleva licencia Creative Commons Atribución 4.0, así que cualquiera puede reusarlo citándote. Si prefieres esperar a una revista, pides embargo o eliges solo el resumen. Puedes pedir el retiro por escrito cuando quieras.'],
];
