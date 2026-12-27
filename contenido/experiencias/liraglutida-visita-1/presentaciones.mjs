/**
 * Diapositivas de las clases de la unidad 1 del curso de liraglutida para
 * visitadores médicos. Cada dato sale del texto de su clase; las fuentes son
 * los números de las referencias de esa misma clase.
 */

export const INTRODUCCION = [
  {
    tipo: 'clase',
    titulo: 'Por qué la liraglutida exige un visitador bien formado',
    descripcion: 'Repaso de la clase para estudiarla o presentarla al equipo.',
    diapositivas: [
      {
        titulo: 'Una hormona que dura minutos',
        imagen: '/img/clases/publicaciones-e-hitos-de-los-agonistas-del-receptor-de-glp-1.webp',
        puntos: [
          'El GLP-1 sale del proglucagón: lo producen las células L del intestino, las células alfa del páncreas y neuronas del tronco cerebral.',
          'En la circulación actúa uno o dos minutos. Luego la enzima DPP-4 lo degrada.',
          'Los agonistas del receptor de GLP-1 conservan su acción y resisten a la DPP-4.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Casi GLP-1, unida a la albúmina',
        dato: { valor: '1 a 2 %', texto: 'de la liraglutida circula libre; el resto queda unido a la albúmina como reservorio' },
        puntos: [
          'Aprobada en 2009, con una secuencia casi igual a la del GLP-1 y una cadena de ácido graso.',
          'Vida media de eliminación de unas 13 horas: basta una inyección al día.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Tres mecanismos que bajan la glucosa',
        imagen: '/img/clases/efectos-biologicos-del-glp-1-por-organo.webp',
        puntos: [
          'Estimula la insulina solo cuando la glucosa está alta.',
          'Frena el exceso de glucagón, salvo durante una hipoglucemia.',
          'Hace más lento el vaciamiento del estómago.',
          'Su receptor también está en el cerebro, el tubo digestivo, el corazón, los riñones, los vasos y los nervios periféricos.',
        ],
        fuentes: [2, 6],
      },
      {
        titulo: 'Dos usos, dos esquemas de dosis',
        puntos: [
          'Diabetes tipo 2: 0,6 mg al día; 1,2 mg después de una semana; hasta 1,8 mg si la glucosa no se controla.',
          'Manejo del peso: desde 0,6 mg, con 0,6 mg más cada semana hasta 3,0 mg.',
          'Si la persona no tolera los 3 mg, se suspende el tratamiento.',
        ],
        nota: 'Confundir los dos esquemas es un error de medicación. Cada vez que hables de una dosis, di a qué uso corresponde.',
        fuentes: [2, 6, 8],
      },
      {
        titulo: 'Por qué se sube poco a poco',
        dato: { valor: '7,2 kg', texto: 'de pérdida media con 3,0 mg, frente a 2,8 kg con placebo, en 564 adultos con obesidad' },
        puntos: [
          'Las náuseas y el vómito aparecen sobre todo al empezar o al aumentar la dosis.',
          'La titulación crea tolerancia antes de llegar a la dosis completa.',
        ],
        fuentes: [2, 8],
      },
      {
        titulo: 'La primera guía de la OMS',
        dato: { valor: '3,7 millones', texto: 'de muertes se asociaron con la obesidad en 2024' },
        puntos: [
          'En diciembre de 2025 la OMS publicó su primera guía sobre las terapias de GLP-1 para la obesidad, con dos recomendaciones condicionales.',
          'El medicamento solo no resuelve la obesidad: hace falta un cuidado integral, centrado en la persona y de por vida.',
          'Aun con más producción, llegarían a menos del 10 % de quienes podrían beneficiarse en 2030.',
        ],
        fuentes: [7, 9],
      },
      {
        titulo: 'Falsificaciones: el consejo de la OMS',
        tono: 'alerta',
        puntos: [
          'En junio de 2024 la OMS alertó sobre tres lotes falsificados de semaglutida, detectados en Brasil, el Reino Unido y Estados Unidos.',
          'Una pluma falsificada puede no tener el principio activo o contener otro no declarado, como insulina.',
          'Comprar solo con fórmula y en fuentes autorizadas, revisar empaque y vencimiento y guardar las plumas en la nevera.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'Lo que exige la norma colombiana',
        puntos: [
          'La publicidad va solo en publicaciones para profesionales que prescriben, con todo lo autorizado en el registro sanitario.',
          'Está prohibida en medios masivos, plataformas digitales, mensajería instantánea y redes sociales.',
          'Debe citar su bibliografía y usar el nombre genérico.',
          'No se permiten promociones de medicamentos de venta con fórmula.',
        ],
        fuentes: [4, 5],
      },
      {
        titulo: 'Por qué tanto cuidado',
        dato: { valor: '93 estudios', texto: 'reunió la revisión Cochrane de 2026 sobre la promoción de la industria' },
        puntos: [
          'La publicidad y la educación de la industria probablemente aumentan las prescripciones, y quizá las vuelven menos adecuadas y más costosas.',
          'La información para el personal de salud no puede omitir contraindicaciones, efectos adversos ni advertencias.',
        ],
        nota: 'Una visita que solo habla de beneficios no cumple la norma.',
        fuentes: [5, 10],
      },
    ],
  },
];

export const CARGA = [
  {
    tipo: 'clase',
    titulo: 'Diabetes tipo 2 y obesidad: la carga que ve el médico',
    descripcion: 'Las cifras de la clase con su fuente y su año, listas para citarlas bien.',
    diapositivas: [
      {
        titulo: 'Una epidemia mundial',
        dato: { valor: '830 millones', texto: 'de personas vivían con diabetes en 2022; eran 200 millones en 1990' },
        puntos: [
          'En 2022, el 14 % de los adultos vivía con diabetes; en 1990 era el 7 %.',
          'Más del 95 % de las personas con diabetes tiene diabetes tipo 2.',
          'En 2023 la diabetes causó 2 millones de muertes, el 44 % antes de los 70 años.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Tres fuentes, tres cifras',
        puntos: [
          'OMS, 2022: 830 millones de personas con diabetes.',
          'NCD-RisC, 2022: 828 millones de adultos, 630 millones más que en 1990.',
          'Carga Mundial de Enfermedad, 2021: 529 millones, con una prevalencia estandarizada del 6,1 %.',
        ],
        nota: 'Cada grupo usa sus propias fuentes y métodos. Cuando cites una cifra, di siempre de dónde sale y de qué año es.',
        fuentes: [1, 2, 5],
      },
      {
        titulo: 'Hacia 2050',
        imagen: '/img/clases/prevalencia-mundial-de-diabetes-tipo-1-y-tipo-2-hasta-2050.webp',
        puntos: [
          'Más de 1.310 millones de personas tendrían diabetes en 2050.',
          'América Latina y el Caribe llegaría al 11,3 % de prevalencia estandarizada.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'El peso explica la mitad',
        dato: { valor: '52,2 %', texto: 'de la carga de la diabetes tipo 2 se atribuyó en 2021 a un índice de masa corporal alto' },
        puntos: [
          'Esa contribución creció un 24,3 % entre 1990 y 2021.',
          'La diabetes tipo 2 es en gran parte prevenible, y en algunos casos podría revertirse si se maneja temprano.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'La obesidad en el mundo',
        dato: { valor: '1.100 millones', texto: 'de personas vivían con obesidad en 2024: una de cada siete' },
        puntos: [
          'La obesidad en adultos se duplicó desde 1990, y la de los adolescentes se cuadruplicó.',
          'Sobrepeso en adultos: 68 % en las Américas, frente al 32 % en el Sudeste Asiático y en África.',
          'La OMS la define como una enfermedad crónica.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'Obesidad preclínica y clínica',
        puntos: [
          'El índice de masa corporal sirve en estudios de población y para tamizaje, no como medida individual de salud.',
          'El exceso de grasa se confirma con una medición directa o con un criterio como la cintura; con un índice mayor de 40 se asume.',
          'Preclínica: exceso de grasa con órganos que funcionan bien, pero con más riesgo de enfermar.',
          'Clínica: el exceso de grasa altera la función de los órganos o limita las actividades diarias.',
        ],
        fuentes: [4],
      },
      {
        titulo: 'Lo que muestran los estudios en Colombia',
        dato: { valor: '11,0 %', texto: 'de diabetes tipo 2 en adultos de Bogotá, encuesta de 2022 y 2023' },
        puntos: [
          'Solo el 7,5 % dijo tener diabetes: muchas personas no saben que la tienen.',
          'Cinco ciudades, finales de 2022: 12,9 % de diabetes en 1.786 adultos.',
          'Obesidad en adultos de 18 a 64 años: del 16,47 % en 2010 al 18,67 % en 2015.',
        ],
        fuentes: [7, 8, 9],
      },
      {
        titulo: 'La brecha de tratamiento',
        imagen: '/img/clases/personas-con-diabetes-y-diabetes-sin-tratar-por-pais-2022.webp',
        dato: { valor: '445 millones', texto: 'de adultos de 30 años o más con diabetes no recibían tratamiento en 2022: el 59 %' },
        puntos: [
          'Colombia fue uno de los países que más mejoró su cobertura de tratamiento entre 1990 y 2022.',
        ],
        fuentes: [5],
      },
      {
        titulo: 'Cómo usar una cifra en la visita',
        tono: 'alerta',
        puntos: [
          'Di la fuente, el año y la población medida.',
          'Una cifra de carga sirve para entender el problema del médico, no para presionarlo.',
          'La norma prohíbe usar frases que creen falsas expectativas sobre un producto.',
        ],
        fuentes: [10],
      },
    ],
  },
];

export const INCRETINA = [
  {
    tipo: 'clase',
    titulo: 'El efecto incretina y el receptor de GLP-1',
    descripcion: 'La fisiología que sostiene el mecanismo de la liraglutida, en nueve diapositivas.',
    diapositivas: [
      {
        titulo: 'Qué es el efecto incretina',
        puntos: [
          'La glucosa por la boca produce más insulina que la misma glucosa por la vena, aunque la glucosa en sangre suba igual.',
          'Esa insulina extra viene de dos hormonas del intestino: el GIP y el GLP-1.',
          'En la diabetes tipo 2 el efecto está muy reducido; en algunas personas no existe.',
        ],
        fuentes: [2, 4],
      },
      {
        titulo: 'De dónde sale el GLP-1',
        puntos: [
          'De las células L del yeyuno distal, el íleon y el colon, cuando llegan nutrientes.',
          'También de las células alfa del páncreas y de algunas neuronas del tronco cerebral.',
          'La DPP-4 lo degrada en uno o dos minutos.',
        ],
        fuentes: [1],
      },
      {
        titulo: '¿Falta la hormona o falla su acción?',
        imagen: '/img/clases/respuesta-insulinica-a-gip-y-glp-1-en-diabetes-tipo-2.webp',
        puntos: [
          'La secreción de GIP y de GLP-1 no muestra diferencias sistemáticas en la diabetes tipo 2.',
          'El problema está en la respuesta del páncreas: al GIP responde mucho menos que en personas sanas.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'El páncreas todavía responde al GLP-1',
        dato: { valor: '70 %', texto: 'del efecto sobre la insulina de las personas sanas conserva el GLP-1; el GIP, cerca del 40 %' },
        puntos: [
          'La curva entre la dosis de GLP-1 y la insulina es de tres a cinco veces menos empinada.',
          'Aun así, el GLP-1 exógeno baja la glucosa de forma clínicamente importante.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Insulina y glucagón según la glucosa',
        imagen: '/img/clases/accion-del-glp-1-en-celulas-alfa-beta-y-delta-del-islote.webp',
        puntos: [
          'El receptor de GLP-1 está acoplado a proteína G; en la célula beta aumenta el AMP cíclico.',
          'Más insulina, pero solo cuando la glucosa está alta.',
          'Suprime el glucagón con glucosa alta y respeta su defensa durante una hipoglucemia.',
        ],
        fuentes: [1, 2, 5],
      },
      {
        titulo: 'La excepción que siempre se dice',
        tono: 'alerta',
        puntos: [
          'El riesgo de hipoglucemia es bajo porque la acción depende de la glucosa.',
          'Puede aumentar si se combina con insulina o con sulfonilureas.',
        ],
        nota: 'Nunca digas que no causa hipoglucemia sin mencionar esa excepción.',
        fuentes: [5],
      },
      {
        titulo: 'Estómago, intestino y vesícula',
        imagen: '/img/clases/efectos-del-glp-1-sobre-vesicula-y-motilidad-intestinal.webp',
        puntos: [
          'El GLP-1 hace más lento el vaciamiento gástrico, incluso a dosis bajas; el GIP no.',
          'El vaciamiento gástrico explica cerca del 35 % de la variación en la subida inicial de la glucosa tras comer.',
          'La liraglutida también enlentece la motilidad del intestino delgado y el vaciamiento de la vesícula.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'El único efecto que se adapta',
        puntos: [
          'El freno del vaciamiento gástrico desarrolla taquifilaxia tras poco tiempo de tratamiento.',
          'Los efectos sobre la glucosa y el peso no la desarrollan.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Más allá del páncreas',
        puntos: [
          'En el hipotálamo activa las neuronas de saciedad, POMC y CART, e inhibe las de hambre, NPY y AgRP.',
          'En el hígado reduce la gluconeogénesis.',
          'Reduce la presión sistólica y aumenta un poco la frecuencia cardiaca.',
          'En el riñón aumenta la eliminación de agua y sodio.',
        ],
        fuentes: [1, 5],
      },
    ],
  },
];
