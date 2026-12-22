/**
 * Fuentes: ver fuentes.mjs (qué se leyó completo y qué solo en resumen).
 * En esta clase: completos, el consenso ADA-EASD 2026, ADA-KDIGO 2022, el
 * metanálisis renal de iSGLT2 y LEADER. Solo el resumen: EMPA-REG, DAPA-HF,
 * SELECT, FLOW, Zelniker 2019, Lee 2025, SURPASS-2, SURPASS-CVOT y SUMMIT.
 *
 * Cálculos: ninguno propio. HbA1c, FE y TFG de los casos son datos inventados.
 */
import { consenso, leader, empaReg, dapaHf, select, flow, surpassCvot, surpass2, renalSglt2, metaGlp1, zelniker, summit, adaKdigo } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: iSGLT2, agonistas GLP-1 y tirzepatida, más allá de la glucosa',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Aquí empieza la unidad de los medicamentos que cambiaron la conversación. Hasta hace unos años, un antidiabético se juzgaba por una sola cosa: cuánto bajaba el azúcar. Hoy también preguntamos cuántos infartos evita, cuántas hospitalizaciones ahorra y cuánto tiempo le regala al riñón. Son tres grupos, y en las próximas clases los vas a conocer de cerca. Hoy hacemos el mapa.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar, con palabras sencillas, para qué sirve cada uno de estos tres grupos cuando la glucosa ya no es el único problema.',
  gancho: {
    titulo: 'La pastilla que quieren devolver',
    texto: 'Ofelia tiene 67 años, diabetes tipo 2 e insuficiencia cardíaca. Llega a la farmacia con su hijo Iván y una caja de dapagliflozina sin abrir. Se la formuló el cardiólogo. Quiere devolverla, y su razón suena lógica: «Mi hemoglobina glicosilada está en 6,6. Si mi azúcar está bien, ¿para qué otra pastilla del azúcar?». Iván agrega lo suyo. Leyó en internet que la inyección semanal es mejor porque además adelgaza, y propone cambiar una por otra. Los dos hacen preguntas razonables. Para responderlas hay que salir de la glucosa, y eso es justo lo que vamos a hacer.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud, con bata o uniforme, conversan alrededor de una tableta.',
      pie: 'Cardiología, nefrología, medicina general y farmacia formulan y revisan hoy los mismos medicamentos. Por eso conviene hablar el mismo idioma.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/arteria-coronaria-con-placa.webp', ancho: 750, alto: 559,
      alt: 'Corte de una arteria del corazón teñida y vista al microscopio. El hueco por donde pasa la sangre está reducido por varias placas numeradas del I al V.',
      pie: 'Una arteria del corazón cortada como una rodaja y teñida para verla al microscopio. El hueco por donde pasa la sangre quedó estrecho por varias placas de distinta edad. La marcada con el I tiene un centro muerto cubierto por una capa delgada. Es de una persona que donó tejido, y el estudio no dice si tenía diabetes. Este es el problema de las tuberías.',
      credito: { fuente: 'Lindeman JH, Hulsbos L, van den Bogaerdt AJ, et al. PLoS One. 2018;13(11):e0207943, figura 1', url: 'https://doi.org/10.1371/journal.pone.0207943', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/corazon-dilatado-en-ecocardiografia.webp', ancho: 657, alto: 364,
      alt: 'Ecocardiografía en dos paneles. A la izquierda se ven las cuatro cavidades del corazón, con el ventrículo izquierdo muy agrandado. A la derecha, la misma vista con el flujo de sangre en colores.',
      pie: 'Un corazón visto por ecografía. El ventrículo izquierdo, rotulado LV, está muy dilatado y en cada latido expulsa apenas el 20 % de la sangre que contiene. En este hombre de 50 años la causa fue la enfermedad de Chagas, no la diabetes. Lo mostramos porque así se ve el problema de la bomba.',
      credito: { fuente: 'de Souza ACDAH, Elaskandrany M, Rendell S, et al. JACC Case Rep. 2025;30(37):105747, figura 3', url: 'https://doi.org/10.1016/j.jaccas.2025.105747', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la dapagliflozina baja poco la hemoglobina glicosilada de Ofelia, ¿qué pudo buscar el cardiólogo?',
      respuesta: 'Que no se hospitalice. En personas con insuficiencia cardíaca, los iSGLT2 reducen hospitalizaciones y muertes de causa cardiovascular, tengan o no diabetes.',
    },
    {
      pregunta: 'Iván quiere cambiar la pastilla por la inyección. ¿Hacen lo mismo?',
      respuesta: 'No. Actúan en sitios distintos y protegen de cosas parecidas, pero no iguales. En algunas personas se usan juntas. Al final de la clase podrás explicarle por qué el cambio no conviene.',
    },
  ],
  objetivos: [
    'Describir dónde actúan los iSGLT2, los agonistas del GLP-1 y la tirzepatida.',
    'Explicar por qué sus beneficios en corazón y riñón no dependen solo de bajar la glucosa.',
    'Distinguir qué protege mejor cada grupo: arterias, bomba del corazón o riñón.',
    'Interpretar qué quiere decir que la tirzepatida resultó «no inferior» en su estudio cardiovascular.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'iSGLT2', definicion: 'Pastillas que bloquean en el riñón la proteína que recupera la glucosa. Parte de esa glucosa sale por la orina, junto con sodio y agua. Ejemplos: dapagliflozina y empagliflozina.' },
    { icono: 'Activity', termino: 'Terapia basada en GLP-1', definicion: 'Nombre que usa el consenso de 2026 para reunir a los agonistas del GLP-1, como liraglutida y semaglutida, y a la tirzepatida, que además actúa sobre el receptor del GIP [1].' },
    { icono: 'Target', termino: 'Evento cardiovascular mayor', definicion: 'Casi siempre reúne tres cosas: infarto no mortal, ataque cerebrovascular no mortal y muerte de causa cardiovascular. En los estudios aparece como MACE.' },
    { icono: 'Gauge', termino: 'Fracción de eyección', definicion: 'Porcentaje de la sangre del ventrículo izquierdo que sale en cada latido. Hay insuficiencia cardíaca con fracción baja y también con fracción conservada.' },
    { icono: 'Scale', termino: 'No inferior', definicion: 'Resultado que permite decir que un tratamiento no es peor que otro más allá de un margen fijado antes de empezar. No equivale a decir que es mejor.' },
  ],
  mapa: {
    centro: 'Más allá de la glucosa',
    ramas: [
      { titulo: 'iSGLT2', icono: 'Droplets', nodos: ['Actúan en el riñón', 'Bomba del corazón', 'Freno al daño renal', 'Baja poco el peso'] },
      { titulo: 'Agonistas del GLP-1', icono: 'Activity', nodos: ['Páncreas, estómago y apetito', 'Arterias', 'Peso', 'Riñón: semaglutida'] },
      { titulo: 'Tirzepatida', icono: 'Layers', nodos: ['GIP más GLP-1', 'La que más baja glucosa y peso', 'No inferior en eventos'] },
      { titulo: 'Preguntas de entrada', icono: 'ClipboardList', nodos: ['¿Corazón?', '¿Riñón?', '¿Peso?', '¿Puede pagarlo y seguirlo?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un estudio de seguridad que encontró otra cosa',
      parrafos: [
        'Esta historia tiene un giro bonito. A los antidiabéticos nuevos se les exigió demostrar que no le hacían daño al corazón [2]. Los estudios se diseñaron para eso, para descartar un perjuicio. Y en 2015 uno de ellos trajo una sorpresa.',
        'Se llamó EMPA-REG y probó la **empagliflozina** en personas con diabetes tipo 2 y enfermedad cardiovascular. No solo fue segura. Entre quienes la tomaron murió por causa cardiovascular el 3,7 %, frente al 5,9 % con placebo. Las hospitalizaciones por insuficiencia cardíaca pasaron de 4,1 a 2,7 %. Lo curioso es que los infartos y los ataques cerebrovasculares no cambiaron de forma clara [3].',
        'Un año después llegó la **liraglutida**, con el estudio LEADER. También redujo los eventos cardiovasculares, y también la muerte de causa cardiovascular. Pero en la hospitalización por insuficiencia cardíaca no mostró una diferencia clara [2].',
        'Mira lo que quedó sobre la mesa. Dos medicamentos para la diabetes, los dos salvaban vidas y cada uno parecía hacerlo por un camino diferente. Esa pista nos va a acompañar toda la unidad.',
      ],
    },
    {
      titulo: 'Tres puertas de entrada',
      parrafos: [
        'Imagina el cuerpo como una casa con varias puertas. Los **iSGLT2** entran por el riñón. Cada día el riñón filtra glucosa y la recupera casi toda. Estos fármacos bloquean la proteína que la recupera, y una parte se va por la orina. Con ella salen sodio y agua. No necesitan insulina para actuar, y por eso solos casi no causan hipoglucemia [1].',
        'Los **agonistas del GLP-1** entran por la vía de las hormonas del intestino. Copian una señal que aparece cuando comemos. Con ella el páncreas libera insulina si la glucosa está alta, el estómago se vacía más despacio y el cerebro recibe el mensaje de que ya es suficiente [1]. De ahí la pérdida de peso, y de ahí también las náuseas.',
        'La **tirzepatida** usa dos llaves a la vez. Activa el receptor del GLP-1 y también el del GIP, la otra hormona intestinal que ayuda a liberar insulina. En un estudio de 40 semanas bajó más la hemoglobina glicosilada y el peso que la semaglutida de 1 mg [8]. Hoy es, junto con la semaglutida, de lo más potente que tenemos para esas dos cosas [1].',
        'Fuerza no es lo mismo que protección. Un medicamento puede ser campeón en glucosa y estar todavía demostrando qué hace por el corazón. Esa diferencia es la que vamos a cuidar.',
      ],
    },
    {
      titulo: 'Cómo sabemos que no es solo el azúcar',
      parrafos: [
        'Alguien podría pensar que todo se explica porque la glucosa bajó. Es una buena duda, y se pudo poner a prueba de una forma muy elegante: dando el medicamento a personas **sin diabetes**.',
        'En el estudio DAPA-HF, la dapagliflozina se probó en gente con insuficiencia cardíaca y fracción de eyección baja. Más de la mitad no tenía diabetes. El evento principal, empeorar del corazón o morir de causa cardiovascular, ocurrió en el 16,3 % con el fármaco y en el 21,2 % con placebo. El beneficio fue parecido con diabetes y sin ella [4,9].',
        'Con el riñón pasó igual. Al reunir trece estudios con más de noventa mil personas, los iSGLT2 redujeron un **37 %** el avance de la enfermedad renal. Otra vez, tener diabetes o no tenerla casi no cambió el resultado [9].',
        'Y el GLP-1 tuvo su propia prueba. El estudio SELECT dio semaglutida a personas con enfermedad cardiovascular y exceso de peso, ninguna con diabetes. Los eventos cardiovasculares bajaron un 20 % [5].',
        'Entonces, cuando Ofelia dice que su azúcar está bien, tiene razón. Solo que su pastilla no estaba apuntando al azúcar.',
      ],
    },
    {
      titulo: 'Tuberías y bomba: dos corazones enfermos distintos',
      parrafos: [
        'Decir «le protege el corazón» es quedarse corto. El corazón se puede enfermar de dos maneras muy diferentes. Se pueden tapar las **tuberías**, es decir, las arterias: de ahí vienen el infarto y muchos ataques cerebrovasculares. Y se puede cansar la **bomba**: esa es la insuficiencia cardíaca, con sus piernas hinchadas y su falta de aire.',
        'Los agonistas del GLP-1 brillan en las tuberías. En diez estudios con más de setenta mil personas, los de acción larga redujeron un 14 % los eventos cardiovasculares mayores [10].',
        'Los iSGLT2 brillan en la bomba. Al juntar sus primeros tres grandes estudios, bajaron un 23 % la muerte cardiovascular o la hospitalización por insuficiencia cardíaca, tuviera o no la persona enfermedad en las arterias. Los eventos cardiovasculares mayores bajaron un 11 %, y solo en quienes ya tenían las arterias enfermas [11].',
        'La frontera no es una pared. Los agonistas del GLP-1 también redujeron algo las hospitalizaciones por insuficiencia cardíaca, y los dos grupos ayudan al riñón. La prueba más directa para una inyección de este tipo la dio la semaglutida en el estudio FLOW, con 24 % menos eventos renales graves [6]. Aun así, si hay insuficiencia cardíaca, el primer nombre que debe venirte a la cabeza es un **iSGLT2** [1].',
      ],
    },
    {
      titulo: 'Qué le falta demostrar a la tirzepatida',
      parrafos: [
        'La tirzepatida es la más nueva del grupo, y su estudio cardiovascular se publicó en 2025. Se llama SURPASS-CVOT. Tiene un detalle que cambia toda la lectura: no se comparó con placebo, sino con **dulaglutida**, un agonista del GLP-1 que ya había demostrado proteger.',
        'Los eventos principales ocurrieron en el 12,2 % con tirzepatida y en el 13,1 % con dulaglutida. La conclusión oficial es que resultó **no inferior**. No se demostró que fuera superior [7]. Es un buen resultado, porque la vara era alta. Pero si alguien te dice que protege más el corazón que los demás, le falta la prueba.',
        'Hay otra pieza interesante. En personas con obesidad e insuficiencia cardíaca de fracción conservada, la tirzepatida redujo los episodios de empeoramiento, y la gente se sintió mejor [12]. No sabemos si haría lo mismo con la fracción baja, porque ese estudio no las incluyó.',
      ],
    },
    {
      titulo: 'Lo que viene en la unidad y la respuesta para Ofelia',
      parrafos: [
        'El consenso de 2026 de las asociaciones americana y europea recoge todo esto. Propone pensar pronto en estos medicamentos, a veces desde el diagnóstico. Y pide elegirlos por el corazón, el riñón y el peso, sin esperar a que la glucosa suba. También reconoce lo que falta: nadie ha demostrado cuál es el mejor orden para darlos, ni que convenga combinarlos en todo el mundo [1].',
        'Ninguno viene gratis, y no hablo solo del precio. El iSGLT2 favorece infecciones genitales por hongos y, muy de vez en cuando, una acidosis que engaña porque la glucosa parece casi normal. Las inyecciones traen náuseas al comienzo y exigen subir la dosis con paciencia [1]. Por eso la unidad dedica una clase entera a la seguridad de los iSGLT2, y tres a liraglutida, semaglutida y tirzepatida. Después las comparamos, y cerramos con un caso donde todo ocurre a la vez.',
        'Mientras tanto, hay algo que puedes empezar a hacer mañana. Cuando recibas una de estas fórmulas, pregunta **para qué órgano se formuló** y déjalo escrito. Una caja que dice «para el corazón» no se abandona el día que la glucosa mejora.',
        '¿Y Ofelia? Su caja no se devuelve. Le explicas que esa pastilla cuida la bomba, que es lo suyo, y que su buena glicosilada no le quita la razón de ser. A Iván le dices que la inyección es otra herramienta. Tal vez algún día se sume, y eso lo decide su médico. Reemplazar la que protege su corazón por una que promete bajar de peso sería cambiar lo seguro por lo atractivo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Diez años que cambiaron la pregunta',
      alt: 'De 2015 a 2026, los estudios pasaron de mostrar seguridad cardiovascular a mostrar protección del corazón y del riñón, también en personas sin diabetes.',
      hitos: [
        { cuando: '2015', titulo: 'EMPA-REG', texto: 'La empagliflozina reduce muertes cardiovasculares y hospitalizaciones por insuficiencia cardíaca [3].', tono: 'bien' },
        { cuando: '2016', titulo: 'LEADER', texto: 'La liraglutida reduce eventos cardiovasculares mayores [2].', tono: 'bien' },
        { cuando: '2019', titulo: 'DAPA-HF', texto: 'La dapagliflozina ayuda en la insuficiencia cardíaca, también a quien no tiene diabetes [4].', tono: 'bien' },
        { cuando: '2023', titulo: 'SELECT', texto: 'La semaglutida reduce eventos en personas con exceso de peso y sin diabetes [5].', tono: 'bien' },
        { cuando: '2024', titulo: 'FLOW', texto: 'La semaglutida frena la enfermedad renal en la diabetes tipo 2 [6].', tono: 'bien' },
        { cuando: '2025', titulo: 'SURPASS-CVOT', texto: 'La tirzepatida no es inferior a la dulaglutida. No se demuestra que sea superior [7].', tono: 'normal' },
        { cuando: '2026', titulo: 'Consenso ADA-EASD', texto: 'Se eligen por corazón, riñón y peso, sin depender de la HbA1c ni de la metformina [1].', tono: 'normal' },
      ],
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Por dónde entra cada grupo',
      alt: 'El iSGLT2 actúa en el riñón, el agonista del GLP-1 en páncreas, estómago y apetito, y la tirzepatida suma la acción del GIP.',
      origen: 'Tres puertas',
      nodos: [
        { dibujo: 'rinon', titulo: 'iSGLT2', efecto: 'Glucosa y sodio a la orina', texto: 'No necesita insulina para actuar.', tono: 'bien' },
        { dibujo: 'pancreas', titulo: 'Agonista del GLP-1', efecto: 'Insulina si hay glucosa alta', texto: 'Además frena el vaciado del estómago.', tono: 'bien' },
        { dibujo: 'cerebro', titulo: 'Agonista del GLP-1', efecto: 'Menos apetito', texto: 'Explica buena parte del peso que se pierde.', tono: 'bien' },
        { dibujo: 'grasa', titulo: 'Tirzepatida', efecto: 'GIP y GLP-1 a la vez', texto: 'La mayor baja de glucosa y peso [8].', tono: 'bien' },
      ],
      resultado: 'Como entran por sitios distintos, un iSGLT2 y una terapia basada en GLP-1 pueden acompañarse.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '37 %',
      titulo: 'Menos avance del daño renal con iSGLT2',
      texto: 'Es la reducción relativa frente a placebo al reunir trece estudios. Fue casi igual en personas con diabetes y sin ella [9].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Qué tanto baja cada riesgo frente a placebo',
      alt: 'Los iSGLT2 reducen más el riesgo de insuficiencia cardíaca y de daño renal; los agonistas del GLP-1 muestran una reducción pareja en eventos cardiovasculares, insuficiencia cardíaca y riñón.',
      eje: 'Razón de riesgo frente a placebo. La línea de cada barra es el intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'iSGLT2: eventos cardiovasculares mayores', valor: 0.89, min: 0.83, max: 0.96, rotulo: '0,89 (0,83–0,96)', tono: 'normal' },
        { etiqueta: 'iSGLT2: muerte cardiovascular u hospital por insuficiencia cardíaca', valor: 0.77, min: 0.74, max: 0.81, rotulo: '0,77 (0,74–0,81)', tono: 'bien' },
        { etiqueta: 'iSGLT2: avance del daño renal', valor: 0.63, min: 0.58, max: 0.69, rotulo: '0,63 (0,58–0,69)', tono: 'bien' },
        { etiqueta: 'GLP-1: eventos cardiovasculares mayores', valor: 0.86, min: 0.81, max: 0.90, rotulo: '0,86 (0,81–0,90)', tono: 'bien' },
        { etiqueta: 'GLP-1: hospital por insuficiencia cardíaca', valor: 0.86, min: 0.79, max: 0.93, rotulo: '0,86 (0,79–0,93)', tono: 'normal' },
        { etiqueta: 'GLP-1: evento renal compuesto', valor: 0.83, min: 0.75, max: 0.92, rotulo: '0,83 (0,75–0,92)', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: el mismo riesgo que con placebo.' },
      nota: 'Son metanálisis distintos, con personas y definiciones distintas. Sirve para ver dónde es más fuerte cada grupo, no para hacer una carrera entre ellos.',
      fuente: 'iSGLT2, referencias 9 y 11; agonistas del GLP-1 de acción larga, referencia 10.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Los tres grupos, de un vistazo',
      alt: 'Los iSGLT2 destacan en insuficiencia cardíaca y riñón; los agonistas del GLP-1 en eventos cardiovasculares y peso; la tirzepatida en glucosa y peso, con un resultado cardiovascular no inferior al de la dulaglutida.',
      columnas: ['Aspecto', 'iSGLT2', 'Agonistas del GLP-1', 'Tirzepatida'],
      filas: [
        ['Cómo se usa', 'Pastilla diaria', 'Inyección diaria o semanal; la semaglutida también en tableta', 'Inyección semanal'],
        ['Baja de HbA1c', 'Intermedia a alta; menor si la TFG es baja [13]', 'Alta a muy alta', 'Muy alta'],
        ['Peso', 'Baja un poco', 'Baja bastante', 'La que más baja'],
        ['Hipoglucemia si va sola', 'Rara', 'Rara', 'Rara'],
        ['Donde más protege', '**Insuficiencia cardíaca y riñón**', '**Eventos cardiovasculares**; riñón con semaglutida subcutánea', 'No inferior a dulaglutida en eventos'],
        ['Molestia típica', 'Infección genital por hongos', 'Náuseas, vómito, diarrea', 'Náuseas, vómito, diarrea'],
      ],
      nota: 'No todos los fármacos de un grupo tienen las mismas pruebas. Las clases que siguen dicen cuál tiene cuál. Las indicaciones aprobadas y la cobertura dependen del país.',
      fuente: 'consenso ADA-EASD 2026 [1] y SURPASS-CVOT [7].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una compañera dice que la dapagliflozina «exprime al páncreas para que suelte insulina». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Actúa en el riñón: deja salir glucosa por la orina sin pedirle insulina al páncreas.', correcta: true, retro: 'Por eso, sola, casi no causa hipoglucemia. Quien estimula al páncreas de esa forma es la sulfonilurea.' },
        { texto: 'Tiene razón, y por eso hay que tomarla siempre antes de la comida principal del día.', correcta: false, retro: 'Eso se parece más a una sulfonilurea. El iSGLT2 no depende de la insulina para sacar la glucosa.' },
        { texto: 'Actúa en el intestino, copiando la hormona que se libera cuando empezamos a comer.', correcta: false, retro: 'Esa es la puerta de los agonistas del GLP-1. El iSGLT2 trabaja en el riñón.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué dato convence más de que la protección del corazón no viene solo de bajar la glucosa?',
      opciones: [
        { texto: 'Que estos medicamentos bajan más la hemoglobina glicosilada que los anteriores.', correcta: false, retro: 'Eso apuntaría a lo contrario: que el mérito es de la glucosa.' },
        { texto: 'Que casi no causan hipoglucemia cuando se usan solos.', correcta: false, retro: 'Es una ventaja real, pero no explica por qué hay menos hospitalizaciones.' },
        { texto: 'Que el beneficio también apareció en personas sin diabetes.', correcta: true, retro: 'Si no había una glucosa alta que corregir y aun así hubo beneficio, el efecto llega por otro camino.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un visitador afirma que la tirzepatida «demostró proteger el corazón más que los agonistas del GLP-1». ¿Qué respondes?',
      opciones: [
        { texto: 'Es falso: su estudio mostró más eventos cardiovasculares que con dulaglutida.', correcta: false, retro: 'No fue así. Los eventos fueron 12,2 % con tirzepatida y 13,1 % con dulaglutida.' },
        { texto: 'Su estudio mostró que no es inferior a la dulaglutida, pero no que sea superior.', correcta: true, retro: 'Es la conclusión publicada. Es un buen resultado, y no hace falta exagerarlo.' },
        { texto: 'Es cierto: con cualquier diferencia a favor ya se puede decir que es superior.', correcta: false, retro: 'La diferencia no alcanzó el umbral estadístico de superioridad. Pudo deberse al azar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce la pastilla de Ofelia', texto: 'La monografía de la dapagliflozina reúne indicaciones, dosis, interacciones y qué vigilar.', boton: 'Abrir la monografía', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Llévalo a un paciente', texto: 'Un caso con decisiones sobre insuficiencia cardíaca, para que uses hoy mismo la idea de la bomba y las tuberías.', boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Tres personas en la sala de espera',
    enunciado: 'Las tres tienen diabetes tipo 2 y una hemoglobina glicosilada de 7,8 % con metformina. Gladys tuvo un infarto y pesa 91 kg. Ramiro tiene insuficiencia cardíaca y le hinchan las piernas. Berta tiene obesidad, sin enfermedad del corazón ni del riñón, y quiere bajar de peso. ¿Por qué grupo empezarías a conversar con el médico en cada caso?',
    pasos: [
      { titulo: 'Pregunta qué órgano está en riesgo', accion: 'Gladys: tuberías. Ramiro: bomba. Berta: ninguno todavía, pero el peso manda.', porque: 'Con la misma glicosilada, el siguiente paso puede ser distinto. La diferencia la hace el órgano.' },
      { titulo: 'Busca lo que está demostrado para Gladys', accion: 'Propones un agonista del GLP-1 con beneficio probado, como liraglutida o semaglutida. Un iSGLT2 también es válido.', porque: 'Ya tuvo un infarto. El consenso pone a los dos grupos sobre la mesa, y con 91 kg el primero ayuda además con el peso [1].' },
      { titulo: 'No le busques más vueltas a Ramiro', accion: 'Preguntas por un iSGLT2.', porque: 'En insuficiencia cardíaca es el grupo que reduce hospitalizaciones de forma consistente, sea cual sea la fracción de eyección [1].' },
      { titulo: 'Escucha la meta de Berta', accion: 'Conversan sobre semaglutida o tirzepatida, su costo, las náuseas del comienzo y qué pasa si se suspenden.', porque: 'Son las que más bajan el peso. Pero solo sirven si puede pagarlas, tolerarlas y seguirlas.' },
      { titulo: 'Deja escrito el motivo', accion: 'En la historia anotas «iSGLT2 por insuficiencia cardíaca», no solo «antidiabético».', porque: 'Así nadie se lo suspende el día que la glucosa esté normal.' },
    ],
    conclusion: 'Tres personas con la misma cifra, y tres conversaciones diferentes. La glicosilada dijo cuánto azúcar había; el órgano enfermo dijo qué medicamento discutir.',
  },
  practica: {
    titulo: 'La libreta de don Anselmo', objetivo: [2, 3],
    enunciado: 'Don Anselmo tiene 71 años, diabetes tipo 2 y enfermedad renal con proteína en la orina. Su TFG es de 38 y su hemoglobina glicosilada de 6,9 %. Lleva seis meses con empagliflozina. En la libreta escribió: «Suspender la empagliflozina, porque el doctor dijo que con el riñón así ya no baja el azúcar». Le preguntas, y el médico en realidad no la suspendió.',
    preguntas: [
      '¿Qué parte de su nota es cierta?',
      '¿Por qué suspenderla sería un error?',
      '¿Cómo se lo explicarías en dos frases?',
    ],
    pistas: [
      'Este grupo saca la glucosa que el riñón filtra. Si se filtra menos, ¿qué pasa con el azúcar que sale?',
      'Separa dos preguntas: cuánto baja la glucosa y cuánto protege el riñón.',
      'Usa una comparación. Por ejemplo, un cinturón de seguridad no sirve para que el carro corra más.',
    ],
    solucion: [
      '**Lo cierto.** Con la filtración reducida, el iSGLT2 baja menos la glucosa [13]. Esa parte la entendió bien.',
      '**El error.** El beneficio en riñón y corazón se conserva aunque el efecto sobre la glucosa se debilite. Por eso se puede iniciar con TFG de 20 o más, y continuar después si baja de ahí [13]. Suspenderla le quita justo lo que más necesita.',
      '**Las dos frases.** «Esta pastilla ya no la toma por el azúcar, sino para que sus riñones duren más. Es como el cinturón de seguridad: no hace que el carro ande mejor, pero lo protege».',
      'Y lo anotas en la libreta, al lado de la frase anterior, para que la próxima lectura diga lo correcto.',
    ],
  },
  caso: {
    titulo: 'La interconsulta del viernes', objetivo: [1, 3],
    contexto: 'Graciela tiene 59 años, diabetes tipo 2 y obesidad. Salió ayer del hospital por insuficiencia cardíaca con fracción de eyección de 30 %. Toma metformina, y su hemoglobina glicosilada es de 7,4 %. Su TFG es de 62. El médico joven de turno te pregunta: «Quiero dejarle una sola cosa nueva hoy. ¿Tirzepatida, porque tiene obesidad?».',
    pregunta: '¿Qué le sugieres?',
    opciones: [
      { texto: 'Sí, tirzepatida: es la que más baja el peso y el corazón va a trabajar más liviano.', correcta: false, retro: 'Suena bien, pero su estudio en insuficiencia cardíaca incluyó fracción conservada, de 50 % o más [12]. Con 30 % no hay esa prueba.' },
      { texto: 'Sitagliptina, porque no baja de peso y a una persona recién hospitalizada le conviene.', correcta: false, retro: 'Las gliptinas no protegen el corazón. Se pierde la oportunidad de evitar otro ingreso.' },
      { texto: 'Un iSGLT2, porque es el grupo que reduce hospitalizaciones con la fracción baja.', correcta: true, retro: 'Es la prioridad en insuficiencia cardíaca, y con esa fracción la evidencia es sólida [4]. El peso se puede trabajar después, con el equipo tratante.' },
      { texto: 'Nada nuevo por ahora: la glicosilada está cerca de la meta y conviene esperar tres meses.', correcta: false, retro: 'La glicosilada no decide aquí. Los meses que siguen a una hospitalización son tiempo valioso para protegerla.' },
    ],
  },
  errores: [
    { error: 'Suspender un iSGLT2 porque la glucosa ya está normal.', correccion: 'Pregunta primero para qué se formuló. Si fue por el corazón o el riñón, la glucosa normal no quita el motivo.' },
    { error: 'Decir «protege el corazón» sin aclarar de qué.', correccion: 'Aclara si hablas de arterias o de insuficiencia cardíaca. Cambia el grupo que se prefiere.' },
    { error: 'Leer «no inferior» como «mejor».', correccion: 'Solo dice que no fue peor que el comparador más allá de un margen. La superioridad se demuestra aparte.' },
    { error: 'Creer que un iSGLT2 y un agonista del GLP-1 se reemplazan uno al otro.', correccion: 'Entran por vías diferentes. En algunas personas se usan juntos, y esa decisión la toma el equipo tratante.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué órgano actúan los iSGLT2 y qué sale por la orina?', respuesta: 'En el riñón. Salen glucosa, sodio y agua.' },
    { objetivo: 1, pregunta: '¿Qué dos receptores activa la tirzepatida?', respuesta: 'El del GLP-1 y el del GIP.' },
    { objetivo: 2, pregunta: '¿Qué tuvieron en común DAPA-HF y SELECT que resultó tan convincente?', respuesta: 'Que mostraron beneficio en personas sin diabetes. SELECT no incluyó a nadie con diabetes, y en DAPA-HF eran más de la mitad.' },
    { objetivo: 3, pregunta: 'Persona con insuficiencia cardíaca: ¿qué grupo te viene primero a la cabeza?', respuesta: 'Un iSGLT2, con fracción de eyección baja o conservada.' },
    { objetivo: 3, pregunta: 'Persona con infarto previo y obesidad: ¿qué grupo suma dos ventajas?', respuesta: 'Un agonista del GLP-1 con beneficio probado: reduce eventos cardiovasculares y baja el peso.' },
    { objetivo: 4, pregunta: '¿Contra quién se comparó la tirzepatida en SURPASS-CVOT y qué se concluyó?', respuesta: 'Contra dulaglutida. No fue inferior, y tampoco se demostró que fuera superior.' },
  ],
  resumen: [
    'Estos medicamentos ya no se eligen solo por la glucosa. Se eligen por **el corazón, el riñón y el peso**.',
    'Los **iSGLT2** destacan en insuficiencia cardíaca y riñón. Los **agonistas del GLP-1**, en eventos cardiovasculares y peso.',
    'La prueba de que hay algo más que azúcar está en los estudios con **personas sin diabetes**.',
    'La **tirzepatida** es la que más baja glucosa y peso. En eventos cardiovasculares fue no inferior a la dulaglutida, no superior.',
    'Una glicosilada normal **no es motivo** para suspender el medicamento que protege un órgano.',
  ],
  referencias: [consenso, leader, empaReg, dapaHf, select, flow, surpassCvot, surpass2, renalSglt2, metaGlp1, zelniker, summit, adaKdigo],
  keywords: [
    'iSGLT2', 'agonistas GLP-1', 'tirzepatida', 'protección cardiovascular en diabetes', 'protección renal en diabetes',
    'SURPASS-CVOT', 'insuficiencia cardiaca y diabetes', 'medicamentos para la diabetes y el corazón',
  ],
};
