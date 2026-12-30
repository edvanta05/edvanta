/** Señales de alarma con fuentes de /comunidades/osteoporosis-y-menopausia. Evidencia: seo/calidad/evidencia/comunidad-osteoporosis-y-menopausia.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'osteoporosis-y-menopausia',
  alarma: {
    urgencias: [
      'Te caíste y no logras levantarte, o puedes haberte lastimado la cadera, la espalda, el cuello o la cabeza. Quien te acompañe puede abrigarte, pero no debe intentar alzarte [1].',
      'Con dolor de espalda, se te duermen o pierden fuerza las dos piernas, no sientes la zona de los genitales o el ano, te cuesta orinar, o se te escapa la orina o la materia fecal. También si viene con dolor en el pecho [2].',
      'Usas terapia hormonal y tienes presión o dolor fuerte en el pecho, te falta el aire de repente o toses con sangre. Puede ser un coágulo [3].',
      'Usas terapia hormonal y te da un dolor de cabeza súbito y muy fuerte, pierdes la visión, te cuesta hablar, o se debilita o se duerme un brazo o una pierna [3].',
      'Tomas alendronato y vomitas sangre o algo parecido al café molido, o la materia fecal sale negra o con sangre. También si se te hinchan la cara o la garganta, te cuesta respirar, o la piel se ampolla o se pela. No tomes más dosis [4].',
      'Te aplican denosumab y tienes espasmos que no controlas, una convulsión, confusión, un desmayo o un latido irregular. El calcio puede estar muy bajo, sobre todo si tienes una enfermedad renal avanzada [7].',
      'Te aplican denosumab y se te hinchan la cara, la lengua o la garganta, o te cuesta respirar o tragar [6].',
    ],
    hoy: [
      'Sangras por la vagina cuando ya llevabas más de un año sin regla, aunque sea poco o una sola vez. Casi nunca es grave, pero puede ser señal de cáncer, y encontrarlo pronto facilita tratarlo [5].',
      'Usas terapia hormonal y te duele o se te hincha una pierna. Puede ser un coágulo. Si además te falta el aire o te duele el pecho, ve a urgencias [8]. Llama también si notas un bulto en un seno o te sale líquido por el pezón [3].',
      'Te empezó de repente un dolor de espalda muy fuerte, o empeora rápido, aunque no recuerdes un golpe. Muy pocas veces es un hueso roto [2], pero la osteoporosis puede causar pequeñas roturas en los huesos de la columna, y esas duelen [9].',
      'Te aplican denosumab y sientes hormigueo en los dedos o alrededor de la boca, o tienes calambres o rigidez en los músculos: llama de inmediato. El calcio puede estar bajo, y eso puede ser grave [6].',
      'Te aplican denosumab y una zona de la piel está roja, caliente, hinchada o sensible: llama de inmediato. Puede ser una infección. Si además tienes fiebre o escalofríos, ve a urgencias [6].',
      'Se te pasó una aplicación de denosumab, o piensas dejarlo. No dejes pasar la siguiente dosis sin hablarlo: al suspenderlo puede aumentar el riesgo de fracturas en la columna, y lo habitual es pasar a otro medicamento [6].',
      'Tomas alendronato [4] o te aplican denosumab [6] y te duelen la cadera, la ingle o el muslo. El hueso del muslo puede romperse aunque no te hayas caído. Llama antes de la siguiente dosis.',
      'Tomas alendronato [4] o te aplican denosumab [6] y se te aflojan los dientes, o tienes la mandíbula dormida, pesada o con una herida que no sana. Con alendronato, llama también si tienes acidez nueva, dolor al tragar o dolor en un ojo [4]. Habla antes de la siguiente dosis.',
    ],
  },
  noEs: 'No es un consultorio: por chat no se puede saber si un hueso está roto ni de dónde viene un sangrado. Ante una caída o un síntoma nuevo, primero la valoración y después el grupo.',
  herramienta: {
    nota: 'No empieces ni suspendas un tratamiento para el hueso [4] o la menopausia [3] sin hablar con quien te lo formuló, ni dejes pasar una aplicación de denosumab [6]. Si tomas alendronato y te duele la cadera, la ingle o el muslo, no esperes a la cita: llama hoy [4].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Falls. Londres: NHS; revisado el 6 de marzo de 2025.',
      url: 'https://www.nhs.uk/conditions/falls/',
    },
    {
      texto: 'National Health Service (NHS). Back pain. Londres: NHS; revisado el 5 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/back-pain/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Estrogen and Progestin (Hormone Replacement Therapy). Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a601041.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Alendronate. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a601011.html',
    },
    {
      texto: 'National Health Service (NHS). Postmenopausal bleeding. Londres: NHS; revisado el 24 de septiembre de 2026.',
      url: 'https://www.nhs.uk/conditions/post-menopausal-bleeding/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Denosumab Injection. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a610023.html',
    },
    {
      texto: 'Food and Drug Administration (FDA). Comunicado de seguridad: riesgo de calcio muy bajo con denosumab en la enfermedad renal crónica avanzada. Silver Spring: FDA; 19 de enero de 2024.',
      url: 'https://www.fda.gov/drugs/drug-safety-and-availability/fda-adds-boxed-warning-increased-risk-severe-hypocalcemia-patients-advanced-chronic-kidney-disease',
    },
    {
      texto: 'National Health Service (NHS). DVT (deep vein thrombosis). Londres: NHS; revisado el 30 de abril de 2026.',
      url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
    },
    {
      texto: 'National Health Service (NHS). Osteoporosis. Londres: NHS; revisado el 29 de octubre de 2026.',
      url: 'https://www.nhs.uk/conditions/osteoporosis/',
    },
  ],
  cambios: [
    'Las señales de alarma estaban en una frase de «Lo que no es»: «No es un consultorio. Una fractura por caída, el dolor de espalda súbito o la pérdida de fuerza requieren valoración». Siguen las tres, ahora con fuente. La caída con posible fractura y la pérdida de fuerza en las dos piernas pasan a urgencias [1][2]; el dolor de espalda súbito, a llamar el mismo día [2][9].',
    'Se agregó el sangrado después de la menopausia, que no estaba: hay que consultarlo aunque sea poco [5].',
    'Se agregaron las señales de la terapia hormonal: coágulo [3][8], ataque cerebral, dolor en el pecho y cambios en los senos [3].',
    'Se agregaron las señales del alendronato: sangrado digestivo, alergia, dolor en el muslo, daño del esófago y de la mandíbula [4].',
    'Se agregaron las señales del denosumab: calcio muy bajo [6][7], alergia, infección de la piel, daño de la mandíbula, dolor en el muslo y riesgo de fracturas en la columna al suspenderlo [6].',
    'Nota de la herramienta. Decía: «No empieces ni suspendas tratamiento para el hueso sin revisión. El calcio solo no trata la osteoporosis establecida». La primera frase se conserva [4] e incluye la menopausia [3]. La segunda se quitó: ninguna de estas fuentes la dice. Se agregó la señal del dolor en el muslo con alendronato [4].',
  ],
};
