/** Señales de alarma con fuentes de /comunidades/artrosis-y-dolor-cronico. Evidencia: seo/calidad/evidencia/comunidad-artrosis-y-dolor-cronico.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'artrosis-y-dolor-cronico',
  alarma: {
    urgencias: [
      'Con dolor de espalda, se te duermen o pierden fuerza las dos piernas, no sientes la zona de los genitales o el ano, te cuesta orinar, o se te escapa la orina o la materia fecal. También si el dolor empezó tras un accidente grave o viene con dolor en el pecho [1].',
      'Una articulación duele mucho de repente, está hinchada o caliente, y no puedes moverla o apoyar el peso. También si una articulación te duele y tienes fiebre o escalofríos, aunque la puedas mover. Puede ser una infección [2].',
      'Vomitas sangre o algo parecido al café molido, o la materia fecal sale negra y pegajosa, o con sangre. Los antiinflamatorios como el ibuprofeno [3] y el naproxeno [6] pueden hacer sangrar el estómago sin avisar antes: no tomes más dosis.',
      'Tomas un antiinflamatorio como el ibuprofeno [3] o el naproxeno [6] y tienes dolor en el pecho, falta de aire, debilidad en un lado del cuerpo o te cuesta hablar. No tomes más dosis.',
      'Tomas tramadol u otro opioide y respiras lento o con pausas, tienes un sueño del que cuesta despertarte, o convulsionas. Quien esté contigo debe llamar al 123. También es de urgencias la agitación o la confusión con fiebre, sudor, músculos rígidos o corazón muy rápido [4].',
      'Después de un medicamento para el dolor se te hinchan la cara, la lengua o la garganta, te cuesta respirar o tragar [4][5], o la piel se pone roja, se ampolla o se pela [5]. Si fue acetaminofén [5] o ibuprofeno [3], no tomes más dosis.',
      'Tomaste más acetaminofén del indicado, solo o sumando varios productos que lo contienen, aunque te sientas bien: no tomes más dosis. El exceso puede dañar el hígado y causar la muerte. También si tomas acetaminofén y la piel o los ojos se ponen amarillos [5].',
    ],
    hoy: [
      'Tomas acetaminofén y la orina sale oscura, las heces salen pálidas o te duele la parte alta del abdomen: no tomes más dosis y llama de inmediato [5].',
      'Tomas ibuprofeno y se te hinchan los pies o las piernas, subes de peso sin explicación, o la orina sale turbia o con sangre: no tomes más dosis y llama [3]. Si tomas otro antiinflamatorio, llama también.',
      'Te empezó de repente un dolor de espalda muy fuerte, empeora rápido, o viene con fiebre, escalofríos o malestar [1].',
      'Dejaste el tramadol de golpe y tienes nervios, sudor, escalofríos, diarrea o temblor. No lo suspendas sin hablar con quien te lo formuló [4].',
    ],
  },
  noEs: 'No es un consultorio: por chat nadie puede examinar una articulación ni saber si un dolor nuevo es grave. Si notas una de las señales de la lista, busca atención y no esperes una respuesta en el grupo.',
  herramienta: {
    nota: 'Si una articulación está hinchada y caliente, te duele mucho de repente, o te duele y tienes fiebre, no esperes a la cita: ve a urgencias [2].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Back pain. Londres: NHS; revisado el 5 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/back-pain/',
    },
    {
      texto: 'National Health Service (NHS). Septic arthritis. Londres: NHS; revisado el 3 de septiembre de 2026.',
      url: 'https://www.nhs.uk/conditions/septic-arthritis/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Ibuprofen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de septiembre de 2023.',
      url: 'https://medlineplus.gov/druginfo/meds/a682159.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Tramadol. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de septiembre de 2026.',
      url: 'https://medlineplus.gov/druginfo/meds/a695011.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Acetaminophen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de octubre de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a681004.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Naproxen. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de marzo de 2022.',
      url: 'https://medlineplus.gov/druginfo/meds/a681029.html',
    },
  ],
  cambios: [
    'Las señales de alarma eran dos frases, en «Lo que no es» y en la nota de la herramienta. La primera decía: «No es un consultorio. El dolor súbito intenso, la fiebre con hinchazón o la pérdida de fuerza requieren valoración». Ahora hay una lista con fuente. La fiebre con dolor en una articulación y el dolor súbito que no deja moverla son de urgencias [2]; también la pérdida de fuerza en las dos piernas [1]. El dolor de espalda súbito quedó en «llama hoy» [1].',
    'Se agregaron las señales de compresión de los nervios de la espalda: las dos piernas dormidas o sin fuerza, la zona genital sin sensibilidad y los cambios al orinar o defecar [1].',
    'Se agregaron las señales de los medicamentos que la página enlaza: sangrado, infarto y ataque cerebral con antiinflamatorios [3][6], respiración lenta y síndrome serotoninérgico con tramadol [4], y reacción alérgica o de la piel [4][5].',
    'Se agregó el exceso de acetaminofén como urgencia, aunque la persona se sienta bien [5]. Queda igual que en la comunidad de hígado graso. La piel o los ojos amarillos con acetaminofén también son de urgencias [5].',
    'Donde la fuente dice suspender el medicamento, la frase dice «no tomes más dosis» [3][5][6]. Con el tramadol no, porque no se deja de golpe [4].',
    'Se agregó, para llamar el mismo día: orina oscura o heces pálidas con acetaminofén [5], retención de líquidos u orina con sangre [3], dolor de espalda súbito o con fiebre [1] y retirada brusca del tramadol [4].',
    'Nota de la herramienta. Decía: «La hinchazón con fiebre o un dolor súbito e intenso requieren valoración pronto». Dice que con la articulación hinchada y caliente, un dolor fuerte repentino o fiebre se va a urgencias y no se espera a la cita [2].',
  ],
};
