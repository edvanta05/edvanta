/** Señales de alarma con fuentes de /comunidades/colon-irritable. Evidencia: seo/calidad/evidencia/comunidad-colon-irritable.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'colon-irritable',
  alarma: {
    urgencias: [
      'Dolor de abdomen repentino y agudo, o el abdomen duro y que duele al tocarlo [2].',
      'No evacúas ni expulsas gases, y además te duele el abdomen [1], vomitas [2] o se te hincha el abdomen [7].',
      'El vómito tiene sangre [2], se ve verde o parece café molido [1], o hay sangre en las heces, sobre todo si es roja brillante, color vino o negra como alquitrán [2].',
      'El dolor de abdomen viene con dolor en el pecho, el cuello o el hombro, o te cuesta respirar [2].',
      'Tienes dolor de abdomen y estás o podrías estar embarazada, recibes tratamiento para un cáncer o te golpeaste el abdomen hace poco [2].',
      'Después de tomar loperamida, el corazón late muy rápido o irregular, te mareas o te desmayas. También si se te hincha o te duele el abdomen, o te da fiebre [5].',
    ],
    hoy: [
      'Bajaste mucho de peso sin razón, o notas un bulto o una hinchazón dura en el abdomen [6].',
      'Te falta el aire, sientes palpitaciones y estás más pálido que de costumbre [6], o un examen de sangre muestra anemia [3].',
      'Tienes fiebre con dolor de abdomen [2], o diarrea con fiebre alta, seis o más veces al día o con señales de deshidratación: mucha sed, boca seca u orinar menos [4].',
      'Tomas loperamida y la diarrea empeora o dura más de 48 horas: no tomes más dosis y llama [5].',
      'El dolor te despierta por la noche, algo que no debería pasar en el colon irritable, o tu ritmo intestinal cambió y no vuelve a lo normal [3].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede decirte si un síntoma nuevo es del colon irritable o de otra enfermedad. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    intro: 'Marca lo que tengas. La sangre en las heces y la pérdida de peso sin buscarla no son parte del colon irritable [3].',
    items: [
      'Sangre en las heces o heces negras [2].',
      'Fiebre con dolor de abdomen [2] o con diarrea [4].',
      'Pérdida de peso sin buscarla [3][6].',
      'Palidez, falta de aire y palpitaciones [6], o un examen de sangre con anemia [3].',
      'Síntomas que empezaron a los 50 años o después [3].',
      'Dolor que te despierta por la noche [3].',
    ],
    nota: 'Si hay sangre o heces negras, ve a urgencias o llama a la línea 123 [2]. Si marcaste otra, coméntala hoy con tu equipo de salud. No la atribuyas al colon irritable sin valoración.',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Stomach ache. Londres: NHS; revisado el 20 de octubre de 2026.',
      url: 'https://www.nhs.uk/conditions/stomach-ache/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Abdominal pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 13 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/article/003120.htm',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Irritable bowel syndrome - adults. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 21 de abril de 2025.',
      url: 'https://medlineplus.gov/ency/article/000246.htm',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Symptoms & Causes of Diarrhea. Bethesda: NIH; 2024.',
      url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/diarrhea/symptoms-causes',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Loperamide. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a682280.html',
    },
    {
      texto: 'National Health Service (NHS). Irritable bowel syndrome (IBS): Symptoms. Londres: NHS; revisado el 17 de marzo de 2025.',
      url: 'https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/symptoms/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Intestinal obstruction and Ileus. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 27 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/000260.htm',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un consultorio. La sangre en heces, la fiebre, la pérdida de peso o el dolor nocturno requieren valoración». Las cuatro siguen, con fuente. La sangre en las heces pasó a urgencias [2]; las demás, a llamar hoy [2][3][4][6].',
    'Se agregaron señales de urgencia que faltaban: dolor repentino, abdomen duro, embarazo con dolor [2], vómito verde o como café molido [1], no evacuar ni expulsar gases con dolor, vómito o hinchazón [1][2][7] y los efectos de la loperamida en el corazón [5].',
    'Introducción del test. Decía: «El colon irritable no causa sangrado, fiebre ni pérdida de peso sin otra explicación». Dice que la sangre y la pérdida de peso no son parte del colon irritable [3]. La fiebre salió de esa frase porque la fuente no la nombra; sigue como señal en la lista.',
    'Test, punto 2. Decía: «Fiebre sin causa clara». Dice: fiebre con dolor de abdomen o con diarrea [2][4].',
    'Test, punto 3. Decía: «Pérdida de peso involuntaria». Dice lo mismo en palabras sencillas [3].',
    'Test, punto 4. Decía: «Anemia o fatiga marcada». Dice lo que la persona nota: palidez, falta de aire y palpitaciones [6], o un examen con anemia [3].',
    'Test, punto 5. Decía: «Síntomas que empezaron después de los 50 años». Dice: a los 50 años o después [3].',
    'Test, punto 6. Decía: «Despertar por dolor o diarrea nocturna». Dice: «Dolor que te despierta por la noche» [3]. La diarrea nocturna se quitó porque no aparece en estas fuentes.',
    'Nota del test. Decía: «Si marcaste alguno, coméntalo pronto con tu médico», también para las heces negras. Ahora la sangre y las heces negras son de urgencias, línea 123 [2], y las demás son para hoy.',
  ],
};
