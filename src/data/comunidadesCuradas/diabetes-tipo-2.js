export default {
  slug: 'diabetes-tipo-2',
  alarma: {
    urgencias: [
      'Azúcar baja que no mejora después de comer algo dulce, o que sigue por debajo de 60 mg/dl [1].',
      'Desmayo, confusión, convulsiones o dificultad para respirar [1].',
      'Azúcar que se mantiene en 300 mg/dl o más, aliento con olor a fruta, o vómito que no te deja retener comida ni líquidos [2].',
      'Si tomas dapagliflozina: náuseas, vómito, dolor de estómago, cansancio o falta de aire, aunque el azúcar no esté muy alta. No tomes más dosis y busca atención [3].',
      'Si tomas metformina: respiración rápida y profunda, cansancio extremo, o frío en las manos o los pies. No tomes más dosis y busca atención [4].',
      'Un pie o un dedo que se pone negro [6], o frío, pálido y adolorido [8], o una herida del pie con fiebre o pus [6].',
      'Piel roja y dolorosa que se extiende rápido [1], o fiebre con dolor, enrojecimiento o hinchazón en los genitales o cerca del ano si tomas dapagliflozina [3].',
      'Dolor o presión en el pecho, o de repente debilidad en la cara, un brazo o una pierna, o dificultad para hablar, ver o caminar [5].',
    ],
    hoy: [
      'Una llaga en un pie, por pequeña que sea [1], o una herida del pie que no mejora [6].',
      'Azúcar por debajo de 70 mg/dl, o temblor, sudor y debilidad: primero come o bebe 15 gramos de azúcar de acción rápida, como jugo de naranja; mide otra vez a los 15 minutos y luego llama, aunque ya te sientas bien [1]. Es más importante si usas insulina o una sulfonilurea, como la glibenclamida [7].',
      'Azúcar por encima de tu meta, o mucha sed, visión borrosa o ganas de orinar a cada rato [1].',
      'Tomas metformina y tienes vómito, dolor de estómago o diarrea fuerte: no tomes otra dosis y llama de inmediato [4]. Si además respiras rápido, tienes cansancio extremo o frío en las manos o los pies, ve a urgencias.',
      'Tomas metformina y tienes fiebre o una infección grave, o bebes mucho menos de lo normal: pregunta hoy si debes pausarla [4].',
      'Problemas nuevos de la vista, hormigueo o dolor en los pies, o tristeza o ansiedad frecuentes [1].',
    ],
  },
  noEs: 'No es un consultorio: en el grupo nadie puede ajustar tu tratamiento ni decirte si una cifra de azúcar es peligrosa para ti. Si notas una señal de alarma, busca atención primero y escribe después.',
  herramienta: {
    intro: 'Marca lo que estés sintiendo. Si tu glucosa está por debajo de 70 mg/dl [1] o no puedes medirla, trata la hipoglucemia como indica tu equipo.',
    nota: 'Si no mejoras después de comer algo dulce, ve a urgencias. Si hay pérdida de conciencia o convulsión, llama a la línea 123 [1]. No des comida ni bebida a una persona inconsciente [9].',
  },
  fuentes: [
    {
      texto: 'MedlinePlus. Diabetes tipo 2 [Internet]. Bethesda (MD): National Library of Medicine; [revisado 10 ene 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000313.htm',
    },
    {
      texto: 'Centers for Disease Control and Prevention. Diabetic ketoacidosis [Internet]. Atlanta (GA): CDC; 15 may 2024 [citado 29 dic 2026].',
      url: 'https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html',
    },
    {
      texto: 'MedlinePlus. Dapagliflozina [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 sep 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a614015-es.html',
    },
    {
      texto: 'MedlinePlus. Metformina [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 nov 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a696005-es.html',
    },
    {
      texto: 'Organización Mundial de la Salud. Enfermedades cardiovasculares [Internet]. Ginebra: OMS; 2021 [citado 29 dic 2026].',
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    },
    {
      texto: 'National Institute for Health and Care Excellence. Diabetic foot problems: prevention and management. NICE guideline NG19 [Internet]. Londres: NICE; 2015 [actualizada en 2019; citado 29 dic 2026].',
      url: 'https://www.nice.org.uk/guidance/ng19/chapter/Recommendations',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases. Concentración baja de glucosa en la sangre (hipoglucemia) [Internet]. Bethesda (MD): NIDDK; [citado 30 dic 2026].',
      url: 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/diabetes/informacion-general/prevenir-problemas/hipoglucemia',
    },
    {
      texto: 'MedlinePlus. Embolia arterial [Internet]. Bethesda (MD): National Library of Medicine; [revisado 28 abr 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/001102.htm',
    },
    {
      texto: 'MedlinePlus. Pérdida del conocimiento: primeros auxilios [Internet]. Bethesda (MD): National Library of Medicine; [revisado 8 ene 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000022.htm',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    '«Lo que no es» decía: «Ante una hipoglucemia grave, pérdida de conciencia o dificultad para respirar, hay que buscar urgencias». Era correcto pero no nombraba el azúcar muy alta con vómito o aliento a fruta (cetoacidosis), las señales de peligro con dapagliflozina y metformina, el pie negro, frío o infectado, las infecciones de la piel ni el infarto y el ACV. Ahora están en la lista de urgencias, con fuente.',
    'Herramienta: la introducción solo recibe la fuente del límite de 70 mg/dl. La nota decía «es una emergencia: llama a urgencias»; ahora da la línea 123 y agrega ir a urgencias si no hay mejoría después de comer algo dulce. «No des alimentos ni líquidos a una persona inconsciente» se conserva con otras palabras y ahora lleva fuente (MedlinePlus). Los cinco síntomas no cambian.',
  ],
};
