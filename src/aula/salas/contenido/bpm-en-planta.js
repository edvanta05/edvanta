const B = '/curso-de-buenas-practicas-de-manufactura-bpm/clase/';

export default {
  lema: 'La calidad se construye en cada turno, y se demuestra con registros en los que se puede confiar.',
  temas: [
    { id: 'marco', titulo: 'El marco colombiano', que: 'Resolución 1160 de 2016, guías de inspección y el proceso de certificación ante el INVIMA.', piensa: 'Escribe en una frase qué exige la norma y en otra qué pide la guía de inspección. ¿En qué se diferencian?', enlaces: [['Clase: Resolución 1160 de 2016', `${B}resolucion-1160-de-2016-manuales-y-guias-de-inspeccion`], ['Clase: Decreto 335 de 2022', `${B}procedimiento-de-certificacion-decreto-335-de-2022`]] },
    { id: 'contaminacion', titulo: 'Contaminación cruzada', que: 'Personas, aire, superficies y materiales: de dónde viene y cómo se bloquea.', piensa: 'Dibuja el recorrido de un operario en su turno y marca tres puntos de riesgo.', enlaces: [['Clase: fuentes y medidas', `${B}contaminacion-y-contaminacion-cruzada-fuentes-y-medidas`], ['Clase: despeje de línea', `${B}despeje-de-linea`]] },
    { id: 'lote', titulo: 'El registro de lote', que: 'Controles en proceso, rendimientos y conciliación: la historia completa de un lote.', piensa: 'El rendimiento dio 103 %. Escribe cuatro explicaciones posibles.', enlaces: [['Clase: registro de lote', `${B}registro-de-lote-y-controles-en-proceso`], ['Clase: rendimientos', `${B}rendimientos-y-conciliacion-de-materiales`]] },
    { id: 'integridad', titulo: 'Integridad de datos', que: 'ALCOA+ en el papel y en los sistemas: atribuible, legible, contemporáneo, original y exacto.', piensa: '¿Qué principio se rompe si alguien llena al final del turno los datos de la mañana?', enlaces: [['Clase: ALCOA+ en el laboratorio', '/curso-de-buenas-practicas-de-laboratorio-bpl/clase/principios-alcoa-mas-en-el-laboratorio'], ['Competencia: integridad de datos', '/competencias/integridad-de-datos']] },
    { id: 'esteriles', titulo: 'Fabricación de estériles', que: 'Grados A a D, monitoreo ambiental y llenado aséptico.', piensa: '¿Qué demuestra un media fill y qué no demuestra?', enlaces: [['Clase: grados A a D', `${B}grados-a-d-monitoreo-ambiental-y-estrategia-de-control`], ['Clase: media fill', `${B}llenado-aseptico-y-validacion-por-media-fill`]] },
    { id: 'inspeccion', titulo: 'Preparar la inspección', que: 'Autoinspección, clasificación de hallazgos y plan de mejoramiento.', piensa: 'Escribe un hallazgo de forma que otra persona pueda verificarlo sin preguntarte nada.', enlaces: [['Clase: autoinspección', `${B}programa-de-autoinspeccion-con-las-guias-de-inspeccion`], ['Clase: la visita', `${B}la-visita-de-certificacion-preparacion-desarrollo-y-cierre`], ['Examen de calidad', '/examenes/examen-de-calidad-farmaceutica']] },
  ],
  papers: [
    [35992018, 'Análisis de cartas de advertencia, 2010 a 2020', 'Por qué la FDA envía cartas de advertencia a farmacéuticas. La mayor preocupación es el cumplimiento de las buenas prácticas de manufactura.', 'Copia las categorías que usaron los autores: te sirven para clasificar los hallazgos de tu planta.'],
    [41071512, 'Análisis de 1.766 cartas de advertencia, 2016 a 2023', 'Cómo cambió la vigilancia de la integridad de datos antes y después de la pandemia.', 'Ofrece una rúbrica basada en ALCOA+. Los autores aclaran que no pueden demostrar causalidad: encuentra esa frase.'],
    [36529357, 'Revisión', 'Qué fallas de integridad de datos observa la FDA con más frecuencia y cómo prevenirlas.', 'Haz dos columnas: lo que se resuelve con un sistema y lo que solo se resuelve con cultura.'],
    [32096103, 'Análisis de inspecciones, 2007 a 2018', 'Qué violaciones se repiten en investigación clínica: no seguir procedimientos y documentar mal.', 'Los autores no saben si bajaron las cartas o mejoró la industria. Es una buena lección de cómo escribir límites.'],
    [29158286, 'Artículo de revisión', 'De dónde viene la exigencia de integridad de datos y qué planes de remediación existen.', 'Léelo primero si el tema es nuevo para ti: da el contexto histórico.'],
  ],
  ideas: [
    ['Lo que se repite en las cartas de la FDA', 'Qué hallazgos de manufactura recibieron con más frecuencia las plantas de América Latina.', 'Análisis de documentos públicos', 'Abre la base pública de cartas de advertencia y define cinco categorías antes de leer.'],
    ['ALCOA+ en el papel', 'Qué controles se han descrito para plantas que todavía trabajan con registros en papel.', 'Revisión de alcance', 'Busca con «hybrid records» y «paper-based records».'],
    ['Cultura de calidad: ¿cómo se mide?', 'Qué instrumentos existen para medir la cultura de calidad en la industria farmacéutica.', 'Revisión de instrumentos', 'Anota para cada uno cuántas preguntas tiene y si fue validado en español.'],
    ['Contaminación cruzada, veinte años después', 'Qué causas describen los retiros de medicamentos por contaminación cruzada.', 'Revisión de documentos regulatorios', 'Elige una sola agencia y un periodo fijo.'],
    ['Capacitar no es firmar una lista', 'Qué métodos de entrenamiento en BPM demuestran cambios en el puesto de trabajo.', 'Revisión de la literatura', 'Separa los estudios que miden conocimiento de los que miden conducta.'],
  ],
  busquedas: [
    ['Integridad de datos', '"data integrity"[tiab] AND "Drug Industry"[Mesh]', 'integridad de datos medicamentos'],
    ['Manufactura y contaminación', '"Drug Contamination"[Mesh] AND "good manufacturing practice"[tiab]', 'buenas prácticas de manufactura'],
    ['Cartas de advertencia', '"warning letters"[tiab] AND FDA[tiab] AND manufactur*[tiab]', 'inspección medicamentos calidad'],
  ],
};
