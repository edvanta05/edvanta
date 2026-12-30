/** Señales de alarma con fuentes de /comunidades/epoc. Evidencia: seo/calidad/evidencia/comunidad-epoc.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'epoc',
  alarma: {
    urgencias: [
      'Te falta mucho el aire, aunque estés quieto: jadeas, sientes que te ahogas o no logras decir una frase [1].',
      'La falta de aire empeoró de golpe, o estás tan mal que no puedes levantarte de la cama [3].',
      'Los labios o la piel se ven muy pálidos, azules o grises. En piel oscura se nota mejor en las palmas de las manos [1].',
      'Aparece confusión de repente [1], o la persona está mucho más dormida de lo normal [3].',
      'Seguiste tu plan de acción y respirar te cuesta cada vez más, o el corazón te late muy rápido [7].',
      'Aunque estés quieto, te inclinas hacia adelante [2] o la piel entre las costillas se hunde al respirar [8].',
      'Sientes el pecho apretado o pesado, o un dolor que pasa a los brazos, la espalda, el cuello o la mandíbula [1]. También si después de inhalar salbutamol te duele el pecho, el corazón late muy fuerte o irregular, o se te hincha la cara o la garganta [6].',
      'Dolor agudo y repentino en el pecho con falta de aire, más aún tras un viaje largo, una cirugía o varios días en cama, o con una pierna más hinchada que la otra. Puede ser un coágulo en el pulmón [4].',
    ],
    hoy: [
      'Te falta el aire más que de costumbre [1], o toses más y la flema aumenta o cambia de color [2].',
      'Tienes fiebre, flema oscura o dolores de cabeza más seguidos [2], o se te hinchan los tobillos o las piernas más que antes [2][3].',
      'Toses con sangre, te duele o se te hincha una pierna, o sientes el corazón muy lento o irregular [1].',
      'Usas tiotropio y te duele un ojo, ves borroso o ves halos alrededor de las luces, o te duele o te cuesta orinar: llama de inmediato. Si se te hincha la cara o la garganta, ve a urgencias [5].',
      'Seguiste tu plan de acción y respiras más rápido que antes, o tienes que inclinarte hacia adelante o usar los músculos de las costillas para respirar después de un esfuerzo [2].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni un consultorio: en el grupo nadie puede valorar una crisis de EPOC. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    items: [
      'Más falta de aire que de costumbre [1].',
      'Más tos o más flema, o flema que cambia de color [2].',
      'Silbidos al respirar, nuevos o más fuertes [2].',
      'Síntomas más fuertes que los de siempre durante dos días o más [2].',
      'Fiebre o dolores de cabeza más seguidos [2].',
      'Confusión o sueño fuera de lo normal [2].',
    ],
    nota: 'La confusión repentina, los labios azules o grises y la falta de aire que no te deja hablar son de urgencias: llama a la línea 123 [1]. El sueño fuera de lo normal también [3]. No empieces antibióticos ni corticoides por tu cuenta: solo los que tu médico te dejó en un plan de acción escrito [3].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Chronic obstructive pulmonary disease (COPD). Londres: NHS; revisado el 2 de noviembre de 2026.',
      url: 'https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. COPD flare-ups. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 19 de octubre de 2025.',
      url: 'https://medlineplus.gov/ency/patientinstructions/000698.htm',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Chronic obstructive pulmonary disease in over 16s: diagnosis and management. NICE guideline NG115. Londres: NICE; 2018, actualizada en 2019.',
      url: 'https://www.nice.org.uk/guidance/ng115/chapter/Recommendations',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Chest pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 28 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/003079.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Tiotropium Oral Inhalation. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a604018.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Albuterol Oral Inhalation. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de febrero de 2016.',
      url: 'https://medlineplus.gov/druginfo/meds/a682145.html',
    },
    {
      texto: 'National Heart, Lung, and Blood Institute (NHLBI). COPD: Symptoms. Bethesda: NIH; actualizado el 4 de octubre de 2024.',
      url: 'https://www.nhlbi.nih.gov/health/copd/symptoms',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Intercostal retractions. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; 2026.',
      url: 'https://medlineplus.gov/ency/article/003322.htm',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un servicio de urgencias. La confusión, la somnolencia o la falta de aire en reposo requieren atención inmediata». Las tres siguen, ahora en la lista y con fuente [1][3].',
    'Se agregaron señales de urgencia que faltaban: labios o piel azules, pálidos o grises, pecho apretado o dolor que se extiende [1], falta de aire que empeora de golpe [3] y dolor agudo del pecho que puede ser un coágulo [4].',
    'Test, punto 3. Decía: «Sibilancias nuevas o más intensas». Dice «silbidos al respirar», que es lo que la persona oye [2].',
    'Test, punto 4. Decía: «Necesitas más inhalador de rescate». Se cambió por síntomas más fuertes durante dos días o más, que es como MedlinePlus define la exacerbación [2]. Usar más el inhalador no aparece como señal en estas fuentes.',
    'Test, punto 5. Decía: «Fiebre o malestar general». Dice fiebre o dolores de cabeza más seguidos [2].',
    'Test, punto 6. Decía: «Confusión o somnolencia inusual». Dice lo mismo en palabras sencillas [2].',
    'Nota del test. Decía: «La confusión, la somnolencia o la dificultad para respirar en reposo requieren urgencias. No inicies antibióticos sin valoración». Agrega los labios azules y la línea 123 [1]. Aclara que sí se usan los antibióticos o corticoides que el médico dejó en un plan escrito: NICE lo recomienda a algunas personas [3].',
    'Se agregaron las reacciones graves al tiotropio: dolor de ojo, visión con halos, dificultad para orinar e hinchazón de la cara o la garganta [5]. También las del salbutamol [6] y dos señales de esfuerzo al respirar: inclinarse hacia adelante y usar los músculos de las costillas [2].',
  ],
};
