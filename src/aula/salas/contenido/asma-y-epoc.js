const A = '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/';

export default {
  lema: 'El mejor inhalador es el que la persona sabe usar.',
  temas: [
    { id: 'diferenciar', titulo: 'Asma o EPOC', que: 'Edad, exposición, variabilidad y espirometría: las pistas que separan dos enfermedades parecidas.', piensa: 'Exfumador de 58 años con sibilancias desde niño. ¿Qué datos te faltan?', enlaces: [['Clase: diagnóstico diferencial', `${A}diagnostico-diferencial-entre-asma-y-epoc-y-superposicion`], ['Caso: asma', '/casos-clinicos/asma'], ['Caso: EPOC', '/casos-clinicos/epoc']] },
    { id: 'solo-salbutamol', titulo: 'El riesgo de usar solo salbutamol', que: 'Aliviar el síntoma no trata la inflamación.', piensa: 'Alguien compra su tercer salbutamol del mes. Escribe qué le dirías, palabra por palabra.', enlaces: [['Clase: rescate y riesgos', `${A}saba-y-sama-salbutamol-e-ipratropio-uso-de-rescate-y-riesgos`], ['Caso: solo usa salbutamol', `${A}caso-paciente-con-asma-que-solo-usa-salbutamol-y-presenta`]] },
    { id: 'tecnica', titulo: 'Técnica inhalatoria', que: 'Cada dispositivo tiene sus pasos críticos. Se demuestra, se observa y se repite.', piensa: 'Haz una lista de verificación de ocho pasos para el inhalador que más se entrega en tu sitio.', enlaces: [['Clase: enseñar y verificar', `${A}ensenanza-y-verificacion-de-la-tecnica-inhalatoria-pmdi`], ['Clase: tipos de dispositivos', `${A}tipos-de-dispositivos-de-inhalacion-y-criterios-de-seleccion`]] },
    { id: 'gina', titulo: 'El tratamiento del asma', que: 'Las vías de GINA y el lugar de budesonida con formoterol.', piensa: 'Compara las dos vías en una tabla de tres filas: rescate, control y riesgo.', enlaces: [['Clase: vías 1 y 2 de GINA', `${A}vias-1-y-2-de-gina-2026-en-adultos-y-adolescentes-pasos-1`], ['Clase: MART', `${A}mart-con-budesonida-formoterol-dosificacion-limites`]] },
    { id: 'gold', titulo: 'El tratamiento de la EPOC', que: 'Clasificación ABE, broncodilatadores y cuándo tiene sentido un corticoide inhalado.', piensa: '¿Qué dato de laboratorio ayuda a decidir si alguien se beneficia del corticoide inhalado?', enlaces: [['Clase: clasificación ABE', `${A}clasificacion-abe-y-tratamiento-inicial-de-la-epoc-segun`], ['Clase: triple terapia y retiro', `${A}seguimiento-en-epoc-triple-terapia-eosinofilos-y-retiro`]] },
    { id: 'seguimiento', titulo: 'Adherencia y seguimiento', que: 'Medir el control, encontrar las barreras y volver a revisar la técnica.', piensa: 'Diseña una consulta de diez minutos. ¿Qué queda por fuera?', enlaces: [['Clase: adherencia', `${A}adherencia-al-tratamiento-inhalado-medicion-e-intervenciones`], ['Examen de asma y EPOC', '/examenes/examen-de-asma-y-epoc']] },
  ],
  papers: [
    [42046773, 'Metaanálisis', 'Qué logra el farmacéutico en asma y EPOC: mejor adherencia y control, y menos urgencias (OR 0,44) y hospitalizaciones (OR 0,27).', 'No hubo cambios en tres cuestionarios: CAT, AQLQ y mMRC. ¿Cómo lo contarías sin esconderlo?'],
    [32107837, 'Revisión sistemática y metaanálisis', 'Si la intervención del farmacéutico mejora la técnica y la adherencia. La técnica mejoró en ambas; la adherencia, solo en EPOC.', 'Es un ejemplo de por qué conviene separar las enfermedades en el análisis.'],
    [30291745, 'Metaanálisis en personas mayores', 'Si enseñar la técnica reduce las exacerbaciones. El riesgo fue un 29 % menor en cinco estudios.', 'Practicar con un dispositivo placebo podría ser lo más efectivo. Revisa el riesgo de sesgo antes de citarlo.'],
    [32158646, 'Revisión sistemática', 'Si las capacitaciones mejoran la técnica de los propios farmacéuticos comunitarios. Mejoró en todos los estudios.', 'Midieron solo a corto plazo y sin llevarlo a la práctica clínica. Ahí hay un vacío para investigar.'],
    [18083019, 'Revisión', 'Qué tan frecuente es usar mal un inhalador de polvo seco y qué consecuencias tiene.', 'Es de 2008: úsala para el contexto y busca datos más recientes para las cifras.'],
  ],
  ideas: [
    ['¿Y quién le enseña al que enseña?', 'Cuánto dura lo aprendido por el personal de farmacia sobre técnica inhalatoria.', 'Revisión sistemática', 'Actualiza la búsqueda de la revisión de 2020 que está en esta sala.'],
    ['Salbutamol sin fórmula', 'Qué se sabe sobre el uso excesivo de salbutamol y el papel de la farmacia comunitaria en América Latina.', 'Revisión de alcance', 'Define cuántos inhaladores al año contarás como uso excesivo, con su fuente.'],
    ['Inhaladores y planeta', 'Qué evidencia hay sobre la huella ambiental de los inhaladores y las alternativas disponibles en Colombia.', 'Revisión narrativa con búsqueda descrita', 'Consulta qué dispositivos tienen registro vigente en el país.'],
    ['Videos para aprender a inhalar', 'Si los videos cortos corrigen los errores críticos tanto como la enseñanza en persona.', 'Revisión sistemática', 'Busca ensayos que comparen ambos métodos.'],
    ['El inhalador que cambió sin avisar', 'Qué consecuencias tiene cambiar de dispositivo sin volver a entrenar a la persona.', 'Revisión de la literatura', 'Busca «inhaler switching» y separa los cambios con y sin consentimiento.'],
  ],
  busquedas: [
    ['Farmacéutico y técnica inhalatoria', '("Asthma"[Mesh] OR "Pulmonary Disease, Chronic Obstructive"[Mesh]) AND "Pharmacists"[Mesh] AND inhaler*[tiab]', 'técnica inhalatoria'],
    ['Adherencia a inhaladores', '"Nebulizers and Vaporizers"[Mesh] AND "Medication Adherence"[Mesh]', 'adherencia inhaladores asma'],
    ['Asma en Colombia', '"Asthma"[Mesh] AND Colombia[tiab]', 'asma Colombia'],
  ],
};
