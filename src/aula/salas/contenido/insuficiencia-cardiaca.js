const I = '/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca/clase/';

export default {
  lema: 'Cuatro pilares, una persona y un objetivo: que no tenga que volver al hospital.',
  temas: [
    { id: 'clasificar', titulo: 'Clasificar para tratar', que: 'La fracción de eyección, las etapas A a D y la clase funcional.', piensa: 'Alguien pasó de una FEVI de 30 % a 45 %. ¿Le suspenderías el tratamiento?', enlaces: [['Clase: clasificación por FEVI', `${I}clasificacion-por-fevi-fevir-fevilr-fevip-y-fevi-mejorada`], ['Clase: etapas y clase funcional', `${I}definicion-universal-de-la-ic-2026-etapas-a-d-clase`]] },
    { id: 'pilares', titulo: 'Los cuatro pilares', que: 'ARNI, betabloqueador, antagonista mineralocorticoide e iSGLT2: qué bloquea cada uno.', piensa: 'Explica por qué no todos los betabloqueadores sirven aquí.', enlaces: [['Clase: ARNI', `${I}arni-sacubitrilo-valsartan-mecanismo-inicio-titulacion`], ['Clase: betabloqueadores', `${I}betabloqueadores-con-evidencia-en-ic-bisoprolol-carvedilol`], ['Clase: iSGLT2', `${I}inhibidores-de-sglt2-en-ic-dapagliflozina-y-empagliflozina`]] },
    { id: 'titular', titulo: 'Titular sin miedo', que: 'Qué se espera que cambie en la presión, el potasio y la creatinina, y cuándo preocuparse.', piensa: '¿Qué subida de creatinina aceptarías después de iniciar un ARNI? Busca el umbral en una guía.', enlaces: [['Clase: secuencia y titulación', `${I}secuenciacion-y-titulacion-de-la-terapia-fundamental-inicio`], ['Clase: función renal', `${I}funcion-renal-y-terapia-fundamental-la-caida-esperada`]] },
    { id: 'potasio', titulo: 'Potasio alto', que: 'Umbrales de acción, ajustes y cómo no perder un pilar por una cifra.', piensa: 'Revisa la lista de medicamentos de un caso y marca todo lo que sube el potasio.', enlaces: [['Clase: hiperpotasemia', `${I}hiperpotasemia-en-ic-umbrales-de-accion-ajuste-de-arm-y-arni`], ['Caso: potasio y creatinina', `${I}caso-hiperpotasemia-y-creatinina-en-ascenso-en-un-paciente`]] },
    { id: 'evitar', titulo: 'Lo que empeora el corazón', que: 'AINE, algunos antidiabéticos y otros medicamentos que conviene detectar a tiempo.', piensa: '¿Cuál de estos se vende sin fórmula y qué preguntarías antes de entregarlo?', enlaces: [['Clase: fármacos que la empeoran', `${I}farmacos-que-causan-o-empeoran-la-insuficiencia-cardiaca`]] },
    { id: 'alta', titulo: 'El regreso a casa', que: 'Los días después del alta son los más frágiles: conciliación, educación y llamada.', piensa: 'Escribe las tres señales de alarma que la persona debe saber de memoria.', enlaces: [['Clase: transición al alta', `${I}transicion-al-alta-optimizacion-de-la-terapia-fundamental`], ['Clase: autocuidado', `${I}educacion-al-paciente-con-ic-y-autocuidado-signos-de-alarma`], ['Examen', '/examenes/examen-de-insuficiencia-cardiaca']] },
  ],
  papers: [
    [40840922, 'Revisión sistemática y metaanálisis', 'Si el farmacéutico reduce las hospitalizaciones. Bajaron por cualquier causa (OR 0,67) y por insuficiencia cardíaca (OR 0,64).', 'El efecto fue mayor en consulta externa y con intervenciones prolongadas. Es el argumento más actual de esta sala.'],
    [37004867, 'Revisión sistemática y metaanálisis', 'Si farmacéuticos y enfermería logran iniciar y titular mejor la terapia recomendada.', 'La reducción de mortalidad no fue estadísticamente significativa. Practica cómo decirlo con precisión.'],
    [34240570, 'Revisión sistemática y metaanálisis', 'Qué aporta el farmacéutico en consulta externa: adherencia, conocimiento, síntomas y calidad de vida.', 'Aquí las hospitalizaciones no cambiaron de forma significativa. Compáralo con el estudio de 2025 y busca la razón.'],
    [31351119, 'Metaanálisis de ensayos en 4.630 pacientes', 'Qué pasa cuando el farmacéutico hace parte del equipo: menos hospitalizaciones, sin efecto en la mortalidad.', 'Revisa la discusión sobre la variedad de intervenciones: no se sabe cuál es la mejor.'],
    [18413550, 'Revisión sistemática de ensayos', 'Qué funciona mejor: el trabajo en equipo o el farmacéutico solo. El cuidado colaborativo redujo más las hospitalizaciones.', 'Es un estudio de 2008. Léelo como origen de la discusión, no como la última palabra.'],
  ],
  ideas: [
    ['¿Por qué no coinciden los metaanálisis?', 'Qué explica las diferencias entre las revisiones sobre farmacéuticos e insuficiencia cardíaca.', 'Revisión de revisiones', 'Pon los cinco artículos de esta sala en una tabla: estudios incluidos, lugar y resultado principal.'],
    ['Titular en Colombia', 'Qué barreras se han descrito para llegar a la dosis objetivo en América Latina.', 'Revisión de alcance', 'Separa las barreras de la persona, del equipo y del sistema.'],
    ['Los primeros treinta días', 'Qué intervenciones farmacéuticas después del alta reducen los reingresos a 30 días.', 'Revisión sistemática', 'Fija el desenlace: reingreso por cualquier causa o por insuficiencia cardíaca.'],
    ['AINE sin fórmula y corazón', 'Qué tanto se advierte sobre AINE en personas con insuficiencia cardíaca en la farmacia comunitaria.', 'Revisión de la literatura', 'Busca estudios de paciente simulado.'],
    ['La lista que evita un error', 'Qué listas de verificación existen para revisar la medicación en insuficiencia cardíaca.', 'Revisión de instrumentos', 'Compara qué preguntan y si alguna está en español.'],
  ],
  busquedas: [
    ['Farmacéutico e insuficiencia cardíaca', '"Heart Failure"[Mesh] AND "Pharmacists"[Mesh]', 'insuficiencia cardíaca farmacéutico'],
    ['Titulación de la terapia', '"Heart Failure"[Mesh] AND ("guideline-directed medical therapy"[tiab] AND titrat*[tiab])', 'insuficiencia cardíaca tratamiento dosis'],
    ['Reingresos', '"Heart Failure"[Mesh] AND "Patient Readmission"[Mesh] AND pharmac*[tiab]', 'reingreso insuficiencia cardíaca'],
  ],
};
