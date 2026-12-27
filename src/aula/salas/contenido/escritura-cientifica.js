export default {
  lema: 'Escribir un artículo es responder una pregunta de forma que otros puedan comprobarla.',
  temas: [
    { id: 'pregunta', titulo: 'Una pregunta que se pueda responder', que: 'Población, intervención, comparación y resultado. O población, concepto y contexto si es una revisión de alcance.', piensa: 'Escribe tu pregunta en una frase. Si tiene dos «y», probablemente son dos artículos.', enlaces: [['Competencia: lectura crítica', '/competencias/lectura-critica-de-evidencia']] },
    { id: 'buscar', titulo: 'Buscar de forma que se repita', que: 'Palabras clave, términos MeSH y DeCS, operadores, fecha y número de resultados.', piensa: 'Dale tu búsqueda a un colega. ¿Obtiene el mismo número de resultados?', enlaces: [['Artículo: evidencia en farmacia', '/articulos/evidencia-cientifica-farmacia-practica-basada']] },
    { id: 'disenos', titulo: 'Elegir el tipo de artículo', que: 'Revisión sistemática, de alcance o narrativa. Cada una responde preguntas distintas y tiene su guía.', piensa: '¿Quieres saber «cuánto funciona» o «qué se ha estudiado»? Eso define el diseño.', enlaces: [['Carrera: investigación y desarrollo', '/carreras/investigacion-y-desarrollo']] },
    { id: 'vancouver', titulo: 'Citar en Vancouver', que: 'Números en orden de aparición, seis autores y «et al», y el DOI al final.', piensa: 'Toma una cita de la pestaña «Artículos» y nombra cada una de sus partes.', enlaces: [] },
    { id: 'ia', titulo: 'Usar la IA sin que te engañe', que: 'Sirve para ordenar ideas y mejorar la redacción. No sirve como fuente: puede inventar referencias que parecen reales.', piensa: 'Pídele a una IA cinco referencias sobre tu tema y búscalas en PubMed. ¿Cuántas existen?', enlaces: [['Curso: Claude para escribir con IA', '/curso-de-claude-estrategia-escritura-y-creatividad-con-ia']] },
    { id: 'etica', titulo: 'Autoría y ética', que: 'Quién firma, qué se declara y cuándo hace falta un comité de ética.', piensa: 'Alguien consiguió los artículos y no escribió. ¿Es autor? Consulta los criterios del ICMJE.', enlaces: [['Competencia: comunicación científica', '/competencias/comunicacion-cientifica']] },
  ],
  papers: [
    [33782057, 'Guía de reporte', 'Qué debe informar una revisión sistemática. PRISMA 2020 tiene 27 puntos y un diagrama de flujo.', 'No lo leas de corrido. Ábrelo junto a tu borrador y marca punto por punto.'],
    [30178033, 'Guía de reporte', 'Qué debe informar una revisión de alcance: 20 puntos esenciales y dos opcionales.', 'Es la guía más útil para el primer artículo. Trae un ejemplo de cada punto.'],
    [37679503, 'Análisis de 636 citas', 'Cuántas referencias inventa ChatGPT. Eran falsas el 55 % con GPT-3.5 y el 18 % con GPT-4.', 'Son versiones antiguas: la cifra cambia, la obligación de verificar no.'],
    [43234968, 'Análisis de la literatura científica', 'Cómo las referencias inventadas por la IA ya están entrando en artículos publicados, y cómo la revisión detiene solo una parte.', 'Se publicó en diciembre de 2026. Es el argumento más fuerte para abrir cada referencia antes de citarla.'],
    [38776130, 'Análisis comparativo', 'Si ChatGPT y Bard sirven para buscar estudios de una revisión sistemática. Los autores no lo recomiendan como herramienta principal ni única.', 'Fíjate en cómo definieron una referencia «alucinada».'],
  ],
  ideas: [
    ['Qué investigan los farmacéuticos en Colombia', 'Qué temas, diseños y revistas predominan en la investigación en Farmacia del país.', 'Análisis bibliométrico', 'Descarga desde PubMed los artículos con afiliación en Farmacia y Colombia de los últimos diez años.'],
    ['Referencias que no existen', 'Qué proporción de referencias generadas por IA en español sobre farmacología son verificables.', 'Estudio de evaluación', 'Define diez preguntas y la regla para declarar falsa una referencia antes de empezar.'],
    ['Qué piden las revistas sobre IA', 'Qué política tienen las revistas latinoamericanas de Farmacia sobre el uso de inteligencia artificial.', 'Análisis de documentos', 'Saca la lista de revistas de SciELO y visita la página de instrucciones de cada una.'],
    ['Resúmenes que prometen de más', 'Con qué frecuencia la conclusión del resumen exagera los resultados en ensayos de atención farmacéutica.', 'Estudio metodológico', 'Aprende primero qué se considera «spin» y prueba la clasificación con diez resúmenes.'],
    ['PRISMA en revisiones de Farmacia', 'Qué puntos de PRISMA se omiten más en las revisiones publicadas en español.', 'Estudio metodológico', 'Evalúa cinco revisiones con un colega y comparen sus respuestas.'],
  ],
  busquedas: [
    ['Inteligencia artificial y citas', '"Artificial Intelligence"[Mesh] AND (hallucinat*[tiab] OR "fabricated references"[tiab])', 'inteligencia artificial escritura científica'],
    ['Investigación en Farmacia', '"Pharmacy Research"[Mesh]', 'investigación farmacia'],
    ['Guías de reporte', '"Research Report"[Mesh] AND "reporting guidelines"[tiab] AND pharmac*[tiab]', 'guías de publicación revisión sistemática'],
  ],
};
