/** Señales de alarma con fuentes de /comunidades/gota-y-acido-urico. Evidencia: seo/calidad/evidencia/comunidad-gota-y-acido-urico.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'gota-y-acido-urico',
  alarma: {
    urgencias: [
      'Una articulación duele y se hincha de repente, y además tienes fiebre, escalofríos o náusea, o no puedes comer. Parece gota, pero puede ser una infección dentro de la articulación [1], y esa no espera [5].',
      'Tomas alopurinol y tienes malestar como de gripa con un brote, ampollas o llagas. Es una reacción grave de la piel, rara pero de urgencias: no tomes más dosis [2].',
      'Tomas alopurinol y se te hincha la garganta o la lengua, te sale un brote que pica o te cuesta respirar: no tomes más dosis. También es de urgencias el cuello rígido con dolor de cabeza muy fuerte y confusión [2].',
      'Tomas febuxostat y la piel se ampolla o se pela, o se te hincha la cara, la boca o la garganta: ve a urgencias antes de la siguiente dosis [6].',
      'Tomaste más colchicina de la formulada. El exceso puede causar la muerte; puede empezar con dolor de estómago, vómito y diarrea [3].',
      'Vomitas sangre o algo parecido al café molido, o la materia fecal sale negra o con sangre. Los antiinflamatorios que se usan en la crisis, como el ibuprofeno, pueden hacer sangrar el estómago: no tomes más dosis [4].',
      'Tomas febuxostat [6] o un antiinflamatorio como el ibuprofeno [4] y tienes dolor en el pecho, falta de aire, debilidad en un lado del cuerpo o te cuesta hablar. Si es el antiinflamatorio, no tomes más dosis [4].',
      'Te duele mucho un costado, la espalda baja o la ingle y además tienes fiebre o escalofríos [7]. La gota puede venir con cálculos en los riñones [1], y un riñón tapado con infección es una emergencia [8].',
    ],
    hoy: [
      'Tomas alopurinol y te sale un brote en la piel, aunque parezca leve: no tomes más dosis y llama de una vez [2].',
      'Tomas febuxostat y te sale un brote sin ampollas ni hinchazón, la piel o los ojos se ponen amarillos, o la orina sale oscura: llama de inmediato, antes de la siguiente dosis [6].',
      'Tomas colchicina y tienes dolor o debilidad en los músculos, hormigueo en los dedos, moretones o sangrados raros, o fiebre con dolor de garganta: no tomes más dosis y llama de inmediato [3].',
      'Tomas ibuprofeno y se te hinchan los pies o las piernas, subes de peso sin explicación, orinas con sangre o te duele al orinar: no tomes más dosis y llama [4]. Si tomas otro antiinflamatorio, llama también.',
      'Es tu primer ataque, el dolor sigue subiendo o tu tratamiento de siempre no está sirviendo [1].',
    ],
  },
  noEs: 'No es un consultorio: por chat no se puede distinguir un ataque de gota de una infección ni decidir qué medicamento te sirve. Una foto de la articulación tampoco alcanza.',
  herramienta: {
    intro: 'Marca lo que aplique. Un ataque sin tratar suele durar de una a dos semanas; empezar pronto lo que ya te formularon ayuda [1].',
    items: [
      'Dolor fuerte y repentino en una articulación, casi siempre el dedo gordo del pie [1].',
      'Calor y enrojecimiento en la zona. En piel oscura el color se nota menos [1].',
      'Hinchazón que impide mover la articulación.',
      'Fiebre o escalofríos: puede ser una infección, ve a urgencias [1].',
      'Ataques cada vez más seguidos: pregunta por el tratamiento para prevenirlos [1].',
      'Tomas diuréticos o tienes enfermedad renal: las dos cosas aumentan la probabilidad de gota [1].',
    ],
    nota: 'La fiebre con una articulación inflamada no espera: ve a urgencias [1]. No empieces alopurinol por tu cuenta durante el ataque: se suele iniciar al menos 2 a 4 semanas después de que pase el ataque, y quien te trata decide si conviene antes [5]. Si ya lo tomas y no tienes un brote en la piel, consulta antes de suspenderlo.',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Gout. Londres: NHS; revisado el 24 de agosto de 2023.',
      url: 'https://www.nhs.uk/conditions/gout/',
    },
    {
      texto: 'National Health Service (NHS). Side effects of allopurinol. Londres: NHS; revisado el 28 de septiembre de 2026.',
      url: 'https://www.nhs.uk/medicines/allopurinol/side-effects-of-allopurinol/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Colchicine. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a682711.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Ibuprofen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de septiembre de 2023.',
      url: 'https://medlineplus.gov/druginfo/meds/a682159.html',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Gout: diagnosis and management. NICE guideline NG219. Londres: NICE; 2022.',
      url: 'https://www.nice.org.uk/guidance/ng219/chapter/recommendations',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Febuxostat. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 1 de mayo de 2019.',
      url: 'https://medlineplus.gov/druginfo/meds/a609020.html',
    },
    {
      texto: 'National Health Service (NHS). Kidney stones. Londres: NHS; revisado el 17 de septiembre de 2026.',
      url: 'https://www.nhs.uk/conditions/kidney-stones/',
    },
    {
      texto: 'European Association of Urology (EAU). EAU Guidelines on Urolithiasis. Arnhem: EAU Guidelines Office; 2026.',
      url: 'https://uroweb.org/guidelines/urolithiasis/chapter/guidelines',
    },
  ],
  cambios: [
    'Las señales de alarma estaban en «Lo que no es» y en el test. La primera decía: «No es un consultorio. La fiebre con una articulación inflamada puede ser una infección y requiere valoración urgente». Sigue, ahora como primera señal de una lista y con fuente [1][5].',
    'Se agregaron las señales de los medicamentos para la gota, que no estaban: reacción grave de la piel, alergia y meningitis con alopurinol [2], exceso de colchicina [3], sangrado, infarto y ataque cerebral con antiinflamatorios [4], y con febuxostat, las mismas señales del corazón y el cerebro y la reacción grave de la piel o la hinchazón de la cara [6].',
    'Se agregó el dolor de costado con fiebre, porque la gota puede venir con cálculos en los riñones [1][7][8].',
    'Donde la fuente dice suspender el medicamento, la frase dice «no tomes más dosis» [2][3][4].',
    'Se agregó, para llamar el mismo día: cualquier brote con alopurinol [2] o febuxostat [6], dolor muscular, hormigueo o sangrados con colchicina [3], señales del riñón con antiinflamatorios [4] y ataque nuevo o que no cede [1].',
    'Introducción del test. Decía: «El manejo temprano cambia la duración del ataque». Dice cuánto dura un ataque sin tratar y que ayuda empezar pronto lo ya formulado, que es lo que dice la fuente [1].',
    'Test, puntos 1 y 2. Decían: «Dolor intenso en una articulación, sobre todo el dedo gordo» y «Enrojecimiento y calor en la zona». Aclara que es el dedo gordo del pie y que en piel oscura el color se nota menos [1].',
    'Test, punto 4. Decía solo «Fiebre o escalofríos», al mismo nivel que los demás. Ahora dice que es de urgencias [1].',
    'Test, puntos 5 y 6. Decían: «Ataques que repiten cada vez más seguido» y «Tomas diuréticos o tienes enfermedad renal». Agregan qué hacer con ese dato y por qué importa [1]. El punto 3 no cambia.',
    'Nota del test. Decía: «La fiebre con una articulación muy inflamada puede ser una infección: requiere valoración urgente. No empieces alopurinol por tu cuenta durante el ataque». Era correcto. Agrega cuándo se suele iniciar [5] y que quien ya lo toma consulte antes de suspenderlo.',
  ],
};
