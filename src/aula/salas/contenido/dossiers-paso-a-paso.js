const E = '/curso-de-control-de-calidad-de-medicamentos/clase/';

export default {
  lema: 'Un dossier convence cuando cada afirmación tiene su dato, y cada dato su lugar.',
  temas: [
    { id: 'ctd', titulo: 'El mapa del CTD', que: 'Los cinco módulos y qué pregunta responde cada uno: administrativo, resúmenes, calidad, no clínico y clínico.', piensa: '¿En qué módulo y sección buscarías la validación del método de disolución?', enlaces: [['Curso: elaboración de dossiers', '/curso-de-elaboracion-de-dossiers-farmaceuticos'], ['Competencia: dossiers regulatorios', '/competencias/dossiers-regulatorios']] },
    { id: 'principio-activo', titulo: 'El principio activo', que: 'Fabricante, ruta de síntesis, impurezas y especificación.', piensa: 'Cambia el fabricante del principio activo. ¿Qué partes del módulo 3 tocarías?', enlaces: [['Clase: impurezas ICH Q3', `${E}impurezas-y-sustancias-relacionadas-ich-q3`]] },
    { id: 'especificaciones', titulo: 'Especificaciones que se sostienen', que: 'De dónde sale cada límite y cómo se justifica con ICH Q6A.', piensa: 'Elige un ensayo y escribe su justificación en dos frases.', enlaces: [['Clase: ICH Q6A', `${E}establecimiento-de-especificaciones-ich-q6a`], ['Clase: leer una monografía', `${E}como-leer-y-aplicar-una-monografia-farmacopeica`]] },
    { id: 'estabilidad', titulo: 'Estabilidad y vida útil', que: 'Diseño según ICH Q1A y las condiciones de la zona IVb, la que aplica en Colombia.', piensa: '¿Por qué 25 °C y 60 % de humedad no bastan para un producto que se vende en Barranquilla?', enlaces: [['Clase: diseño de estudios', `${E}diseno-de-estudios-de-estabilidad-segun-ich-q1a`], ['Clase: zona climática IVb', `${E}zona-climatica-ivb-normativa-colombiana-y-vida-util`]] },
    { id: 'bioexencion', titulo: 'Bioequivalencia y bioexención', que: 'Cuándo un estudio de disolución puede reemplazar un estudio en personas.', piensa: 'Busca la clase biofarmacéutica de dos fármacos de tu trabajo y argumenta si aplicaría.', enlaces: [['Clase: prueba de disolución', `${E}prueba-de-disolucion`]] },
    { id: 'versiones', titulo: 'Control de versiones', que: 'Qué se radicó, cuándo y con qué aprobación.', piensa: 'Diseña un nombre de archivo que cualquiera entienda dentro de cinco años.', enlaces: [['Clase: control de versiones', '/curso-de-gestion-documental-de-tramites-ante-el-invima/clase/control-de-versiones-de-dossiers-y-expedientes'], ['Examen de asuntos regulatorios', '/examenes/examen-de-asuntos-regulatorios']] },
  ],
  papers: [
    [37468082, 'Análisis de cartas de deficiencia, 2013 a 2020', 'Qué pregunta más la FDA sobre el módulo de calidad de los genéricos: proceso de manufactura, controles críticos, especificaciones y estabilidad.', 'Úsalo como lista de revisión de tu propio módulo 3.'],
    [40581695, 'Encuesta y análisis documental', 'Qué documentos de la EMA sirven para apoyarse en su evaluación y qué frena el proceso: cada autoridad pide cosas distintas.', 'Haz un glosario con los documentos que mencionan. Te servirá en cada trámite.'],
    [33801796, 'Comparación de guías', 'En qué se parecen las normas latinoamericanas de bioexención a la guía ICH M9. Colombia está entre los cuatro países con guías más completas.', 'Busca las diferencias de interpretación que señalan los autores en solubilidad y permeabilidad.'],
    [29027130, 'Análisis de evaluaciones de la EMA', 'Qué problemas de calidad se encontraron al evaluar biosimilares.', 'Léelo si trabajas con biológicos: muestra qué tan distinto es el módulo 3.'],
    [40727527, 'Comparación de siete autoridades africanas', 'Cómo se comparan los tiempos y los modelos de evaluación entre países.', 'Aprovecha su método: podrías aplicarlo a autoridades de nuestra región.'],
  ],
  ideas: [
    ['Las diez preguntas que vuelven', 'Qué deficiencias del módulo de calidad se repiten en los estudios publicados sobre distintas agencias.', 'Revisión de alcance', 'Une en una tabla las categorías de tres artículos de esta sala.'],
    ['Bioexención en los Andes', 'Cómo cambiaron las normas de bioexención en la región desde la guía ICH M9.', 'Comparación de normas', 'Verifica la norma vigente de cada país en su sitio oficial.'],
    ['Estabilidad para el trópico', 'Qué se ha publicado sobre estudios de estabilidad en zona IVb y qué diferencias encontraron.', 'Revisión de la literatura', 'Busca «zone IVb» y «30 °C/75% RH».'],
    ['Cuánto tarda una evaluación', 'Qué tiempos de evaluación de medicamentos han publicado las autoridades de América Latina.', 'Revisión de documentos públicos', 'Define desde qué fecha y hasta cuál contarás los días.'],
    ['El biosimilar explicado', 'Qué evidencia de calidad se exige a un biosimilar en Colombia, Europa y Estados Unidos.', 'Comparación de normas', 'Empieza por una sola categoría, por ejemplo la comparabilidad analítica.'],
  ],
  busquedas: [
    ['Deficiencias en solicitudes', '("Drug Approval"[Mesh]) AND (deficienc*[tiab] OR "major objections"[tiab])', 'registro medicamentos genéricos calidad'],
    ['Bioexención', '"biowaiver"[tiab] AND "Therapeutic Equivalency"[Mesh]', 'bioequivalencia bioexención'],
    ['Estabilidad en zona IVb', '"Drug Stability"[Mesh] AND ("climatic zone"[tiab] OR "climatic zones"[tiab])', 'estabilidad de medicamentos'],
  ],
};
