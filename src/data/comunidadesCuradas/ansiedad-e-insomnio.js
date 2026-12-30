/** Señales de alarma con fuentes de /comunidades/ansiedad-e-insomnio. Evidencia: seo/calidad/evidencia/comunidad-ansiedad-e-insomnio.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'ansiedad-e-insomnio',
  alarma: {
    urgencias: [
      'Si ya te hiciste daño, o sientes que puedes hacerlo ya, llama al 123 o ve a urgencias [6]. Si piensas en quitarte la vida o en hacerte daño, llama ahora a la línea 106: es gratis, confidencial y atiende a toda hora [1]. No te quedes a solas: busca a alguien de confianza que te acompañe [6].',
      'Sientes el impulso de hacerle daño a alguien, o ves u oyes cosas que los demás no perciben [2].',
      'Llevas días casi sin dormir y no te hace falta: tienes mucha energía, los pensamientos van muy rápido, te irritas fácil o haces cosas arriesgadas que no harías normalmente [2].',
      'Sientes el pecho apretado o un dolor que pasa al brazo, el cuello o la mandíbula, o te cuesta mucho respirar. Llama aunque pienses que es ansiedad [5].',
      'Tomas lorazepam u otra benzodiacepina [3], o zolpidem [7], y respiras lento, tienes un sueño extremo o no respondes. También si dejaste o bajaste de golpe la benzodiacepina y tiemblas, convulsionas, o ves u oyes cosas que no están [3].',
      'Tomas un antidepresivo como la sertralina y tienes fiebre con sudor, confusión, músculos muy rígidos o corazón acelerado, convulsionas, o te sale un brote con hinchazón y dificultad para respirar [4].',
    ],
    hoy: [
      'Tomas zolpidem o eszopiclona y caminaste, cocinaste, condujiste o hiciste otra cosa mientras dormías, aunque no lo recuerdes: no tomes más dosis y llama hoy [7][8]. Con la zopiclona puede pasar igual, pero no se deja de golpe: llama antes de la siguiente dosis [9].',
      'Empezaste un antidepresivo o te subieron la dosis y te sientes peor: más ansiedad, mucha inquietud, irritabilidad o menos sueño. El riesgo de que aparezcan ideas de suicidio es mayor antes de los 24 años [4].',
      'Dejaste el antidepresivo de golpe y tienes mareo, náusea, hormigueo o cambios de ánimo. No lo suspendas sin hablar con quien te lo formuló [4].',
      'Estás tomando más benzodiacepina de la formulada, o se te va a acabar. Puede crear dependencia y no se deja de golpe [3].',
      'Sientes una desesperanza o un miedo que te supera, no puedes salir de la casa o no logras cuidarte [2].',
      'Tomas un antidepresivo y te salen moretones o sangrados sin explicación [4].',
    ],
  },
  noEs: 'No es un servicio de crisis: el chat no tiene a alguien de guardia y tu mensaje puede tardar en leerse. Si tu vida o la de otra persona está en peligro ahora, llama al 123. Si piensas en hacerte daño, llama a la línea 106.',
  herramienta: {
    nota: 'Si ya te hiciste daño, o sientes que puedes hacerlo ya, llama al 123 o ve a urgencias [6]. Si piensas en hacerte daño, no esperes a la cita: llama ahora a la línea 106, gratis y a toda hora [1].',
  },
  fuentes: [
    {
      texto: 'Ministerio de Salud y Protección Social de Colombia. Línea 106. Bogotá: Minsalud; consultado el 29 de diciembre de 2026.',
      url: 'https://minsalud.gov.co/salud/publica/salud-mental/Paginas/linea-106.aspx',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Bipolar disorder. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 11 de julio de 2026.',
      url: 'https://medlineplus.gov/ency/article/000926.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Lorazepam. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a682053.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Sertraline. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de octubre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a697048.html',
    },
    {
      texto: 'National Health Service (NHS). Heart attack. Londres: NHS; revisado el 31 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/heart-attack/',
    },
    {
      texto: 'National Health Service (NHS). Help for suicidal thoughts. Londres: NHS; revisado el 26 de abril de 2024.',
      url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Zolpidem. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2019.',
      url: 'https://medlineplus.gov/druginfo/meds/a693025.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Eszopiclone. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de febrero de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a605009.html',
    },
    {
      texto: 'National Health Service (NHS). Zopiclone. Londres: NHS; revisado el 22 de junio de 2026.',
      url: 'https://www.nhs.uk/medicines/zopiclone/',
    },
  ],
  cambios: [
    'La única señal de alarma eran los pensamientos de hacerse daño, en «Lo que no es» y en la nota de la herramienta: «No es un servicio de crisis. Si hay pensamientos de hacerse daño, hay que buscar ayuda inmediata (línea 106 en Colombia) o urgencias». Sigue de primera. Ahora separa cuándo es el 123 (ya hubo daño o puede pasar ya) [6] y cuándo la línea 106, que es gratis y a toda hora [1]. También pide no quedarse a solas [6].',
    'Se agregó caminar, cocinar o conducir dormido con zolpidem o eszopiclona, donde la fuente pide suspender y llamar [7][8], y con zopiclona, que no se deja de golpe [9].',
    'Se agregaron señales que faltaban: impulso de dañar a otra persona, ver u oír cosas que los demás no perciben, y días casi sin dormir con mucha energía [2].',
    'Se agregó el dolor en el pecho, para que no se atribuya a la ansiedad sin revisarlo [5].',
    'Se agregaron las señales de los medicamentos: respiración lenta con benzodiacepinas [3] o zolpidem [7], retirada brusca de benzodiacepinas [3], síndrome serotoninérgico, convulsiones y alergia con antidepresivos [4].',
    'Se agregó, para llamar el mismo día: empeorar al empezar o subir un antidepresivo, dejarlo de golpe y sangrados sin explicación [4], usar más benzodiacepina de la formulada [3] y no lograr cuidarse [2].',
    'Nota de la herramienta. Decía: «Si tienes pensamientos de quitarte la vida, busca ayuda inmediata: línea 106 en Colombia o urgencias». Dice primero cuándo llamar al 123 [6], que no espere a la cita y que la línea 106 es gratis y a toda hora [1].',
  ],
};
