/** Voces de ElevenLabs del curso de inglés. Las de los diálogos son de Estados Unidos: son el modelo de pronunciación. */
export const VOCES = {
  narradora: 'Pl8gaBI339vz0ZMPYu2b', // Laura, colombiana: la misma de las demás clases
  sarah: 'EXAVITQu4vr4xnSDxMaL',
  jessica: 'cgSgspJ2msm6clMCkdW9',
  matilda: 'XrExE9yKIg1WjnnlVkGX',
  bella: 'hpp4J3VqNfWAUOO0d1Us',
  laura: 'FGY2WhTYpPnrIDTdsKH5',
  chris: 'iP95p4xoKVk53GoZ742B',
  eric: 'cjVigY5qzO86Huf0OWal',
  brian: 'nPczCjzI2devNBz1zQrb',
  will: 'bIHbv24MWmeRgasZH58o',
  roger: 'CwhRBWXzGAHq8TQ4Fs17',
};

/** Cada personaje suena siempre igual. «1:Guide» vale solo para esa unidad. */
export const PERSONAJES = {
  Narradora: 'narradora', Megan: 'sarah',
  Laura: 'jessica', Daniel: 'chris', Emma: 'bella', Grace: 'laura', Andrés: 'will', Susan: 'matilda',
  '1:Tom': 'eric', '1:Ana': 'bella', '1:Mark': 'brian', '1:Jairo': 'will', '1:Guide': 'roger', '1:Voice': 'eric',
  '1:Host': 'matilda', '1:Visitor': 'brian', '1:Sara': 'bella',
};

/** Una palabra o letra sola puede salir mal: así se le pide a la voz. */
export const SUELTAS = { a: 'a pharmacist', an: 'an auditor', G: 'Gee.', J: 'Jay.', "he's": "he's a chemist", "she's": "she's a chemist" };
