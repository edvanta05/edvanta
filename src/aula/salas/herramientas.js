/**
 * Caja de herramientas para investigar: bases, gestores, IA e imágenes.
 * Direcciones comprobadas el 27 de diciembre de 2026.
 */
export const HERRAMIENTAS = [
  { id: 'buscar', titulo: 'Buscar artículos', items: [
    ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'La base biomédica de referencia. Empieza aquí.'],
    ['SciELO', 'https://scielo.org/es/', 'Revistas latinoamericanas en acceso abierto, muchas en español.'],
    ['Biblioteca Virtual en Salud', 'https://pesquisa.bvsalud.org/portal/?lang=es', 'Incluye LILACS, la base de América Latina y el Caribe.'],
    ['Cochrane', 'https://www.cochranelibrary.com/es/', 'Revisiones sistemáticas, con resúmenes en español.'],
    ['Epistemonikos', 'https://www.epistemonikos.org/es/', 'Encuentra revisiones y los estudios que incluyen.'],
    ['Europe PMC', 'https://europepmc.org/', 'Artículos completos gratuitos y preprints.'],
    ['DOAJ', 'https://doaj.org/', 'Directorio de revistas de acceso abierto.'],
    ['DeCS', 'https://decs.bvsalud.org/es/', 'Convierte tu palabra en el término que usan las bases.'],
  ] },
  { id: 'ia-buscar', titulo: 'IA para explorar', aviso: 'Sirven para descubrir artículos. Antes de citar uno, ábrelo en PubMed o en la revista.', items: [
    ['Elicit', 'https://elicit.com/', 'Busca estudios y arma tablas con sus datos.'],
    ['Consensus', 'https://consensus.app/', 'Responde una pregunta a partir de artículos.'],
    ['ResearchRabbit', 'https://www.researchrabbit.ai/', 'Parte de un artículo y encuentra los relacionados.'],
    ['Connected Papers', 'https://www.connectedpapers.com/', 'Dibuja el mapa de un artículo y sus vecinos.'],
    ['NotebookLM', 'https://notebooklm.google.com/', 'Pregúntales a los PDF que tú subes. Es el cuaderno de Google Gemini.'],
  ] },
  { id: 'ia-escribir', titulo: 'IA para pensar y escribir', aviso: 'No les pidas referencias: pueden inventarlas. Pídeles que critiquen tu texto.', items: [
    ['Claude', 'https://claude.ai/', 'Revisar argumentos y mejorar la redacción de textos largos.'],
    ['ChatGPT', 'https://chatgpt.com/', 'Ordenar ideas y practicar preguntas de jurado.'],
    ['Gemini', 'https://gemini.google.com/', 'Resumir y comparar documentos que ya tienes.'],
  ] },
  { id: 'citar', titulo: 'Citar en Vancouver', items: [
    ['Zotero', 'https://www.zotero.org/', 'Guarda tus artículos y arma la bibliografía. Gratuito.'],
    ['Ejemplos oficiales de Vancouver', 'https://www.nlm.nih.gov/bsd/uniform_requirements.html', 'Cómo se cita cada tipo de fuente, según la Biblioteca Nacional de Medicina.'],
    ['Recomendaciones del ICMJE', 'https://www.icmje.org/recommendations/', 'Autoría, ética y uso de IA en revistas médicas.'],
    ['ORCID', 'https://orcid.org/', 'Tu identificador como autor. Créalo hoy.'],
  ] },
  { id: 'imagenes', titulo: 'Figuras e imágenes', aviso: 'Revisa la licencia de cada ilustración y da el crédito que pida.', items: [
    ['NIH BioArt', 'https://bioart.niaid.nih.gov/', 'Ilustraciones biomédicas de los Institutos Nacionales de Salud.'],
    ['Servier Medical Art', 'https://smart.servier.com/', 'Órganos, células y moléculas para armar figuras.'],
    ['Bioicons', 'https://bioicons.com/', 'Íconos científicos libres en formato vectorial.'],
    ['BioRender', 'https://www.biorender.com/', 'Editor de figuras. Mira qué permite tu plan antes de publicar.'],
    ['Mermaid', 'https://mermaid.live/', 'Diagramas de flujo a partir de texto, útil para PRISMA.'],
  ] },
  { id: 'metodo', titulo: 'Método y publicación', items: [
    ['EQUATOR', 'https://equator-network.org/reporting-guidelines/', 'La guía de reporte para cada tipo de estudio.'],
    ['Rayyan', 'https://www.rayyan.ai/', 'Selecciona estudios en equipo y sin influirse.'],
    ['PROSPERO', 'https://www.crd.york.ac.uk/prospero/', 'Registro de protocolos de revisiones sistemáticas.'],
    ['OSF', 'https://osf.io/', 'Registra tu protocolo y comparte tus datos.'],
    ['Think. Check. Submit.', 'https://thinkchecksubmit.org/journals/', 'Lista para no caer en una revista depredadora.'],
    ['Resolución 8430 de 1993', 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/RESOLUCION-8430-DE-1993.PDF', 'La norma colombiana de investigación en salud.'],
  ] },
];

export const REGLAS_DE_IA = [
  'Abre cada referencia antes de citarla. Si no la encuentras en PubMed ni en la revista, no existe para tu artículo.',
  'No subas datos de pacientes ni documentos confidenciales de tu trabajo.',
  'No uses imágenes de IA que parezcan resultados: gráficas, cromatogramas, geles o microscopías.',
  'Declara qué herramienta usaste y para qué. La responsabilidad del texto es de quienes lo firman.',
];

/** Los corchetes se cambian por lo propio antes de enviar. */
export const PROMPTS = [
  { id: 'pregunta', para: 'Afinar la pregunta', texto: 'Quiero escribir un artículo sobre [tema] para químicos farmacéuticos en Colombia. Mi pregunta provisional es: «[pregunta]». Hazme cinco preguntas, una por una, para volverla más concreta. Al final, propón tres versiones con población, intervención o concepto, y resultado. Dime qué tan difícil sería responder cada una en tres meses. No me des referencias.' },
  { id: 'busqueda', para: 'Armar la búsqueda', texto: 'Mi pregunta es: «[pregunta]». Propón términos MeSH y DeCS, sinónimos en español e inglés, y una estrategia para PubMed con AND y OR. Explica qué hace cada bloque. Marca con «por verificar» cualquier término MeSH del que no estés seguro, para que yo lo compruebe.' },
  { id: 'lectura', para: 'Leer un artículo con criterio', texto: 'Te pego un artículo que ya tengo. Usa solo este texto. Dime: 1) la pregunta, 2) el diseño, 3) quiénes participaron, 4) el resultado principal con su cifra e intervalo, 5) tres límites que reconocen los autores y 6) uno que no mencionan. Copia la frase exacta que respalda cada respuesta. Si algo no está, escribe «no lo dice». [pega el texto]' },
  { id: 'tabla', para: 'Extraer datos a una tabla', texto: 'Con el texto que te pego, llena una fila con estas columnas: autor y año, país, diseño, participantes, intervención, comparación, resultado y riesgo de sesgo declarado. No calcules ni completes datos: si falta alguno, escribe «no reportado». Yo comprobaré cada celda contra el artículo. [pega el texto]' },
  { id: 'redaccion', para: 'Mejorar un párrafo', texto: 'Mejora la claridad de este párrafo en español de Colombia. Conserva las cifras, el significado y los números de las citas. No agregues información ni referencias. Muéstrame primero los cambios y después el párrafo final. [pega el párrafo]' },
  { id: 'jurado', para: 'Prepararte para el jurado', texto: 'Actúa como par revisor exigente y amable. Lee mi borrador y dame: las tres fallas más graves de método, las afirmaciones que no tienen fuente, las conclusiones que van más allá de los datos y una pregunta difícil que haría un jurado. No reescribas el texto. [pega el borrador]' },
  { id: 'citas', para: 'Revisar citas en Vancouver', texto: 'Te pego mi lista de referencias. Revisa solo el formato Vancouver: autores, título, revista abreviada, año, volumen, número, páginas y DOI. No corrijas datos de memoria ni inventes lo que falte: haz una lista de lo que debo comprobar en PubMed. [pega la lista]' },
  { id: 'imagen', para: 'Crear una ilustración con IA', texto: 'Crea una ilustración conceptual para explicar [idea] en un artículo de divulgación. Estilo plano y limpio, fondo blanco, colores azul oscuro, verde azulado y lavanda. Sin texto, sin logos, sin rostros reales y sin nada que parezca un resultado experimental. Formato horizontal.' },
  { id: 'diagrama', para: 'Hacer un diagrama de flujo', texto: 'Escribe el código Mermaid de un diagrama de flujo para mi selección de estudios con estos números: [identificados], [duplicados], [revisados], [excluidos y motivo], [incluidos]. Usa solo mis números y avísame si no suman. Lo pegaré en mermaid.live.' },
];

export const enPubMed = (q) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`;
export const enSciELO = (q) => `https://search.scielo.org/?q=${encodeURIComponent(q)}&lang=es`;
