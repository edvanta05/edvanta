const D = '/curso-de-farmacoterapia-de-la-diabetes/clase/';

export default {
  lema: 'Un caso a la vez: la persona primero, la hemoglobina glicosilada después.',
  temas: [
    { id: 'diagnostico', titulo: 'Diagnóstico y tipos', que: 'Criterios de diabetes y prediabetes, y por qué distinguir el tipo cambia todo el tratamiento.', piensa: 'Una HbA1c de 6,6 % en una persona sin síntomas: ¿es suficiente para diagnosticar?', enlaces: [['Clase: criterios diagnósticos', `${D}criterios-diagnosticos-de-diabetes-y-prediabetes-y-tamizaje`], ['Clase: fisiopatología', `${D}fisiopatologia-y-clasificacion-de-la-diabetes-tipo-1-tipo-2`]] },
    { id: 'metas', titulo: 'Metas individualizadas', que: 'La HbA1c, el tiempo en rango y lo que cambia según la edad, la hipoglucemia y las otras enfermedades.', piensa: '¿A quién le harías daño buscando una HbA1c menor de 7 %?', enlaces: [['Clase: metas glucémicas', `${D}metas-glucemicas-individualizadas-hba1c-tiempo-en-rango`], ['Clase: monitoreo de glucosa', `${D}monitoreo-continuo-de-glucosa-y-glucometria-interpretacion`]] },
    { id: 'metformina', titulo: 'Metformina sin mitos', que: 'Mecanismo, función renal, tolerancia digestiva y vitamina B12.', piensa: 'Explica en 30 segundos, sin tecnicismos, por qué se toma con comida.', enlaces: [['Clase: metformina', `${D}metformina-mecanismo-indicaciones-dosificacion-y-ajuste`], ['Clase: su seguridad', `${D}seguridad-de-la-metformina-efectos-digestivos-vitamina-b12`]] },
    { id: 'corazon-rinon', titulo: 'Proteger corazón y riñón', que: 'iSGLT2 y agonistas de GLP-1: a quién benefician más allá de la glucosa.', piensa: 'Compara dos personas con la misma HbA1c, una con insuficiencia cardíaca y otra con obesidad. ¿Elegirías lo mismo?', enlaces: [['Clase: cómo elegir', `${D}como-elegir-entre-isglt2-agonista-glp-1-y-tirzepatida-segun`], ['Clase: seguridad de los iSGLT2', `${D}seguridad-de-los-isglt2-cetoacidosis-euglucemica-deplecion`]] },
    { id: 'insulina', titulo: 'Insulina con confianza', que: 'Tipos, perfiles de acción, técnica con la pluma y qué hacer ante una hipoglucemia.', piensa: '¿Qué tres errores de técnica buscarías si la insulina «no hace efecto»?', enlaces: [['Clase: técnica de inyección', `${D}tecnica-de-inyeccion-con-pluma-rotacion-de-sitios`], ['Clase: hipoglucemia', `${D}hipoglucemia-clasificacion-regla-de-los-15-glucagon`], ['Caso: hipoglucemia', '/casos-clinicos/hipoglucemia']] },
    { id: 'seguimiento', titulo: 'El plan de seguimiento', que: 'De la entrevista a los problemas encontrados y lo que se le informa al médico tratante.', piensa: 'Toma el caso integrador y escribe solo dos prioridades. ¿Por qué esas?', enlaces: [['Clase: seguimiento', `${D}seguimiento-farmacoterapeutico-de-la-persona-con-diabetes`], ['Caso integrador', `${D}caso-integrador-dm2-con-enfermedad-cardiorrenal-obesidad`], ['Examen de diabetes', '/examenes/examen-de-diabetes-tipo-2']] },
  ],
  papers: [
    [37270326, 'Revisión de alcance', 'Qué hacen las farmacias comunitarias por las personas con diabetes en países de ingresos bajos y medianos. Hay efectos positivos, pero la calidad de los estudios es baja.', 'Es el espejo de nuestro contexto. Mira qué componentes tenían las intervenciones y cuáles fallas de calidad se repiten.'],
    [33470480, 'Revisión sistemática y metaanálisis', 'Qué efecto tienen las intervenciones de farmacia clínica en la HbA1c, la calidad de vida, los eventos adversos y los costos.', 'No encontraron estudios sobre eventos cardiovasculares mayores. Ese vacío es una idea de artículo.'],
    [34180129, 'Revisión sistemática y metaanálisis', 'Cómo vencer la inercia terapéutica. Funcionó mejor dar autonomía a farmacéuticos, enfermería y educadores para iniciar e intensificar el tratamiento, con guías claras.', 'La mejoría se vio solo durante el primer año. Discute en la sala por qué se pierde.'],
    [30319263, 'Metaanálisis de 37 artículos', 'Si la atención farmacéutica mejora la HbA1c según el nivel de ingresos del país. Funcionó en ambos grupos.', 'Los autores señalan que se necesitan más de seis meses. Úsalo para calcular la duración de tu propio programa.'],
    [30538430, 'Revisión sistemática y metaanálisis', 'Si la educación del farmacéutico mejora el autocuidado: automonitoreo, cuidado de los pies y alimentación.', 'El cuidado de los pies tiene un I² del 95 %. ¿Confiarías en el promedio?'],
  ],
  ideas: [
    ['Educar sin repetir el folleto', 'Qué tienen en común las intervenciones educativas que mejoraron la HbA1c en América Latina.', 'Revisión sistemática', 'Prepara una tabla: duración, número de encuentros, quién educó y qué se midió.'],
    ['El primer año no basta', 'Cuánto dura el efecto de las intervenciones farmacéuticas en diabetes después de terminar.', 'Revisión de alcance', 'Filtra los estudios con seguimiento mayor de 12 meses y cuenta cuántos quedan.'],
    ['Vitamina B12 olvidada', 'Qué se recomienda y qué se hace sobre la vitamina B12 en personas con metformina.', 'Comparación de guías clínicas', 'Reúne cuatro guías vigentes y copia la recomendación textual de cada una.'],
    ['Metas para una vida real', 'Cómo definen las guías la meta de HbA1c en personas mayores o con fragilidad.', 'Comparación de guías clínicas', 'Define «fragilidad» con una sola fuente antes de comparar.'],
    ['Técnica de insulina, un problema invisible', 'Qué errores de inyección son más frecuentes y qué intervención los corrige.', 'Revisión de la literatura', 'Agrupa los errores en cuatro: sitio, ángulo, aguja y tiempo de espera.'],
  ],
  busquedas: [
    ['Farmacéutico y diabetes tipo 2', '"Diabetes Mellitus, Type 2"[Mesh] AND "Pharmacists"[Mesh]', 'diabetes farmacéutico'],
    ['Inercia terapéutica', '"Diabetes Mellitus, Type 2"[Mesh] AND ("therapeutic inertia"[tiab] OR "clinical inertia"[tiab])', 'inercia clínica diabetes'],
    ['Autocuidado en Colombia', '"Diabetes Mellitus"[Mesh] AND "Self Care"[Mesh] AND Colombia[tiab]', 'autocuidado diabetes Colombia'],
  ],
};
