/**
 * Concurso de artículos: reglas y textos que comparten la página pública
 * (/concurso-de-articulos-cientificos), el Aula, el HTML para buscadores y la
 * API (api/lib/aula/concurso.js importa de aquí el plan, la rúbrica y los
 * mínimos). El premio y las fechas nunca se escriben aquí: los da la API
 * cuando la convocatoria está abierta.
 */
export const RUTA_CONCURSO = '/concurso-de-articulos-cientificos';
export const MESES = 3;
export const EQUIPO_MAXIMO = 4;
export const FUENTES_DEL_CONCURSO = 10;
export const PALABRAS_MINIMAS = 1500;

export const RUBRICA = [
  { clave: 'pregunta', titulo: 'Pregunta clara y útil para la práctica', max: 20 },
  { clave: 'metodo', titulo: 'Búsqueda y método que otra persona puede repetir', max: 25 },
  { clave: 'evidencia', titulo: 'Análisis de la evidencia y sus límites', max: 25 },
  { clave: 'aplicacion', titulo: 'Aplicación al trabajo farmacéutico en Colombia', max: 15 },
  { clave: 'redaccion', titulo: 'Redacción y citas en norma Vancouver', max: 15 },
];

/** Una tarea por semana, con la fecha contada desde la inscripción. */
export const PLAN = [
  'Semana 1. Elegir el tema y escribir la pregunta en una sola frase',
  'Semana 2. Leer tres revisiones recientes y confirmar que la pregunta no está respondida',
  'Semana 3. Definir la estrategia de búsqueda y los criterios para incluir estudios',
  'Semana 4. Buscar en PubMed y SciELO, y guardar las referencias en Zotero',
  'Semana 5. Elegir los estudios y anotar por qué se descartó cada uno',
  'Semana 6. Extraer los datos en una sola tabla',
  'Semana 7. Escribir «Cómo buscamos» y «Qué encontramos»',
  'Semana 8. Hacer la figura o la tabla principal del artículo',
  'Semana 9. Escribir «Qué significa para el QF» y «Límites»',
  'Semana 10. Escribir la pregunta, las conclusiones y declarar el uso de IA',
  'Semana 11. Abrir cada referencia, comprobar que dice lo citado y revisar Vancouver',
  'Semana 12. Pedir una lectura a un colega, corregir y entregar',
];

export const CONCURSO = {
  seoTitle: 'Concurso de artículos científicos de farmacia | Edvanta',
  seoDescription: 'Escribe un artículo científico en tres meses, solo o en equipo. Plan semana a semana, ideas de investigación y un jurado que lee sin ver los nombres.',
  titulo: 'Escribe tu artículo científico en tres meses',
  lead: 'Un concurso para quienes trabajan o estudian en farmacia. Participas solo o con hasta tres colegas, y el jurado te lee sin saber quién eres.',
  /** Preguntas tomadas de las salas de estudio (src/aula/salas/contenido). */
  preguntas: [
    { area: 'Droguería y clínica', color: 'verde', fichas: [
      ['Qué decir en lugar de «no»', 'Qué estrategias de comunicación reducen la entrega de antibióticos sin fórmula.', 'Revisión de la literatura', 'Busca intervenciones que midan la entrega real y no solo el conocimiento.'],
      ['Técnica de insulina, un problema invisible', 'Qué errores de inyección son más frecuentes y qué intervención los corrige.', 'Revisión de la literatura', 'Agrupa los errores en cuatro: sitio, ángulo, aguja y tiempo de espera.'],
      ['El inhalador que cambió sin avisar', 'Qué consecuencias tiene cambiar de dispositivo sin volver a entrenar a la persona.', 'Revisión de la literatura', 'Busca «inhaler switching» y separa los cambios con y sin consentimiento.'],
    ] },
    { area: 'Laboratorio y calidad', color: 'azul', fichas: [
      ['Por qué se retiró ese lote', 'Qué causas analíticas motivaron los retiros de medicamentos en Colombia.', 'Análisis de documentos públicos', 'Revisa las alertas sanitarias del INVIMA de los últimos tres años.'],
      ['Fuera de especificación: ¿por qué?', 'Qué causas raíz se reportan en los estudios sobre resultados fuera de especificación.', 'Revisión de alcance', 'Clasifica las causas en laboratorio, muestreo y manufactura.'],
      ['Química analítica más verde', 'Qué métodos de HPLC reducen los solventes tóxicos sin perder desempeño.', 'Revisión de la literatura', 'Aprende primero cómo se calcula una de las métricas de química verde.'],
    ] },
    { area: 'Farmacovigilancia', color: 'coral', fichas: [
      ['La respuesta que nadie recibe', 'Si responderle a quien reporta aumenta los reportes futuros.', 'Revisión de la literatura', 'Busca «feedback» junto con «adverse drug reaction reporting».'],
      ['Reportar desde la droguería', 'Qué intervenciones aumentan los reportes en farmacias comunitarias.', 'Revisión sistemática', 'Separa las que duran de las que solo suben los reportes el primer mes.'],
      ['Reporte de pacientes', 'Qué aportan los reportes hechos directamente por pacientes en América Latina.', 'Revisión de alcance', 'Averigua primero qué países de la región los reciben.'],
    ] },
    { area: 'Comunicación', color: 'ambar', fichas: [
      ['Que el paciente lo repita', 'Qué evidencia tiene pedirle a la persona que explique con sus palabras lo que entendió.', 'Revisión de la literatura', 'Busca «teach-back» junto con «pharmacist».'],
      ['Juego de roles: ¿sirve o gusta?', 'Qué efecto tiene el juego de roles en la consejería observada, no en la opinión de quien aprende.', 'Revisión sistemática', 'Descarta de entrada los estudios que solo midieron satisfacción.'],
      ['Videos cortos que enseñan', 'Qué características tienen los videos educativos sobre medicamentos que mejoran el conocimiento.', 'Revisión de la literatura', 'Anota la duración, quién habla y si usan texto en pantalla.'],
    ] },
  ],
};
