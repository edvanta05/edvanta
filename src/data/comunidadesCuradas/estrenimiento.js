/** Señales de alarma con fuentes de /comunidades/estrenimiento. Evidencia: seo/calidad/evidencia/comunidad-estrenimiento.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'estrenimiento',
  alarma: {
    urgencias: [
      'No evacúas ni expulsas gases, y además te duele el abdomen [6], vomitas [2] o se te hincha el abdomen [7].',
      'Dolor de abdomen repentino y agudo, o el abdomen duro y que duele al tocarlo [2].',
      'El vómito tiene sangre [2], se ve verde o parece café molido [6], o hay sangre en las heces, sobre todo si es roja brillante, color vino o negra como alquitrán [2]. Si sangras por el recto y tomas bisacodilo, no tomes más dosis [5].',
      'Tienes dolor de espalda y pierdes la sensibilidad en los genitales o el ano, te cuesta orinar, se te sale la orina o la materia fecal, o se te debilitan o duermen las dos piernas [3].',
      'Tienes dolor de abdomen y estás o podrías estar embarazada, recibes tratamiento para un cáncer o te golpeaste el abdomen hace poco [2].',
    ],
    hoy: [
      'Tienes estreñimiento y además alguna de estas señales: vómito, gases que no salen, dolor de abdomen que no se quita, fiebre o dolor en la parte baja de la espalda [1]. También si el abdomen sigue hinchado después de dos días [2].',
      'Estás estreñido y bajas de peso sin buscarlo, o alguien de tu familia tuvo cáncer de colon o de recto [1].',
      'Tu ritmo intestinal cambió, o las heces salen delgadas. Hay que revisarlo porque puede ser señal de cáncer de colon [4].',
      'Tomaste bisacodilo y no evacuaste: no tomes más y llama. Llama también si llevas más de una semana usándolo sin hablarlo con tu médico [5].',
      'Un bebé lleva tres días sin evacuar y vomita o está irritable, salvo que solo tome leche materna: llama de inmediato [8].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede saber por qué dejaste de evacuar ni decirte qué laxante usar. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    items: [
      'Sangre en las heces o sangrado por el recto [1].',
      'Dolor de abdomen que no se quita, vómito o imposibilidad de expulsar gases [1].',
      'Pérdida de peso sin buscarla [1].',
      'Un cambio en tu forma de evacuar, como un estreñimiento que antes no tenías [4].',
      'Heces delgadas [4].',
      'Más de una semana con un laxante estimulante, como el bisacodilo, sin hablarlo con tu médico [5].',
    ],
    nota: 'La sangre en las heces y el dolor fuerte y repentino son de urgencias: línea 123 [2]. También no evacuar ni expulsar gases, si además hay dolor [6], vómito [2] o hinchazón del abdomen [7]. Si marcaste otra, como pérdida de peso, heces delgadas o un cambio en tu forma de evacuar, llama hoy [1][4]. Usar bisacodilo seguido puede hacer que el intestino dependa de los laxantes [5].',
  },
  fuentes: [
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Symptoms & Causes of Constipation. Bethesda: NIH; 2018.',
      url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/symptoms-causes',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Abdominal pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 13 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/article/003120.htm',
    },
    {
      texto: 'National Health Service (NHS). Back pain. Londres: NHS; revisado el 5 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/back-pain/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Colorectal cancer. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 1 de abril de 2025.',
      url: 'https://medlineplus.gov/ency/article/000262.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Bisacodyl. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a601027.html',
    },
    {
      texto: 'National Health Service (NHS). Stomach ache. Londres: NHS; revisado el 20 de octubre de 2026.',
      url: 'https://www.nhs.uk/conditions/stomach-ache/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Intestinal obstruction and Ileus. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 27 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/000260.htm',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Constipation in infants and children. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 31 de julio de 2024.',
      url: 'https://medlineplus.gov/ency/article/003125.htm',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un consultorio. La sangre en heces, el dolor intenso, los vómitos o la pérdida de peso requieren valoración». La sangre y el dolor repentino pasan a urgencias [2]; el vómito también, si además no salen heces ni gases [2], tiene sangre [2] o se ve verde [6]. El vómito con estreñimiento, sin lo demás, y la pérdida de peso son para llamar hoy [1].',
    'Se agregaron señales de urgencia que faltaban: no evacuar ni expulsar gases con dolor, vómito o hinchazón [2][6][7], abdomen duro [2] y pérdida de sensibilidad o de fuerza con dolor de espalda [3].',
    'Test, punto 1. Decía: «Sangre en las heces». Agrega el sangrado por el recto [1].',
    'Test, punto 2. Decía: «Dolor abdominal intenso o vómitos». Dice: dolor que no se quita, vómito o imposibilidad de expulsar gases [1].',
    'Test, punto 3. Decía: «Pérdida de peso sin explicación». Dice lo mismo en palabras sencillas [1].',
    'Test, punto 4. Decía: «Estreñimiento nuevo después de los 50 años». Se quitó la edad: la fuente pide consultar todo cambio del ritmo intestinal, sin límite de edad [4]. Con la frase anterior, alguien más joven podía creer que no le aplicaba.',
    'Test, punto 5. Decía: «Heces muy delgadas de forma persistente». Dice: «Heces delgadas» [4].',
    'Test, punto 6. Decía: «Necesidad de laxantes durante semanas sin control». Dice: más de una semana con un laxante estimulante, como el bisacodilo, sin hablarlo con el médico [5].',
    'Nota del test. Decía: «No uses laxantes estimulantes todos los días sin revisión. La fibra y el agua solo ayudan si se aumentan de forma gradual». La segunda frase se quitó: ninguna de estas fuentes dice que «solo» ayuden así. La primera ahora explica por qué [5]. Se agregó qué señales son de urgencias [2][6][7] y que las demás son para llamar hoy [1][4].',
    'Se agregó la señal de los bebés: tres días sin evacuar con vómito o irritabilidad [8].',
  ],
};
