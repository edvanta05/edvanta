/**
 * Diapositivas de las clases de la unidad 2 del curso de liraglutida para
 * visitadores médicos. Cada dato sale del texto de su clase o de las fichas
 * técnicas europeas que esa clase cita; las fuentes son los números de las
 * referencias de la misma clase.
 */

const AVISO_DE_FICHA = 'Datos de las fichas técnicas europeas del producto de referencia. En Colombia manda la información aprobada en el registro sanitario de cada producto.';

export const FARMACOLOGIA = [
  {
    tipo: 'clase',
    titulo: 'Farmacología de la liraglutida: de la molécula al efecto',
    descripcion: 'La molécula, su farmacocinética y sus interacciones, en nueve diapositivas.',
    diapositivas: [
      {
        titulo: 'Una hormona que dura minutos',
        imagen: '/img/clases/degradacion-del-glp-1-por-la-dpp-4.webp',
        puntos: [
          'La DPP-4 corta la histidina 7 y la alanina 8 del GLP-1 y deja un metabolito inactivo.',
          'La vida media del GLP-1 natural es de uno o dos minutos.',
        ],
        fuentes: [1, 3],
      },
      {
        titulo: 'Tres estrategias para alargarla',
        puntos: [
          'Cambiar aminoácidos para resistir a la DPP-4.',
          'Unir un ácido graso que se pega a la albúmina.',
          'Fusionar el péptido a una proteína grande.',
        ],
        nota: 'Exenatida de liberación inmediata: dos veces al día. Liraglutida: una vez al día. Semaglutida inyectable: una vez por semana.',
        fuentes: [1],
      },
      {
        titulo: 'La molécula',
        imagen: '/img/clases/estructura-de-la-liraglutida-y-union-a-la-albumina.webp',
        dato: { valor: '97 %', texto: 'de su secuencia comparte con el GLP-1 humano' },
        puntos: [
          'Péptido de 31 aminoácidos con un ácido graso de 16 carbonos; 3751 gramos por mol.',
          'En la posición 34, la lisina se cambió por arginina.',
          'En la lisina 26 se unió un ácido palmítico, con un espaciador de ácido glutámico.',
        ],
        fuentes: [2, 3, 4],
      },
      {
        titulo: 'Por qué dura un día',
        dato: { valor: 'Más del 98 %', texto: 'de la liraglutida del plasma va unida a la albúmina' },
        puntos: [
          'La albúmina funciona como un depósito circulante; solo la fracción libre actúa.',
          'El ácido graso reduce la eliminación por el riñón y protege el extremo inicial frente a la DPP-4.',
          'Su vida media ronda las 13 horas: una dosis al día.',
        ],
        fuentes: [1, 2],
      },
      {
        titulo: 'Liraglutida y semaglutida',
        imagen: '/img/clases/secuencias-de-dulaglutida-liraglutida-y-semaglutida.webp',
        puntos: [
          'La semaglutida lleva un ácido graso de 18 carbonos, otro espaciador y un cambio en el aminoácido 8.',
          'Se une con más afinidad a la albúmina y su vida media es de unas 168 horas.',
          'La cadena de 16 carbonos de la liraglutida alcanza para una dosis diaria, no semanal.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Los números de la farmacocinética',
        puntos: [
          'Biodisponibilidad absoluta: cerca del 55 %.',
          'Concentración máxima: entre 7 y 14 horas después de la inyección.',
          'Vida media: unas 13 horas, con un rango de 11 a 15.',
          'Volumen de distribución: de 11 a 17 litros.',
          'Estado estable en dos a tres días, con una exposición de 1,4 a 1,5 veces la de la primera dosis.',
        ],
        fuentes: [1, 2],
      },
      {
        titulo: 'El peso cambia la exposición',
        dato: { valor: '+41 % y −44 %', texto: 'de área bajo la curva a 60 y a 234 kilos, frente a una persona de 100 kilos' },
        puntos: [
          'Es un dato para entender la variabilidad entre pacientes, no para recomendar dosis.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Del receptor al efecto, y su eliminación',
        puntos: [
          'Activa la vía del AMP cíclico y la proteína cinasa A: más insulina y menos glucagón.',
          'Cruza poco la barrera hematoencefálica; actúa sobre el apetito desde el área postrema y el núcleo del tracto solitario.',
          'Se degrada por cortes en su cadena, con enzimas como la DPP-4 y la endopeptidasa neutra; no aparece intacta en la orina ni en las heces.',
        ],
        fuentes: [1, 6],
      },
      {
        titulo: 'Las interacciones que importan',
        tono: 'alerta',
        puntos: [
          'Muestra poca inhibición o inducción del citocromo P450.',
          'El vaciamiento gástrico lento puede cambiar la absorción de medicamentos orales: vigilar al iniciar o subir la dosis.',
          'Con insulina o sulfonilureas aumenta el riesgo de hipoglucemia.',
        ],
        fuentes: [2, 7],
      },
    ],
  },
];

export const POSOLOGIA = [
  {
    tipo: 'ficha',
    despuesDe: 1,
    titulo: 'La liraglutida en la ficha técnica',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Composición y forma farmacéutica',
        puntos: [
          'Liraglutida 6 mg por mililitro: 18 mg en 3 mililitros por pluma precargada.',
          'En el producto de referencia, el análogo del GLP-1 humano se produce con ADN recombinante en Saccharomyces cerevisiae.',
          'Solución inyectable transparente e incolora o casi incolora, isotónica, con pH de 8,15.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Excipientes del producto de referencia',
        puntos: [
          'Fosfato disódico dihidrato, propilenglicol, fenol y agua para preparaciones inyectables.',
          'Ácido clorhídrico e hidróxido de sodio para ajustar el pH.',
          'Menos de 1 mmol de sodio, 23 mg, por dosis: esencialmente libre de sodio.',
          'No se mezcla con otros medicamentos: lo que se le añada puede degradar la liraglutida.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Indicaciones',
        puntos: [
          'Diabetes tipo 2 mal controlada desde los 10 años, junto con dieta y ejercicio.',
          'Manejo del peso en adultos con índice de masa corporal de 30 o más, o de 27 a 30 con al menos una comorbilidad.',
          'En Colombia, el INVIMA limitó la dosis de 3,0 mg a mayores de 18 años. La ficha europea sí incluye menores.',
        ],
        nota: 'Cada producto tiene las indicaciones de su propio registro sanitario.',
        fuentes: [2, 3, 5],
      },
      {
        titulo: 'Posología y vía',
        puntos: [
          'Diabetes tipo 2: 0,6 mg, luego 1,2 mg y hasta 1,8 mg al día, con al menos una semana entre pasos.',
          'Manejo del peso: 0,6 mg más cada semana hasta 3,0 mg al día.',
          'Una vez al día, a cualquier hora y sin relación con las comidas.',
          'Bajo la piel del abdomen, el muslo o la parte superior del brazo; nunca en la vena ni en el músculo.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Contraindicación',
        tono: 'alerta',
        puntos: [
          'Hipersensibilidad a la liraglutida o a cualquiera de sus excipientes.',
        ],
        nota: 'Es la única contraindicación de las dos fichas. Lo demás son advertencias y poblaciones en las que no se recomienda: están en la presentación «Cuándo usarla».',
        fuentes: [2, 3],
      },
      {
        titulo: 'Interacciones',
        puntos: [
          'Potencial muy bajo de interacciones por el citocromo P450 o por la unión a proteínas del plasma.',
          'El vaciamiento gástrico lento puede influir en la absorción de medicamentos orales; los estudios no mostraron un retraso clínicamente relevante.',
          'Con warfarina u otros cumarínicos se recomienda vigilar el INR con más frecuencia al iniciar.',
          'No se espera que cambie el efecto de los anticonceptivos orales.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Presentación y conservación',
        puntos: [
          'Pluma precargada desechable de varias dosis; las agujas no vienen incluidas.',
          'Diabetes: 30 dosis de 0,6 mg, 15 de 1,2 mg o 10 de 1,8 mg. Manejo del peso: dosis de 0,6 a 3,0 mg.',
          'Sin abrir: en la nevera, entre 2 y 8 °C, sin congelar. En uso: un mes por debajo de 30 °C o en la nevera.',
          'Vida útil del producto de referencia: 30 meses sin abrir.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Trazabilidad',
        puntos: [
          'Es un medicamento biológico: se registran el nombre y el número de lote del producto administrado.',
        ],
        nota: 'La vida útil, la presentación, los excipientes y la forma de producción de cada producto los fija su propio registro sanitario.',
        fuentes: [2, 3],
      },
    ],
  },
  {
    tipo: 'criterios',
    despuesDe: 5,
    titulo: 'Cuándo usarla y cuándo no',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Diabetes tipo 2: a quién va dirigida',
        puntos: [
          'Adultos, adolescentes y niños desde los 10 años con diabetes tipo 2 mal controlada.',
          'Siempre junto con dieta y ejercicio.',
          'Sola, si la metformina no se tolera o está contraindicada; o sumada a otros medicamentos para la diabetes.',
          'En Colombia, los niños desde los 10 años la usan con metformina, si la metformina sola no bastó.',
          'La combinación con sulfonilurea solo está aprobada en adultos.',
        ],
        fuentes: [2, 4],
      },
      {
        titulo: 'Manejo del peso: los criterios de entrada',
        puntos: [
          'Adultos con índice de masa corporal de 30 o más.',
          'O de 27 a menos de 30 con al menos una comorbilidad: prediabetes o diabetes tipo 2, hipertensión, dislipidemia o apnea obstructiva del sueño.',
          'En Colombia, solo mayores de 18 años. La ficha europea incluye menores, pero aquí ese uso no está aprobado.',
        ],
        fuentes: [3, 5],
      },
      {
        titulo: 'Cuándo se suspende en manejo del peso',
        tono: 'alerta',
        puntos: [
          'Adultos: si no pierden al menos el 5 % del peso inicial tras 12 semanas en 3,0 mg.',
          'El INVIMA fija la misma regla en Colombia.',
          'Si no tolera el siguiente escalón durante dos semanas seguidas, se considera suspender.',
        ],
        fuentes: [3, 5],
      },
      {
        titulo: 'No se usa',
        tono: 'alerta',
        puntos: [
          'Con hipersensibilidad a la liraglutida o a sus excipientes.',
          'En diabetes tipo 1 ni para tratar la cetoacidosis diabética: no sustituye a la insulina.',
          'En el embarazo: se suspende si la paciente desea embarazarse o queda embarazada.',
          'En la lactancia, por falta de experiencia.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'No se recomienda',
        puntos: [
          'Insuficiencia cardiaca clase IV de la NYHA: no hay experiencia.',
          'Enfermedad inflamatoria intestinal y gastroparesia diabética.',
          'Diabetes tipo 2: enfermedad renal terminal e insuficiencia hepática grave.',
          'Manejo del peso: depuración de creatinina menor de 30 ml por minuto e insuficiencia hepática grave.',
          'Manejo del peso desde los 75 años: la ficha europea no la recomienda y el INVIMA pide precaución.',
        ],
        fuentes: [2, 3, 5],
      },
      {
        titulo: 'Advertencias que el médico debe conocer',
        puntos: [
          'Pancreatitis: informar sus síntomas; se suspende si se sospecha y no se reinicia si se confirma.',
          'Enfermedad tiroidea previa: se han reportado eventos como el bocio; se usa con precaución.',
          'Deshidratación por los efectos digestivos, con riesgo de daño renal: hay que evitar la pérdida de líquidos.',
          'Anestesia general o sedación profunda: riesgo de aspiración por el contenido gástrico residual.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'En manejo del peso, además',
        puntos: [
          'Más cálculos y más inflamación de la vesícula que con placebo; el paciente debe conocer sus síntomas.',
          'Aumento de la frecuencia cardiaca: se vigila, y se suspende si sube de forma sostenida y relevante en reposo.',
          'En personas con diabetes tipo 2, no se combina con otro agonista del receptor de GLP-1.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'Antes de responder una pregunta de uso',
        puntos: [
          '¿Para qué indicación se formuló: diabetes tipo 2 o manejo del peso?',
          '¿Usa insulina o una sulfonilurea? Las fichas piden considerar bajar esa dosis.',
          '¿Usa otro agonista del receptor de GLP-1? No se combinan.',
        ],
        nota: 'El visitador informa con la ficha y en miligramos. La decisión sobre cada paciente es siempre del médico tratante.',
        fuentes: [2, 3],
      },
    ],
  },
  {
    tipo: 'clase',
    titulo: 'Dos indicaciones, dos esquemas: posología y titulación',
    descripcion: 'Repaso de la clase para estudiarla o presentarla al equipo.',
    diapositivas: [
      {
        titulo: 'Una molécula, dos fichas técnicas',
        puntos: [
          'Solución de 6 mg por mililitro; cada pluma trae 18 mg en 3 mililitros.',
          'Cambian la indicación, la dosis máxima y las dosis que entrega cada pluma.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Diabetes tipo 2: de 0,6 a 1,8 mg',
        puntos: [
          'Se empieza con 0,6 mg al día, para mejorar la tolerancia digestiva.',
          'Tras al menos una semana, 1,2 mg.',
          'Según la respuesta, y tras al menos otra semana, 1,8 mg.',
          'No se recomiendan dosis mayores de 1,8 mg al día.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Manejo del peso: cinco escalones',
        puntos: [
          '0,6, 1,2, 1,8 y 2,4 mg, con al menos una semana entre un escalón y otro.',
          'Mantenimiento: 3,0 mg al día; no se recomienda pasar de esa dosis.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'La regla de las 12 semanas',
        tono: 'alerta',
        dato: { valor: '5 %', texto: 'del peso inicial es la pérdida mínima en adultos tras 12 semanas en 3,0 mg' },
        puntos: [
          'Si no se logra, el tratamiento se suspende.',
          'Es la misma regla en la ficha europea y en el concepto del INVIMA.',
        ],
        fuentes: [3, 5],
      },
      {
        titulo: 'Con insulina o sulfonilurea',
        puntos: [
          'Las fichas piden considerar bajar la dosis de insulina o de sulfonilurea.',
          'El automonitoreo de la glucosa sirve para ajustar esos medicamentos, no la liraglutida.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Cuando la titulación no sale como se planeó',
        imagen: '/img/clases/ajustes-de-la-titulacion-ante-efectos-gastrointestinales.webp',
        puntos: [
          'Los efectos digestivos son los más frecuentes, y la náusea el más común.',
          'El consenso propone alargar la fase actual de 2 a 4 semanas, pausar o volver unos días a la dosis anterior.',
        ],
        nota: 'Es una decisión clínica, no un mensaje de visita.',
        fuentes: [6],
      },
      {
        titulo: 'La hora y la dosis olvidada',
        puntos: [
          'Una vez al día, a cualquier hora y sin relación con las comidas; mejor a la misma hora.',
          'Si han pasado menos de 12 horas, se aplica apenas se recuerde.',
          'Si faltan menos de 12 horas para la siguiente, se omite.',
          'Nunca se duplica ni se sube la dosis para compensar.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Errores de medicación',
        imagen: '/img/clases/casos-por-agonistas-de-glp-1-en-centros-toxicologicos.webp',
        dato: { valor: '79,9 %', texto: 'de 5713 casos con un agonista del receptor de GLP-1 fueron errores terapéuticos, 2017 a 2022' },
        puntos: [
          'Con liraglutida, la cifra llegó al 85,6 %.',
          'Dosis doble por descuido: 29,8 %. Otra dosis incorrecta: 21,9 %. Dosis demasiado seguidas: 17,7 %.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Habla en miligramos y por indicación',
        tono: 'alerta',
        puntos: [
          'Con liraglutida se han reportado sobredosis de hasta 72 mg, con náusea y vómito intensos e hipoglucemia grave.',
          'Una dosis de 3 mg en una persona con diabetes tipo 2 puede ser correcta si la indicación es el manejo del peso.',
          'Ante la duda, se confirma con el médico.',
        ],
        fuentes: [3],
      },
    ],
  },
];

export const PLUMA = [
  {
    tipo: 'procedimiento',
    despuesDe: 3,
    titulo: 'Uso de la pluma, paso a paso',
    descripcion: 'Pasos de las instrucciones de uso del producto de referencia europeo, para explicarlos con precisión. La técnica al paciente la enseña su médico o su enfermera.',
    diapositivas: [
      {
        titulo: '1. Revisar la pluma',
        puntos: [
          'Confirmar el nombre y la etiqueta de color: usar el medicamento equivocado puede causar un daño grave.',
          'La solución debe verse transparente e incolora o casi incolora.',
          'No se usa si estuvo congelada.',
        ],
        fuentes: [2],
      },
      {
        titulo: '2. Poner una aguja nueva',
        puntos: [
          'Quitar el capuchón de la pluma y la lengüeta de papel de una aguja nueva.',
          'Enroscar la aguja recta y firme.',
          'Retirar el capuchón exterior y guardarlo; retirar y desechar el capuchón interior.',
        ],
        nota: 'Nunca se vuelve a poner el capuchón interior: el paciente se puede pinchar.',
        fuentes: [2],
      },
      {
        titulo: '3. Prueba de flujo con cada pluma nueva',
        puntos: [
          'Girar el selector hasta que el símbolo de flujo quede frente al indicador.',
          'Con la aguja hacia arriba, golpear suavemente el cartucho para que suban las burbujas.',
          'Presionar el botón hasta que marque 0 mg: debe aparecer una gota en la punta.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Si no aparece la gota',
        tono: 'alerta',
        puntos: [
          'Repetir la prueba hasta cuatro veces.',
          'Cambiar la aguja e intentar una vez más.',
          'Si aún no sale, la pluma está defectuosa: se usa una nueva.',
          'Si la pluma se cayó sobre una superficie dura, aguja nueva y prueba de flujo antes de inyectar.',
        ],
        fuentes: [2],
      },
      {
        titulo: '4. Seleccionar la dosis',
        puntos: [
          'Verificar que el indicador marque 0 mg.',
          'Girar el selector hasta que la dosis quede alineada con el indicador.',
          'No contar los clics ni usar la escala del cartucho: no son precisos.',
          'Si el selector se detiene antes, no queda suficiente para una dosis completa.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Cuando la pluma no alcanza',
        puntos: [
          'Aplicar la dosis completa con una pluma nueva.',
          'Dividirla entre dos plumas solo si el profesional de salud entrenó al paciente, y con una calculadora.',
          'Si la división sale mal, se aplica de más o de menos.',
        ],
        fuentes: [2],
      },
      {
        titulo: '5. Inyectar',
        puntos: [
          'Bajo la piel del abdomen, el muslo o la parte superior del brazo; nunca en la vena ni en el músculo.',
          'Presionar el botón hasta 0 mg, sin tocar la ventana ni presionar el selector de lado.',
          'Mantener el botón presionado y la aguja bajo la piel al menos 6 segundos.',
          'Una gota en la punta al retirar la aguja es normal y no afecta la dosis.',
        ],
        fuentes: [2],
      },
      {
        titulo: '6. Retirar y desechar la aguja',
        puntos: [
          'Guiar la punta al capuchón exterior sin tocarlo; cubrirla, desenroscarla y desecharla según las normas locales.',
          'Guardar la pluma sin aguja y con su capuchón, para protegerla de la luz.',
          'La pluma vacía se desecha sin aguja.',
        ],
        fuentes: [2],
      },
      {
        titulo: '7. Rotar el sitio cada día',
        imagen: '/img/clases/regresion-de-lipohipertrofia-al-rotar-sitios.webp',
        puntos: [
          'Cambiar cada día el sitio de inyección reduce el riesgo de bultos y de depósitos de amiloide.',
          'Si el paciente nota bultos, consulta a su equipo de salud y no cambia la dosis por su cuenta.',
        ],
        fuentes: [2, 5],
      },
      {
        titulo: 'Cuidados de la pluma',
        puntos: [
          'La pluma y las agujas son de un solo paciente: no se comparten.',
          'Se guarda fuera del alcance de otras personas, en especial de los niños.',
          'No se repara, desarma, lava ni lubrica; se limpia con un paño humedecido en detergente suave.',
        ],
        fuentes: [2],
      },
    ],
  },
  {
    tipo: 'clase',
    titulo: 'La pluma, la cadena de frío y la técnica de inyección',
    descripcion: 'Repaso de la clase para estudiarla o presentarla al equipo.',
    diapositivas: [
      {
        titulo: 'La pluma por dentro',
        puntos: [
          'Cartucho de vidrio con 3 mililitros de solución: 18 mg.',
          'La de diabetes marca 0,6, 1,2 o 1,8 mg; la de manejo del peso, de 0,6 a 3,0 mg.',
          'Admite agujas de hasta 8 mm de largo y tan delgadas como 32G, que no vienen en la caja.',
        ],
        fuentes: [2, 4],
      },
      {
        titulo: 'Lipohipertrofia: por qué rotar',
        imagen: '/img/clases/regresion-de-lipohipertrofia-al-rotar-sitios.webp',
        dato: { valor: '76,1 %', texto: 'de 344 personas que usaban insulina tenía lipohipertrofia en la ecografía' },
        puntos: [
          'Al pasar a piel sana, los médicos ajustaron la insulina para reducir el riesgo de hipoglucemia.',
        ],
        fuentes: [5],
      },
      {
        titulo: 'Lo que cuesta la lipohipertrofia',
        dato: { valor: 'Casi 7', texto: 'es la razón de probabilidades de hipoglucemia sin causa aparente, en 37 estudios con insulina' },
        puntos: [
          'Hemoglobina glucosilada 0,55 puntos más alta.',
          '7,68 unidades más de insulina al día.',
          'Los autores recomiendan buscarla y enseñar a rotar los sitios y a no reutilizar agujas.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'La cadena de frío',
        puntos: [
          'Sin abrir: en la nevera, entre 2 y 8 °C, lejos del congelador y nunca congelada.',
          'En uso: un mes por debajo de 30 °C o en la nevera.',
          'El capuchón se deja puesto para proteger el contenido de la luz.',
          'Vida útil sin abrir del producto de referencia: 30 meses.',
        ],
        fuentes: [2, 4],
      },
      {
        titulo: 'Por qué tanto cuidado con un péptido',
        puntos: [
          'Los cambios de temperatura, de pH o del entorno químico pueden desnaturalizarlo, agregarlo o precipitarlo.',
          'La agregación es crítica porque puede desencadenar una respuesta inmunitaria.',
        ],
        fuentes: [7],
      },
      {
        titulo: 'Una casa caliente',
        imagen: '/img/clases/temperatura-en-un-hogar-sin-nevera.webp',
        puntos: [
          'En una vivienda sin nevera del norte de Kenia, la temperatura osciló entre 25 y 37 °C en ciclos de 12 horas.',
          'El estudio evaluó insulina humana: sus resultados no se trasladan a la liraglutida.',
          'Si el lugar supera los 30 °C, la opción que cumple la ficha es la nevera, sin congelar.',
        ],
        fuentes: [1, 2],
      },
      {
        titulo: '¿Se puede usar esta pluma?',
        tono: 'alerta',
        puntos: [
          '¿Estuvo congelada alguna vez? No se usa, aunque se haya descongelado.',
          '¿La solución no se ve transparente e incolora? No se usa.',
          '¿Lleva más de un mes en uso o estuvo por encima de 30 °C? Se consulta al farmacéutico o al médico.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Medicamentos ilegales',
        tono: 'alerta',
        imagen: '/img/clases/metodo-para-evaluar-agonistas-de-glp-1-comprados-en-linea.webp',
        puntos: [
          'En septiembre de 2025, la agencia europea alertó sobre un aumento brusco de productos ilegales vendidos como agonistas del receptor de GLP-1.',
          'Pueden no contener el principio activo o traer niveles dañinos de otras sustancias.',
          'En compras de prueba sin fórmula, la pureza fue de 7 a 14 %, frente al 99 % anunciado.',
        ],
        fuentes: [8, 9],
      },
      {
        titulo: 'Solo con fórmula y en fuentes autorizadas',
        puntos: [
          'Un reporte de 2026 describe una cetoacidosis euglucémica con semaglutida comprada en internet y dosificada contando clics.',
          'Los clics de la pluma no sirven para medir la dosis.',
          'El visitador refuerza el mensaje, pero nunca vende ni entrega plumas.',
        ],
        fuentes: [2, 8, 10, 11],
      },
    ],
  },
];
