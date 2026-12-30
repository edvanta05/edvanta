/** Señales de alarma con fuentes de /comunidades/piel-y-dermatologia. Evidencia: seo/calidad/evidencia/comunidad-piel-y-dermatologia.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'piel-y-dermatologia',
  alarma: {
    urgencias: [
      'Te sale un brote que se extiende por el cuerpo, o manchas redondas más oscuras en el centro, después de una infección o de empezar un medicamento [1].',
      'Te sale un brote y la piel duele, se ampolla o se pela, o tienes llagas o hinchazón en la boca, la garganta o los ojos. Es de urgencias aunque no hayas tomado ningún medicamento [1].',
      'La dermatitis se llena de ampollas o llagas dolorosas que se extienden rápido, vienen con fiebre o están cerca del ojo. Puede ser una infección por el virus del herpes [7].',
      'Se te hinchan la cara, los labios o la lengua, sientes apretada la garganta o el pecho, o te cuesta respirar o hablar [1].',
      'Una zona de la piel está caliente, hinchada y dolorosa, y además tienes fiebre o escalofríos, manchas moradas, el corazón o la respiración muy rápidos, mareo o confusión. También si la infección está en el ojo [2].',
      'Una herida o una zona hinchada duele mucho más de lo que parece, o le salen cerca ampollas o manchas negras, moradas o grises [3].',
      'Tomas isotretinoína y tienes dolor de cabeza con visión borrosa, náusea o vómito, dolor de estómago o de pecho, debilidad en un lado del cuerpo o una convulsión: no tomes más dosis. También si aparecen ideas de hacerte daño: llama a la línea 106 o, si hay peligro ahora, al 123 [5].',
    ],
    hoy: [
      'Ya tenías dermatitis y ahora tiene ampollas, costras, líquido o pus, duele, está caliente o empeora de golpe. Puede estar infectada [4]. Si tienes fiebre, o las ampollas o llagas se extienden rápido o están cerca del ojo, ve a urgencias [2][7].',
      'Una zona de la piel está caliente, hinchada y dolorosa, aunque no tengas fiebre. Tratarla pronto con antibióticos puede evitar que se complique [2].',
      'Tomas isotretinoína y tienes un retraso, crees que estás en embarazo o tuviste relaciones sin la protección indicada: no tomes más dosis y llama. Puede causar pérdida del embarazo o daños graves al bebé [5].',
      'Tomas isotretinoína y tú o tu familia notan tristeza, llanto, irritabilidad, aislamiento o cambios en el sueño: no tomes más dosis y llama [5].',
      'Tomas isotretinoína y la piel o los ojos se ponen amarillos, la orina sale oscura, o tienes debilidad en los músculos: no tomes más dosis y llama [5].',
    ],
  },
  noEs: 'No es un consultorio: una foto en el chat no alcanza para saber qué tienes ni si una lesión o un lunar es grave. Si un lunar cambia, crece o sangra, pide una cita pronto. Si notas una de las señales de la lista, no esperes una respuesta en el grupo.',
  herramienta: {
    nota: 'No compartas cremas ni medicamentos; la isotretinoína, nunca [5]. Si te sale un brote que se extiende, se ampolla o se pela, ve a urgencias [1]. Si un lunar cambia de tamaño, forma o color, duele, pica, sangra o hace costra, pide una cita pronto: no es de urgencias, pero un melanoma que se encuentra temprano es más fácil de tratar [6].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Stevens-Johnson syndrome. Londres: NHS; revisado el 4 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/stevens-johnson-syndrome/',
    },
    {
      texto: 'National Health Service (NHS). Cellulitis. Londres: NHS; revisado el 18 de abril de 2024.',
      url: 'https://www.nhs.uk/conditions/cellulitis/',
    },
    {
      texto: 'National Health Service (NHS). Necrotising fasciitis. Londres: NHS; revisado el 2 de febrero de 2026.',
      url: 'https://www.nhs.uk/conditions/necrotising-fasciitis/',
    },
    {
      texto: 'National Health Service (NHS). Atopic eczema. Londres: NHS; revisado el 6 de septiembre de 2024.',
      url: 'https://www.nhs.uk/conditions/atopic-eczema/',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Isotretinoin. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de agosto de 2018.',
      url: 'https://medlineplus.gov/druginfo/meds/a681043.html',
    },
    {
      texto: 'National Health Service (NHS). Symptoms of melanoma skin cancer. Londres: NHS; revisado el 15 de julio de 2026.',
      url: 'https://www.nhs.uk/conditions/melanoma-skin-cancer/symptoms/',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Atopic eczema in under 12s: diagnosis and management. Clinical guideline CG57. Londres: NICE; 2007, actualizada el 22 de septiembre de 2025.',
      url: 'https://www.nice.org.uk/guidance/cg57/chapter/recommendations',
    },
  ],
  cambios: [
    'Las señales de alarma eran dos frases, en «Lo que no es» y en la nota de la herramienta. La primera decía: «No es un consultorio. La fiebre con ampollas, el enrojecimiento extenso o una lesión que sangra requieren valoración urgente». Las dos primeras señales siguen, separadas y con fuente [1]: un brote que se ampolla es de urgencias aunque no haya fiebre.',
    'La «lesión que sangra» salió de lo urgente. Un lunar que cambia, crece o sangra necesita una cita pronto, no urgencias [6]: así lo dicen ahora «Lo que no es» y la nota de la herramienta.',
    'Con la isotretinoína, donde la fuente dice suspender, la frase dice «no tomes más dosis» [5].',
    'Se agregaron señales que faltaban: hinchazón de la cara o dificultad para respirar [1], infección de la piel con fiebre, confusión o en el ojo [2], y dolor desproporcionado con manchas moradas o negras [3].',
    'Se agregó la dermatitis con ampollas o llagas que se extienden, con fiebre o cerca del ojo, por posible herpes [7].',
    'Se agregaron las señales de la isotretinoína, que se usa en el acné grave: dolor de cabeza con visión borrosa, ideas de hacerse daño, embarazo, cambios de ánimo y señales del hígado [5].',
    'Se agregó, para llamar el mismo día: dermatitis infectada [4] y piel caliente, hinchada y dolorosa sin fiebre [2].',
    'Nota de la herramienta. Decía: «No compartas cremas ni medicamentos con otras personas. Si hay fiebre, ampollas o enrojecimiento extenso, busca valoración urgente». Dice «ve a urgencias» si el brote se extiende, se ampolla o se pela [1], y agrega que la isotretinoína nunca se comparte [5].',
  ],
};
