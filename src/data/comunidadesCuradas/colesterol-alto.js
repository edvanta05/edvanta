export default {
  slug: 'colesterol-alto',
  alarma: {
    urgencias: [
      'Dolor o presión en el centro del pecho, que puede pasar a los brazos, la mandíbula o la espalda, con o sin falta de aire, náuseas, sudor frío o desmayo [1].',
      'De repente: debilidad en la cara, un brazo o una pierna, confusión, dificultad para hablar, entender, ver o caminar, o un dolor de cabeza muy fuerte sin causa conocida [1].',
      'Si tomas una estatina: dolor fuerte o debilidad en los músculos con orina roja o marrón [3]. No tomes más dosis y busca atención: puede ser un daño grave del músculo [7].',
      'Si tomas una estatina como la atorvastatina: hinchazón de la cara, la lengua o la garganta, ronchas, o dificultad para respirar o tragar [2].',
      'Dolor intenso y constante en la parte alta del abdomen, con o sin fiebre o vómito. Puede pasar a la espalda, y el riesgo es mayor si tienes los triglicéridos muy altos: puede ser una pancreatitis [4].',
    ],
    hoy: [
      'Dolor, sensibilidad o debilidad muscular sin explicación mientras tomas una estatina, aunque la orina se vea normal [2].',
      'Piel u ojos amarillos, orina oscura, cansancio extremo o dolor en la parte alta y derecha del abdomen mientras tomas atorvastatina [2].',
      'Quedaste en embarazo, o crees que puedes estarlo, y tomas una estatina: llama hoy. La mayoría de las personas debe dejarla, pero si tu riesgo de infarto o de ACV es muy alto, tu médico puede decidir que sigas [6].',
      'Se te acabó la estatina o quieres dejarla: no la cortes por tu cuenta [2], porque el colesterol puede volver a subir [3].',
    ],
  },
  noEs: 'No es un consultorio ni un servicio de urgencias. En el grupo nadie puede leer tu examen ni decidir tu medicamento; si notas una señal de alarma, busca atención primero.',
  herramienta: {
    preguntas: [
      {
        q: 'El colesterol alto siempre da síntomas.',
        opciones: [
          'Verdadero',
          'Falso',
        ],
        correcta: 1,
        explica: 'Casi siempre es silencioso. Se detecta con un examen de sangre, no por cómo se siente la persona [8].',
      },
      {
        q: 'Comer huevo todos los días le sube el colesterol a todo el mundo.',
        opciones: [
          'Verdadero',
          'Falso',
        ],
        correcta: 1,
        explica: 'No a todo el mundo, pero tampoco da igual: los estudios no coinciden del todo, y en la mayoría comer más colesterol del habitual se relacionó con un colesterol total o LDL más alto [5]. Por eso se recomienda cuidar toda la alimentación y no solo un alimento [5].',
      },
      {
        q: 'Si el colesterol baja, se puede suspender la estatina sin hablar con el médico.',
        opciones: [
          'Verdadero',
          'Falso',
        ],
        correcta: 1,
        explica: 'No. Al suspenderla, el colesterol puede volver a subir [3]. Cualquier cambio se decide antes con quien prescribió el tratamiento [2].',
      },
      {
        q: 'Los triglicéridos altos se relacionan con el alcohol y el exceso de azúcar.',
        opciones: [
          'Verdadero',
          'Falso',
        ],
        correcta: 0,
        explica: 'Sí. El exceso de alcohol, de azúcar y de calorías puede elevarlos, y la actividad física regular ayuda a bajarlos [9].',
      },
      {
        q: 'Caminar y reducir el sedentarismo ayuda al perfil lipídico.',
        opciones: [
          'Verdadero',
          'Falso',
        ],
        correcta: 0,
        explica: 'Sí. La falta de actividad física reduce el colesterol bueno (HDL). Si los cambios de hábitos no bastan, también puede hacer falta un medicamento [8].',
      },
    ],
  },
  fuentes: [
    {
      texto: 'Organización Mundial de la Salud. Enfermedades cardiovasculares [Internet]. Ginebra: OMS; 2021 [citado 29 dic 2026].',
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    },
    {
      texto: 'MedlinePlus. Atorvastatina [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 mar 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a600045-es.html',
    },
    {
      texto: 'National Health Service. Atorvastatin [Internet]. Londres: NHS; [revisado 23 jun 2026; citado 29 dic 2026].',
      url: 'https://www.nhs.uk/medicines/atorvastatin/',
    },
    {
      texto: 'MedlinePlus. Pancreatitis aguda [Internet]. Bethesda (MD): National Library of Medicine; [revisado 20 oct 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000287.htm',
    },
    {
      texto: 'Carson JAS, Lichtenstein AH, Anderson CAM, Appel LJ, Kris-Etherton PM, Meyer KA, et al. Dietary cholesterol and cardiovascular risk: a science advisory from the American Heart Association. Circulation. 2020;141(3):e39-e53.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31838890/',
    },
    {
      texto: 'Food and Drug Administration. FDA requests removal of strongest warning against using cholesterol-lowering statins during pregnancy; still advises most pregnant patients should stop taking statins [Internet]. Silver Spring (MD): FDA; 20 jul 2021 [citado 29 dic 2026].',
      url: 'https://www.fda.gov/drugs/drug-safety-and-availability/fda-requests-removal-strongest-warning-against-using-cholesterol-lowering-statins-during-pregnancy',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de atorvastatina comprimidos [Internet]. Madrid: AEMPS; [revisada oct 2024; citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/69534/FT_69534.html',
    },
    {
      texto: 'MedlinePlus. Colesterol [Internet]. Bethesda (MD): National Library of Medicine; [revisado 8 may 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/cholesterol.html',
    },
    {
      texto: 'MedlinePlus. Triglicéridos [Internet]. Bethesda (MD): National Library of Medicine; [revisado 9 oct 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/triglycerides.html',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    '«Lo que no es» decía: «El dolor en el pecho, la falta de aire o la debilidad súbita requieren urgencias». Era correcto; esas señales pasaron a la lista, con fuente. Se agregaron tres que faltaban: daño muscular grave con estatinas (orina oscura), reacción alérgica grave y pancreatitis por triglicéridos muy altos.',
    'Pregunta 2 del quiz: decía «Comer huevo todos los días sube el colesterol de forma segura» y explicaba que en la mayoría «el colesterol de los alimentos influye menos que la grasa saturada, el peso y la genética». La respuesta (Falso) no cambia. La pregunta se aclaró, porque «de forma segura» se podía leer como «sin riesgo», y la explicación ahora dice lo que encontró la AHA: en la mayoría de los estudios, comer más colesterol del habitual se relacionó con un colesterol total o LDL más alto.',
    'Pregunta 1 del quiz: «perfil lipídico» ahora es «examen de sangre». Pregunta 3: decía «el colesterol suele volver a subir» y ahora «puede volver a subir», que es lo que dice la fuente; «se decide con» pasó a «se decide antes con».',
    'Preguntas 4 y 5 del quiz: las respuestas no cambian. La 4 decía que la falta de actividad puede elevar los triglicéridos; ahora dice que la actividad física ayuda a bajarlos. La 5 decía «sobre todo a los triglicéridos y al colesterol HDL. No sustituye el medicamento cuando está indicado»; ahora habla del HDL y de que a veces también hace falta un medicamento. Las cinco explicaciones llevan fuente.',
  ],
};
