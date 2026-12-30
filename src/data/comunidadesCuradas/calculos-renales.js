/** Señales de alarma con fuentes de /comunidades/calculos-renales. Evidencia: seo/calidad/evidencia/comunidad-calculos-renales.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'calculos-renales',
  alarma: {
    urgencias: [
      'Tienes dolor de cálculo y además fiebre, escalofríos o frío intenso [4]. Una infección con el riñón tapado es una emergencia [1].',
      'No orinas nada [1], o quieres orinar y sale muy poco [2].',
      'El dolor es muy fuerte [4], no cede con el medicamento que te indicaron [1] o viene con vómito, sobre todo si no logras retener líquidos [2].',
      'Después de tomar tamsulosina se te hincha la cara o la garganta, te cuesta respirar o tienes una erección dolorosa que dura horas [6].',
      'Tienes dolor de cálculo y un solo riñón, o estás embarazada [1].',
      'Un dolor repentino y muy fuerte en el abdomen o la espalda, con palidez, desmayo o dificultad para respirar, puede ser otra cosa: la rotura de la aorta, la arteria principal que lleva la sangre del corazón al abdomen [5].',
    ],
    hoy: [
      'La orina sale rosada, roja o marrón, turbia o con mal olor [2].',
      'Te arde al orinar [3] o tienes ganas de orinar todo el tiempo [2].',
      'Tienes un dolor agudo en la espalda, el costado, la parte baja del abdomen o la ingle, aunque vaya y venga [2].',
      'Te dijeron que un cálculo tapaba el paso de la orina y el dolor se quitó, pero nadie confirmó que salió. Estar sin dolor no lo confirma [3].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni un consultorio: en el grupo nadie puede saber si un cálculo está tapando el riñón. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    items: [
      'Fiebre o escalofríos con dolor de costado [4].',
      'Vómito con el dolor, sobre todo si no te deja beber [2].',
      'No orinas nada [1], o sale muy poca orina [2].',
      'Dolor que no cede con el tratamiento indicado [1].',
      'Embarazo con dolor de cálculo [1].',
      'Un solo riñón o insuficiencia renal [1].',
    ],
    nota: 'Si marcaste alguno de los cuatro primeros, ve a urgencias o llama a la línea 123. Con los dos últimos, ve también si tienes dolor. Cuando hay infección y el riñón está tapado, muchas veces hay que drenarlo con urgencia y empezar antibióticos de inmediato [1].',
  },
  fuentes: [
    {
      texto: 'European Association of Urology (EAU). EAU Guidelines on Urolithiasis. Arnhem: EAU Guidelines Office; 2026.',
      url: 'https://uroweb.org/guidelines/urolithiasis/chapter/guidelines',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Symptoms & Causes of Kidney Stones. Bethesda: NIH; 2017.',
      url: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Kidney stones. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 12 de enero de 2026.',
      url: 'https://medlineplus.gov/ency/article/000458.htm',
    },
    {
      texto: 'National Health Service (NHS). Kidney stones. Londres: NHS; revisado el 17 de septiembre de 2026.',
      url: 'https://www.nhs.uk/conditions/kidney-stones/',
    },
    {
      texto: 'National Health Service (NHS). Abdominal aortic aneurysm. Londres: NHS; revisado el 14 de junio de 2023.',
      url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Tamsulosin. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de diciembre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a698012.html',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un servicio de urgencias. La fiebre con dolor de costado, la ausencia de orina o el vómito persistente requieren atención inmediata». Las tres siguen, ahora en la lista y con fuente. El vómito ya no tiene que ser persistente [1][2][4].',
    'Se agregaron señales de urgencia que faltaban: dolor muy fuerte o que no cede [4][1], un solo riñón o embarazo [1], la rotura de la aorta, otra causa de dolor repentino y fuerte en el abdomen o la espalda [5], y las reacciones graves a la tamsulosina [6].',
    'Test, punto 2. Decía: «Vómito que impide beber o tomar analgésicos». Dice: vómito con el dolor, sobre todo si no te deja beber [2].',
    'Test, punto 3. Decía: «Ausencia de orina». Agrega orinar muy poco [2].',
    'Test, punto 5. Decía: «Embarazo con cólico renal». Dice «dolor de cálculo», en palabras sencillas [1].',
    'Test, punto 6. Decía: «Un solo riñón o enfermedad renal conocida». Dice «insuficiencia renal», que es lo que nombra la guía [1].',
    'Nota del test. Decía: «Si marcaste uno o más, busca urgencias. La fiebre con obstrucción requiere antibióticos y drenaje urgente». Agrega la línea 123 y separa los dos últimos puntos: tener un solo riñón o estar en embarazo es de urgencias si hay dolor de cálculo, no por sí solo. El drenaje pasa de «requiere» a «muchas veces», como dice la guía [1].',
  ],
};
