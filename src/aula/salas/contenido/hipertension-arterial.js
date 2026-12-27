const H = '/curso-de-farmacoterapia-de-la-hipertension-arterial/clase/';

export default {
  lema: 'De una cifra bien medida a un seguimiento que sí controla la presión.',
  temas: [
    { id: 'medicion', titulo: 'Medir bien la presión', que: 'La técnica, el consultorio, la casa y el monitoreo de 24 horas. Todo lo demás depende de esta cifra.', piensa: 'Una persona trae 152/94 tomada de pie y conversando. ¿Qué haces antes de hablar del medicamento?', enlaces: [['Clase: medición correcta', `${H}medicion-correcta-de-la-presion-arterial-consultorio-mapa`], ['Clase: definición y clasificación', `${H}definicion-y-clasificacion-de-la-presion-arterial-esc-2024`]] },
    { id: 'primera-linea', titulo: 'Los fármacos de primera línea', que: 'IECA, ARA II, calcioantagonistas y diuréticos tiazídicos: en qué se parecen y qué vigila cada uno.', piensa: '¿Qué le preguntarías a alguien que lleva tres semanas con enalapril y tiene tos seca?', enlaces: [['Clase: IECA', `${H}ieca-enalapril-mecanismo-posologia-tos-angioedema-y-calidad`], ['Clase: ARA II', `${H}ara-ii-losartan-y-otros-sartanes`], ['Clase: calcioantagonistas', `${H}calcioantagonistas-dihidropiridinicos-y-no`]] },
    { id: 'metas', titulo: 'Umbrales y metas', que: 'Cuándo empezar el tratamiento, a qué cifra llegar y cómo cambia con el riesgo cardiovascular.', piensa: '¿La meta es la misma a los 48 y a los 86 años con fragilidad? Justifica con una fuente.', enlaces: [['Clase: umbrales y metas', `${H}umbrales-de-tratamiento-y-metas-de-presion-arterial`], ['Clase: adulto mayor y fragilidad', `${H}hta-en-el-adulto-mayor-y-la-persona-fragil`]] },
    { id: 'combinaciones', titulo: 'Terapia combinada', que: 'Por qué se combinan dosis bajas y qué aportan las combinaciones en dosis fija.', piensa: 'Encuentra dos razones a favor y una en contra de una sola tableta con dos fármacos.', enlaces: [['Clase: terapia combinada', `${H}terapia-combinada-inicial-y-combinaciones-en-dosis-fija`], ['Clase: interacciones', `${H}interacciones-y-reacciones-adversas-relevantes-aine-potasio`]] },
    { id: 'resistente', titulo: 'Hipertensión resistente', que: 'Primero se descarta que sea aparente: medición, adherencia y otros medicamentos.', piensa: 'Haz la lista de lo que revisas antes de aceptar que una hipertensión es resistente.', enlaces: [['Clase: pseudorresistencia', `${H}hta-resistente-pseudorresistencia-causas-secundarias`], ['Caso clínico', '/casos-clinicos/hipertension-arterial']] },
    { id: 'seguimiento', titulo: 'Seguimiento farmacoterapéutico', que: 'Adherencia, educación y problemas relacionados con medicamentos: el lugar propio del químico farmacéutico.', piensa: 'Si solo tuvieras tres preguntas para saber si alguien toma su tratamiento, ¿cuáles serían?', enlaces: [['Clase: adherencia', `${H}adherencia-al-tratamiento-antihipertensivo-medicion-barreras`], ['Clase: seguimiento', `${H}seguimiento-farmacoterapeutico-en-hta-problemas-relacionados`], ['Examen de hipertensión', '/examenes/examen-de-hipertension-arterial']] },
  ],
  papers: [
    [33938098, 'Estudio poblacional en Medellín', 'Cuánta hipertensión queda sin diagnosticar o sin controlar en barrios de bajos ingresos de Medellín. En total, el 60,4 % de quienes tenían hipertensión no la sabía o no la tenía controlada.', 'Busca la tabla con los factores asociados: edad, diabetes, baja adherencia y consejo deficiente. Pregúntate cuál puede cambiar un farmacéutico.'],
    [39027934, 'Metaanálisis', 'Qué profesional logra mayores reducciones de la presión al liderar la intervención. Farmacéuticos y agentes comunitarios de salud obtuvieron los mejores resultados.', 'Fíjate en cómo se compararon los profesionales entre sí. ¿Son comparaciones directas o entre estudios distintos?'],
    [41034884, 'Revisión sistemática y metaanálisis de 12 estudios', 'Qué pasa con la presión en personas con diabetes e hipertensión. La sistólica bajó 7,2 mmHg más que con la atención habitual.', 'El I² es del 87 % en la sistólica y del 0 % en la diastólica. Explica qué significa esa diferencia.'],
    [30964825, 'Estudio en comunidades de América Latina', 'Cómo están la prevalencia, el tratamiento y el control en zonas urbanas y rurales. Entre quienes recibían tratamiento, el control fue menor en las rurales (32,4 % frente a 39,6 %).', 'Compara el uso de dos o más fármacos entre países y ubica qué países participaron.'],
    [40900718, 'Revisión sistemática', 'Si las intervenciones digitales lideradas por farmacéuticos ayudan a controlar la presión y a mejorar la adherencia.', 'Casi todos los estudios son de países de ingresos altos. ¿Qué cambiaría en una droguería de tu ciudad?'],
  ],
  ideas: [
    ['¿Quién controla mejor la presión en Colombia?', 'Qué intervenciones farmacéuticas para hipertensión se han evaluado en Colombia y qué midieron.', 'Revisión de alcance (PRISMA-ScR)', 'Busca «hipertensión», «farmacéutico» y «Colombia» en PubMed y SciELO, y anota cuántos estudios aparecen.'],
    ['La presión que se mide en la droguería', 'Qué tan confiable es la medición en farmacia comunitaria frente a la medición en casa o de 24 horas.', 'Revisión sistemática', 'Define qué equipo y qué técnica aceptarás como válidos antes de buscar.'],
    ['Una tableta en lugar de tres', 'Cómo cambian la adherencia y el control de la presión con combinaciones en dosis fija en América Latina.', 'Revisión de la literatura', 'Haz una lista de las combinaciones con registro vigente en el INVIMA.'],
    ['Lo que el paciente cree sobre su tratamiento', 'Qué creencias sobre los antihipertensivos se asocian con abandonarlos.', 'Síntesis de estudios cualitativos', 'Lee cinco estudios cualitativos y escribe en una frase la creencia central de cada uno.'],
    ['Lo que el analgésico le hace a la presión', 'Qué evidencia hay sobre los AINE de venta libre y la pérdida de control de la presión.', 'Revisión narrativa con búsqueda descrita', 'Separa los estudios por AINE: no todos se comportan igual.'],
  ],
  busquedas: [
    ['Farmacéutico e hipertensión', '"Hypertension"[Mesh] AND "Pharmacists"[Mesh]', 'hipertensión farmacéutico'],
    ['Adherencia en América Latina', '"Antihypertensive Agents"[Mesh] AND "Medication Adherence"[Mesh] AND ("Latin America"[tiab] OR Colombia[tiab])', 'adherencia antihipertensivos'],
    ['Control de la presión en Colombia', '"Hypertension"[Mesh] AND Colombia[tiab]', 'hipertensión control Colombia'],
  ],
};
