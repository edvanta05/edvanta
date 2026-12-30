/** Señales de alarma con fuentes de /comunidades/infeccion-urinaria. Evidencia: seo/calidad/evidencia/comunidad-infeccion-urinaria.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'infeccion-urinaria',
  alarma: {
    urgencias: [
      'Hay confusión, mucho sueño o dificultad para hablar, en ti o en tu hijo [1], o un bebé menor de 3 meses tiene fiebre de 38 °C o más [3].',
      'Tienes fiebre, escalofríos o dolor en la espalda o el costado, con o sin náuseas o vómito: la infección puede haber llegado al riñón [2]. Respirar rápido, el corazón acelerado, la falta de aire o un dolor muy fuerte pueden ser sepsis, una complicación que pone en riesgo la vida [2].',
      'Después de tomar nitrofurantoína te sale un brote, se te hincha la cara o la garganta, te cuesta respirar, te duele el pecho o tienes una tos que no se quita. También si sientes hormigueo en las manos o los pies o debilidad muscular, o la piel o los ojos se ponen amarillos [6].',
      'Después de tomar trimetoprim-sulfametoxazol te sale un brote, la piel se ampolla o se pela, te cuesta respirar, te desmayas o la piel y los ojos se ponen amarillos [7].',
      'Tienes fiebre o dolor de costado y además estás embarazada, tienes un solo riñón u otro problema en las vías urinarias, diabetes o defensas bajas, o no logras tomar líquidos ni medicinas [4].',
      'Después de tomar ciprofloxacino se te hincha la cara o la garganta, te cuesta respirar, la piel se ampolla, te desmayas o sientes un dolor repentino en el pecho, el abdomen o la espalda: no tomes más dosis y pide ayuda ya [5].',
    ],
    hoy: [
      'Tienes síntomas de infección urinaria y estás embarazada, eres hombre, tienes 65 años o más, diabetes, defensas bajas o una sonda [1]. También si los tiene un niño de 15 años o menos [1].',
      'Tienes síntomas de infección urinaria y vomitas [2].',
      'Hay sangre en la orina, o te duele la parte baja del abdomen [1].',
      'Los síntomas empeoran rápido o no mejoran en las primeras 48 horas de tratamiento, o la infección se repite: dos veces en 6 meses o tres en un año [1].',
      'Tomas ciprofloxacino, o lo tomaste en los últimos meses, y te duele o se te hincha un tendón, como el de atrás del tobillo, o sientes hormigueo, adormecimiento o debilidad en brazos o piernas: no tomes más dosis y llama de inmediato [5]. Si oíste un chasquido en el tendón o no puedes apoyarte, es de urgencias [5].',
      'Tienes diarrea intensa, líquida o con sangre, mientras tomas ciprofloxacino [5], nitrofurantoína [6] o trimetoprim-sulfametoxazol [7], o hasta dos meses después: llama de inmediato, y si tiene sangre, ve a urgencias. Si es ciprofloxacino, no tomes más dosis [5].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede saber si la infección llegó al riñón ni qué antibiótico necesitas. Si aparece una de las señales de la lista, no esperes una respuesta por chat.',
  herramienta: {
    intro: 'Marca lo que sientas. Cuando la infección llega al riñón puede dar fiebre, escalofríos y dolor en la espalda o el costado [2].',
    items: [
      'Fiebre o escalofríos [2].',
      'Dolor en la espalda o el costado [2].',
      'Náuseas o vómito, con fiebre o dolor de costado [2].',
      'Confusión, mucho sueño o dificultad para hablar [1].',
      'Embarazo, diabetes, defensas bajas, una sonda [1] o un problema en los riñones o las vías urinarias [4].',
      'Síntomas en un hombre, en alguien de 65 años o más, o en un niño de 15 años o menos [1].',
    ],
    nota: 'Con cualquiera de los cuatro primeros, ve a urgencias o llama a la línea 123 [1][2]. Con los dos últimos, consulta hoy [1]. No guardes ni reutilices antibióticos de una infección anterior [3].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Urinary tract infections (UTIs). Londres: NHS; revisado el 11 de julio de 2025.',
      url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Symptoms & Causes of Kidney Infection (Pyelonephritis). Bethesda: NIH; 2024.',
      url: 'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis/symptoms-causes',
    },
    {
      texto: 'Centers for Disease Control and Prevention (CDC). Urinary Tract Infection. Atlanta: CDC; revisado el 22 de septiembre de 2026.',
      url: 'https://www.cdc.gov/uti/about/index.html',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Pyelonephritis (acute): antimicrobial prescribing. NICE guideline NG111. Londres: NICE; 2018.',
      url: 'https://www.nice.org.uk/guidance/ng111/chapter/Recommendations',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Ciprofloxacin. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de agosto de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a688016.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Nitrofurantoin. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de enero de 2022.',
      url: 'https://medlineplus.gov/druginfo/meds/a682291.html',
    },
    {
      texto: 'MedlinePlus, Información de medicamentos. Co-trimoxazole. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a684026.html',
    },
  ],
  cambios: [
    'La página no tenía lista de señales de alarma. Solo decía, en «Lo que no es»: «No es un consultorio. La fiebre, el dolor en el costado, los vómitos o los síntomas en el embarazo requieren valoración». La fiebre y el dolor de costado, con o sin vómito, pasan a urgencias [2]. Los síntomas en el embarazo son para llamar hoy [1] y, si hay fiebre o dolor de costado, de urgencias [4].',
    'Se agregaron señales de urgencia que faltaban: confusión y mucho sueño [1], respiración o corazón acelerados [2], fiebre en un bebé menor de 3 meses [3], un solo riñón o no poder tomar líquidos [4] y las reacciones graves al ciprofloxacino, con la indicación de no tomar más dosis [5]. También las de la nitrofurantoína [6] y el trimetoprim-sulfametoxazol [7].',
    'Introducción del test. Decía: «La cistitis simple no suele dar fiebre alta ni dolor en el costado». Dice lo mismo desde la señal: cuando la infección llega al riñón puede dar fiebre, escalofríos y dolor en la espalda o el costado [2].',
    'Test, punto 3. Decía: «Vómitos o náuseas intensas». Dice: «Náuseas o vómito, con fiebre o dolor de costado». No hace falta que sean intensas [2]. Que vengan con fiebre o dolor de costado es un criterio de prudencia, anotado en las discrepancias.',
    'Test, punto 4. Decía: «Confusión o somnolencia». Agrega la dificultad para hablar [1].',
    'Test, punto 5. Decía: «Embarazo o inmunosupresión». Agrega la diabetes, la sonda [1] y los problemas de los riñones o las vías urinarias [4].',
    'Test, punto 6. Decía: «Síntomas en un hombre o en un niño pequeño». Dice: un hombre, alguien de 65 años o más o un niño de 15 años o menos [1].',
    'Nota del test. Decía: «Estos casos necesitan valoración», igual para la confusión que para el embarazo. Ahora separa lo que es de urgencias de lo que se consulta hoy [1][2]. La frase sobre reutilizar antibióticos sigue, con fuente [3].',
  ],
};
