const Q = '/curso-de-control-de-calidad-de-medicamentos/clase/';

export default {
  lema: 'Un resultado confiable empieza mucho antes de encender el equipo.',
  temas: [
    { id: 'muestreo', titulo: 'Muestrear bien', que: 'Un análisis perfecto de una mala muestra no dice nada del lote.', piensa: 'Recibes 40 tambores. ¿Cuántos abres y con qué criterio?', enlaces: [['Clase: planes de muestreo', `${Q}planes-de-muestreo-y-tamano-de-muestra`], ['Clase: materias primas', `${Q}control-de-calidad-de-materias-primas`]] },
    { id: 'hplc', titulo: 'HPLC con criterio', que: 'Qué separa, qué detecta y qué dice la aptitud del sistema.', piensa: 'El pico principal tiene cola. Escribe tres causas y cómo comprobarías cada una.', enlaces: [['Clase: HPLC', `${Q}cromatografia-liquida-de-alta-eficiencia-hplc`], ['Clase: gases y solventes', `${Q}cromatografia-de-gases-cg-y-solventes-residuales`]] },
    { id: 'validacion', titulo: 'Validar un método', que: 'Exactitud, precisión, especificidad, linealidad e intervalo: qué demuestra cada parámetro.', piensa: '¿Un método puede ser preciso y estar equivocado? Dibújalo.', enlaces: [['Competencia: validación de métodos', '/competencias/validacion-de-metodos-analiticos']] },
    { id: 'impurezas', titulo: 'Impurezas y nitrosaminas', que: 'De dónde salen, por qué preocupan a niveles tan bajos y cómo se controlan.', piensa: 'Haz un diagrama con las fuentes posibles de nitrosaminas en una tableta.', enlaces: [['Clase: impurezas ICH Q3', `${Q}impurezas-y-sustancias-relacionadas-ich-q3`], ['Clase: el caso de los sartanes', '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/farmacovigilancia-de-los-sartanes-impurezas-tipo-nitrosamina']] },
    { id: 'oos', titulo: 'Resultado fuera de especificación', que: 'La investigación de laboratorio va primero. Repetir hasta que cumpla no es investigar.', piensa: '¿Qué revisarías en la primera hora, antes de tocar otra muestra?', enlaces: [['Clase: investigación OOS', `${Q}investigacion-de-resultados-fuera-de-especificacion-oos-fase`], ['Clase: resultados fuera de tendencia', `${Q}resultados-fuera-de-tendencia-oot-en-estabilidad-y-lotes`]] },
    { id: 'decision', titulo: 'Decidir sobre el lote', que: 'Del dato crudo al certificado y a la firma.', piensa: 'Resuelve el caso integrador y escribe tu decisión en tres líneas.', enlaces: [['Caso: liberación de un lote', `${Q}liberacion-analitica-de-un-lote-caso-integrador`], ['Examen de calidad', '/examenes/examen-de-calidad-farmaceutica']] },
  ],
  papers: [
    [33989680, 'Revisión', 'Qué son las nitrosaminas, por qué aparecen y cómo se evalúa el riesgo. Es la mejor puerta de entrada.', 'Extrae las causas raíz y úsalas para armar tu propio diagrama.'],
    [40300889, 'Revisión, 2024', 'Qué piden las guías recientes y qué técnicas alcanzan los límites: LC-MS y GC-MS.', 'Tiene acceso abierto. Verifica en la agencia si cada límite sigue vigente antes de citarlo.'],
    [36470020, 'Revisión', 'Qué métodos cromatográficos se han publicado y con qué sensibilidad.', 'Busca las tablas de condiciones: ahorran semanas de trabajo en el laboratorio.'],
    [39158368, 'Revisión', 'En qué productos recientes se han encontrado nitrosaminas, más allá de sartanes, metformina y ranitidina.', 'Cruza la lista con los productos de tu empresa o de tu farmacia.'],
    [40525553, 'Revisión crítica', 'Cómo se evalúa el riesgo mutagénico y qué limitaciones tienen las predicciones por computador y los ensayos in vitro.', 'Es el más exigente de los cinco. Léelo en grupo, por secciones.'],
  ],
  ideas: [
    ['Nitrosaminas en América Latina', 'Qué han publicado las autoridades de la región sobre nitrosaminas y en qué se diferencian.', 'Comparación de documentos regulatorios', 'Elige cuatro agencias y una sola fecha de corte.'],
    ['Un método al alcance de todos', 'Qué métodos para nitrosaminas se han propuesto sin espectrometría de masas y qué sensibilidad logran.', 'Revisión de alcance', 'Extrae límite de cuantificación, matriz y equipo.'],
    ['Por qué se retiró ese lote', 'Qué causas analíticas motivaron los retiros de medicamentos en Colombia.', 'Análisis de documentos públicos', 'Revisa las alertas sanitarias del INVIMA de los últimos tres años.'],
    ['Química analítica más verde', 'Qué métodos de HPLC reducen los solventes tóxicos sin perder desempeño.', 'Revisión de la literatura', 'Aprende primero cómo se calcula una de las métricas de química verde.'],
    ['Fuera de especificación: ¿por qué?', 'Qué causas raíz se reportan en los estudios sobre resultados fuera de especificación.', 'Revisión de alcance', 'Clasifica las causas en laboratorio, muestreo y manufactura.'],
  ],
  busquedas: [
    ['Nitrosaminas en medicamentos', '"Nitrosamines"[Mesh] AND "Drug Contamination"[Mesh]', 'nitrosaminas'],
    ['Validación por HPLC', '"Chromatography, High Pressure Liquid"[Mesh] AND "Validation Studies as Topic"[Mesh] AND pharmaceutical*[tiab]', 'validación método HPLC'],
    ['Medicamentos de mala calidad', '("Substandard Drugs"[Mesh] OR "Counterfeit Drugs"[Mesh]) AND quality[tiab]', 'calidad de medicamentos análisis'],
  ],
};
