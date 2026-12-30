/** Señales de alarma con fuentes de /comunidades/salud-mental. Evidencia: seo/calidad/evidencia/comunidad-salud-mental.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'salud-mental',
  alarma: {
    urgencias: [
      'Si ya te hiciste daño, o sientes que puedes hacerlo ya, llama al 123 o ve a urgencias [1]. Si piensas en quitarte la vida o en hacerte daño, llama ahora a la línea 106: es gratis, confidencial y atiende a toda hora [10]. No te quedes a solas: busca a alguien de confianza que te acompañe [1]. Si fue otra persona quien lo intentó, llama al 123 y no la dejes sola, ni siquiera después de pedir ayuda [2].',
      'Sientes el impulso de hacerle daño a otra persona, o ves u oyes cosas que los demás no perciben. También si llevas días casi sin dormir, con mucha energía, pensamientos muy rápidos y conductas arriesgadas [2].',
      'Tuviste un bebé hace días o semanas y hay confusión, ideas o miedos sin base, ves u oyes cosas que no están, o tienes una energía y una velocidad que no son normales en ti. Puede ser una psicosis posparto y se trata como emergencia. Quien la vive puede no darse cuenta: si eres su familia, pide ayuda tú [8].',
      'Tomas un antidepresivo como la sertralina [3] o un antipsicótico como la clozapina [5] y tienes fiebre con sudor, confusión, músculos rígidos o corazón muy rápido, o convulsionas. Si es clozapina, ve también si tienes solo fiebre, dolor de garganta, dolor en el pecho o te falta el aire [5].',
      'Tomas litio y el temblor empeora o pasa a otras partes del cuerpo, tienes vómito o diarrea, debilidad en los músculos, habla enredada, visión borrosa o confusión, caminas con torpeza, o convulsionas. Puede ser un exceso de litio: ve a urgencias y no tomes la siguiente dosis hasta que un médico te diga cómo seguir. Sin estas señales, no lo dejes por tu cuenta [7].',
      'Tomas lamotrigina, carbamazepina o valproato y te salen llagas en la boca o los ojos, o un brote que se extiende, pica o duele, se ampolla o se pela. Puede ser una reacción grave: ve a urgencias antes de la siguiente dosis. Con cualquier medicamento, también es de urgencias que se te cierre la garganta o te cueste respirar [9].',
      'Tomas valproato y la piel o los ojos se ponen amarillos, la orina sale oscura, tienes vómito o te duele fuerte el abdomen. Puede ser un daño del hígado o del páncreas: ve a urgencias antes de la siguiente dosis [6].',
      'Tomas una benzodiacepina, como el lorazepam, y respiras lento, tienes un sueño extremo o no respondes. También si la dejaste de golpe y tiemblas, convulsionas o pierdes contacto con la realidad [4].',
    ],
    hoy: [
      'Estás en los primeros meses con un antidepresivo o te cambiaron la dosis, y notas más tristeza, ansiedad, agitación o impulsividad. El riesgo de que aparezcan ideas de suicidio es mayor antes de los 24 años [3].',
      'La desesperanza o el miedo te superan, no puedes salir de la casa o no logras cuidarte [2].',
      'Tomas lamotrigina, carbamazepina o valproato y te sale cualquier otro brote, aunque parezca leve: llama antes de la siguiente dosis [6][9]. No los dejes de golpe por tu cuenta: con el valproato, eso puede causar una convulsión grave [6].',
      'Tomas valproato y estás en embarazo, o crees que puedes estarlo: llama de inmediato, porque puede dañar al bebé, y no lo dejes por tu cuenta [6].',
      'Dejaste el antidepresivo de golpe y tienes mareo, náusea, hormigueo o irritabilidad. No lo suspendas sin hablar con quien te lo formuló [3].',
      'Tomas un antipsicótico, como la clozapina [5] o la quetiapina [11], y haces movimientos que no puedes controlar en la cara o el cuerpo. También si tomas quetiapina y tienes fiebre con dolor de garganta [11]. No lo dejes sin hablarlo [5].',
      'Tomas más benzodiacepina de la formulada, o se te va a acabar. Puede crear dependencia y se baja poco a poco, con quien te trata [4].',
    ],
  },
  noEs: 'No es un servicio de crisis: en el grupo te acompañan personas que han pasado por algo parecido, no un equipo de guardia. Si hay peligro ahora, llama al 123. Si piensas en hacerte daño, llama a la línea 106. Escribe en el chat después.',
  herramienta: {
    nota: 'Si ya te hiciste daño, o sientes que puedes hacerlo ya, llama al 123 o ve a urgencias [1]. Si piensas en hacerte daño o en quitarte la vida, eso va antes que la cita: llama ahora a la línea 106, gratis y a toda hora [10].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Help for suicidal thoughts. Londres: NHS; revisado el 26 de abril de 2024.',
      url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Bipolar disorder. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 11 de julio de 2026.',
      url: 'https://medlineplus.gov/ency/article/000926.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Sertraline. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de octubre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a697048.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Lorazepam. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a682053.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Clozapine. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a691001.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Valproic Acid. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de abril de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a682412.html',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios (AEMPS). Ficha técnica del carbonato de litio, registro 48.932. Madrid: AEMPS; revisión de julio de 2024.',
      url: 'https://cima.aemps.es/cima/dochtml/ft/48932/FT_48932.html',
    },
    {
      texto: 'National Health Service (NHS). Postpartum psychosis. Londres: NHS; revisado el 18 de octubre de 2023.',
      url: 'https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/',
    },
    {
      texto: 'National Health Service (NHS). Stevens-Johnson syndrome. Londres: NHS; revisado el 4 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/stevens-johnson-syndrome/',
    },
    {
      texto: 'Ministerio de Salud y Protección Social de Colombia. Línea 106. Bogotá: Minsalud; consultado el 29 de diciembre de 2026.',
      url: 'https://minsalud.gov.co/salud/publica/salud-mental/Paginas/linea-106.aspx',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Quetiapine. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de noviembre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a698019.html',
    },
  ],
  cambios: [
    'La única señal de alarma eran los pensamientos de hacerse daño, en «Lo que no es» y en la nota de la herramienta: «No es un servicio de crisis. Si hay pensamientos de hacerse daño, hay que buscar ayuda inmediata: línea 106 en Colombia o urgencias». Sigue de primera. Ahora separa cuándo es el 123 (ya hubo daño o puede pasar ya) y cuándo la línea 106, que es gratis, confidencial y a toda hora [10]. También pide no quedarse a solas [1].',
    'Se agregó qué hacer si otra persona intentó quitarse la vida: llamar al 123 y no dejarla sola [2].',
    'Se agregaron señales que faltaban: impulso de dañar a otra persona, ver u oír cosas que los demás no perciben, y días casi sin dormir con mucha energía [2].',
    'Se agregaron las señales de los medicamentos: fiebre con rigidez y confusión con antidepresivos [3] y antipsicóticos [5], fiebre, dolor de garganta o dolor en el pecho con clozapina [5], daño del hígado o del páncreas con valproato [6], y respiración lenta o retirada brusca de benzodiacepinas [4].',
    'Se agregaron la psicosis posparto [8], el exceso de litio [7] y el brote grave o las llagas con lamotrigina o carbamazepina [9].',
    'Se agregó, para llamar el mismo día: empeorar al empezar o cambiar un antidepresivo y dejarlo de golpe [3], no lograr cuidarse [2], cualquier otro brote con antiepilépticos y no dejarlos de golpe [6][9], movimientos involuntarios con antipsicóticos [5][11], fiebre con dolor de garganta con quetiapina [11] y usar más benzodiacepina de la formulada [4].',
    'Nota de la herramienta. Decía: «Si tienes pensamientos de quitarte la vida, busca ayuda inmediata: línea 106 en Colombia o urgencias». Dice primero cuándo llamar al 123 [1], que la línea 106 va antes que la cita y que es gratis y a toda hora [10].',
  ],
};
