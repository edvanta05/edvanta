/**
 * Expediente de fuentes del curso de cosméticos para visitadores médicos.
 * Solo fuentes: aquí no hay clases, ni marcas, ni nombres de laboratorio.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - Qué rige hoy (31 de diciembre de 2026): c1 (Decisión 833), en vigor desde el
 *   1 de marzo de 2021, con el artículo 9 cambiado por c3 (2025). La
 *   reglamentan c4 (notificación), c5 (microbiología), c6 (fabricación) y c7, c8
 *   y c9 (etiquetado, desde el 17 de diciembre de 2025).
 * - La Decisión 516 (c2) quedó derogada, salvo seis artículos y su anexo 2, que
 *   valían «hasta que» entraran los reglamentos de etiquetado y de fabricación.
 *   Los dos ya entraron (c6 y c8). Que esos artículos dejaron de regir es una
 *   conclusión sacada de esos textos: el normograma del INVIMA todavía los
 *   muestra como vigentes.
 * - Una notificación dada con la 516 sigue valiendo hasta su fecha de
 *   vencimiento (c1). Si se modifica o se renueva, pasa a cumplir la 833. Para
 *   la etiqueta, c7 dice lo mismo.
 * - La notificación NO es un registro sanitario ni prueba que el producto sirva:
 *   es un aviso bajo declaración jurada (c1).
 * - «Relajante», «alivia el dolor» y «antiinflamatorio»: c10 da por no válidos los
 *   nombres que hablan de dolor, inflamación o relajar el músculo, y no deja
 *   decir que un cosmético actúa sobre músculos o articulaciones. c12 saca de los
 *   cosméticos la reducción del estrés, el sueño y el ánimo. No se encontró un
 *   texto del INVIMA que diga si la palabra «relajante», sola, se puede usar. Ver
 *   qué quedó escrito en la notificación antes de enseñarla.
 * - Publicidad: no pide permiso previo (c11), pero responde el titular y se puede
 *   suspender (c1, c12). La Resolución 1896 de 2023 es para medicamentos y
 *   fitoterapéuticos (c17): no nombra los cosméticos.
 * - Muestras: las «muestras sin valor comercial» de c1 son para estudios de
 *   mercado o investigación y circulan sin notificación. No son la muestra que se
 *   deja en un consultorio. No se encontró una norma que regule esa entrega.
 * - Dádivas: la ley que las prohíbe ya está en norma.mjs. Su lista nombra
 *   medicamentos, insumos, dispositivos y equipos, no cosméticos. No se debe leer
 *   como un permiso: lo define quien lleve lo jurídico.
 * - Efectos adversos: c1 obliga al titular a informar los comprobados que vengan de
 *   incumplir la norma, sin dar un plazo. No se encontró en Colombia un plazo ni un formato propio para
 *   cosméticos. Los plazos de los medicamentos no se le prestan a los cosméticos.
 * - Dónde se reporta una reacción: c53 (agosto de 2026) manda usar el formulario de
 *   PQRSD, el mismo de las denuncias de c12. c13 habla de «reportes en línea».
 * - Cannabis: c11 tiene una errata («THC > al 1%» para el ingrediente). La misma
 *   página dice varias veces que debe ser menor del 1 %. En el producto
 *   terminado, menor de 0,2 % (c11, c15). El decreto 811 de 2021 se cita por el
 *   texto compilado (c14); el Decreto 1138 de 2025 no cambió esa definición.
 * - Aceite de semilla de cannabis sobre la piel: SÍ hay un ensayo con 90 personas
 *   con artrosis de rodilla (c49, a favor), y una revisión oficial de Estados
 *   Unidos que lo incluye y califica la evidencia de insuficiente (c50). Eso no
 *   autoriza a prometer nada en un cosmético (c1, c11).
 * - Límites de ingredientes: c1 acepta cuatro listas y manda usar la menos
 *   restrictiva. Por eso el 0,06 % de salicilato de metilo de c18 es ley en la
 *   Unión Europea, no un tope automático en Colombia. c20 (Estados Unidos) no fija
 *   un número. No se pudo abrir la lista del Personal Care Products Council.
 *   Mentol y alcanfor no tienen tope en c18: solo obligan a declararse.
 * - Salicilato de metilo en menores: c18 lo prohíbe en menores de 6 años (salvo en
 *   dentífricos); c19, más nueva, considera seguro hasta 0,02 % de 0 a 3 años.
 *   c19 es una opinión científica: a la fecha la ley sigue siendo c18.
 * - Diferencia con un medicamento: c21, c22, c23 y c24 son de MEDICAMENTOS con
 *   los mismos tres ingredientes. Sirven para mostrar riesgos y concentraciones.
 *   Sus indicaciones no se le prestan al cosmético, y sus advertencias no
 *   sustituyen las de la etiqueta notificada.
 * - Edad mínima: c21 (Estados Unidos) pone el corte en 2 años; c22 y c23 (España),
 *   en 12 años; c26 (Europa, aceite de menta), prohíbe en menores de 2. Van juntas.
 * - Cuánto se absorbe: c32 ve poca absorción con parches; c33 ve bastante
 *   salicilato con una pomada al 12,5 %; c31 ve más del triple con ejercicio y
 *   calor; c37 mide ácido salicílico, no salicilato de metilo. No se contradicen:
 *   cambia el producto, la dosis y la piel.
 * - Warfarina: c34 y c35 son casos, no ensayos. Muestran que puede pasar, no cada
 *   cuánto pasa. c36 es una revisión.
 * - c27 habla de supositorios. Lo que dice de la piel es una frase aparte.
 * - Cifras de alergia: c41 es población general de varios países; c42 son pacientes
 *   de 12 países de Europa que ya iban a hacerse pruebas de parche; c44 son 82
 *   pacientes de Bogotá con sospecha de fotoalergia. No se comparan entre sí.
 * - c16 es de 1998 y buena parte quedó reemplazada por las normas andinas (el
 *   registro sanitario de cosméticos pasó a ser la NSO). Se usa solo para la
 *   frontera con el medicamento; la regla vigente es la de c1.
 * - c18 se leyó en el repositorio de publicaciones de la Unión Europea
 *   (publications.europa.eu); el enlace lleva al mismo texto en EUR-Lex.
 * - c47: marcar el número antes de publicarlo, para confirmar que sigue activo.
 * - c5: en la página, los exponentes salen como «102» y «103» (son 10² y 10³) y el
 *   signo de los límites fisicoquímicos sale como «=». Ver el original para
 *   citarlos.
 * - c9 se leyó en una copia de la resolución en otro sitio: la Gaceta oficial no
 *   abrió. El INVIMA confirma el cambio en c10 y en su sala de prensa.
 *
 * Lo que no se pudo abrir: la Gaceta 5717 (original de c9), la Resolución 227 de
 * 2022 (cannabis, citada por el INVIMA en c11), el aviso de la FDA de 2012 sobre
 * quemaduras con analgésicos tópicos (retirado de su sitio) y la página de
 * toxicología del Instituto Nacional de Salud. No se usan. La Circular 1000-001-23
 * del INVIMA sobre cannabis está escaneada: se leyó y dice lo mismo que c11, por
 * eso no se copia de ella.
 */
const inv = 'https://normograma.invima.gov.co/compilacion/docs/';
const pm = 'https://pubmed.ncbi.nlm.nih.gov/';

export const FUENTES = {
  // ─── Norma vigente ─────────────────────────────────────────────────────────
  c1: {
    cita: 'Comisión de la Comunidad Andina. Decisión 833 de 2018, Armonización de Legislaciones en materia de Productos Cosméticos (con las modificaciones de las Decisiones 851, 857 y 944). Gaceta Oficial 3450; 26 de noviembre de 2018.',
    url: `${inv}decision_comisioncandina_dec833.htm`,
    dice: [
      { es: 'Qué es un cosmético (Comunidad Andina): algo que se pone en la superficie del cuerpo, los dientes o la boca para limpiar, perfumar, mejorar el aspecto, proteger, mantener en buen estado o corregir el olor.', literal: 'con el fin exclusivo o principal de limpiarlos, perfumarlos, modificar o mejorar su aspecto, protegerlos, mantenerlos en buen estado o corregir los olores corporales.' },
      { es: 'Qué no es: lo que se usa para prevenir, tratar o diagnosticar enfermedades, ni lo que se traga, se inhala, se inyecta o se implanta.', literal: 'No se consideran productos cosméticos aquellas sustancias o formulaciones destinadas a la prevención, tratamiento o diagnóstico de enfermedades, o destinados a ser ingeridos, inhalados, inyectados o implantados en el cuerpo humano.' },
      { es: 'Un cosmético no puede declarar indicaciones terapéuticas.', literal: 'Los productos cosméticos no podrán declarar indicaciones terapéuticas ni otra que contravenga su definición.' },
      { es: 'Para venderse necesita Notificación Sanitaria Obligatoria (NSO).', literal: 'Los productos cosméticos requieren para su comercialización en la Subregión, de la Notificación Sanitaria Obligatoria (NSO).' },
      { es: 'La NSO es un aviso a la autoridad, bajo declaración jurada, de que el producto se va a vender.', literal: 'Se entiende por NSO la comunicación en la cual se informa a las Autoridades Nacionales Competentes, bajo declaración jurada, que un producto cosmético será comercializado' },
      { es: 'La NSO dura siete años.', literal: 'El plazo de vigencia de la NSO será de siete años, contados desde la fecha de asignación del código de identificación de la misma.' },
      { es: 'Si cambia la naturaleza o la función del producto, hace falta una NSO nueva.', literal: 'aquellas que impliquen cambios en la naturaleza o función del producto, requieren una nueva NSO.' },
      { es: 'Los ingredientes deben cumplir las listas internacionales: FDA, Personal Care Products Council, Unión Europea y Cosmetics Europe.', literal: 'deberán cumplir con los listados internacionales sobre ingredientes que pueden incorporarse o no a los productos cosméticos y sus correspondientes funciones y restricciones o condiciones de uso.' },
      { es: 'Si las listas no coinciden, se usa la menos restrictiva, mientras la autoridad no diga otra cosa.', literal: 'los Países Miembros utilizarán el listado menos restrictivo.' },
      { es: 'Publicidad: la autoridad revisa que no se le atribuyan al cosmético propiedades curativas o terapéuticas.', literal: 'que en la publicidad y promoción de los productos cosméticos, no se atribuyan características, propiedades o acciones que no posean, o que excedan de las funciones cosméticas, o que indiquen propiedades curativas, terapéuticas o afirmaciones en salud que induzcan a error o confusión al consumidor con otra categoría de productos' },
      { es: 'Incumplir esa regla trae medidas de seguridad y sanciones.', literal: 'El incumplimiento de las disposiciones establecidas en el artículo anterior, derivarán en la aplicación de medidas de seguridad sanitaria y las sanciones' },
      { es: 'Efectos adversos: el titular informa a la autoridad y responde por los comprobados. El artículo no da un plazo.', literal: 'informará a la Autoridad Nacional Competente y responderá por los efectos adversos comprobados que sobre la salud individual o colectiva pueda generarse en la población usuaria de los productos cosméticos' },
      { es: 'Las muestras que circulan sin NSO son solo para estudios de mercado o investigación.', literal: 'podrán circular en los Países Miembros sin código de NSO, con propósito de estudios de mercado o investigación y desarrollo, siempre y cuando no sean destinadas a fines comerciales lucrativos.' },
      { es: 'Se puede suspender la NSO si el producto no corresponde a la definición de cosmético.', literal: 'Cuando el producto no corresponde a un producto cosmético de acuerdo a la definición establecida en la presente Decisión' },
      { es: 'También si un ingrediente restringido pasa la concentración permitida.', literal: 'Cuando el ingrediente restringido se encuentra por encima de las concentraciones permitidas en los listados del artículo 4' },
      { es: 'La Decisión 833 rige desde el 1 de marzo de 2021.', literal: 'La Decisión 833 entrará en vigencia el 1 de marzo de 2021' },
      { es: 'Una NSO anterior (hecha con la Decisión 516) vale hasta su fecha de vencimiento.', literal: 'mantendrán su vigencia hasta su respectiva fecha de vencimiento.' },
      { es: 'De la Decisión 516 quedaron seis artículos y el anexo 2, solo hasta que entraran los reglamentos de etiquetado y fabricación.', literal: 'Deróguese parcialmente la Decisión 516, quedando vigente sólo los artículos 18, 19, 20, 22, 29, 33 y su Anexo 2, hasta que entren en vigencia los reglamentos técnicos andinos sobre etiquetado y BPM de productos cosméticos.' },
    ],
  },
  c2: {
    cita: 'Comisión de la Comunidad Andina. Decisión 516 de 2002, Armonización de Legislaciones en materia de Productos Cosméticos [derogada parcialmente por la Decisión 833]. Gaceta Oficial 771; 14 de marzo de 2002.',
    url: `${inv}decision_comisioncandina_dec516.htm`,
    dice: [
      { es: 'El INVIMA marca derogado el artículo que definía el cosmético en la Decisión 516.', literal: 'Artículo derogado por la disposición final 3 de la Decisión 833 de 2018.' },
      { es: 'La definición anterior incluía «prevenir» el olor corporal; la de hoy solo habla de corregirlo.', literal: 'con el fin de limpiarlos, perfumarlos, modificar su aspecto y protegerlos o mantenerlos en buen estado y prevenir o corregir los olores corporales.' },
      { es: 'La Decisión 516 tampoco dejaba atribuir efectos terapéuticos: no es una regla nueva.', literal: 'no se podrán atribuir efectos terapéuticos a los productos cosméticos' },
    ],
  },
  c3: {
    cita: 'Comisión de la Comunidad Andina. Decisión 944 de 2025, que sustituye el artículo 9 de la Decisión 833. Gaceta Oficial 5663; 24 de junio de 2025.',
    url: `${inv}decision_comisioncandina_dec944.htm`,
    dice: [
      { es: 'Cambió en 2025 lo que se entrega para notificar un cosmético.', literal: 'Sustituir el artículo 9 de la Decisión 833' },
      { es: 'Rige desde que se publicó (junio de 2025).', literal: 'La presente Decisión entrará en vigencia a partir de la fecha de su publicación en la Gaceta Oficial del Acuerdo de Cartagena.' },
      { es: 'El nombre debe ir con la función del producto y no confundir con otra clase de producto.', literal: 'Estos deben ser acordes a la función y características del producto y no inducir a engaño o confusión con otra clase de productos' },
      { es: 'Lo que se dice del producto se respalda con estudios, y esos estudios no pueden atribuirle efectos terapéuticos.', literal: 'En dichos estudios no se podrán atribuir efectos terapéuticos a los productos cosméticos' },
      { es: 'Hay que declarar cuánto lleva de cada sustancia restringida y de los ingredientes que hacen el efecto cosmético.', literal: 'Adicionalmente se requerirá la declaración cuantitativa para aquellas sustancias de uso restringido y los ingredientes de la composición básica que ejerzan su acción cosmética' },
    ],
  },
  c4: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2108 de 2019, Reglamento de la Decisión 833. Lima: Comunidad Andina; 12 de noviembre de 2019 [copia publicada por el INVIMA].',
    url: 'https://www.invima.gov.co/invima_website/static/attachments/cosmeticos_cosmeticos/Resolucion_2108_Reglamento_833.pdf',
    dice: [
      { es: 'Qué es un aceite como forma cosmética (Comunidad Andina): graso, espeso y líquido, que no se mezcla con agua.', literal: 'ACEITE: Sustancia inmiscible con agua; grasosa, viscosa y líquida a temperatura ambiente.' },
    ],
  },
  c5: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2120 de 2019, Reglamento Técnico Andino sobre Especificaciones Técnicas Microbiológicas de Productos Cosméticos (modificada por la Resolución 2151 de 2020). Gaceta Oficial 3912; 26 de febrero de 2020.',
    url: `${inv}resolucion_sgcandina_rsg2120.htm`,
    dice: [
      { es: 'Límites de microbios vigentes desde el 1 de marzo de 2021.', literal: 'El presente Reglamento Técnico Andino entrará en vigencia el 01 de marzo de 2021.' },
      { es: 'Niños hasta 3 años, ojos y mucosas: máximo 5 × 10² (500) unidades por gramo o mililitro.', literal: 'Límite máximo 5 x 102 UFC/g ó ml.' },
      { es: 'Los demás cosméticos: máximo 5 × 10³ (5.000) unidades por gramo o mililitro.', literal: 'Límite máximo 5 x 103 UFC/g ó ml.' },
      { es: 'No puede haber Pseudomonas aeruginosa.', literal: 'Ausencia de Pseudomonas aeruginosa en 1 g ó ml.' },
      { es: 'Tampoco Escherichia coli (ni Staphylococcus aureus).', literal: 'Ausencia de Escherichia coli en 1 g ó ml.' },
      { es: 'Si va en los genitales externos, tampoco Candida albicans.', literal: 'deben cumplir con: Ausencia de Candida albicans.' },
      { es: 'Los productos que cumplen ciertas condiciones, como tener muy poca agua disponible, se presumen libres de contaminación.', literal: 'se presumirán que están libres de contaminación microbiológica' },
    ],
  },
  c6: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2206 de 2021, Reglamento Técnico Andino de Buenas Prácticas de Manufactura en Productos Cosméticos. Gaceta Oficial 4259; 17 de junio de 2021.',
    url: `${inv}resolucion_sgcandina_rsg2206.htm`,
    dice: [
      { es: 'Las reglas andinas de fabricación rigen desde el 17 de diciembre de 2023.', literal: 'Rige a partir del 17 de diciembre de 2023' },
      { es: 'Cumplirlas es obligatorio para tener el permiso de fabricar.', literal: 'exigirán el cumplimiento del presente Reglamento Técnico Andino de Buenas Prácticas de Manufactura, al otorgar la autorización sanitaria de funcionamiento o certificado de capacidad o permiso de funcionamiento' },
      { es: 'El certificado de buenas prácticas, en cambio, es voluntario.', literal: 'podrán solicitar la certificación de BPM de manera voluntaria' },
      { es: 'En Colombia ese certificado dura cinco años.', literal: 'cinco (05) años para Colombia' },
      { es: 'Toda queja se revisa y se investiga.', literal: 'Todas las quejas recibidas deben ser revisadas, investigadas y realizar su seguimiento, según corresponda.' },
      { es: 'Si hay un lote afectado, se le hace seguimiento completo.', literal: 'Se debe realizar un seguimiento completo y adecuado del lote afectado con una investigación.' },
      { es: 'Los retiros del mercado se informan a las autoridades.', literal: 'Se debe informar a las autoridades pertinentes sobre los retiros del producto del mercado.' },
    ],
  },
  c7: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2310 de 2022, Reglamento Técnico Andino para el Etiquetado de Productos Cosméticos. Gaceta Oficial 5095; 16 de diciembre de 2022.',
    url: `${inv}resolucion_sgcandina_rsg2310.htm`,
    dice: [
      { es: 'En la etiqueta no van textos ni dibujos que sugieran un efecto terapéutico.', literal: 'no se utilizarán textos o denominaciones, imágenes o cualquier otro símbolo figurativo que atribuyan propiedades terapéuticas, o afirmaciones en salud que induzcan a error o confusión al consumidor con otra categoría de productos.' },
      { es: 'Un producto notificado antes, que no se modifica ni se renueva, sigue con la etiqueta de su norma hasta que venza la NSO.', literal: 'continuarán cumpliendo con los requisitos establecidos en la normativa comunitaria con la cual se emitió el código de la NSO hasta su respectiva fecha de vencimiento.' },
    ],
  },
  c8: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2458 de 2024, que modifica la entrada en vigencia de la Resolución 2310. Gaceta Oficial 5599; 16 de diciembre de 2024.',
    url: `${inv}resolucion_sgcandina_rsg2458.htm`,
    dice: [
      { es: 'Las reglas nuevas de etiqueta rigen desde el 17 de diciembre de 2025.', literal: 'El presente Reglamento Técnico Andino entrará en vigencia el 17 de diciembre de 2025' },
    ],
  },
  c9: {
    cita: 'Secretaría General de la Comunidad Andina. Resolución 2540 de 2025, que modifica el Reglamento Técnico Andino para el Etiquetado de Productos Cosméticos. Lima: Comunidad Andina; 5 de noviembre de 2025 [copia en un sitio de terceros].',
    url: 'https://abcrepecev.com/hubfs/Avance%20Normativo/2025/resoluci%C3%B3n%202540%20de%20noviembre%205%20de%202025.pdf',
    dice: [
      { es: 'La etiqueta lleva la lista de ingredientes con su nombre internacional (INCI).', literal: 'International Nomenclature of Cosmetic Ingredients (INCI).' },
      { es: 'Van de mayor a menor cantidad.', literal: 'La lista de ingredientes se hará por orden decreciente de importancia ponderal al producto cosmético.' },
      { es: 'Los que están por debajo del 1 % pueden ir al final sin orden.', literal: 'Los ingredientes de concentración inferior al 1 % podrán mencionarse sin orden después de los que tengan una concentración superior al 1 %' },
      { es: 'También lleva las precauciones que pidan las listas internacionales.', literal: 'Las precauciones particulares de empleo sobre sustancias o ingredientes y las restricciones o condiciones de uso incluidas en las listas internacionales' },
      { es: 'Y las advertencias del fabricante, cuando corresponda.', literal: 'Advertencias, precauciones y restricciones del producto establecidas por el fabricante, cuando corresponda.' },
    ],
  },
  c10: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Guía de etiquetado de productos cosméticos. Bogotá: INVIMA; 2026.',
    url: 'https://intranet.invima.gov.co/biblioteca/preview/145041',
    dice: [
      { es: 'El INVIMA pone como ejemplo de etiqueta «mantener fuera del alcance de los niños».', literal: 'Mantener fuera del alcance de los niños.' },
      { es: 'El INVIMA (Colombia) da ejemplos de nombres que no valen para un cosmético: «Cero dolor» y «Antimicótico».', literal: 'CERO DOLOR ANTIMICÓTICO' },
      { es: 'Tampoco valen «Quitadolor» ni «Musclerelax» (relajante muscular).', literal: 'QUITADOLOR MUSCLERELAX' },
      { es: '«Adiós dolor», «antiinflamatorio», «cicatrizante» y «desinfectante» son palabras de otra clase de producto.', literal: 'Denominaciones como: “AdiósDolor”, “Antiinflamatorio” y “cicatrizante”, “desinfectante” atribuyen al producto efectos de tratamiento o curación de enfermedades, lo cual corresponde a otra categoría distinta a la de un producto cosmético.' },
      { es: 'Un cosmético no puede decir que actúa sobre músculos, huesos o articulaciones.', literal: 'producto cosmético no puede indicar acción sobre músculos, huesos, articulaciones, fosas nasales ni tejido adiposo.' },
      { es: 'Lo que se promete no puede sugerir beneficios terapéuticos.', literal: 'Una proclama cosmética NO DEBE sugerir o presentar beneficios terapéuticos o indicaciones que puedan confundir al consumidor con otras categorías de producto.' },
      { es: 'Los símbolos y las fotos también cuentan.', literal: 'símbolos e imágenes refuerzan una percepción terapéutica o médica.' },
      { es: 'INCI es el sistema internacional para nombrar los ingredientes cosméticos.', literal: 'sistema internacional estandarizado para nombrar los ingredientes cosméticos.' },
      { es: 'En Colombia el código de la NSO puede no estar en la etiqueta: el INVIMA lo sigue permitiendo.', literal: 'indicando que continúa acogiéndose a la eliminación del código NSO' },
      { es: 'Un problema de seguridad se informa al titular y al INVIMA.', literal: 'el Invima cuando se presenten defectos de calidad o problemas de seguridad por eventos adversos a la salud' },
      { es: 'Si cae en los ojos, se enjuaga con abundante agua (ejemplo de etiqueta del INVIMA).', literal: 'en caso de contacto, enjuagar con abundante agua.' },
    ],
  },
  c11: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Preguntas frecuentes: cosméticos, aseo y plaguicidas [Internet]. Bogotá: INVIMA [consultado el 31 de diciembre de 2026].',
    url: 'https://www.invima.gov.co/cosmeticos-aseo-plaguicidas/preguntas-frecuentes',
    dice: [
      { es: 'El plazo para agotar lo ya fabricado se puede prorrogar una sola vez, con sustento.', literal: 'el interesado podrá solicitar su prórroga a la ANC, por una única vez y hasta por un período igual' },
      { es: 'El INVIMA no da permiso previo para la publicidad de cosméticos, pero esta debe cumplir la Decisión 833.', literal: 'Actualmente no se emite autorización de publicidad para estos productos, sin embargo, esta debe cumplir con lo dispuesto en el numeral 2.26 del artículo 2, articulo 3 y articulo 48 de la Decisión 833 de 2018.' },
      { es: 'Prohibido decir que cura o trata, o confundir con otra clase de producto.', literal: 'Están prohibidas aquellas proclamas que indiquen propiedades curativas, terapéuticas o aquellas que induzcan a confusión con otra clase de productos (productos no cosméticos)' },
      { es: 'Tampoco se promete un beneficio cosmético que no esté en la NSO.', literal: 'Tampoco es posible hacer proclamas de bondades cosméticas que no hayan sido notificadas para el producto en su NSO.' },
      { es: 'Vencida la NSO, lo ya fabricado se puede vender máximo 12 meses.', literal: 'se podrán agotar existencias y comercializar durante un plazo máximo de 12 meses después de vencida la vigencia' },
      { es: 'Cannabis: solo se permiten promesas cosméticas, nada terapéutico.', literal: 'Únicamente se permiten proclamas de carácter cosmético. No se permiten bondades de tipo terapéutico ni otras de tipo no cosmético.' },
      { es: 'No se puede usar la imagen de la flor ni del fruto del cannabis.', literal: 'No se podría usar específicamente la imagen de la flor del cannabis o el fruto del cannabis.' },
      { es: 'THC: menos de 0,2 % en el producto terminado y menos de 1 % en el ingrediente.', literal: 'Para el producto terminado el THC debe estar por debajo de 0,2%' },
      { es: 'El «cannabis» como tal (la flor y el fruto) no puede ir en un cosmético.', literal: '""cannabis"" no puede incorporarse en cosméticos' },
      { es: 'Sí pueden ir el grano (la semilla procesada), otras partes de la planta y los derivados no psicoactivos.', literal: 'solamente pueden corresponder a grano (semilla procesada), componente vegetal' },
      { es: 'Si el cannabis se resalta en la etiqueta, debe estar en la fórmula notificada.', literal: 'se debe relacionar en la fórmula básica y debe corresponder al mismo ingrediente notificado en la formulación y demás documentación técnica' },
      { es: 'Hay que aportar análisis de THC de la materia prima y del producto terminado.', literal: 'Se deben aportar los certificados de análisis y de cuantificación de THC (Tetrahidrocannabinol) tanto en la materia prima como en el producto terminado.' },
    ],
  },
  c12: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Alerta sanitaria 274-2025: productos cosméticos promocionados con usos no autorizados. Bogotá: INVIMA; 10 de septiembre de 2025.',
    url: 'https://www.invima.gov.co/alertas-sanitarias/9599/pdf',
    dice: [
      { es: 'Los cosméticos no son para efectos terapéuticos, y el INVIMA pone como ejemplo desinflamar.', literal: 'los productos cosméticos no están previstos para brindar acciones o efectos terapéuticos (de prevención o tratamiento de enfermedades, problemas cardiacos y efectos desinflamatorios, recuperación tras tratamientos)' },
      { es: 'Tampoco para mejorar el sueño, bajar el estrés o mejorar el ánimo.', literal: 'mejora del sueño, reducción del estrés, equilibrio hormonal, mejora del estado de ánimo' },
      { es: 'El INVIMA suspendió las notificaciones de unos cosméticos que se promovían para inyectarse y con otros usos no autorizados.', literal: 'aplicación de la medida sanitaria de suspensión de los códigos' },
      { es: 'Y suspendió la publicidad: folletos, catálogos por WhatsApp y videos en redes.', literal: 'Suspensión total de publicidad de productos cosméticos, por medios de brochure digital o impreso, catálogos en líneas de whatsapp, reels en las redes sociales' },
      { es: 'Un efecto adverso se informa al titular o importador y al INVIMA.', literal: 'reporte al titular/importador y al Invima.' },
      { es: 'Los usos indebidos y la publicidad terapéutica se denuncian en la página del INVIMA, en el formulario de PQRSD, opción denuncias.', literal: 'ingrese su solicitud en “Radicar PQRSD” y escoja denuncias en el tipo de PQRSD.' },
      { es: 'Las secretarías de salud también deben pasar esos casos al INVIMA y al titular.', literal: 'Monitorear los efectos adversos asociados al uso de productos cosméticos que se presenten en su jurisdicción y comunicarlos al Invima y al titular o importador' },
    ],
  },
  c13: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Alerta sanitaria 002-2025: retiro de un producto cosmético por calidad microbiológica. Bogotá: INVIMA; 8 de enero de 2025.',
    url: 'https://www.invima.gov.co/alertas-sanitarias/12494/pdf',
    dice: [
      { es: 'En la página del INVIMA hay reportes en línea de eventos adversos.', literal: 'Realizar reportes en línea de eventos adversos' },
      { es: 'Caso real (Colombia): un cosmético se retiró por pasar el límite de microbios de la Resolución 2120.', literal: 'encontrándose por encima del límite máximo de aceptabilidad establecido para este tipo de productos cosméticos en la Resolución 2120 de 2019.' },
    ],
  },
  c14: {
    cita: 'Ministerio de Salud y Protección Social. Decreto 780 de 2016, Único Reglamentario del Sector Salud, artículos 2.8.11.1.3 y 2.8.11.5.2, sustituidos por el Decreto 811 de 2021. Bogotá: texto compilado por el INVIMA.',
    url: `${inv}decreto_0780_2016.htm`,
    dice: [
      { es: 'Los usos cosméticos del grano y de los derivados no psicoactivos de cannabis son «fines industriales», no médicos.', literal: 'usos cosméticos del grano, componente vegetal y de los derivados no psicoactivos de cannabis para uso humano y veterinario.' },
      { es: 'Derivado no psicoactivo es el que tiene menos de 1 % de THC en peso.', literal: 'es inferior al uno por ciento (1%) en peso' },
      { es: 'Un producto terminado por debajo del límite de THC no está fiscalizado, pero debe cumplir su propia norma.', literal: 'se consideran no fiscalizados, por lo tanto, podrán tener fines industriales y deberán cumplir con la normatividad que le sea aplicable a cada tipo de producto.' },
    ],
  },
  c15: {
    cita: 'Ministerio de Salud y Protección Social. Resolución 315 de 2020, por la cual se actualizan los listados de estupefacientes, psicotrópicos, precursores y demás sustancias sometidas a fiscalización. Diario Oficial 51244; 2 de marzo de 2020.',
    url: `${inv}resolucion_minsaludps_0315_2020.htm`,
    dice: [
      { es: 'La lista colombiana de fiscalización deja por fuera las semillas de cannabis.', literal: 'a excepción de las semillas y las hojas no unidas a las sumidades' },
      { es: 'Fiscaliza los derivados con 0,2 % o más de THC.', literal: 'iguales o superiores a 0,2%' },
    ],
  },
  c16: {
    cita: 'Ministerio de Salud Pública de Colombia. Decreto 219 de 1998, por el cual se reglamentan parcialmente los regímenes sanitarios de control de calidad, de vigilancia de los productos cosméticos, y se dictan otras disposiciones. Diario Oficial 43231; 5 de febrero de 1998.',
    url: `${inv}decreto_0219_1998.htm`,
    dice: [
      { es: 'Norma colombiana de 1998: un cosmético con actividad terapéutica se cataloga como medicamento.', literal: 'Los productos cosméticos con actividad terapéutica se catalogan como medicamentos y se someten a la reglamentación establecida para estos.' },
    ],
  },
  c17: {
    cita: 'Ministerio de Salud y Protección Social. Resolución 1896 de 2023, artículo 1 (objeto). Diario Oficial 52588; 23 de noviembre de 2023.',
    url: `${inv}resolucion_minsaludps_1896_2023.htm`,
    dice: [
      { es: 'Esta norma de publicidad es para medicamentos y fitoterapéuticos. Su lista no nombra los cosméticos.', literal: 'comercialización de los medicamentos de síntesis química, biológicos, gases medicinales, radiofármacos, homeopáticos y productos fitoterapéuticos' },
    ],
  },

  // ─── Ingredientes: límites y diferencia con los medicamentos ───────────────
  c18: {
    cita: 'Parlamento Europeo y Consejo de la Unión Europea. Reglamento (CE) n.º 1223/2009 sobre los productos cosméticos, anexo III, entradas 324, 331 y 338. Texto consolidado a 18 de mayo de 2026.',
    url: 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:02009R1223-20260518',
    dice: [
      { es: 'Unión Europea: en productos que se dejan sobre la piel, máximo 0,06 % de salicilato de metilo.', literal: 'a) 0,06 %' },
      { es: 'Ese límite es para lo que no se enjuaga, como una crema o un aceite corporal.', literal: 'a) Productos que no se aclaran para la piel (excepto maquillaje facial, loción corporal en aerosol, desodorante en aerosol y fragancias hidroalcohólicas)' },
      { es: 'Prohíbe el salicilato de metilo en preparados para menores de 6 años, salvo en crema dental.', literal: 'No utilizar en preparados para niños menores de 6 años, con la excepción de k) «Pasta dentífrica».' },
      { es: 'Salicilato de metilo, alcanfor y mentol deben aparecer en la lista de ingredientes si pasan de 0,001 % en lo que no se enjuaga.', literal: 'el 0,001 % en los productos que no se aclaran' },
    ],
  },
  c19: {
    cita: 'Scientific Committee on Consumer Safety. Scientific Advice on Methyl Salicylate (methyl 2-hydroxybenzoate) – children exposure. SCCS/1676/25. Luxemburgo: Comisión Europea; 30 de abril de 2025.',
    url: 'https://health.ec.europa.eu/document/download/c0d2bb4f-87c2-4fff-978d-1ed3af73de1a_en?filename=sccs_o_298.pdf',
    dice: [
      { es: 'De 0 a 3 años, el comité europeo solo ve seguro hasta 0,4 % en crema dental y 0,02 % en lo demás.', literal: 'Salicylate should not exceed 0.4% in toothpaste and 0.02% in other products when used in products intended for children of age 0-3 years.' },
      { es: 'Para calcular la exposición, el comité supone que la mitad pasa por la piel.', literal: 'a default value of 50% skin absorption' },
      { es: 'Es pariente de la aspirina: los dos se convierten en ácido salicílico.', literal: 'Salicylic acid (SA) is the common hydrolysis product of both substances.' },
      { es: 'Puede causar daño grave en los ojos.', literal: 'it may cause severe eye damage.' },
      { es: 'Puede causar alergia en la piel, aunque es un alérgeno débil.', literal: 'Methyl Salicylate is a weak skin sensitiser in the LLNA and humans' },
      { es: 'No hay señales de que cause problemas con el sol.', literal: 'There is no evidence from over a century of human use of products containing Methyl Salicylate that photo-mediated toxicity is an issue.' },
    ],
  },
  c20: {
    cita: 'Cosmetic Ingredient Review Expert Panel. Safety assessment of Salicylic Acid, Butyloctyl Salicylate, Calcium Salicylate, […] Methyl Salicylate, […] and Tridecyl Salicylate. Int J Toxicol. 2003;22 Suppl 3:1-108.',
    url: `${pm}14617432/`,
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos: el panel de la industria los considera seguros si la fórmula no irrita la piel.', literal: 'ingredients are safe as used when formulated to avoid skin irritation' },
      { es: 'No fijó un número máximo porque faltaban datos.', literal: 'The available data were not sufficient to establish a limit on concentration of these ingredients' },
      { es: 'En los cosméticos que revisó, el salicilato de metilo iba de 0,0001 a 0,6 %.', literal: 'Methyl Salicylate is used as a denaturant and flavoring agent (0.0001% to 0.6%).' },
      { es: 'Los salicilatos pasan por la piel.', literal: 'Salicylates are absorbed percutaneously.' },
      { es: 'El daño a la reproducción y al desarrollo depende de cuánto llegue a la sangre.', literal: 'are all associated with reproductive and developmental toxicity as a function of blood levels reached as a result of exposure.' },
    ],
  },
  c21: {
    cita: 'U.S. Food and Drug Administration. OTC Monograph M017: External Analgesic Drug Products for Over-the-Counter Human Use. Silver Spring (MD): FDA; 2 de mayo de 2023.',
    url: 'https://www.accessdata.fda.gov/drugsatfda_docs/omuf/monographs/OTC%20Monograph_M017-External%20Analgesic%20Drug%20Products%20for%20OTC%20Human%20Use%2005.02.2023.pdf',
    dice: [
      { es: 'Estados Unidos: un analgésico tópico de venta libre, que es medicamento, lleva de 10 a 60 % de salicilato de metilo.', literal: 'Methyl salicylate 10 to 60%.' },
      { es: 'Como medicamento, el alcanfor va de más de 3 % hasta 11 %.', literal: 'Camphor exceeding 3% to 11%.' },
      { es: 'Y el mentol, de 1,25 a 16 %.', literal: 'Menthol 1.25 to 16%.' },
      { es: 'Son «contrairritantes»: irritan un poco la piel para distraer del dolor.', literal: 'A topically (externally) applied drug that causes irritation or mild' },
      { es: 'Advertencia obligatoria en esos medicamentos: no en heridas ni piel dañada.', literal: 'Do not apply to wounds or damaged skin.' },
      { es: 'No vendar apretado.', literal: 'Do not bandage tightly.' },
      { es: 'Evitar el contacto con los ojos.', literal: 'Avoid contact with the eyes.' },
      { es: 'En menores de 2 años no se usan sin consultar al médico.', literal: 'Children under 2 years of age: do not use, consult a' },
    ],
  },
  c22: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de un gel cutáneo con salicilato de metilo 100 mg/g, esencia de trementina, alcanfor 30 mg/g y mentol 30 mg/g (n.º de registro 59479). Madrid: CIMA [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/59479/FT_59479.html',
    dice: [
      { es: 'España, medicamento: contraindicado con úlcera de estómago, de ahora o de antes.', literal: 'Úlcera péptica activa o antecedentes de úlcera péptica.' },
      { es: 'Ponerse demasiado también intoxica: sed, mareo, zumbido en los oídos, vómito, mucho sueño o confusión.', literal: 'Pueden darse casos de salicilismo después de la aplicación tópica excesiva de salicilatos. Los síntomas incluyen sed, mareo, tinnitus, sudoración, letargo, sordera, náuseas y vómitos' },
      { es: 'Evitar el sol en la zona donde se puso.', literal: 'Evitar la exposición solar de la zona tratada tras la aplicación del medicamento' },
      { es: 'Evitar la cara.', literal: 'Evitar el contacto con la cara, las mucosas, los ojos y otras partes sensibles del cuerpo.' },
      { es: 'No sumarlo a otras pomadas parecidas.', literal: 'No es recomendable la aplicación de este medicamento simultáneamente con otros medicamentos de uso cutáneo que también contengan analgésicos tópicos y rubefacientes' },
      { es: 'España, medicamento: prohibido en menores de 12 años. Alcanfor y mentol pueden causar colapso, espasmo de la garganta y convulsiones, aun aplicados en la piel.', literal: 'puede causar colapso circulatorio, espasmo de glotis, cianosis y convulsiones incluso después de una aplicación local de estas sustancias.' },
      { es: 'No lo usa quien es alérgico a los salicilatos.', literal: 'No utilizar en personas alérgicas a los salicilatos.' },
      { es: 'No en piel con heridas, irritada o quemada.', literal: 'No utilizar sobre piel con heridas, irritada o quemada.' },
      { es: 'Ni en zonas grandes, ni con vendaje cerrado, ni con calor, ni antes de hacer ejercicio: se absorbe más.', literal: 'no aplicar en grandes extensiones del cuerpo, ni con vendajes oclusivos, ni con calor, ni si va a realizar ejercicio debido a que se podría aumentar la absorción de las sustancias activas a través de la piel.' },
      { es: 'Con warfarina puede aumentar el riesgo de sangrado.', literal: 'se ha registrado potenciación del efecto anticoagulante de la warfarina, tras la administración cutánea de salicilato de metilo y mentol produciendo un aumento del riesgo de hemorragia.' },
      { es: 'Embarazo: contraindicado en el tercer trimestre; antes, consultar al médico.', literal: 'está contraindicado durante el tercer trimestre del embarazo' },
      { es: 'Los salicilatos pueden empeorar el asma.', literal: 'Los salicilatos pueden exacerbar el asma y los broncoespasmos.' },
      { es: 'Hay niños que murieron tras tragar 5 ml de aceite alcanforado al 20 % (1 gramo de alcanfor).', literal: 'Se han descrito casos de muertes en niños tras la ingestión de 5 ml de aceite alcanforado que contiene alcanfor en un 20% y equivale a 1 gramo de alcanfor.' },
      { es: 'Si se traga, el alcanfor puede dar síntomas entre 5 y 20 minutos después.', literal: 'pueden aparecer después de la ingestión, entre los 5 y 20 minutos' },
      { es: 'Si alguien se lo traga, no provocar el vómito.', literal: 'No inducir el vómito' },
    ],
  },
  c23: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de una crema con salicilato de metilo 100 mg/g, mentol 50 mg/g, ácido salicílico, alcanfor 20 mg/g y nicotinato de metilo (n.º de registro 50101). Madrid: CIMA [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/50101/FT_50101.html',
    dice: [
      { es: 'España, medicamento: no se usa en menores de 12 años.', literal: 'No utilizar en niños menores de 12 años.' },
      { es: 'No aplicar en zonas muy extensas.', literal: 'No aplicar en zonas muy extensas de la piel' },
      { es: 'Como medicamento sí tiene una indicación. Esa frase no se puede decir de un cosmético.', literal: 'Alivio local sintomático de dolores musculares y articulares para mayores de 12 años.' },
      { es: 'No se recomienda en embarazo ni lactancia, porque sus componentes pueden pasar por la piel y la placenta.', literal: 'ya que sus componentes se podrían absorber a través de la piel y atravesar la barrera placentaria.' },
      { es: 'Cerca de 10 a 20 % del salicilato aplicado puede llegar a la sangre.', literal: 'El salicilato puede absorberse y pasar a la circulación sistémica general en un 10-20 % aproximado de la cantidad de salicilato aplicada en la piel.' },
      { es: 'Después de tragarlo por accidente hubo convulsiones, falla respiratoria y coma.', literal: 'Se ha observado intoxicación aguda después de la ingestión accidental, con náuseas, vómitos, dolor abdominal, dolor de cabeza y vértigo, sensación de calor / sofocos, convulsiones, depresión respiratoria y coma.' },
    ],
  },
  c24: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Código Único de Medicamentos vigentes: concentraciones de salicilato de metilo, alcanfor y mentol en productos tópicos [base de datos]. Bogotá: datos.gov.co [consultado el 31 de diciembre de 2026].',
    url: 'https://www.datos.gov.co/resource/i7cb-raxc.json?$select=distinct%20principioactivo,cantidad,unidadmedida,unidadreferencia,formafarmaceutica&$where=principioactivo%20like%20%27SALICILATO%20DE%20METILO%25%27%20OR%20principioactivo%20like%20%27ALCANFOR%25%27%20OR%20principioactivo%20like%20%27%25MENTOL%25%27&$order=principioactivo,cantidad',
    dice: [
      { es: 'Colombia: hay MEDICAMENTOS vigentes desde 5 g de salicilato de metilo por 100 g…', literal: '{"principioactivo":"SALICILATO DE METILO","cantidad":"5","unidadmedida":"g","unidadreferencia":"100G DE UNGUENTO","formafarmaceutica":"UNGUENTO TOPICO"}' },
      { es: '…hasta 28 g por 100 g.', literal: '{"principioactivo":"SALICILATO DE METILO","cantidad":"28","unidadmedida":"g","unidadreferencia":"100G DE GEL","formafarmaceutica":"GEL TOPICO"}' },
      { es: 'Con alcanfor, hasta 8 g por 100 g.', literal: '{"principioactivo":"ALCANFOR","cantidad":"8","unidadmedida":"g","unidadreferencia":"100 G","formafarmaceutica":"POMADA"}' },
      { es: 'Con mentol, hasta 10 g por 100 g.', literal: '{"principioactivo":"MENTOL","cantidad":"10","unidadmedida":"g","unidadreferencia":"100G DE GEL","formafarmaceutica":"GEL TOPICO"}' },
    ],
  },
  c25: {
    cita: 'U.S. Food and Drug Administration. Is It a Cosmetic, a Drug, or Both? (Or Is It Soap?) [Internet]. Silver Spring (MD): FDA; 11 de septiembre de 2024 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/it-cosmetic-drug-or-both-or-it-soap',
    dice: [
      { es: 'Estados Unidos: un aceite de masaje que solo lubrica y perfuma la piel es cosmético; si es para aliviar dolor muscular, es medicamento.', literal: 'a massage oil that is simply intended to lubricate the skin and impart fragrance is a cosmetic, but if the product is intended for a therapeutic use, such as relieving muscle pain, it\'s a drug.' },
      { es: 'Lo que se dice en la etiqueta, los anuncios o internet puede convertirlo en medicamento.', literal: 'Certain claims may cause a product to be considered a drug, even if the product is marketed as if it were a cosmetic.' },
      { es: 'Decir que un aroma ayuda a dormir también lo cambia de categoría (Estados Unidos).', literal: 'assertions that the scent will help the consumer sleep or quit smoking, meets the definition of a drug' },
    ],
  },

  // ─── Niños, intoxicación y absorción ───────────────────────────────────────
  c26: {
    cita: 'European Medicines Agency, Committee on Herbal Medicinal Products. European Union herbal monograph on Mentha x piperita L., aetheroleum. Revision 1. EMA/HMPC/522410/2013. Ámsterdam: EMA; 2020.',
    url: 'https://www.ema.europa.eu/en/documents/herbal-monograph/european-union-herbal-monograph-mentha-x-piperita-l-aetheroleum-revision-1_en.pdf',
    dice: [
      { es: 'Europa: el mentol puede frenar la respiración y cerrar la garganta de un niño menor de 2 años.', literal: 'can induce reflex apnoea and laryngospasm.' },
      { es: 'Tampoco debe usarlo un niño que haya tenido convulsiones.', literal: 'Children with history of seizures (febrile or not).' },
      { es: 'El aceite de menta no se aplica en piel rota o irritada.', literal: 'Peppermint oil should not be applied on broken or irritated skin.' },
    ],
  },
  c27: {
    cita: 'Agencia Europea de Medicamentos. Derivados terpénicos en supositorios: conclusiones científicas, anexo II del arbitraje del artículo 31 [iniciado en noviembre de 2010; el documento no lleva fecha]. Londres: EMA.',
    url: 'https://www.ema.europa.eu/es/documents/referral/terpenic-derivatives-article-31-referral-annex-ii_es.pdf',
    dice: [
      { es: 'Europa: los supositorios con alcanfor, mentol y parecidos pueden causar convulsiones; se contraindicaron en menores de 30 meses.', literal: 'era preciso introducir una contraindicación en niños menores de 30 meses' },
      { es: 'La agencia dice que por la piel o inhalados también hay riesgo para los nervios y la piel.', literal: 'los derivados terpénicos administrados por otras vías (cutánea o inhalada) se asocian a riesgos de toxicidad neurológica, cutánea y local.' },
    ],
  },
  c28: {
    cita: 'Love JN, Sammon M, Smereck J. Are one or two dangerous? Camphor exposure in toddlers. J Emerg Med. 2004;27(1):49-54.',
    url: `${pm}15219304/`,
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos: en niños, tragar 750 a 1.000 mg de alcanfor se asocia a convulsiones y muerte.', literal: 'More commonly, 750 to 1000 mg are associated with the development of seizures and death.' },
      { es: 'Se cita como mortal desde 500 mg.', literal: 'exposure to as little as 500 mg is cited as a cause of mortality.' },
      { es: 'Una cucharadita (5 ml) de un producto al 10 % ya tiene 500 mg.', literal: 'Currently available products with 10% camphor contain 500 mg in 5 mL.' },
      { es: 'Un menor de 6 años expuesto a 500 mg o más debe ir rápido a urgencias.', literal: 'In children less than 6 years of age, exposure to 500 mg or more requires rapid triage to the closest health care facility.' },
    ],
  },
  c29: {
    cita: 'Davis JE. Are one or two dangerous? Methyl salicylate exposure in toddlers. J Emerg Med. 2007;32(1):63-9.',
    url: `${pm}17239735/`,
    solo_resumen: true,
    dice: [
      { es: 'Una cucharadita (5 ml) o menos de esencia de gaulteria, casi pura en salicilato de metilo, ha matado niños menores de 6 años.', literal: 'In children less than 6 years of age, a teaspoon (5 mL) or less of oil of wintergreen has been implicated in several well-documented deaths.' },
      { es: 'Médicos y público suelen subestimar el riesgo.', literal: 'The toxic potential of all of these formulations is often underestimated by health care providers and the general public.' },
    ],
  },
  c30: {
    cita: 'U.S. Food and Drug Administration. Labeling of drug preparations containing significant proportions of wintergreen oil. Code of Federal Regulations, título 21, sección 201.303 [texto a 28 de diciembre de 2026].',
    url: 'https://www.ecfr.gov/api/versioner/v1/full/2026-12-28/title-21.xml?part=201&section=201.303',
    dice: [
      { es: 'Estados Unidos: el olor atrae a los niños y es fácil que se lo traguen si está a la mano.', literal: 'Children are particularly attracted by the odor and are likely to swallow these products when left within reach.' },
      { es: 'Un medicamento con más de 5 % debe advertir que se mantenga lejos de los niños.', literal: 'any drug containing more than 5 percent methyl salicylate (wintergreen oil), the labeling of which fails to warn' },
    ],
  },
  c31: {
    cita: 'Danon A, Ben-Shimon S, Ben-Zvi Z. Effect of exercise and heat exposure on percutaneous absorption of methyl salicylate. Eur J Clin Pharmacol. 1986;31(1):49-52.',
    url: `${pm}3780827/`,
    solo_resumen: true,
    dice: [
      { es: 'En 6 voluntarios sanos, con ejercicio y calor se absorbió más del triple de salicilato de metilo.', literal: 'The absorption of methyl salicylate was increased to more than 3-times above control in subjects exercising in the heat.' },
    ],
  },
  c32: {
    cita: 'Martin D, Valdez J, Boren J, Mayersohn M. Dermal absorption of camphor, menthol, and methyl salicylate in humans. J Clin Pharmacol. 2004;44(10):1151-7.',
    url: `${pm}15342616/`,
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos, 24 personas con parches: los tres ingredientes llegan a la sangre, en cantidad baja.', literal: 'Low-dose dermal application for an extended time results in low plasma concentrations of all 3 compounds.' },
      { es: 'Los autores ven una exposición relativamente baja, aun con muchos parches.', literal: 'there appears to be relatively low systemic exposure to these potentially toxic compounds' },
    ],
  },
  c33: {
    cita: 'Morra P, Bartle WR, Walker SE, Lee SN, Bowles SK, Reeves RA. Serum concentrations of salicylic acid following topically applied salicylate derivatives. Ann Pharmacother. 1996;30(9):935-40.',
    url: `${pm}8876850/`,
    solo_resumen: true,
    dice: [
      { es: 'Canadá, 12 voluntarios con pomada al 12,5 %: pasa bastante salicilato por la piel, y más si se repite.', literal: 'A considerable amount of salicylic acid may be absorbed through the skin after topical application of methyl salicylate products and this may increase with multiple applications.' },
      { es: 'Cuidado con quien no deba recibir salicilatos.', literal: 'Caution is warranted in patients for whom systemic salicylate may be hazardous or problematic.' },
    ],
  },
  c34: {
    cita: 'Yip AS, Chow WH, Tai YT, Cheung KL. Adverse effect of topical methylsalicylate ointment on warfarin anticoagulation: an unrecognized potential hazard. Postgrad Med J. 1990;66(775):367-9.',
    url: `${pm}2371186/`,
    solo_resumen: true,
    dice: [
      { es: 'Hong Kong, 11 pacientes con warfarina que usaron mucha pomada de salicilato de metilo: a todos se les subió el INR.', literal: 'All patients had an abnormally elevated international normalized ratio after significant usage of topical methylsalicylate ointment' },
      { es: 'Tres sangraron.', literal: 'Out of the 11 patients, 3 had bleeding manifestation' },
    ],
  },
  c35: {
    cita: 'Joss JD, LeBlond RF. Potentiation of warfarin anticoagulation associated with topical methyl salicylate. Ann Pharmacother. 2000;34(6):729-33.',
    url: `${pm}10860133/`,
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos, un caso: INR de 12,2 tras 8 días de un gel en las rodillas.', literal: 'presented with an INR of 12.2 after applying a topical pain-relieving gel to her knees daily for eight days.' },
      { es: 'Puede pasar aun con dosis bajas en la piel.', literal: 'this case indicates that a significant interaction can occur with the use of lower topical doses of methyl salicylate as well.' },
    ],
  },
  c36: {
    cita: 'Chan TY. Potential dangers from topical preparations containing methyl salicylate. Hum Exp Toxicol. 1996;15(9):747-50.',
    url: `${pm}8880210/`,
    solo_resumen: true,
    dice: [
      { es: 'Tragarlo puede causar una intoxicación grave y rápida, por ser líquido y concentrado.', literal: 'Ingestion of methyl salicylate poses the threat of severe, rapid-onset salicylate poisoning because of its liquid, concentrated form and lipid solubility.' },
      { es: 'En la piel puede dar dermatitis irritativa o alérgica, y reacciones anafilácticas.', literal: 'may cause irritant or allergic contact dermatitis and anaphylactic reactions.' },
    ],
  },

  // ─── Piel ──────────────────────────────────────────────────────────────────
  c37: {
    cita: 'Benfeldt E, Serup J, Menné T. Effect of barrier perturbation on cutaneous salicylic acid penetration in human skin: in vivo pharmacokinetics using microdialysis and non-invasive quantification of barrier function. Br J Dermatol. 1999;140(4):739-48.',
    url: `${pm}10233334/`,
    solo_resumen: true,
    dice: [
      { es: 'Dinamarca, 18 voluntarios: el ácido salicílico entró 46 veces más en piel con dermatitis leve, y unas 150 veces más en piel muy dañada.', literal: '46-fold in mild dermatitis and 146- and 157-fold in severe dermatitis and tape stripped skin, respectively' },
    ],
  },
  c38: {
    cita: 'Bos JD, Meinardi MM. The 500 Dalton rule for the skin penetration of chemical compounds and drugs. Exp Dermatol. 2000;9(3):165-9.',
    url: `${pm}10839713/`,
    solo_resumen: true,
    dice: [
      { es: 'Regla práctica: para pasar la piel, una molécula debe pesar menos de 500 Dalton.', literal: 'We argue that the molecular weight (MW) of a compound must be under 500 Dalton to allow skin absorption.' },
      { es: 'Casi todos los alérgenos de contacto comunes están por debajo de ese peso.', literal: 'virtually all common contact allergens are under 500 Dalton' },
    ],
  },
  c39: {
    cita: 'Fluhr JW, Moore DJ, Lane ME, Lachmann N, Rawlings AV. Epidermal barrier function in dry, flaky and sensitive skin: A narrative review. J Eur Acad Dermatol Venereol. 2024;38(5):812-820.',
    url: `${pm}38140732/`,
    solo_resumen: true,
    dice: [
      { es: 'La barrera de la piel es su capa más externa, el estrato córneo.', literal: 'the outermost layer of the epidermis-is the principal permeability and protective barrier of the skin.' },
      { es: 'Su trabajo: que no se pierda agua y que no entren infecciones ni sustancias dañinas.', literal: 'The main barrier properties of the SC are the limitation of water loss and the prevention of infection and contact with potentially harmful exogenous factors.' },
      { es: 'Cambia según la parte del cuerpo, la edad y el tipo de piel.', literal: 'variations in functions and morphology occur across body sites with age and skin type.' },
    ],
  },
  c40: {
    cita: 'Dickel H, Bauer A, Brehler R, Mahler V, Merk HF, Neustädter I, et al. German S1 guideline: Contact dermatitis. J Dtsch Dermatol Ges. 2022;20(5):712-734.',
    url: `${pm}35527339/`,
    solo_resumen: true,
    dice: [
      { es: 'Guía alemana: hay dos formas principales de dermatitis de contacto, la irritativa y la alérgica.', literal: 'The two main forms are irritant and allergic contact dermatitis' },
      { es: 'Tratarla incluye evitar lo que la causó.', literal: 'avoidance of the exogenous triggering factors are of great importance here.' },
    ],
  },
  c41: {
    cita: 'Alinaghi F, Bennike NH, Egeberg A, Thyssen JP, Johansen JD. Prevalence of contact allergy in the general population: A systematic review and meta-analysis. Contact Dermatitis. 2019;80(2):77-85.',
    url: `${pm}30370565/`,
    solo_resumen: true,
    dice: [
      { es: 'Revisión de 28 estudios de varios países: 1 de cada 5 personas (20,1 %) tiene alergia de contacto a algo.', literal: 'Overall, the pooled prevalence of contact allergy was 20.1% (95% confidence interval [CI]: 16.8%-23.7%).' },
      { es: 'El níquel es el primero (11,4 %) y una mezcla de fragancias el segundo (3,5 %).', literal: 'The most common allergen was nickel (11.4% [95%CI: 9.4%-13.5%]), followed by fragrance mix I (3.5% [95%CI: 2.1%-5.4%])' },
    ],
  },
  c42: {
    cita: 'Frosch PJ, Duus Johansen J, Schuttelaar ML, Silvestre JF, Sánchez-Pérez J, Weisshaar E, et al. Patch test results with fragrance markers of the baseline series - analysis of the European Surveillance System on Contact Allergies (ESSCA) network 2009-2012. Contact Dermatitis. 2015;73(3):163-71.',
    url: `${pm}26080686/`,
    solo_resumen: true,
    dice: [
      { es: 'Pacientes de 12 países de Europa a quienes les hicieron pruebas de parche: 6,9 % reaccionó a la mezcla de fragancias I.', literal: 'fragrance mix I 6.9%, Myroxylon pereirae 5.4%, FM II 3.8%' },
    ],
  },
  c43: {
    cita: 'de Groot AC, Schmidt E. Essential Oils, Part IV: Contact Allergy. Dermatitis. 2016;27(4):170-5.',
    url: `${pm}27427818/`,
    solo_resumen: true,
    dice: [
      { es: 'Cerca de 80 aceites esenciales han causado alergia de contacto.', literal: 'Nearly 80 essential oils (including 2 jasmine absolutes) have caused contact allergy.' },
      { es: 'Casi siempre por usarlos puros o muy concentrados.', literal: 'Most reactions are caused by application of pure oils or high-concentration products.' },
      { es: 'Quienes dan masajes pueden tener dermatitis por su trabajo.', literal: 'Occupational contact dermatitis may occur in professionals performing massages.' },
    ],
  },
  c44: {
    cita: 'Rodríguez E, Valbuena MC, Rey M, Porras de Quintana L. Causal agents of photoallergic contact dermatitis diagnosed in the national institute of dermatology of Colombia. Photodermatol Photoimmunol Photomed. 2006;22(4):189-92.',
    url: `${pm}16869867/`,
    solo_resumen: true,
    dice: [
      { es: 'Bogotá, 82 pacientes con sospecha de alergia por producto y sol: 26 (31,7 %) dieron positivo.', literal: 'Twenty-six patients (31.7%) showed positive photopatch test responses to one or several allergens.' },
      { es: 'Los que más la causaron fueron los filtros solares.', literal: 'sunscreens are the more frequently involved substances in photoallergic contact dermatitis in our population.' },
    ],
  },
  c45: {
    cita: 'Monteiro AF, Rato M, Martins C. Drug-induced photosensitivity: Photoallergic and phototoxic reactions. Clin Dermatol. 2016;34(5):571-81.',
    url: `${pm}27638435/`,
    solo_resumen: true,
    dice: [
      { es: 'Fotosensibilidad: la piel reacciona por la suma de una sustancia y el sol.', literal: 'due to the interaction between a given chemical agent and sunlight.' },
      { es: 'Puede ser tóxica o alérgica.', literal: 'Photosensitivity reactions can be classified as phototoxic or photoallergic.' },
    ],
  },
  c46: {
    cita: 'Misery L, Ständer S, Szepietowski JC, Reich A, Wallengren J, Evers AW, et al. Definition of Sensitive Skin: An Expert Position Paper from the Special Interest Group on Sensitive Skin of the International Forum for the Study of Itch. Acta Derm Venereol. 2017;97(1):4-6.',
    url: `${pm}26939643/`,
    solo_resumen: true,
    dice: [
      { es: 'Piel sensible: arde, pica u hormiguea con cosas que normalmente no molestan.', literal: 'A syndrome defined by the occurrence of unpleasant sensations (stinging, burning, pain, pruritus, and tingling sensations) in response to stimuli that normally should not provoke such sensations.' },
      { es: 'Puede verse normal.', literal: 'The skin can appear normal or be accompanied by erythema.' },
    ],
  },

  // ─── Qué hacer en una emergencia (Colombia) ────────────────────────────────
  c47: {
    cita: 'Ministerio de Salud y Protección Social. Línea nacional de toxicología [Internet]. Bogotá: MinSalud [consultado el 31 de diciembre de 2026].',
    url: 'https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/linea-nacional-de-toxicologia.aspx',
    dice: [
      { es: 'Línea nacional de toxicología de Colombia: 018000-916012, gratis, 24 horas.', literal: 'Número gratuito: 018000-916012' },
      { es: 'Atiende a profesionales de la salud y a cualquier persona.', literal: 'es suministrado a profesionales médicos, otro personal relacionado con el manejo de estos eventos y la comunidad en general.' },
    ],
  },
  c48: {
    cita: 'Ministerio de Salud y Protección Social, Organización Panamericana de la Salud. Guía para el Manejo de Emergencias Toxicológicas. Convenio 344 de 2016. Bogotá: MinSalud; 2017.',
    url: 'https://minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/GT/guias-manejo-emergencias-toxicologicas-outpout.pdf',
    dice: [
      { es: 'Colombia: ya no se recomienda provocar el vómito.', literal: 'La inducción del vómito es una técnica considerada como inadecuada y no recomendada en la actualidad.' },
      { es: 'Ojos: se lavan con suero fisiológico o, si no hay a la mano, con agua.', literal: 'Si no hay rápida disponibilidad de estos, está indicada la utilización del agua en el volumen necesario.' },
      { es: 'Si el ojo quedó lastimado, siempre lo ve un oftalmólogo.', literal: 'Siempre que haya lesión ocular se debe remitir el paciente para valoración por oftalmología' },
      { es: 'La guía nombra el salicilato de metilo entre los productos que intoxican.', literal: 'aceite de gaulteria (salicilato de metilo)' },
      { es: 'Primeras señales de intoxicación por salicilatos: vómito, mucho sueño y zumbido en los oídos.', literal: 'Los síntomas tempranos de toxicidad incluyen vómito, letargo y tinnitus.' },
      { es: 'La intoxicación por salicilatos empieza desde 150 mg por kilo.', literal: 'Se presentan manifestaciones clínicas de intoxicación por salicilatos a partir de 150 mg/kg' },
    ],
  },
  c49: {
    cita: 'Abbasifard M, Moosavi Z, Azimi M, Kamiab Z, Bazmandegan G, Madahian A, et al. Effect of topical hemp (Cannabis sativa L.) seed oil on knee osteoarthritis: a randomized double-blind controlled trial. Pain Manag Nurs. 2025;26(1):e74-e81. doi: 10.1016/j.pmn.2024.08.001. PMID: 39256070.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39256070/',
    solo_resumen: true,
    dice: [
      { es: 'Irán, un ensayo con 90 personas con artrosis de rodilla: con aceite de semilla de cannabis sobre la piel mejoraron más que con placebo.', literal: 'All parameters, except heel-to-thigh distance, improved significantly in the hemp seed oil group compared to placebo group.' },
      { es: 'Fueron tres grupos y dos meses: aceite, gel de diclofenaco y placebo.', literal: 'Ninety patients were randomly allocated to three groups; hemp seed oil, diclofenac gel, and placebo via a blocked randomization method, and were asked to apply the topical treatment daily for 2 months.' },
    ],
  },
  c50: {
    cita: 'Chou R, Ahmed AY, Dana T, Morasco BJ, Bougatsos C, Fu R, et al. Living systematic review on cannabis and other plant-based treatments for chronic pain: 2025 update. Rockville (MD): Agency for Healthcare Research and Quality; 2025. Report No.: 25-EHC036. PMID: 40956916.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40956916/',
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos, revisión de 2025: incluye ese ensayo y dice que la evidencia sigue siendo insuficiente.', literal: 'Evidence (including observational studies) on whole-plant cannabis, topical CBD, other cannabinoids (including one new RCT of a THC:CBD:CBN product and one new RCT of hemp seed oil), comparisons with active noncannabis treatments (including one new RCT of cannabis vs. opioids) or between cannabis-related products, and impact of cannabis on use of opioids remained insufficient.' },
    ],
  },
  c51: {
    cita: 'Chan TYK. Life-threatening retroperitoneal bleeding due to warfarin-drug interactions. Pharmacoepidemiol Drug Saf. 2009;18(5):420-2. doi: 10.1002/pds.1729. PMID: 19283775.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19283775/',
    solo_resumen: true,
    dice: [
      { es: 'Hong Kong, un caso: sangrado grave tras una caída, en un hombre con warfarina que usó tres días un bálsamo con 50 % de salicilato de metilo.', literal: 'he admitted self applications of 20 g of Analgesic balm (50% methyl salicylate) over his right calf for 3 days' },
    ],
  },
  c52: {
    cita: 'Olowe SA, Ransome-Kuti O. The risk of jaundice in glucose-6-phosphate dehydrogenase deficient babies exposed to menthol. Acta Paediatr Scand. 1980;69(3):341-5. doi: 10.1111/j.1651-2227.1980.tb07090.x. PMID: 7376859.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/7376859/',
    solo_resumen: true,
    dice: [
      { es: 'Nigeria, 60 recién nacidos con falta de una enzima (G6PD): el polvo con mentol en el ombligo aumentó la ictericia. Los autores piden no usar mentol ni alcanfor en recién nacidos.', literal: 'the use of menthol and/or camphor-containing commerical products on neonates be discontinued' },
    ],
  },
  c53: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. El Invima advierte sobre la comercialización ilegal de productos capilares [Internet]. Bogotá: INVIMA; 28 de agosto de 2026.',
    url: 'https://www.invima.gov.co/blog/sala-de-prensa-13/el-invima-advierte-sobre-la-comercializacion-ilegal-de-productos-capilares-582',
    dice: [
      { es: 'El INVIMA pide reportar cualquier efecto adverso no esperado de un cosmético.', literal: 'Reportar cualquier efecto adverso no esperado asociado a la aplicación o uso de estos productos u otros productos cosméticos.' },
      { es: 'El reporte se hace en su formulario de PQRSD, opción «Denuncias/Reacciones adversas comprobadas del producto», con los documentos y fotos que haya.', literal: 'seleccionando la opción “Denuncias/Reacciones adversas comprobadas del producto” y adjuntando la documentación e imágenes disponibles' },
    ],
  },
  c54: {
    cita: 'Biblioteca Nacional de Medicina de EE. UU. Insomnio. En: MedlinePlus enciclopedia médica [Internet]. Bethesda (MD) [consultado el 31 de diciembre de 2026].',
    url: 'https://medlineplus.gov/spanish/ency/article/000805.htm',
    dice: [
      { es: 'Muchas personas con depresión consultan por el insomnio.', literal: 'Con frecuencia, el insomnio es el síntoma que hace que las personas con depresión busquen ayuda médica' },
      { es: 'Un problema de tiroides puede causar o empeorar el insomnio.', literal: 'Otras afecciones médicas como reflujo ácido, alergias y problemas de tiroides' },
      { es: 'También algunos medicamentos.', literal: 'Otros medicamentos, hierbas o suplementos de venta libre o recetados' },
    ],
  },
  c55: {
    cita: 'U.S. Food and Drug Administration. Microbiological Safety and Cosmetics [Internet]. Silver Spring (MD): FDA [consultado el 31 de diciembre de 2026].',
    url: 'https://www.fda.gov/cosmetics/potential-contaminants-cosmetics/microbiological-safety-and-cosmetics',
    dice: [
      { es: 'Estados Unidos: no es común, pero cosméticos contaminados para los ojos y lociones usadas en hospitales han causado infecciones serias.', literal: 'contaminated tattoo inks, eye-area cosmetic products, and lotions and mouthwashes used in hospitals all have caused serious infections' },
    ],
  },
};
