export default {
  lema: 'Una sospecha bien contada puede evitar el siguiente daño.',
  temas: [
    { id: 'sospecha', titulo: 'Qué se reporta', que: 'Se reporta la sospecha: no hace falta estar seguro de que fue el medicamento.', piensa: '¿Qué le responderías a quien dice «no lo reporté porque no estaba seguro»?', enlaces: [['Clase: programa nacional', '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia/clase/programa-nacional-de-farmacovigilancia-y-red-nacional'], ['Carrera: farmacovigilancia', '/carreras/farmacovigilancia']] },
    { id: 'reporte', titulo: 'Un reporte útil', que: 'Paciente, medicamento, evento, tiempos y qué pasó al suspender.', piensa: 'Escribe un reporte ficticio en cinco líneas y pídele a un colega que diga qué falta.', enlaces: [['Caso: reporte en la plataforma', '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia/clase/caso-reporte-de-un-evento-adverso-en-la-plataforma-de-invima']] },
    { id: 'causalidad', titulo: 'Causalidad', que: 'Naranjo y las categorías de la OMS: ordenan el juicio, no lo reemplazan.', piensa: 'Aplica el algoritmo de Naranjo al mismo caso que un colega y comparen el resultado.', enlaces: [['Competencia: farmacovigilancia', '/competencias/farmacovigilancia']] },
    { id: 'subregistro', titulo: 'Por qué no se reporta', que: 'Miedo, desinterés, inseguridad y falta de respuesta. Es el tema con más investigación de esta sala.', piensa: '¿Cuál de esas causas se resuelve sin gastar un peso en tu sitio de trabajo?', enlaces: [['Tema de la comunidad', '/comunidad/temas/asuntos-regulatorios/farmacovigilancia-en-la-practica']] },
    { id: 'senales', titulo: 'De los reportes a una señal', que: 'Un caso es una anécdota. Varios casos bien descritos abren una pregunta.', piensa: 'Busca un medicamento en VigiAccess y explica por qué esas cifras no miden riesgo.', enlaces: [['Clase: alertas de antidiabéticos', '/curso-de-farmacoterapia-de-la-diabetes/clase/farmacovigilancia-de-antidiabeticos-alertas-recientes'], ['Clase: nitrosaminas en sartanes', '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/farmacovigilancia-de-los-sartanes-impurezas-tipo-nitrosamina']] },
    { id: 'comunicar', titulo: 'Comunicar un riesgo', que: 'Decir la verdad sin asustar y sin que alguien abandone un tratamiento que necesita.', piensa: 'Escribe en 50 palabras un aviso para pacientes sobre un lote retirado.', enlaces: [['Examen de farmacovigilancia', '/examenes/examen-de-farmacovigilancia']] },
  ],
  papers: [
    [16689555, 'Revisión sistemática', 'Qué tan grande es el subregistro. En 19 estudios sobre reacciones graves, la mediana fue del 85 %.', 'Es la referencia clásica del tema. Cítala por su método y busca un dato más reciente para acompañarla.'],
    [37277678, 'Actualización de revisión sistemática', 'Por qué los profesionales no reportan: actitudes como la inseguridad o el miedo a quedar mal siguen siendo la causa principal.', 'Los autores casi no encontraron cambios desde 2009. Discute qué deberíamos hacer distinto.'],
    [37216081, 'Estudio en un hospital peruano', 'Qué pasa cuando el farmacéutico clínico capacita al personal durante el servicio. Las interconsultas con sospechas de reacciones adversas aumentaron 168,4 %.', 'Es el más cercano a nuestra realidad y es fácil de replicar. Revisa qué cambiaron exactamente.'],
    [39835106, 'Estudio cualitativo en Jordania', 'Qué viven los farmacéuticos comunitarios: formularios largos, falta de reconocimiento y poca respuesta.', 'Lee las citas textuales. Son una guía para diseñar tus propias entrevistas.'],
    [38989832, 'Revisión sistemática', 'Cuánto saben los profesionales sobre farmacovigilancia y qué los frena: no saber qué, cuándo ni a quién reportar.', 'Mira la distancia entre quienes tienen una actitud positiva y quienes han reportado alguna vez.'],
  ],
  ideas: [
    ['Reportar desde la droguería', 'Qué intervenciones aumentan los reportes en farmacias comunitarias.', 'Revisión sistemática', 'Separa las que duran de las que solo suben los reportes el primer mes.'],
    ['Farmacovigilancia en Colombia, contada con datos', 'Qué se ha publicado con datos del Programa Nacional de Farmacovigilancia.', 'Revisión de alcance', 'Busca en SciELO con «farmacovigilancia» y «Colombia» y ordena los estudios por año.'],
    ['La respuesta que nadie recibe', 'Si responderle a quien reporta aumenta los reportes futuros.', 'Revisión de la literatura', 'Busca «feedback» junto con «adverse drug reaction reporting».'],
    ['Reporte de pacientes', 'Qué aportan los reportes hechos directamente por pacientes en América Latina.', 'Revisión de alcance', 'Averigua primero qué países de la región los reciben.'],
    ['IA que lee historias', 'Qué tan bien detectan reacciones adversas los modelos de lenguaje en textos clínicos en español.', 'Revisión de alcance', 'Anota si cada estudio publicó sus datos y cómo protegió la privacidad.'],
  ],
  busquedas: [
    ['Subregistro', '"Adverse Drug Reaction Reporting Systems"[Mesh] AND (underreporting[tiab] OR "under-reporting"[tiab])', 'subregistro reacciones adversas'],
    ['Farmacéutico y farmacovigilancia', '"Pharmacovigilance"[Mesh] AND "Pharmacists"[Mesh]', 'farmacovigilancia farmacéutico'],
    ['Farmacovigilancia en Colombia', '"Pharmacovigilance"[Mesh] AND Colombia[tiab]', 'farmacovigilancia Colombia'],
  ],
};
