/** Señales de alarma con fuentes de /comunidades/gastritis-y-reflujo. Evidencia: seo/calidad/evidencia/comunidad-gastritis-y-reflujo.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'gastritis-y-reflujo',
  alarma: {
    urgencias: [
      'Vomitas sangre roja o algo parecido al café molido [1].',
      'Las heces salen negras, pegajosas y con muy mal olor [1], o tienen sangre o color vino [3].',
      'Dolor muy fuerte y repentino en el abdomen o el pecho [1], o el abdomen duro y que duele al tocarlo [3]. También si te desmayas, sudas demasiado o estás confundido [3].',
      'Presión, apretón o peso en el pecho, con o sin ardor [2][7]: a veces lo que parece acidez es un infarto [2]. Más aún si el dolor pasa a los brazos, el cuello, los hombros o la mandíbula, o hay sudor, mareo, náuseas o falta de aire [4][7].',
      'Tomas ibuprofeno y te duele el pecho, te falta el aire, se te debilita un lado del cuerpo o se te enreda el habla [5].',
      'Después de tomar omeprazol [4] o amoxicilina [6] se te hincha la cara, la lengua o la garganta, te cuesta respirar o la piel se ampolla o se pela. Si fue la amoxicilina, no tomes más dosis [6]. Con omeprazol, también si el corazón late irregular o hay convulsiones [4].',
    ],
    hoy: [
      'Te duele o te cuesta tragar [1], o sientes que la comida se queda atascada al bajar [2].',
      'Bajaste de peso sin buscarlo, perdiste el apetito o te llenas con muy poca comida. También si vomitas una y otra vez o sientes un bulto en el abdomen [1].',
      'Tienes diarrea intensa, líquida o con sangre, mientras tomas amoxicilina o hasta dos meses después: no tomes más dosis y llama de inmediato [6]. Si tiene sangre, ve a urgencias [3].',
      'Tomas ibuprofeno y te duele el estómago o tienes acidez: no tomes más dosis y llama. Si usas otro antiinflamatorio parecido, llama también [5]. La aspirina formulada para el corazón no la dejes sin hablarlo antes con tu médico [8].',
      'Tomas omeprazol y tienes diarrea líquida intensa, dolor de estómago o fiebre que no se quita [4].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede saber si un ardor viene del estómago o del corazón. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    preguntas: [
      {
        q: 'La leche trata la causa de la gastritis.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'No. El tratamiento depende de la causa: pueden hacer falta antibióticos, medicamentos para controlar el ácido o revisar con tu médico los antiinflamatorios que tomas [1].',
      },
      {
        q: 'Helicobacter pylori se trata con antibióticos.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí. El médico formula antibióticos junto con un medicamento que baja el ácido [3]. Pregúntale si necesitas una prueba de control al terminar.',
      },
      {
        q: 'Los antiinflamatorios pueden producir gastritis o úlceras.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explica: 'Sí. El uso frecuente de aspirina, ibuprofeno, naproxeno u otros AINE aumenta el riesgo de úlcera [3]. El ibuprofeno puede causar sangrado sin avisar, y el riesgo es mayor en personas mayores o que lo toman por mucho tiempo. Cuéntale a tu médico si usas anticoagulantes [5].',
      },
      {
        q: 'Toda persona con ardor necesita endoscopia de inmediato.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explica: 'No siempre: en la mayoría de los casos la acidez se reconoce por los síntomas [2]. Sí puede hacer falta con anemia, dificultad para tragar, vómito con sangre, heces negras o pérdida de peso [3]. Si hay sangre o heces negras, no esperes la cita: ve a urgencias.',
      },
    ],
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Gastritis. Londres: NHS; revisado el 5 de agosto de 2026.',
      url: 'https://www.nhs.uk/conditions/gastritis/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Heartburn. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 24 de enero de 2025.',
      url: 'https://medlineplus.gov/ency/article/003114.htm',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Peptic ulcer. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 21 de abril de 2025.',
      url: 'https://medlineplus.gov/ency/article/000206.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Omeprazole. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de diciembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a693050.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Ibuprofen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de septiembre de 2023.',
      url: 'https://medlineplus.gov/druginfo/meds/a682159.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Amoxicillin. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a685001.html',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Chest pain. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 28 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/003079.htm',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Aspirin and heart disease. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 5 de agosto de 2024.',
      url: 'https://medlineplus.gov/ency/patientinstructions/000092.htm',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un consultorio. El vómito con sangre, las heces negras, la dificultad para tragar o la pérdida de peso requieren valoración urgente». El vómito con sangre y las heces negras pasan a urgencias; la dificultad para tragar y la pérdida de peso, a llamar hoy [1].',
    'Se agregaron señales de urgencia que faltaban. La principal: el infarto que se confunde con acidez, con o sin ardor [2][4][7]. También el dolor repentino y fuerte, el abdomen duro, el desmayo [1][3] y la reacción alérgica al omeprazol [4] o a la amoxicilina, uno de los antibióticos contra Helicobacter pylori [6], y las señales de infarto o de ataque cerebral con ibuprofeno [5]. Se advierte que la aspirina formulada para el corazón no se deja sin hablarlo antes [8].',
    'Quiz, pregunta 1. Decía: «La leche cura la gastritis» (falso), y explicaba que «puede calmar por un momento, pero no cura ni elimina la causa. En algunas personas empeora la distensión o el reflujo». No se encontró fuente para esos efectos de la leche y se quitaron. La frase del quiz ahora es «La leche trata la causa de la gastritis» (falso) y explica que el tratamiento depende de la causa [1].',
    'Quiz, pregunta 2. Decía: «Sí, con un esquema indicado por el médico y confirmación de erradicación cuando corresponde». Dice que los antibióticos van junto con un medicamento que baja el ácido [3] y sugiere preguntar por la prueba de control.',
    'Quiz, pregunta 3. Decía: «Sí, sobre todo los AINE como ibuprofeno, naproxeno y diclofenaco, y más aún en personas mayores o con anticoagulantes». Ahora nombra aspirina, ibuprofeno y naproxeno, los que cita la fuente [3], y agrega que pueden sangrar sin avisar [5].',
    'Quiz, pregunta 4. Decía: «No siempre. Hay señales de alarma que sí la indican: sangrado, anemia, dificultad para tragar, pérdida de peso o vómitos persistentes». Se mantiene, sin los vómitos persistentes, que no están en la lista de la fuente [3] y pasaron a «llama hoy» [1]. Agrega que el sangrado es de urgencias.',
  ],
};
