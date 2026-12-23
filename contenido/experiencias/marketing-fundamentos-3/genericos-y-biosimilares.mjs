/**
 * Unidad 3, clase 2. Genéricos, biosimilares y marcas.
 *
 * Fuentes leídas en esta tarea: Binder y Zeitlinger, 2024, encuesta a
 * profesionales de Viena, con su figura 3; Dunne y otros, 2013, revisión
 * sobre genéricos y originales, con su figura 1; Boone y otros, 2018, efecto
 * nocebo en el cambio a infliximab biosimilar; Resolución 1124 de 2016 y su
 * anexo técnico 2; Decreto 1782 de 2014; Resolución 1896 de 2023, numeral
 * 3.3.1 sobre publicidad comparativa.
 *
 * Navarro y su laboratorio son ficticios.
 */
import { BINDER, RES1124, DEC1782, BOONE, DUNNE, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Genéricos, biosimilares y marcas: competir sin confundir',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 3 del Curso de Fundamentos del Marketing Farmacéutico. Marcas, genéricos y biosimilares compiten por el mismo paciente. En esta clase vas a aprender qué los hace distintos y cómo comunicarlo sin exagerar ni sembrar dudas que la evidencia no sostiene.',
  },
  objetivo: 'Al terminar vas a poder explicar en qué se parecen y en qué se diferencian un medicamento de marca, un genérico y un biosimilar, y comunicarlo sin sembrar desconfianza injustificada.',
  gancho: {
    titulo: '«No es lo mismo»',
    texto: 'Navarro coordina el marketing de un laboratorio de genéricos en Pasto. Un médico le cuenta que un representante de la marca original le dijo que «los genéricos no son lo mismo». Su propio equipo de ventas quiere responder con una pieza que diga que el genérico es «idéntico en todo». ¿Cuál de las dos frases es correcta?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/disposicion-a-prescribir-genericos-y-biosimilares.webp', ancho: 727, alto: 387,
      credito: { fuente: 'Binder L, Zeitlinger M. Eur J Clin Pharmacol. 2023;80(3):355–66, figura 3', url: 'https://doi.org/10.1007/s00228-023-03603-3', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés que comparan la disposición de médicos de Viena a prescribir genéricos y biosimilares, desde siempre que sea posible hasta nunca.',
      pie: 'Respuestas de médicos de Viena: siempre que sea posible, as often as possible; como terapia inicial sin cambiar, as initial therapy; con reticencia, reluctant; tratando de evitarlos, eager to avoid; y nunca, never. El 10,9 % nunca prescribe biosimilares, frente al 1,4 % en genéricos [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/requisitos-de-aprobacion-de-innovador-y-generico.webp', ancho: 600, alto: 610,
      credito: { fuente: 'Dunne S, Shannon B, Dunne C, et al. BMC Pharmacol Toxicol. 2013;14:1, figura 1', url: 'https://doi.org/10.1186/2050-6511-14-1', licencia: 'CC BY 2.0' },
      alt: 'Comparación en inglés de los requisitos de aprobación de un medicamento innovador y de un genérico en Estados Unidos: los estudios en animales y en humanos del innovador se reemplazan por la bioequivalencia en el genérico.',
      pie: 'A la izquierda, el innovador, o NDA; a la derecha, el genérico, o ANDA. Ambos presentan química, fabricación, controles, etiquetado y pruebas. El genérico no repite estudios en animales ni ensayos clínicos: demuestra bioequivalencia, o bioequivalence, con el original [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si un genérico tiene el mismo principio activo que la marca, ¿por qué crees que algunos médicos todavía desconfían de él?', respuesta: 'Las encuestas muestran que buena parte de los profesionales sigue escéptica y conoce poco sobre genéricos y biosimilares; la desconfianza suele venir más de la falta de información que de la evidencia.' },
  ],
  objetivos: [
    'Diferenciar un genérico de un biosimilar por lo que cada uno debe demostrar.',
    'Explicar qué es la bioequivalencia y qué rango exige la norma colombiana.',
    'Reconocer por qué los profesionales desconfían de genéricos y biosimilares.',
    'Comunicar la diferencia entre productos sin sembrar desconfianza injustificada.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Genérico', definicion: 'Producto multifuente con el mismo principio activo del original, que debe cumplir sus mismos estándares de calidad, eficacia y seguridad [2].' },
    { icono: 'Scale', termino: 'Bioequivalencia', definicion: 'Similitud de la velocidad y la magnitud de absorción de dos productos, a un grado tal que se espera que sus efectos sean esencialmente similares [2].' },
    { icono: 'Layers', termino: 'Biosimilar', definicion: 'Medicamento biológico aprobado por la ruta de comparabilidad tras demostrar que es altamente similar a uno de referencia [3].' },
    { icono: 'AlertTriangle', termino: 'Efecto nocebo', definicion: 'Empeoramiento sin explicación médica que aparece tras un cambio de tratamiento, ligado a las preocupaciones del paciente [4].' },
  ],
  mapa: {
    centro: 'Marca, genérico, biosimilar',
    ramas: [
      { titulo: 'Genérico', icono: 'Pill', nodos: ['Mismo principio activo', 'Bioequivalencia', 'Excipientes pueden variar'] },
      { titulo: 'Biosimilar', icono: 'Layers', nodos: ['Altamente similar', 'Comparabilidad', 'Farmacovigilancia activa'] },
      { titulo: 'Percepción', icono: 'Users', nodos: ['Escepticismo', 'Poco conocimiento', 'Efecto nocebo'] },
      { titulo: 'Comunicación', icono: 'ShieldCheck', nodos: ['Publicidad comparativa veraz', 'Sin exagerar', 'Sin desacreditar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres productos, tres caminos',
      parrafos: [
        'Cuando vence la patente, pueden llegar versiones sin marca del medicamento original. Una encuesta europea lo resume así: los genéricos y los biosimilares vienen de medicamentos muy distintos, pero cumplen el mismo propósito [1]. Su menor costo reduce la carga financiera del sistema de salud y aumenta la competencia [1]. Una revisión estima que, solo en 2010, el uso de genéricos le ahorró 158.000 millones de dólares al sistema de salud de Estados Unidos [5]. La misma revisión advierte que el costo de un genérico varía mucho entre países y según la molécula, así que el ahorro no siempre aparece [5].',
        'La diferencia está en el origen. Los genéricos derivan de medicamentos de síntesis química [1]. Contienen el mismo principio activo, en la misma dosis y en una forma farmacéutica comparable. Los excipientes, el empaque, la vida útil y el proceso de fabricación pueden ser diferentes [1].',
        'Los biológicos son otra historia. Se producen con sistemas de expresión y procesos que el Decreto 1782 de 2014 exige describir en detalle [3]. Por eso una copia no puede ser idéntica, y la norma habla de un medicamento altamente similar [3].',
      ],
    },
    {
      titulo: 'Qué debe demostrar un genérico',
      parrafos: [
        'Un genérico no repite el desarrollo del original. En Estados Unidos debe tener el mismo principio activo, aunque los ingredientes inactivos pueden variar [5]. También debe ser idéntico en concentración, forma farmacéutica y vía, tener las mismas indicaciones y ser bioequivalente [5].',
        'En Colombia, la Resolución 1124 de 2016 recoge la guía de la Organización Mundial de la Salud. Los productos multifuente tienen que cumplir los mismos estándares de calidad, eficacia y seguridad exigidos al producto innovador [2]. Además, debe existir evidencia razonable de que son terapéuticamente equivalentes [2].',
        'La prueba central es la bioequivalencia. Se compara cuánto y qué tan rápido se absorbe el principio activo de cada producto [2]. El intervalo de confianza del 90 % de la relación entre ambos debe quedar entre 80,00 % y 125,00 % [2]. Si el principio activo tiene un índice terapéutico estrecho, el rango se restringe a 90,00 % y 111,11 % [2].',
        'No todos los productos presentan este estudio. El anexo técnico 2 de la resolución trae el listado de principios activos que deben presentarlo, cada uno con su producto de referencia [2]. Entre ellos están la levotiroxina, la carbamazepina, la fenitoína y la warfarina [2]. El estudio también se exige a ciertas formas farmacéuticas, como las tabletas o cápsulas de liberación programada y los parenterales de liberación prolongada [2]. En otros productos, como las soluciones parenterales acuosas, la equivalencia se garantiza con la composición y las buenas prácticas de manufactura [2].',
      ],
    },
    {
      titulo: 'Qué debe demostrar un biosimilar',
      parrafos: [
        'La bioequivalencia no sirve para los biológicos. La Resolución 1124 de 2016 excluye expresamente las vacunas, los derivados de la sangre y los productos fabricados por biotecnología [2]. Su evaluación la regula el Decreto 1782 de 2014.',
        'El decreto define tres rutas: el expediente completo, la comparabilidad y la abreviada de comparabilidad [3]. La comparabilidad es un proceso escalonado. Compara calidad, seguridad y eficacia con un medicamento de referencia para demostrar que es altamente similar [3].',
        'La ruta no cambia la exigencia. El estándar de calidad, seguridad y eficacia no depende de la ruta, y la evaluación se hace con el mismo rigor [3]. Todo solicitante presenta pruebas de identidad, potencia, pureza e inmunogenicidad, además de un plan de gestión de riesgo [3].',
        'La vigilancia sigue después del registro. El titular de un biológico debe tener un programa de farmacovigilancia activa y entregar informes periódicos de seguridad al Invima [3]. Aquí el nombre comercial cumple una función sanitaria. Para atribuir una reacción adversa al producto correcto hay que registrar la marca y el lote, no solo el nombre del principio activo [4].',
      ],
    },
    {
      titulo: 'Lo que piensan los profesionales',
      parrafos: [
        'La evidencia de equivalencia no siempre convence. En una encuesta de Viena participaron 282 médicos y 311 enfermeras graduadas [1]. En Austria el farmacéutico no puede cambiar un medicamento por otro equivalente, así que la elección queda en manos del médico [1]. El 63 % creía que los genéricos eran clínicamente equivalentes al original, y el 62 % lo creía de los biosimilares [1].',
        'El conocimiento era bajo. En promedio respondieron bien 1,6 de cuatro preguntas sobre genéricos y solo 0,87 de cuatro sobre biosimilares [1]. Solo el 50,7 % de los médicos identificó la definición correcta de biosimilar [1].',
        'La figura de portada muestra el efecto en la prescripción. El 30,5 % de los médicos prescribía biosimilares con reticencia, y el 10,9 % nunca los usaba [1]. En genéricos, solo el 1,4 % nunca los usaba [1]. Los participantes de más edad parecían un poco más escépticos frente a los genéricos [1]. Los autores concluyen que una mejor educación del personal podría aumentar la aceptación [1].',
        'Hay también objeciones prácticas. En Australia, una encuesta telefónica de 1995 preguntó a 71 médicos generales por la sustitución con genéricos [5]. El 39 % se opuso, el 31 % la aceptó y el 30 % se mostró ambivalente [5]. Entre quienes se oponían, la razón más citada fue la confusión de los pacientes mayores por los colores y formas distintos de los genéricos [5]. Los autores anotan que el empaque de un original también puede cambiar según el país de donde se importe [5]. Y cuando el paciente recibe una marca genérica diferente en cada visita, el farmacéutico debe explicarle que es el mismo medicamento [5].',
      ],
    },
    {
      titulo: 'El paciente también escucha',
      parrafos: [
        'La desconfianza tiene efectos clínicos. Un estudio holandés invitó a 146 pacientes a cambiar de infliximab original a biosimilar, y 125 aceptaron con consentimiento informado [4]. Tenían enfermedad inflamatoria intestinal o enfermedades reumáticas: 73 con enfermedad de Crohn, 28 con colitis ulcerosa y 24 con artritis o espondilitis [4].',
        'Tras una mediana de cuatro infusiones en nueve meses, no hubo cambios significativos en eficacia ni en seguridad [4]. Aun así, el 12,8 % de los pacientes tuvo una respuesta nocebo, con un seguimiento mínimo de seis meses tras el cambio [4].',
        'Los autores insisten en la decisión compartida entre médico y paciente, sobre todo cuando pesan solo razones económicas [4]. Sugieren que informar al paciente y registrar sus resultados podría reducir esa respuesta [4]. Un mensaje que siembra dudas sin base hace daño real.',
      ],
    },
    {
      titulo: 'Competir sin confundir',
      parrafos: [
        'La norma da el marco. La Resolución 1896 de 2023 exige que la promoción sea precisa, equilibrada, honesta, objetiva y completa [6]. Y exige sujetarse a la verdad en la publicidad comparativa con productos de la competencia de características semejantes [6].',
        'También prohíbe la publicidad que, por implicación, omisión, ambigüedad o exageración, induzca a error o confusión [6]. Esto vale para las dos frases del gancho. «No es lo mismo», dicho sin datos, siembra una duda que la norma de bioequivalencia no sostiene. «Idéntico en todo» exagera, porque los excipientes y el aspecto pueden variar [5].',
        'La comunicación honesta tiene tres partes. Explica lo que se demostró, sea bioequivalencia o comparabilidad. Reconoce las diferencias reales, como un excipiente distinto, que importan a ciertos pacientes [5]. Y compite con atributos verificables: disponibilidad, presentación, servicio o precio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Marca, genérico y biosimilar frente a frente',
      alt: 'Tabla que compara el origen, la prueba que exige la norma y la vigilancia de un medicamento original, un genérico y un biosimilar.',
      columnas: ['Producto', 'Origen', 'Qué demuestra', 'Norma colombiana'],
      filas: [
        ['Original o innovador', 'Síntesis química o biotecnología', 'Ensayos preclínicos y clínicos completos', 'Evaluación farmacológica'],
        ['Genérico', 'Síntesis química', 'Bioequivalencia, si está en el listado', 'Resolución 1124 de 2016'],
        ['Biosimilar', 'Biotecnología', 'Comparabilidad con un biológico de referencia', 'Decreto 1782 de 2014'],
      ],
      fuente: 'Resolución 1124 de 2016 [2]; Decreto 1782 de 2014 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Lo que saben los profesionales',
      alt: 'Barras con el promedio de respuestas correctas sobre cuatro preguntas: 1,6 en genéricos y 0,87 en biosimilares.',
      eje: 'Respuestas correctas, de cuatro preguntas',
      barras: [
        { etiqueta: 'Genéricos', valor: 1.6, rotulo: '1,6 de 4', tono: 'normal' },
        { etiqueta: 'Biosimilares', valor: 0.87, rotulo: '0,87 de 4', tono: 'alerta' },
      ],
      nota: 'Médicos y enfermeras de hospitales y consultorios de Viena, Austria.',
      fuente: 'Binder y Zeitlinger, 2024 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Qué prueba debe presentar la copia?',
      alt: 'Flujo de dos preguntas para saber si una copia de un medicamento demuestra bioequivalencia o comparabilidad.',
      preguntas: [
        {
          pregunta: '¿El original es un medicamento biológico?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La copia sigue una de las tres rutas del Decreto 1782 de 2014 [3].', tono: 'alerta' },
            { cuando: 'No, es de síntesis química', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿El principio activo o la forma farmacéutica está en el anexo técnico 2?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Presenta un estudio de bioequivalencia frente al comparador de referencia [2].', tono: 'bien' },
            { cuando: 'No', hacer: 'Cumple los estándares de calidad sin ese estudio específico [2].', tono: 'normal' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Dos errores simétricos',
      texto: 'Decir «no es lo mismo» sin datos siembra una desconfianza que la evidencia no sostiene. Decir «idéntico en todo» exagera. La comunicación veraz explica qué se demostró y reconoce las diferencias reales.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué puede ser diferente entre un genérico y su original?',
      opciones: [
        { texto: 'El principio activo, siempre que la dosis sea la misma.', correcta: false, retro: 'El principio activo debe ser el mismo.' },
        { texto: 'Los excipientes, el empaque y el proceso de fabricación.', correcta: true, retro: 'Correcto. Eso puede variar [1].' },
        { texto: 'La vía de administración, si se demuestra eficacia.', correcta: false, retro: 'La vía debe ser la misma.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué rango de bioequivalencia exige la Resolución 1124 de 2016 para un principio activo de índice terapéutico estrecho?',
      opciones: [
        { texto: 'Entre 80,00 % y 125,00 %, igual que los demás.', correcta: false, retro: 'Ese es el rango general.' },
        { texto: 'Entre 90,00 % y 111,11 % del producto de referencia.', correcta: true, retro: 'Exacto. El rango se restringe [2].' },
        { texto: 'Ninguno, porque esos productos no se copian.', correcta: false, retro: 'La levotiroxina y la warfarina están en el listado.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En la encuesta de Viena, ¿qué porcentaje de médicos nunca prescribía biosimilares?',
      opciones: [
        { texto: 'El 10,9 %, frente al 1,4 % en genéricos.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'Ninguno, porque todos los aceptaban como terapia inicial.', correcta: false, retro: 'Hubo más reticencia con los biosimilares.' },
        { texto: 'Más de la mitad de los médicos encuestados.', correcta: false, retro: 'Fue una minoría, aunque mayor que en genéricos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira un medicamento del listado', texto: 'La levotiroxina tiene índice terapéutico estrecho y está en el listado de bioequivalencia. Revisa su ficha.', boton: 'Ver la levotiroxina', ruta: '/vademecum/levotiroxina' },
    { titulo: 'Repasa la farmacología general', texto: 'Absorción, biodisponibilidad e índice terapéutico son la base para entender la bioequivalencia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Navarro corrige la pieza de su equipo',
    enunciado: 'El equipo propone una pieza para médicos que diga: «Nuestro genérico es idéntico en todo al original».',
    pasos: [
      { titulo: 'Verificar', accion: 'Revisa si el producto está en el listado y si tiene el estudio de bioequivalencia aprobado.', porque: 'Es la prueba que la norma exige para esos principios activos [2].' },
      { titulo: 'Corregir la exageración', accion: 'Cambia «idéntico en todo» por «bioequivalente al producto de referencia».', porque: 'Los excipientes y el aspecto pueden variar [5].' },
      { titulo: 'Informar la diferencia', accion: 'Incluye la lista de excipientes y una nota para pacientes con intolerancias.', porque: 'Algunos excipientes tienen efectos adversos o contraindicaciones [5].' },
      { titulo: 'No atacar', accion: 'Elimina cualquier frase que desacredite a la marca sin datos.', porque: 'La comparación debe sujetarse a la verdad [6].' },
    ],
    conclusion: 'La pieza final explica la bioequivalencia, informa los excipientes y compite con disponibilidad y presentación, sin exagerar ni desacreditar.',
  },
  practica: {
    titulo: 'El cambio a un biosimilar',
    objetivo: [1, 3, 4],
    enunciado: 'Una clínica va a cambiar a sus pacientes de un biológico original a un biosimilar por razones de costo. Te piden preparar la información para médicos y pacientes.',
    preguntas: [
      '¿Qué debió demostrar el biosimilar para obtener su registro?',
      '¿Qué riesgo aparece si el cambio se comunica mal?',
      '¿Qué recomienda la evidencia para el proceso de cambio?',
    ],
    pistas: [
      'Piensa en la ruta de comparabilidad.',
      'Revisa el estudio con infliximab.',
      'Mira cómo se hizo el cambio en ese estudio.',
    ],
    solucion: [
      'Que es altamente similar al de referencia en calidad, seguridad y eficacia, con el mismo rigor que cualquier ruta [3].',
      'El efecto nocebo, que llegó al 12,8 % en el estudio con infliximab [4].',
      'Decisión compartida, consentimiento informado y seguimiento de los resultados [4].',
    ],
  },
  caso: {
    titulo: 'La respuesta al representante',
    objetivo: [4],
    contexto: 'El médico de Pasto le pide a Navarro una respuesta corta a la frase «los genéricos no son lo mismo».',
    pregunta: '¿Qué responde Navarro?',
    opciones: [
      { texto: 'Que la marca original también tiene defectos y es más cara.', correcta: false, retro: 'Desacreditar sin datos repite el error del otro lado.' },
      { texto: 'Que su producto demostró bioequivalencia y le comparte el estudio.', correcta: true, retro: 'Correcto. Responde con evidencia verificable [2].' },
      { texto: 'Que su genérico es idéntico en todo, incluso en el color.', correcta: false, retro: 'El aspecto y los excipientes pueden variar.' },
    ],
  },
  errores: [
    { error: 'Decir que un genérico es idéntico en todo al original.', correccion: 'Los excipientes, el empaque y el proceso pueden variar [1].' },
    { error: 'Insinuar que los genéricos no funcionan sin presentar datos.', correccion: 'Los productos multifuente deben cumplir los mismos estándares de calidad, eficacia y seguridad [2].' },
    { error: 'Llamar genérico a un biosimilar.', correccion: 'El biosimilar demuestra comparabilidad, no bioequivalencia [3].' },
    { error: 'Cambiar a un paciente de biológico sin explicarle nada.', correccion: 'La decisión compartida puede reducir la respuesta nocebo [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué ruta permite registrar un biosimilar en Colombia?', respuesta: 'La de comparabilidad o la abreviada de comparabilidad, según el Decreto 1782 de 2014.' },
    { objetivo: 2, pregunta: '¿Qué rango general de bioequivalencia exige la Resolución 1124 de 2016?', respuesta: 'Que el intervalo de confianza del 90 % quede entre 80,00 % y 125,00 %.' },
    { objetivo: 3, pregunta: '¿Cuántas preguntas sobre biosimilares respondieron bien, en promedio, los profesionales de Viena?', respuesta: '0,87 de cuatro.' },
    { objetivo: 4, pregunta: '¿Qué exige la Resolución 1896 de 2023 a la publicidad comparativa?', respuesta: 'Sujetarse a la verdad frente a productos de la competencia con características semejantes.' },
  ],
  resumen: [
    'Un genérico tiene el mismo principio activo del original, y puede variar en excipientes, empaque y fabricación [1].',
    'La bioequivalencia exige un intervalo entre 80,00 % y 125,00 %, más estrecho si el índice terapéutico es estrecho [2].',
    'Un biosimilar demuestra que es altamente similar por la ruta de comparabilidad, con el mismo rigor [3].',
    'El escepticismo de los profesionales y el efecto nocebo muestran el costo de comunicar mal [1,4].',
    'La publicidad comparativa debe ser veraz: sin desacreditar y sin exagerar [6].',
  ],
  referencias: [BINDER, RES1124, DEC1782, BOONE, DUNNE, RES1896],
  keywords: ['genéricos', 'biosimilares', 'bioequivalencia', 'efecto nocebo', 'publicidad comparativa', 'marketing farmacéutico'],
};
