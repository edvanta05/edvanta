/** Señales de alarma con fuentes de /comunidades/higado-graso. Evidencia: seo/calidad/evidencia/comunidad-higado-graso.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'higado-graso',
  alarma: {
    urgencias: [
      'Vomitas sangre [1], o las heces salen con sangre [1] o muy oscuras o negras [2].',
      'Estás confundido o menos alerta de lo normal [1], o el habla se enreda [2]. También si la piel o los ojos se ponen amarillos por primera vez, o el color aumenta rápido [1].',
      'Si te dijeron que tienes cirrosis: fiebre, falta de aire, dolor de abdomen, diarrea, vómito más de una vez al día, o un abdomen hinchado que antes no tenías o que empeora de repente [1].',
      'Dolor de abdomen repentino y agudo, o el abdomen duro y que duele al tocarlo [6]. Si usas semaglutida: un dolor en la parte alta del abdomen que no se quita y puede pasar a la espalda, hinchazón de la cara o la garganta, dificultad para respirar o desmayo [4].',
      'Presión o apretón repentino en el pecho, dolor que pasa a la mandíbula o al brazo izquierdo, o molestia en el pecho con sudor, náuseas o falta de aire. La diabetes, el colesterol y la presión altos aumentan el riesgo de infarto [5].',
      'Tomaste más acetaminofén del indicado, aunque te sientas bien: no tomes más dosis [3].',
    ],
    hoy: [
      'Dolor de abdomen que no mejora en 24 a 48 horas [6].',
      'Se te hinchan el abdomen, las piernas, los tobillos o los pies [2].',
      'Te salen moretones con facilidad: puede ser señal de que el hígado trabaja peor [1].',
      'Tomas acetaminofén y la orina se ve oscura o las heces, pálidas: no tomes más dosis y llama de inmediato [3].',
      'Bajas de peso y pierdes el apetito, con mucho cansancio o náuseas [1].',
      'Usas semaglutida y orinas menos o te cambia la visión: llama de inmediato [4].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede examinarte ni interpretar tus exámenes. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  fuentes: [
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Cirrhosis. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 13 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/article/000255.htm',
    },
    {
      texto: 'National Health Service (NHS). Cirrhosis. Londres: NHS; revisado el 10 de febrero de 2025.',
      url: 'https://www.nhs.uk/conditions/cirrhosis/',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Acetaminophen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de octubre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a681004.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Semaglutide injection. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de diciembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a618008.html',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Chest pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 28 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/003079.htm',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Abdominal pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 13 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/article/003120.htm',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un consultorio. El dolor abdominal intenso, la ictericia o el vómito con sangre requieren urgencias». Las tres siguen, ahora en la lista y con fuente. «Ictericia» pasó a «la piel o los ojos se ponen amarillos» [1][6].',
    'Se agregaron señales de urgencia que faltaban: heces negras, confusión o habla enredada [2], fiebre, falta de aire, diarrea y abdomen que se hincha en quien tiene cirrosis [1], dolor o hinchazón con semaglutida [4], dolor en el pecho [5] y haber tomado más acetaminofén del indicado, aunque no haya síntomas [3].',
    'La herramienta es una lista para preparar la cita, sin señales ni cifras. No se cambió.',
  ],
};
