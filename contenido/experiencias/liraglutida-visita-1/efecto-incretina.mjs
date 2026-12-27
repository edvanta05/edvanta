/**
 * Unidad 1, clase 3. El efecto incretina y el receptor de GLP-1.
 *
 * Leídos en el texto completo de PMC: Nauck y Müller, 2023, con su figura 3;
 * Zheng y otros, 2024, con su figura 2; Jalleh y otros, 2024, con su figura 4
 * y su tabla 2; Nauck y otros, 2021; Tilinca y otros, 2021.
 *
 * La figura 2 de Zheng y otros dice en su leyenda que el GLP-1 (9-36) activa
 * el receptor en la célula beta; el dibujo muestra el GLP-1 (7-36), que es lo
 * correcto. La clase describe el dibujo, no esa frase de la leyenda.
 *
 * Daniela y los médicos de esta clase son ficticios.
 */
import { ZHENG, NAUCK_MULLER, JALLEH, NAUCK, TILINCA } from './fuentes.mjs';
import { INCRETINA } from './presentaciones.mjs';

export default {
  titulo: 'El efecto incretina y el receptor de GLP-1',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de liraglutida para visitadores médicos. Hoy entras al mecanismo. Vas a entender por qué el intestino ayuda al páncreas a producir insulina, qué falla en la diabetes tipo 2 y por qué el GLP-1 se convirtió en la base de un grupo de medicamentos. Es la clase más fisiológica de la unidad. Tómala con calma y vuelve a las figuras cuantas veces lo necesites.',
  },
  objetivo: 'Al terminar vas a poder explicar el efecto incretina y lo que hace el GLP-1 en el páncreas, el estómago, la vesícula y el cerebro.',
  gancho: {
    titulo: 'La pregunta del endocrinólogo',
    texto: 'Un endocrinólogo de Medellín pone a prueba a Daniela: «Si a una persona con diabetes le damos glucosa por la boca o por la vena, ¿produce la misma insulina? ¿Y por qué un medicamento que imita una hormona del intestino baja la glucosa sin causar, por sí solo, hipoglucemias?». Daniela sabe que la liraglutida es un agonista del receptor de GLP-1. Pero no sabe explicar qué significa eso. Hoy lo vas a aprender.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/accion-del-glp-1-en-celulas-alfa-beta-y-delta-del-islote.webp', ancho: 790, alto: 336,
      credito: { fuente: 'Zheng Z, Zong Y, Ma Y, et al. Signal Transduct Target Ther. 2024;9:234, figura 2', url: 'https://doi.org/10.1038/s41392-024-01931-z', licencia: 'CC BY 4.0' },
      alt: 'Ilustración de tres células del islote pancreático lado a lado: delta, beta y alfa. En cada una, el GLP-1 se une a su receptor en la membrana. En la célula beta, la vía sigue por la adenilato ciclasa, el AMP cíclico y la proteína cinasa A hasta la liberación de gránulos de insulina.',
      pie: 'El GLP-1 en las tres células del islote. En la célula beta, su receptor activa la vía del AMP cíclico y la proteína cinasa A, que favorece la secreción de insulina [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/respuesta-insulinica-a-gip-y-glp-1-en-diabetes-tipo-2.webp', ancho: 779, alto: 323,
      credito: { fuente: 'Nauck MA, Müller TD. Diabetologia. 2023;66(10):1780–95, figura 3', url: 'https://doi.org/10.1007/s00125-023-05956-x', licencia: 'CC BY 4.0' },
      alt: 'Tres gráficos de barras. Cada barra muestra la respuesta de insulina de personas con diabetes tipo 2 como porcentaje de la de personas sanas, marcada como una línea azul en 100. En el primer gráfico, las barras verdes del GLP-1 llegan a 100 y a cerca de 75, y las naranjas del GIP a cerca de 75 y 42.',
      pie: 'Respuesta de insulina al GIP, en naranja, y al GLP-1, en verde, en personas con diabetes tipo 2, comparada con la de personas sanas. El GLP-1 conserva más su efecto [2].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/efectos-del-glp-1-sobre-vesicula-y-motilidad-intestinal.webp', ancho: 756, alto: 338,
      credito: { fuente: 'Jalleh RJ, Marathe CS, Rayner CK, et al. Endocrinology. 2024;166(1):bqae155, figura 4', url: 'https://doi.org/10.1210/endocr/bqae155', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flechas. Del GLP-1 salen dos caminos. Arriba: menos liberación de colecistocinina y menos respuesta de la vesícula a ella, lo que vacía menos la vesícula. Abajo: unión al receptor de las neuronas mientéricas, más AMP cíclico y menos motilidad intestinal.',
      pie: 'Cómo el GLP-1 y sus agonistas frenan la vesícula y el intestino: menos colecistocinina, menos respuesta de la vesícula y menos motilidad [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si una persona toma 75 gramos de glucosa por la boca, ¿produce más o menos insulina que si recibe la misma glucosa por la vena?', respuesta: 'Más. Esa diferencia es el efecto incretina, y en la diabetes tipo 2 está muy reducida [2].' },
    { pregunta: '¿Crees que en la diabetes tipo 2 el intestino deja de producir GLP-1?', respuesta: 'No. Los metaanálisis no muestran diferencias sistemáticas en su secreción [2].' },
  ],
  objetivos: [
    'Explicar qué es el efecto incretina y por qué está reducido en la diabetes tipo 2.',
    'Comparar el comportamiento del GIP y del GLP-1 en la diabetes tipo 2.',
    'Describir cómo el GLP-1 regula la insulina y el glucagón según la glucosa.',
    'Relacionar las acciones del GLP-1 en el estómago, la vesícula y el cerebro con lo que observa el médico.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Efecto incretina', definicion: 'Mayor secreción de insulina cuando la glucosa entra por la boca que cuando entra por la vena con la misma glucemia [2].' },
    { icono: 'FlaskConical', termino: 'GIP', definicion: 'Polipéptido insulinotrópico dependiente de glucosa, la otra incretina. Estimula el glucagón con glucosa baja y no modifica el vaciamiento gástrico [2].' },
    { icono: 'Network', termino: 'Receptor de GLP-1', definicion: 'Receptor de la membrana celular acoplado a proteína G. Está en el páncreas y en muchos otros órganos [1].' },
    { icono: 'Timer', termino: 'DPP-4', definicion: 'Enzima que degrada el GLP-1 natural en uno o dos minutos y le quita su efecto [1].' },
    { icono: 'Repeat', termino: 'Taquifilaxia', definicion: 'Pérdida de un efecto con la exposición continua. En el GLP-1 aparece en el freno del vaciamiento gástrico [3].' },
    { icono: 'Filter', termino: 'Freno ileal', definicion: 'Retroalimentación por la que el GLP-1 y el péptido YY, liberados en el intestino distal, hacen más lento el vaciamiento del estómago [3].' },
  ],
  mapa: {
    centro: 'GLP-1 y efecto incretina',
    ramas: [
      { titulo: 'Efecto incretina', icono: 'Activity', nodos: ['Oral frente a intravenosa', 'Reducido en diabetes tipo 2', 'Secreción conservada'] },
      { titulo: 'GIP frente a GLP-1', icono: 'Scale', nodos: ['GIP: cerca del 40 %', 'GLP-1: cerca del 70 %', 'Base de los agonistas'] },
      { titulo: 'Páncreas', icono: 'Target', nodos: ['Insulina según la glucosa', 'Menos glucagón', 'Defensa ante hipoglucemia intacta'] },
      { titulo: 'Tubo digestivo', icono: 'Waves', nodos: ['Vaciamiento más lento', 'Taquifilaxia', 'Vesícula más lenta'] },
      { titulo: 'Cerebro', icono: 'Lightbulb', nodos: ['Neuronas de saciedad', 'Menos hambre', 'Menor ingesta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es el efecto incretina',
      parrafos: [
        'Empieza por la primera pregunta del endocrinólogo. Si una persona sana toma glucosa por la boca, produce más insulina que si recibe la misma glucosa por la vena. Esto pasa incluso cuando la glucosa en sangre sube igual en las dos pruebas. Esa diferencia se llama efecto incretina [2].',
        '¿De dónde viene esa insulina extra? Del intestino. Al comer, el intestino libera hormonas que aumentan la secreción de insulina cuando la glucosa está alta. Se llaman incretinas [4]. Las dos incretinas son el GIP y el GLP-1 [2].',
        'El GLP-1 sale del proglucagón. Lo secretan las células L del yeyuno distal, el íleon y el colon cuando llegan nutrientes [1]. También lo producen las células alfa del páncreas y algunas neuronas del tronco cerebral [1].',
        'Ahora la respuesta para la persona con diabetes tipo 2. En ella, la insulina que produce la glucosa oral es apenas un poco mayor que la que produce la glucosa intravenosa. El efecto incretina está muy reducido. En algunas personas no existe [2]. Esta pérdida explica en parte por qué la glucosa sube tanto después de comer.',
      ],
    },
    {
      titulo: '¿Falta la hormona o falla su acción?',
      parrafos: [
        'Hay dos explicaciones posibles. La primera: el intestino produce menos incretinas. La segunda: las incretinas siguen ahí, pero el páncreas les responde menos. Con pruebas de laboratorio muy específicas, la secreción de GIP y de GLP-1 no parece distinta en la diabetes tipo 2. Los metaanálisis no muestran diferencias sistemáticas frente a personas sanas [2].',
        'Entonces el problema está en la respuesta. Y aquí aparece la gran diferencia entre las dos hormonas. Con el GIP, la respuesta de insulina es mucho menor en la diabetes tipo 2 que en personas sanas [2]. Con el GLP-1 no pasa lo mismo.',
        'En 1993 se publicó la primera comparación en personas con diabetes tipo 2. El GLP-1 aumentó la secreción de insulina tanto a dosis fisiológicas como a una dosis tres veces mayor. Su efecto llegó a cerca del 70 % del que tienen las personas sanas. El del GIP llegó a cerca del 40 % [2]. Estudios posteriores confirmaron que la respuesta al GLP-1 se conserva [2].',
        'No es una respuesta perfecta. La curva entre la dosis de GLP-1 y la insulina es de tres a cinco veces menos empinada en la diabetes tipo 2. A esto a veces se le llama resistencia al GLP-1. Aun así, el GLP-1 exógeno logra bajar la glucosa de forma clínicamente importante [2].',
        'Esta es la clave de todo el curso. Como el páncreas todavía responde al GLP-1, tenía sentido crear medicamentos que lo imiten. El éxito de los medicamentos basados en incretinas se apoya sobre todo en las propiedades del GLP-1 [2].',
      ],
    },
    {
      titulo: 'Insulina y glucagón: un freno que depende de la glucosa',
      parrafos: [
        'El receptor de GLP-1 pertenece a la familia de receptores acoplados a proteína G. Está en la membrana de muchos tipos de células [1]. En la célula beta, su activación aumenta el AMP cíclico dentro de la célula. Así, la célula produce más insulina, pero solo cuando la glucosa está alta [5]. También se ha descrito que favorece la supervivencia y la proliferación de las células beta [5].',
        'El GLP-1 también actúa sobre el glucagón, la hormona que eleva la glucosa. Lo suprime en personas sanas y con diabetes tipo 2, sobre todo cuando la glucosa está alta. Esa supresión contribuye a bajar la glucosa [2]. El GIP hace lo contrario: estimula el glucagón, sobre todo cuando la glucosa está baja [2].',
        'Aquí está la respuesta a la segunda pregunta del endocrinólogo. Durante una hipoglucemia, la respuesta de defensa del glucagón no se altera [2]. Por eso, los ensayos con GLP-1 describieron tres mecanismos que bajan la glucosa. Estimula la insulina según la glucosa. Frena el exceso de glucagón, salvo en hipoglucemia. Y hace más lento el vaciamiento del estómago [4].',
        'De ahí viene una idea que vas a repetir mucho. La liraglutida tiene un riesgo bajo de hipoglucemia porque su acción depende de la glucosa. Pero ese riesgo puede aumentar si se combina con insulina o con sulfonilureas [5]. Nunca digas que no causa hipoglucemia sin mencionar esa excepción.',
      ],
    },
    {
      titulo: 'El estómago, la vesícula y el intestino',
      parrafos: [
        'El GLP-1 hace más lento el vaciamiento del estómago, en personas sanas y con diabetes tipo 2. Lo logra incluso a dosis bajas, y eso ayuda a que la glucosa suba menos después de comer. El GIP no tiene este efecto [2]. El vaciamiento gástrico explica cerca del 35 % de la variación en la subida inicial de la glucosa tras una comida [3].',
        'Este freno es parte de la fisiología normal. El GLP-1 y el péptido YY salen juntos de las células L del intestino distal. Ambos hacen más lento el vaciamiento del estómago. A esa retroalimentación se le llama freno ileal [3]. Los receptores de GLP-1 del plexo mientérico aumentan el AMP cíclico e inhiben la actividad del nervio vago [3].',
        'Hay un detalle que te van a preguntar. El freno del vaciamiento gástrico es el único efecto del GLP-1 que desarrolla taquifilaxia tras poco tiempo de tratamiento. Los efectos que importan para la glucosa y el peso no la desarrollan [2]. En personas sanas, una infusión continua de GLP-1 por 24 horas ya frena menos el estómago [3].',
        'El estómago lento tiene beneficios, pero también riesgos. Uno de ellos es la hipoglucemia en quienes usan insulina o sulfonilureas [3]. Además, la revisión resume que la liraglutida hace más lentos el vaciamiento gástrico, la motilidad del intestino delgado y el vaciamiento de la vesícula [3].',
        'La vesícula merece cuidado. Desde que existen estos medicamentos hay reportes de trastornos de la vesícula. No es fácil saber si es un efecto de la clase, porque la diabetes tipo 2 y la pérdida rápida de peso también aumentan el riesgo de cálculos [3]. Este tema lo verás con su evidencia en la unidad de seguridad.',
      ],
    },
    {
      titulo: 'Más allá del páncreas: el apetito y otros órganos',
      parrafos: [
        'El receptor de GLP-1 no se queda en el páncreas. Aparece en muchos órganos y tejidos [1]. En el hipotálamo, el GLP-1 activa las neuronas que producen saciedad, llamadas POMC y CART. Al mismo tiempo inhibe las que producen hambre, llamadas NPY y AgRP. El resultado es más llenura y menos comida [1].',
        'Una revisión sobre la liraglutida resume los efectos por órgano. En el hígado, el GLP-1 reduce la gluconeogénesis. En el sistema cardiovascular, reduce la presión sistólica y aumenta un poco la frecuencia cardiaca. En el riñón, aumenta la eliminación de agua y sodio [5]. Por eso un cardiólogo puede preguntarte por el pulso, y tú ya sabes de dónde viene esa pregunta.',
        'Recuerda también por qué la liraglutida dura más que el GLP-1 natural. La DPP-4 degrada el GLP-1 en uno o dos minutos [1]. La liraglutida conserva casi la misma secuencia, pero viaja unida a la albúmina y dura unas 13 horas [4]. Imita a la hormona, pero con un tiempo de acción que permite una inyección al día.',
        'Vuelve a Daniela. Ahora puede responder al endocrinólogo. La glucosa oral produce más insulina que la intravenosa por el efecto incretina, que está reducido en la diabetes tipo 2. El páncreas todavía responde al GLP-1. Y como su acción depende de la glucosa y respeta la defensa del glucagón, no causa hipoglucemia por sí solo [2,4]. Con esa base, la próxima unidad estudia la molécula y su uso.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'GIP y GLP-1 en la diabetes tipo 2',
      alt: 'Tabla que compara el GIP y el GLP-1 en cuatro aspectos: secreción, efecto sobre la insulina, efecto sobre el glucagón y efecto sobre el vaciamiento gástrico.',
      columnas: ['Aspecto', 'GIP', 'GLP-1'],
      filas: [
        ['Secreción en diabetes tipo 2', 'Sin diferencia sistemática [2]', 'Sin diferencia sistemática [2]'],
        ['Efecto sobre la insulina', 'Muy reducido: cerca del 40 % de lo normal [2]', 'Conservado: cerca del 70 % de lo normal [2]'],
        ['Efecto sobre el glucagón', 'Lo estimula, sobre todo con glucosa baja [2]', 'Lo suprime, sobre todo con glucosa alta [2]'],
        ['Vaciamiento gástrico', 'No lo modifica [2]', 'Lo hace más lento [2]'],
      ],
      fuente: 'Nauck y Müller, 2023.',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cómo el GLP-1 baja la glucosa',
      alt: 'Esquema de cuatro acciones del GLP-1: insulina según la glucosa, menos glucagón, vaciamiento gástrico más lento y más saciedad.',
      nodos: [
        { icono: 'Target', titulo: 'Insulina', efecto: 'Según la glucosa', texto: 'Más insulina solo cuando la glucosa está alta [4].', tono: 'bien' },
        { icono: 'ShieldCheck', titulo: 'Glucagón', efecto: 'Menos', texto: 'Lo suprime con glucosa alta y respeta la defensa ante la hipoglucemia [2].', tono: 'bien' },
        { icono: 'Clock', titulo: 'Estómago', efecto: 'Más lento', texto: 'Menos subida de glucosa después de comer; este efecto pierde fuerza con el tiempo [2].', tono: 'alerta' },
        { icono: 'Lightbulb', titulo: 'Cerebro', efecto: 'Más saciedad', texto: 'Activa neuronas de saciedad e inhibe las de hambre [1].', tono: 'normal' },
      ],
      resultado: 'La combinación baja la glucosa con poco riesgo de hipoglucemia, salvo si se suma insulina o una sulfonilurea [5].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'El único efecto que se adapta',
      texto: 'El freno del vaciamiento gástrico pierde fuerza con el tratamiento continuo. Los efectos sobre la glucosa y el peso no [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué mide el efecto incretina?',
      opciones: [
        { texto: 'La insulina extra con glucosa oral frente a la intravenosa.', correcta: true, retro: 'Correcto. Y en la diabetes tipo 2 esa diferencia casi desaparece [2].' },
        { texto: 'La glucosa que elimina el riñón después de cada comida.', correcta: false, retro: 'No. El efecto incretina se refiere a la insulina, no a la orina.' },
        { texto: 'El tiempo que tarda el estómago en vaciarse tras comer.', correcta: false, retro: 'Eso es el vaciamiento gástrico, otro efecto distinto del GLP-1.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En la diabetes tipo 2, ¿qué incretina conserva mejor su efecto sobre la insulina?',
      opciones: [
        { texto: 'El GLP-1, con cerca del 70 % de la respuesta normal.', correcta: true, retro: 'Exacto. Por eso se convirtió en la base de un grupo de medicamentos [2].' },
        { texto: 'El GIP, con cerca del 70 % de la respuesta normal.', correcta: false, retro: 'Es al revés: el GIP llega a cerca del 40 % [2].' },
        { texto: 'Ninguna: las dos dejan de actuar por completo.', correcta: false, retro: 'El GLP-1 conserva gran parte de su efecto [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué pasa con el glucagón durante una hipoglucemia en una persona que recibe GLP-1?',
      opciones: [
        { texto: 'Su respuesta de defensa se conserva.', correcta: true, retro: 'Correcto. Por eso el GLP-1 solo no suele causar hipoglucemia [2].' },
        { texto: 'El GLP-1 lo suprime por completo.', correcta: false, retro: 'No. La supresión ocurre sobre todo con glucosa alta [2].' },
        { texto: 'Sube sin control y causa hiperglucemia.', correcta: false, retro: 'La respuesta de defensa simplemente no se altera.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Compara dos agonistas', texto: 'Abre la monografía de la semaglutida y anota qué parte de su mecanismo comparte con la liraglutida.', boton: 'Ver semaglutida', ruta: '/vademecum/semaglutida' },
    { titulo: 'Repasa diabetes y comorbilidades', texto: 'Antes de pasar a la unidad 2, comprueba lo que sabes con el examen avanzado de diabetes y comorbilidades.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'Daniela explica el riesgo de hipoglucemia',
    enunciado: 'Una médica familiar le pregunta a Daniela si la liraglutida puede bajarle demasiado la glucosa a un paciente mayor que ya toma una sulfonilurea.',
    pasos: [
      { titulo: 'Partir del mecanismo', accion: 'Explica que el GLP-1 estimula la insulina según la glucosa.', porque: 'Es uno de sus tres mecanismos principales [4].' },
      { titulo: 'Sumar el glucagón', accion: 'Añade que la defensa del glucagón ante la hipoglucemia se conserva.', porque: 'El GLP-1 no altera esa respuesta [2].' },
      { titulo: 'Nombrar la excepción', accion: 'Advierte que el riesgo aumenta con insulina o sulfonilureas.', porque: 'Así lo resume la revisión sobre la liraglutida [5].' },
      { titulo: 'Añadir el estómago', accion: 'Menciona que el vaciamiento gástrico lento también puede sumar riesgo con esos medicamentos.', porque: 'Es uno de los riesgos que describe la revisión de motilidad [3].' },
    ],
    conclusion: 'La médica recibe una respuesta completa: el mecanismo, la regla y la excepción. Decidir si ajusta la sulfonilurea le corresponde a ella, con la ficha aprobada.',
  },
  practica: {
    titulo: 'La pregunta del gastroenterólogo',
    objetivo: [4],
    enunciado: 'Un gastroenterólogo le pregunta a Daniela si el efecto de la liraglutida sobre el estómago se mantiene en el tiempo y si eso quiere decir que deja de bajar la glucosa.',
    preguntas: [
      '¿Qué hace el GLP-1 sobre el vaciamiento gástrico?',
      '¿Qué le pasa a ese efecto con la exposición continua?',
      '¿Qué pasa con los efectos sobre la glucosa y el peso?',
    ],
    pistas: [
      'Recuerda qué incretina actúa sobre el estómago y cuál no.',
      'Piensa en el concepto de taquifilaxia.',
      'Revisa el recuadro clave de la sección 4.',
    ],
    solucion: [
      'Lo hace más lento, incluso a dosis bajas, y así reduce la subida de glucosa tras comer [2].',
      'Desarrolla taquifilaxia: con una infusión continua por 24 horas ya frena menos el estómago [3].',
      'No pierden fuerza: solo el efecto sobre el vaciamiento gástrico desarrolla taquifilaxia [2].',
    ],
  },
  caso: {
    titulo: 'La pregunta sobre la vesícula',
    objetivo: [4],
    contexto: 'Una cirujana le cuenta a Daniela que ha visto cálculos en la vesícula en pacientes que bajaron de peso con agonistas de GLP-1. Le pregunta si el medicamento es la causa.',
    pregunta: '¿Qué respuesta de Daniela es la más fiel a la evidencia?',
    opciones: [
      { texto: 'El GLP-1 vacía menos la vesícula, pero la diabetes y bajar rápido de peso también suben el riesgo.', correcta: true, retro: 'Correcto. Por eso no es fácil saber si es un efecto de la clase [3].' },
      { texto: 'No existe ninguna relación conocida entre estos medicamentos y la vesícula biliar.', correcta: false, retro: 'Hay reportes de trastornos de la vesícula desde que existen [3].' },
      { texto: 'El medicamento es siempre la única causa y hay que suspenderlo en todos los casos.', correcta: false, retro: 'No se puede afirmar, y decidir el tratamiento le corresponde al médico.' },
    ],
  },
  errores: [
    { error: 'Decir que en la diabetes tipo 2 el intestino ya no produce GLP-1.', correccion: 'Los metaanálisis no muestran diferencias sistemáticas en su secreción [2].' },
    { error: 'Afirmar que la liraglutida nunca causa hipoglucemia.', correccion: 'Su riesgo es bajo, pero aumenta con insulina o sulfonilureas [5].' },
    { error: 'Pensar que todos los efectos del GLP-1 se pierden con el tiempo.', correccion: 'Solo el freno del vaciamiento gástrico desarrolla taquifilaxia [2].' },
    { error: 'Atribuir los cálculos de vesícula solo al medicamento.', correccion: 'La diabetes tipo 2 y la pérdida rápida de peso también elevan el riesgo [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es el efecto incretina?', respuesta: 'La mayor secreción de insulina con glucosa oral que con glucosa intravenosa, a igual glucemia.' },
    { objetivo: 1, pregunta: '¿Dónde se secreta el GLP-1 al comer?', respuesta: 'En las células L del yeyuno distal, el íleon y el colon.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de la respuesta normal de insulina conserva el GLP-1 en la diabetes tipo 2?', respuesta: 'Cerca del 70 %, frente a cerca del 40 % del GIP.' },
    { objetivo: 2, pregunta: '¿Qué hace el GIP con el glucagón?', respuesta: 'Lo estimula, sobre todo cuando la glucosa está baja.' },
    { objetivo: 3, pregunta: '¿Cuáles son los tres mecanismos del GLP-1 que bajan la glucosa?', respuesta: 'Insulina según la glucosa, menos glucagón salvo en hipoglucemia y vaciamiento gástrico más lento.' },
    { objetivo: 4, pregunta: '¿Qué neuronas activa el GLP-1 en el hipotálamo?', respuesta: 'Las de saciedad, POMC y CART; e inhibe las de hambre, NPY y AgRP.' },
    { objetivo: 4, pregunta: '¿Qué efecto del GLP-1 desarrolla taquifilaxia?', respuesta: 'El freno del vaciamiento gástrico.' },
  ],
  resumen: [
    'El efecto incretina es la insulina extra que produce la glucosa oral, y está muy reducido en la diabetes tipo 2 [2].',
    'En la diabetes tipo 2 se secreta GLP-1, y el páncreas conserva cerca del 70 % de su respuesta a él [2].',
    'El GLP-1 estimula la insulina según la glucosa y frena el glucagón sin bloquear la defensa ante la hipoglucemia [2,4].',
    'Hace más lentos el estómago, el intestino y la vesícula, y solo el freno gástrico pierde fuerza con el tiempo [2,3].',
    'En el hipotálamo activa la saciedad e inhibe el hambre [1].',
  ],
  presentaciones: INCRETINA,
  referencias: [ZHENG, NAUCK_MULLER, JALLEH, NAUCK, TILINCA],
  keywords: ['efecto incretina', 'GLP-1', 'GIP', 'receptor de GLP-1', 'mecanismo de acción de la liraglutida', 'glucagón', 'vaciamiento gástrico', 'taquifilaxia', 'freno ileal', 'saciedad', 'DPP-4'],
};
