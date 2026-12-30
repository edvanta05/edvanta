/** Señales de alarma con fuentes de /comunidades/asma. Evidencia: seo/calidad/evidencia/comunidad-asma.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'asma',
  alarma: {
    urgencias: [
      'Te cuesta caminar o hablar por la falta de aire, o respiras encorvado hacia adelante [1].',
      'Los labios o las uñas se ven azules o grises, o la persona está confundida o responde menos de lo normal [1].',
      'En una crisis: usaste el inhalador de rescate como dice tu plan y no mejoras, te sientes peor en cualquier momento o no tienes el inhalador contigo [3].',
      'En un niño pequeño: está adormilado, confundido o angustiado, tiene la piel y los labios azulados o el corazón le late muy rápido [2]. A cualquier edad: la piel del pecho y del cuello se hunde al respirar [1].',
      'Después de inhalar salbutamol te duele el pecho, el corazón late muy fuerte o irregular, o se te hincha la cara o la garganta [6].',
      'Aparecen ideas de hacerse daño mientras se toma montelukast o después de dejarlo: no tomes más dosis hasta hablar con tu médico; también puedes llamar a la línea 106 [5].',
    ],
    hoy: [
      'Tienes síntomas y en el último año te hospitalizaron por asma, alguna vez una crisis puso en riesgo tu vida, hace poco necesitaste corticoides por boca o tienes alergia a un alimento [2].',
      'Necesitas el inhalador de rescate más seguido, o el asma te despierta por la noche o te impide hacer tus actividades. Vale también para tu hijo [3].',
      'Tienes síntomas y gastas más de un inhalador de rescate al mes, o no estás usando el corticoide inhalado que te formularon. También si tu medidor de flujo máximo marca un número bajo [2].',
      'Tuviste una crisis y ya te sientes bien. Igual necesitas que te revisen en los dos días siguientes, para prevenir otra [3].',
      'Con montelukast hay cambios en el ánimo o la conducta: agitación, agresividad, tristeza, sueños extraños o alucinaciones. No tomes más dosis hasta hablar con tu médico y llama hoy; tu familia también debe conocer estas señales [5]. No dejes los inhaladores: el preventivo se usa todos los días [3].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni un consultorio: en el grupo nadie puede valorar una crisis de asma. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    items: [
      'Necesitas el inhalador de rescate tres o más días por semana [4].',
      'El asma te despierta una o más noches por semana [4].',
      'El asma no te deja hacer tus actividades de siempre [3].',
      'Necesitas el inhalador más seguido que antes, o el tratamiento ya no te ayuda igual [3].',
      'Te cuesta hablar o caminar por la falta de aire [1].',
      'Los labios o las uñas se ven azules o grises [1].',
    ],
    nota: 'Los dos últimos son signos de gravedad: llama a la línea 123 o ve a urgencias [1]. Haz lo mismo si usaste el inhalador de rescate como dice tu plan y no mejoras [3]. El inhalador azul de rescate no debe ser tu único tratamiento [3][4].',
  },
  fuentes: [
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Signs of an asthma attack. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 14 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/patientinstructions/000062.htm',
    },
    {
      texto: 'National Heart, Lung, and Blood Institute (NHLBI). Asthma: Attacks. Bethesda: NIH; actualizado el 17 de abril de 2024.',
      url: 'https://www.nhlbi.nih.gov/health/asthma/attacks',
    },
    {
      texto: 'National Health Service (NHS). Asthma. Londres: NHS; revisado el 7 de abril de 2025.',
      url: 'https://www.nhs.uk/conditions/asthma/',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE), British Thoracic Society (BTS), Scottish Intercollegiate Guidelines Network (SIGN). Asthma: diagnosis, monitoring and chronic asthma management. NICE guideline NG245. Londres: NICE; 2024.',
      url: 'https://www.nice.org.uk/guidance/ng245/chapter/Recommendations',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Montelukast. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a600014.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Albuterol Oral Inhalation. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de febrero de 2016.',
      url: 'https://medlineplus.gov/druginfo/meds/a682145.html',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un servicio de urgencias. Si cuesta hablar, los labios se ven azulados o el inhalador no alivia, hay que buscar urgencias». Las tres señales siguen, ahora en la lista y con fuente [1][3].',
    'Se agregaron señales de urgencia que faltaban: confusión, respirar encorvado, piel que se hunde en el pecho y el cuello [1], las de los niños pequeños [2] y las ideas de hacerse daño con montelukast, con la indicación de no tomar más dosis hasta hablar con el médico [5]. También las reacciones graves al salbutamol [6].',
    'Test, punto 1. Decía: «Necesitas el inhalador de rescate más de dos veces por semana». Dice: tres o más días por semana. NICE, BTS y SIGN (2024) cuentan días, no veces [4].',
    'Test, punto 2. Decía: «Te despiertas por la noche con tos o silbidos». Dice: una o más noches por semana [4].',
    'Test, punto 3. Decía: «La actividad física se te hace difícil por falta de aire». Dice: «El asma no te deja hacer tus actividades de siempre» [3].',
    'Test, punto 4. Decía: «El alivio con el inhalador dura poco». Dice: lo necesitas más seguido o el tratamiento ya no te ayuda igual [3].',
    'Test, punto 5. Decía: «Cuesta terminar una frase por falta de aire». Dice: «Te cuesta hablar o caminar por la falta de aire» [1].',
    'Test, punto 6. Decía: «Los labios o las uñas se ven azulados». Agrega el color gris, que también es señal de gravedad [1].',
    'Nota del test. Decía: «Los dos últimos son signos de gravedad: busca urgencias. No uses el inhalador de rescate como único tratamiento de fondo». Agrega la línea 123 y qué hacer si el inhalador no alivia. Ahora habla del «inhalador azul de rescate», porque hoy hay inhaladores de rescate que también llevan el antiinflamatorio [3][4].',
  ],
};
