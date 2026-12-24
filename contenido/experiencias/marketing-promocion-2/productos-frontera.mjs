/**
 * Unidad 2, clase 3. Productos frontera: suplementos, fitoterapéuticos y
 * cosméticos.
 *
 * Fuentes leídas completas en la compilación jurídica del INVIMA: Decreto 3249
 * de 2006, artículos 2, 3, 21, 24 y 25, con sus modificaciones; Decreto 1156
 * de 2018, artículo 3; Decisión 833 de 2018 de la Comunidad Andina, artículos
 * 2, 3, 48 y 49; Resolución 1896 de 2023, artículos 3, 14 y 15. Artículos
 * leídos en el texto completo de PMC: Tucker y otros, 2018, con sus figuras 1
 * a 3 y su tabla; Crawford y otros, 2022; Nicolussi y otros, 2020, con su
 * figura 3.
 *
 * Gómez, su tienda y sus productos son ficticios.
 */
import { TUCKER, DEC3249, DEC1156, DEC833, RES1896, CRAWFORD, NICOLUSSI } from './fuentes.mjs';

export default {
  titulo: 'Productos frontera: suplementos, fitoterapéuticos y cosméticos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de esta unidad del Curso de Publicidad y Promoción Ética de Medicamentos. Hay productos que se parecen a un medicamento sin serlo, o que lo son con reglas propias. En esta clase vas a aprender a reconocer cuándo la pieza de un suplemento, un fitoterapéutico o un cosmético promete lo que solo puede prometer un medicamento.',
  },
  objetivo: 'Al terminar vas a poder reconocer cuándo una pieza de un producto que no es medicamento hace afirmaciones de medicamento.',
  gancho: {
    titulo: 'Tres publicaciones de la misma tienda',
    texto: 'Gómez maneja las redes de una tienda naturista en Pereira. Esta semana tiene tres publicaciones listas. Una cápsula de colágeno «que regenera tus articulaciones». Un jarabe de plantas «100 % natural, sin efectos secundarios». Y una crema facial «que cura el acné». Ninguno de los tres es un medicamento de síntesis. ¿Puede publicar alguna tal como está?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/suplementos-adulterados-segun-advertencias-de-la-fda.webp', ancho: 780, alto: 351,
      credito: { fuente: 'Tucker J, Fischer T, Upjohn L, et al. JAMA Netw Open. 2018;1(6):e183337, figura 1', url: 'https://doi.org/10.1001/jamanetworkopen.2018.3337', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras en inglés con el número de suplementos adulterados por categoría de venta entre 2007 y 2016: otros, desarrollo muscular, pérdida de peso y potencia sexual. Las dos últimas tienen las barras más altas.',
      pie: 'Cada grupo de barras es una categoría con la que se vendían suplementos que la autoridad de Estados Unidos encontró adulterados con medicamentos no declarados. Las barras oscuras son 2007 a 2011; las intermedias, 2012 a 2016; las claras, el total. Los productos para la potencia sexual y la pérdida de peso dominan. Son justo los que prometen efectos de medicamento [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/mecanismo-de-interacciones-del-hiperico.webp', ancho: 709, alto: 614,
      credito: { fuente: 'Nicolussi S, Drewe J, Butterweck V, et al. Br J Pharmacol. 2020;177(6):1212–26, figura 3', url: 'https://doi.org/10.1111/bph.14936', licencia: 'CC BY 4.0' },
      alt: 'Esquema de una célula en inglés. La hiperforina entra, se une a un receptor del núcleo y activa genes que producen más enzimas que metabolizan medicamentos, como la CYP3A4, y más transportadores de membrana.',
      pie: 'La hiperforina, en rojo, es un componente del hipérico, una planta usada contra la depresión. Dentro de la célula se une a un receptor llamado PXR. Ese receptor activa genes que fabrican más enzimas que degradan medicamentos, como la CYP3A4, y más bombas que los sacan de la célula. Resultado: otros medicamentos pierden efecto. Una planta puede ser potente, y por eso no es inocua [7].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un producto natural es más seguro que un medicamento?', respuesta: 'Es una creencia común, pero falsa como regla. Algunas plantas interactúan con medicamentos y algunos suplementos esconden fármacos.' },
    { pregunta: '¿Puede una crema anunciarse para tratar una enfermedad de la piel?', respuesta: 'Si es un cosmético, no. Un cosmético no puede declarar indicaciones terapéuticas.' },
  ],
  objetivos: [
    'Distinguir un suplemento dietario, un producto fitoterapéutico y un cosmético según su definición legal.',
    'Reconocer las afirmaciones prohibidas en la publicidad de los suplementos dietarios.',
    'Explicar por qué la publicidad de un fitoterapéutico no puede sugerir inocuidad por ser de origen vegetal.',
    'Identificar cuándo la pieza de un cosmético excede sus funciones cosméticas.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Suplemento dietario', definicion: 'Producto cuyo propósito es adicionar la dieta normal y que es fuente concentrada de nutrientes y otras sustancias con efecto fisiológico o nutricional [2].' },
    { icono: 'Leaf', termino: 'Producto fitoterapéutico', definicion: 'Producto medicinal cuyas sustancias activas provienen de material de plantas medicinales y que se usa con fines terapéuticos; no puede contener principios activos aislados y químicamente definidos [3].' },
    { icono: 'Droplets', termino: 'Producto cosmético', definicion: 'Sustancia o formulación que se pone en contacto con las partes superficiales del cuerpo para limpiarlas, perfumarlas, mejorar su aspecto, protegerlas o corregir olores [4].' },
    { icono: 'AlertTriangle', termino: 'Suplemento adulterado', definicion: 'Producto al que se le han adicionado sustancias no autorizadas o que no corresponden a su composición aprobada [2].' },
  ],
  mapa: {
    centro: 'Productos frontera',
    ramas: [
      { titulo: 'Suplementos', icono: 'Package', nodos: ['Adicionan la dieta', 'Sin indicaciones terapéuticas', 'No es un medicamento'] },
      { titulo: 'Riesgo oculto', icono: 'AlertTriangle', nodos: ['Fármacos no declarados', 'Sexo, peso, músculo', 'Etiquetas inexactas'] },
      { titulo: 'Fitoterapéuticos', icono: 'Leaf', nodos: ['Con evidencia o uso tradicional', 'Leyendas propias', 'Natural no es inocuo'] },
      { titulo: 'Cosméticos', icono: 'Droplets', nodos: ['Superficie del cuerpo', 'Sin indicaciones terapéuticas', 'Sin afirmaciones de salud'] },
      { titulo: 'Regla común', icono: 'Scale', nodos: ['La categoría limita la promesa', 'Lo que dice el registro', 'Sanciones'] },
    ],
  },
  secciones: [
    {
      titulo: 'La categoría decide lo que se puede prometer',
      parrafos: [
        'En una droguería o una tienda naturista conviven productos que se parecen mucho. Una cápsula puede ser un medicamento, un fitoterapéutico o un suplemento. Una crema puede ser un medicamento tópico o un cosmético. Para quien compra, la diferencia no se ve. Para quien hace la publicidad, lo cambia todo.',
        'Cada categoría tiene una definición legal, y esa definición pone un techo a la promesa. El suplemento dietario sirve para adicionar la dieta normal [2]. El producto fitoterapéutico es un producto medicinal de origen vegetal que se usa con fines terapéuticos [3]. El cosmético se aplica en la superficie del cuerpo para limpiar, perfumar, proteger o mejorar el aspecto [4].',
        'Las fronteras también se definen por exclusión. Un suplemento no puede ajustarse a la definición de alimento, medicamento o fitoterapéutico [2]. Y no se consideran cosméticos las sustancias destinadas a prevenir, tratar o diagnosticar enfermedades, ni las que se ingieren, inhalan, inyectan o implantan [4].',
        'De ahí sale la regla práctica de esta clase. Si la pieza promete lo que la categoría no permite, el problema no se arregla con una leyenda. La pieza está vendiendo el producto como algo que no es.',
      ],
    },
    {
      titulo: 'Suplementos dietarios: lo que no pueden decir',
      parrafos: [
        'La norma de suplementos es explícita. En las etiquetas y en la publicidad no se puede presentar información que confunda, exagere o engañe sobre la composición, el origen o los efectos del producto [2]. Tampoco se pueden ostentar indicaciones preventivas, de rehabilitación o terapéuticas [2].',
        'Los requisitos de la publicidad completan la lista. No se pueden declarar propiedades que no se puedan comprobar, ni decir que el producto sirve para prevenir, aliviar, tratar o curar una enfermedad, un trastorno o un estado fisiológico [2]. Tampoco se puede sugerir que tomarlo da características o habilidades extraordinarias, ni incentivar el consumo en menores de edad [2].',
        'La publicidad debe incluir, de manera clara e inteligible, la leyenda «Este producto es un suplemento dietario, no es un medicamento y no suple una alimentación equilibrada» [2]. En la etiqueta, esa leyenda va en castellano, en letra mayúscula, del mismo tamaño de la declaración autorizada y con un color que contraste con el fondo [2]. Además, según la norma, la publicidad de los suplementos debe ser aprobada previamente por el INVIMA y ajustarse a los beneficios de sus ingredientes característicos [2].',
        'Con esas reglas, «regenera tus articulaciones» no tiene arreglo. Atribuye al colágeno una acción terapéutica sobre un tejido enfermo. Es una indicación de rehabilitación, y la norma la prohíbe para cualquier suplemento.',
      ],
    },
    {
      titulo: 'Detrás de la promesa: lo que se encuentra en los suplementos',
      parrafos: [
        'Las promesas de efecto de medicamento tienen un lado oscuro. Un estudio revisó las advertencias de la autoridad sanitaria de Estados Unidos sobre suplementos entre 2007 y 2016 [1]. Encontró 776 suplementos con ingredientes farmacéuticos no aprobados [1].',
        'La mayoría se vendía para la potencia sexual, el 45,5 %; para la pérdida de peso, el 40,9 %; o para el desarrollo muscular, el 11,9 % [1]. En el 97,6 % de los casos el ingrediente no estaba declarado en la etiqueta [1]. El 20,2 % contenía más de un fármaco [1]. Y de los 28 productos que recibieron más de una advertencia, 19 tenían en la segunda o la tercera un ingrediente nuevo que no se había detectado antes [1].',
        'Los fármacos escondidos coincidían con la promesa. El 81,3 % de los suplementos sexuales adulterados contenía sildenafil, el principio activo de un medicamento con fórmula, o sustancias análogas [1]. La sibutramina, un medicamento para adelgazar retirado del mercado, apareció en el 84,9 % de los suplementos para perder peso adulterados [1].',
        'El problema no se limita a los fármacos ocultos. Otro estudio compró por internet 30 suplementos anunciados para apoyar el sistema inmune [6]. En 17 la etiqueta era inexacta: en 13 faltaban ingredientes declarados y en 9 aparecieron sustancias que no se declaraban [6]. Una pieza que promete mucho de un suplemento puede estar vendiendo algo que el consumidor no conoce.',
      ],
    },
    {
      titulo: 'Fitoterapéuticos: medicinales, pero con reglas propias',
      parrafos: [
        'Los fitoterapéuticos sí son productos medicinales, y por eso pueden tener indicaciones. Pero no todos tienen el mismo respaldo. Las preparaciones farmacéuticas con base en plantas medicinales tienen actividad terapéutica y seguridad farmacológica comprobadas [3].',
        'Los productos fitoterapéuticos de uso tradicional son distintos. Su eficacia y seguridad, aun sin estudios clínicos, se deducen de la experiencia por su uso registrado a lo largo del tiempo [3]. Están destinados al alivio de manifestaciones sintomáticas de una enfermedad [3]. El uso tradicional exige pruebas de que la planta se ha usado durante tres o más generaciones [3].',
        'Esa diferencia se nota en la publicidad. La pieza debe identificar el tipo de producto: preparación farmacéutica con base en plantas medicinales o producto fitoterapéutico de uso tradicional [5]. En los de uso tradicional, la leyenda pide leer el uso tradicional, las contraindicaciones y las advertencias en la etiqueta [5].',
        'Un producto de uso tradicional para aliviar síntomas no puede anunciarse como si curara la enfermedad. La categoría que le dio el registro es la que limita lo que puede decir.',
      ],
    },
    {
      titulo: 'Natural no quiere decir inocuo',
      parrafos: [
        'La Resolución 1896 de 2023 es clara: la publicidad de los medicamentos y fitoterapéuticos no sugerirá que el valor o la inocuidad del producto provienen de ser a base de plantas [5]. «100 % natural, sin efectos secundarios» hace justo lo que la norma prohíbe.',
        'La razón es farmacológica. El hipérico, una planta con efecto antidepresivo, es el ejemplo más estudiado. En el año 2000, una interacción entre el hipérico y la ciclosporina causó un rechazo agudo en dos pacientes con trasplante de corazón [7].',
        'Después se comprobó que el hipérico altera la farmacocinética de medicamentos como la digoxina, el tacrolimus, la warfarina, el alprazolam, la simvastatina y los anticonceptivos orales [7]. El mecanismo es la activación de un receptor que aumenta enzimas como la CYP3A4 y transportadores como la glicoproteína P [7].',
        'Hay un detalle que importa para la comunicación. El grado de inducción de la CYP3A4 se relaciona con el contenido de hiperforina de cada preparación [7]. Y ese contenido varía mucho entre productos comerciales [7]. Dos frascos con la misma planta pueden comportarse distinto. Prometer que no tiene efectos secundarios es, además de ilegal, falso.',
      ],
    },
    {
      titulo: 'Cosméticos: la frontera con el tratamiento',
      parrafos: [
        'La norma andina que rige los cosméticos en Colombia es directa: los productos cosméticos no podrán declarar indicaciones terapéuticas ni otra que contravenga su definición [4].',
        'Las autoridades sanitarias deben verificar que la publicidad y la promoción de los cosméticos no atribuyan características, propiedades o acciones que no posean o que excedan sus funciones cosméticas [4]. Tampoco que indiquen propiedades curativas, terapéuticas o afirmaciones en salud que induzcan a error o confusión [4]. Incumplirlo lleva a medidas sanitarias de seguridad y sanciones [4].',
        'La línea se nota en los verbos. Limpiar, perfumar, proteger, mantener y mejorar el aspecto son funciones cosméticas [4]. Curar, tratar o prevenir una enfermedad no lo son. «Cura el acné» convierte la crema en un supuesto tratamiento. «Limpia la piel con tendencia grasa» se queda en lo cosmético.',
        'Si el producto realmente trata el acné, es otra categoría y necesita otro registro. La publicidad no puede saltarse ese paso con una frase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Qué puede prometer cada categoría',
      alt: 'Tabla con tres categorías de producto, su propósito según la norma y el tipo de afirmación que no pueden hacer.',
      columnas: ['Categoría', 'Propósito', 'No puede'],
      filas: [
        ['Suplemento dietario', 'Adicionar la dieta normal', 'Declarar indicaciones preventivas, de rehabilitación o terapéuticas'],
        ['Fitoterapéutico de uso tradicional', 'Aliviar manifestaciones sintomáticas', 'Prometer curar ni sugerir inocuidad por ser de plantas'],
        ['Cosmético', 'Limpiar, perfumar, proteger, mejorar el aspecto', 'Declarar indicaciones terapéuticas ni afirmaciones de salud engañosas'],
      ],
      fuente: 'Decreto 3249 de 2006 [2], Decreto 1156 de 2018 [3], Resolución 1896 de 2023 [5] y Decisión 833 de 2018 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Para qué se vendían los suplementos adulterados',
      alt: 'Cuatro barras con el porcentaje de 776 suplementos adulterados por categoría de venta: potencia sexual 45,5 %, pérdida de peso 40,9 %, desarrollo muscular 11,9 %, otros 1,8 %.',
      eje: 'Porcentaje de los 776 suplementos adulterados, 2007 a 2016',
      barras: [
        { etiqueta: 'Potencia sexual', valor: 45.5, rotulo: '45,5 %', tono: 'alerta' },
        { etiqueta: 'Pérdida de peso', valor: 40.9, rotulo: '40,9 %', tono: 'alerta' },
        { etiqueta: 'Desarrollo muscular', valor: 11.9, rotulo: '11,9 %', tono: 'normal' },
        { etiqueta: 'Otros', valor: 1.8, rotulo: '1,8 %', tono: 'normal' },
      ],
      nota: 'En el 97,6 % de los casos el fármaco no estaba declarado en la etiqueta.',
      fuente: 'Tucker y otros, 2018, tabla [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La promesa delata el riesgo',
      texto: 'Los suplementos adulterados se concentraban en las categorías que prometen efectos de medicamento. Cuando una pieza de suplemento promete lo que haría un fármaco, desconfía.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Esta frase cabe en la categoría?',
      alt: 'Flujo de tres preguntas para revisar la frase de un producto frontera: si menciona una enfermedad, si atribuye inocuidad por ser natural y si excede la función de la categoría.',
      preguntas: [
        {
          pregunta: '¿La frase dice que el producto previene, trata o cura una enfermedad?',
          respuestas: [
            { cuando: 'Sí, y es suplemento o cosmético', hacer: 'Elimínala: esas categorías no pueden declarar indicaciones terapéuticas [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sugiere que es seguro o valioso por ser natural?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Quítala: la norma prohíbe sugerir inocuidad por el origen vegetal [5].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Lo que promete cabe en la definición de su categoría?',
          respuestas: [
            { cuando: 'No', hacer: 'Reescríbela con las funciones que la categoría permite [4].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Verifica las leyendas propias de la categoría.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas frases puede usar la publicidad de un suplemento dietario?',
      opciones: [
        { texto: '«Previene la osteoporosis en mujeres mayores».', correcta: false, retro: 'Es una indicación preventiva, prohibida para suplementos.' },
        { texto: '«Es un suplemento dietario, no es un medicamento».', correcta: true, retro: 'Correcto. Es parte de la leyenda obligatoria [2].' },
        { texto: '«Te da energía y fuerza extraordinarias».', correcta: false, retro: 'Sugerir habilidades extraordinarias está prohibido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: '¿En qué se basa la eficacia de un producto fitoterapéutico de uso tradicional?',
      opciones: [
        { texto: 'En ensayos clínicos controlados de gran tamaño.', correcta: false, retro: 'Ese es otro tipo de respaldo; el de uso tradicional no los exige.' },
        { texto: 'En la experiencia de uso registrada a lo largo del tiempo.', correcta: true, retro: 'Exacto. Y está destinado al alivio de síntomas [3].' },
        { texto: 'En la opinión de quien lo vende en la tienda.', correcta: false, retro: 'No. El uso tradicional exige pruebas documentales.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué no se puede anunciar un jarabe de plantas como «sin efectos secundarios»?',
      opciones: [
        { texto: 'Porque las plantas nunca tienen ningún efecto en el cuerpo.', correcta: false, retro: 'Al contrario: pueden ser potentes.' },
        { texto: 'Porque sugiere inocuidad por ser natural, y eso es falso.', correcta: true, retro: 'Correcto. La norma lo prohíbe y plantas como el hipérico interactúan [5].' },
        { texto: 'Porque los jarabes no se pueden anunciar en redes sociales.', correcta: false, retro: 'El problema es la afirmación, no el formato.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Mira cómo se documenta un riesgo', texto: 'Revisa la ficha de la levotiroxina y busca sus interacciones. Es el tipo de información que la frase «sin efectos secundarios» oculta en cualquier producto activo.', boton: 'Ver la ficha', ruta: '/vademecum/levotiroxina' },
    { titulo: 'Repasa la farmacovigilancia', texto: 'El examen de farmacovigilancia te ayuda a reconocer por qué cualquier producto con actividad en el cuerpo necesita vigilancia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Gómez corrige las tres publicaciones',
    enunciado: 'Gómez revisa las tres publicaciones de la tienda antes de publicarlas.',
    pasos: [
      { titulo: 'Identificar las categorías', accion: 'Confirma en los registros que el colágeno es un suplemento, el jarabe un fitoterapéutico de uso tradicional y la crema un cosmético.', porque: 'La categoría define lo que se puede prometer [2].' },
      { titulo: 'Corregir el suplemento', accion: 'Quita «regenera tus articulaciones» y añade la leyenda de suplemento dietario.', porque: 'Los suplementos no pueden ostentar indicaciones de rehabilitación o terapéuticas [2].' },
      { titulo: 'Corregir el fitoterapéutico', accion: 'Quita «100 % natural, sin efectos secundarios» y describe el uso tradicional aprobado con sus leyendas.', porque: 'No se puede sugerir inocuidad por el origen vegetal [5].' },
      { titulo: 'Corregir el cosmético', accion: 'Cambia «cura el acné» por una función cosmética, como limpiar la piel con tendencia grasa.', porque: 'Un cosmético no puede declarar indicaciones terapéuticas [4].' },
      { titulo: 'Revisar el trámite', accion: 'Verifica el trámite ante el INVIMA que corresponde a cada categoría antes de publicar.', porque: 'Cada categoría tiene su propio régimen de publicidad [2].' },
    ],
    conclusion: 'Las tres piezas siguen vendiendo, pero ahora prometen lo que cada producto puede cumplir según su categoría.',
  },
  practica: {
    titulo: 'El suplemento para adelgazar',
    objetivo: [2, 4],
    enunciado: 'Un cliente pide anunciar un suplemento «quemador de grasa» con la frase «Pierde 5 kilos en dos semanas sin dieta». También quiere anunciar un gel reductor «que elimina la celulitis para siempre».',
    preguntas: [
      '¿Qué dos reglas incumple la frase del suplemento?',
      '¿Qué riesgo sugiere esta categoría según la evidencia?',
      '¿Por qué el gel también tiene un problema?',
    ],
    pistas: [
      'Piensa en propiedades que no se pueden comprobar y en la alimentación equilibrada.',
      'Recuerda qué fármaco aparecía en los suplementos para perder peso.',
      'Revisa qué funciones permite la definición de cosmético.',
    ],
    solucion: [
      'Declara una propiedad que no puede comprobar y contradice la promoción de hábitos saludables [2].',
      'Los suplementos para perder peso concentran adulteraciones; la sibutramina apareció en el 84,9 % de los adulterados [1].',
      'Atribuye al gel una acción que excede las funciones cosméticas [4].',
    ],
  },
  caso: {
    titulo: 'La crema con nombre de medicamento',
    objetivo: [4],
    contexto: 'Una crema registrada como cosmético se anuncia con la frase «Trata la dermatitis y calma la inflamación». El fabricante dice que sus clientes lo confirman.',
    pregunta: '¿Qué debe pasar con la pieza?',
    opciones: [
      { texto: 'Puede seguir, porque los clientes lo confirman.', correcta: false, retro: 'Los testimonios no cambian la categoría del producto.' },
      { texto: 'Debe retirarse: un cosmético no trata enfermedades.', correcta: true, retro: 'Correcto. No puede declarar indicaciones terapéuticas [4].' },
      { texto: 'Puede seguir si se añade una leyenda pequeña.', correcta: false, retro: 'Una leyenda no corrige una indicación prohibida.' },
    ],
  },
  errores: [
    { error: 'Anunciar un suplemento para prevenir o tratar una enfermedad.', correccion: 'Los suplementos no pueden ostentar indicaciones preventivas, de rehabilitación o terapéuticas [2].' },
    { error: 'Olvidar la leyenda del suplemento.', correccion: 'La publicidad debe decir que es un suplemento dietario, que no es un medicamento y que no suple una alimentación equilibrada [2].' },
    { error: 'Vender lo natural como inofensivo.', correccion: 'La norma lo prohíbe, y plantas como el hipérico alteran el efecto de otros medicamentos [7].' },
    { error: 'Prometer que un fitoterapéutico de uso tradicional cura.', correccion: 'Su categoría está destinada al alivio de síntomas, con eficacia deducida del uso tradicional [3].' },
    { error: 'Decir que un cosmético trata una enfermedad.', correccion: 'Los cosméticos no pueden declarar indicaciones terapéuticas ni otra que contravenga su definición [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Para qué sirve un suplemento dietario según su definición?', respuesta: 'Para adicionar la dieta normal como fuente concentrada de nutrientes y otras sustancias.' },
    { objetivo: 1, pregunta: '¿Qué sustancias no se consideran cosméticos?', respuesta: 'Las destinadas a prevenir, tratar o diagnosticar enfermedades, y las que se ingieren, inhalan, inyectan o implantan.' },
    { objetivo: 2, pregunta: '¿En qué proporción de los suplementos adulterados el fármaco no estaba declarado?', respuesta: 'En el 97,6 %.' },
    { objetivo: 3, pregunta: '¿Con qué se relaciona el grado de inducción de la CYP3A4 por el hipérico?', respuesta: 'Con el contenido de hiperforina de la preparación, que varía mucho entre productos.' },
    { objetivo: 4, pregunta: '¿Qué deben verificar las autoridades en la publicidad de cosméticos?', respuesta: 'Que no atribuya propiedades que excedan las funciones cosméticas ni propiedades curativas o terapéuticas engañosas.' },
  ],
  resumen: [
    'La definición legal de cada categoría pone un techo a lo que su publicidad puede prometer [2,3,4].',
    'Los suplementos no pueden declarar indicaciones preventivas o terapéuticas, y su publicidad lleva una leyenda propia [2].',
    'Los suplementos que prometen efectos de medicamento concentran fármacos no declarados y etiquetas inexactas [1,6].',
    'Lo natural no es inocuo, y la norma prohíbe sugerirlo; un cosmético no puede declarar indicaciones terapéuticas [4,5,7].',
  ],
  referencias: [TUCKER, DEC3249, DEC1156, DEC833, RES1896, CRAWFORD, NICOLUSSI],
  keywords: ['productos frontera', 'suplementos dietarios', 'productos fitoterapéuticos', 'cosméticos', 'Decreto 3249 de 2006', 'Decisión 833 de 2018'],
};
