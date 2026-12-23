/**
 * Eufemia y las personas del ejemplo, la práctica y el caso son ficticias, construidas para estudiar.
 *
 * Texto completo: consenso ADA/EASD 2026, ADA-KDIGO 2022, estándares ADA 2026 (capítulo 9). Solo resumen: EMPA-REG OUTCOME, SELECT,
 *   SUSTAIN-6, FLOW, SURPASS-CVOT, Neuen 2026, Apperloo 2024, STEP-HFpEF, SUMMIT.
 *
 * Cálculo propio, comprobado con un script: una reducción relativa del 20 % evita 4 eventos por mil si el riesgo de partida es 2 %,
 *   20 si es 10 % y 40 si es 20 %. Los riesgos de partida son inventados para enseñar la cuenta.
 *
 * Diferencias entre fuentes:
 *   El consenso de 2026 recomienda pensar primero en SGLT2 y GLP-1 con riesgo alto, sin exigir metformina. ADA-KDIGO 2022 ponía juntas
 *   la metformina y el inhibidor de SGLT2. La lectura cuenta el cambio.
 */
import { empaReg, consenso, stepHf, summit, flow, apperloo, ada9, adaKdigo, florentin, surpassCvot } from './fuentes.mjs';

export default {
  titulo: 'Algoritmo de tratamiento de la DM2 centrado en comorbilidades',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Ya conoces a las familias una por una. Hoy toca ponerlas a trabajar juntas. Y la primera sorpresa es que el orden ya no lo dicta el azúcar. Lo dicta una pregunta muy sencilla: ¿qué órgano está en peligro?' },
  objetivo: 'El objetivo de esta clase es que puedas leer el perfil de una persona con diabetes tipo 2, reconocer qué órgano manda en la decisión y explicar por qué un tratamiento con buena hemoglobina glicosilada puede estar incompleto.',
  gancho: {
    titulo: '«Me felicitaron»',
    texto: 'Eufemia tiene cincuenta y ocho años y enseña a bailar bambuco en Sasaima. Hace cuatro años tuvo un infarto. Viene feliz: su hemoglobina glicosilada salió en 6,9 %. «Me felicitaron. Dijeron que está controlada y que siga igual». Toma metformina y glibenclamida, además de lo del corazón. Mientras esperas que imprima la factura, te cuenta otra cosa como si fuera un chiste. En los ensayos de la tarde le tiemblan las manos y se come lo que encuentre. Ya lleva panela en el bolso. La felicitaron, y sin embargo hay dos cosas que nadie le ha dicho. ¿Cuáles son?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud conversan alrededor de una tableta.',
      pie: 'Corazón, riñón, hígado y glucosa suelen estar en consultas distintas. Alguien tiene que mirar la lista completa.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/placas-coronarias-vistas-con-luz.webp', ancho: 673, alto: 998,
      credito: { fuente: 'Suzuki K, Takano H, Kubota Y, et al. PLoS One. 2016;11(12):e0167645, figura 2', url: 'https://doi.org/10.1371/journal.pone.0167645', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las partes A y B. Se convirtió a formato web.' },
      alt: 'Dos cortes de arterias coronarias vistas por dentro con luz. En el primero la zona de grasa ocupa un cuarto de la pared y la cubierta es gruesa. En el segundo ocupa cerca de la mitad y la cubierta es delgada.',
      pie: 'Arterias del corazón vistas por dentro. La primera es de una persona con glucosa normal: la grasa ocupa un cuarto del contorno y la capa que la cubre es gruesa. La otra es de una persona con intolerancia a la glucosa, que todavía no es diabetes: hay más grasa y la capa es delgada. Son dos ejemplos. No prueban que la glucosa sea la única causa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/consenso-2026-columnas-por-comorbilidad.webp', ancho: 799, alto: 382,
      credito: { fuente: 'Davies MJ, Aroda VR, Bajaj M, et al. Diabetologia. 2026;70(1):60–116, figura 4', url: 'https://doi.org/10.1007/s00125-026-06855-7', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las columnas por comorbilidad. Se convirtió a formato web.' },
      alt: 'Fragmento del diagrama del consenso de 2026. Hay cuatro columnas en inglés: enfermedad cardiovascular, enfermedad renal, insuficiencia cardíaca e hígado graso. Cada una nombra los medicamentos que se prefieren.',
      pie: 'El original del consenso de 2026, en inglés. De izquierda a derecha: enfermedad de las arterias, enfermedad renal, insuficiencia cardíaca e hígado graso. Lee el título de cada columna. Ninguno dice «glucosa alta».',
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos personas tienen la misma hemoglobina glicosilada, ¿deberían tomar lo mismo?',
      respuesta: 'No necesariamente. Una puede haber tenido un infarto y la otra no. Ese dato pesa más que la cifra.',
    },
  ],
  objetivos: [
    'Ordenar los datos de una persona según el órgano que está en riesgo.',
    'Elegir la familia con beneficio probado para corazón, riñón, insuficiencia cardíaca e hígado.',
    'Explicar la diferencia entre reducción relativa y absoluta.',
    'Reconocer cuándo sobra o estorba un medicamento.',
    'Proponer un orden seguro para agregar y retirar.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Enfermedad cardiovascular establecida', definicion: 'La persona ya tuvo un infarto, un derrame o tiene arterias enfermas comprobadas.' },
    { icono: 'Percent', termino: 'Reducción relativa y absoluta', definicion: 'La relativa dice qué parte del riesgo se quita. La absoluta, cuántas personas se salvan del evento. La segunda depende del punto de partida.' },
    { icono: 'Filter', termino: 'Albuminuria', definicion: 'Proteína que se escapa por la orina. Avisa del riesgo del riñón y también del corazón.' },
    { icono: 'Scale', termino: 'Desprescribir', definicion: 'Bajar o retirar con un plan lo que ya hace más daño que bien.' },
  ],
  mapa: {
    centro: '¿Qué órgano manda?',
    ramas: [
      { titulo: 'Arterias', icono: 'Target', nodos: ['Familia del GLP-1', 'Inhibidor de SGLT2', 'Estatina y presión'] },
      { titulo: 'Bomba', icono: 'Activity', nodos: ['Inhibidor de SGLT2', 'Pioglitazona no'] },
      { titulo: 'Riñón', icono: 'Filter', nodos: ['Inhibidor de SGLT2', 'Semaglutida', 'Finerenona'] },
      { titulo: 'Peso e hígado', icono: 'Scale', nodos: ['Familia del GLP-1', 'Pioglitazona, a veces'] },
      { titulo: 'Seguridad', icono: 'ShieldCheck', nodos: ['Hipoglucemia', 'Fragilidad', 'Costo y acceso'] },
    ],
  },
  secciones: [
    {
      titulo: 'La cifra buena y la arteria enferma',
      parrafos: [
        'La hemoglobina glicosilada responde una pregunta: ¿cuánta azúcar hubo en los últimos meses? Y la responde bien. Bajarla protege los ojos, los nervios y el riñón.',
        'Pero no responde esta otra: ¿qué tan cerca está Eufemia de un segundo infarto? Para eso hay que mirar la arteria, la presión, el colesterol, el tabaco, el riñón. Y también **qué medicamento** usó para llegar al 6,9.',
        'Durante años se pensó que bastaba con bajar el azúcar. Luego llegaron estudios que obligaron a cambiar de idea. En uno, personas con diabetes y enfermedad cardiovascular recibieron empagliflozina o placebo, además de su tratamiento. La muerte por causa cardiovascular fue de 3,7 %, frente a 5,9 % [1].',
        'Lo llamativo es que esa protección es, en buena parte, **independiente de cuánto baje la glucosa** [2]. Dos tratamientos pueden dejar la misma cifra en el laboratorio, y solo uno estar cuidando el corazón.',
        'Eso no le quita valor a la cifra. Una glicosilada alta hay que bajarla, y para la mayoría de los adultos la meta ronda el 7 % o menos [2]. La idea es otra: son **dos tareas distintas**. Una es controlar la glucosa. La otra es cuidar los órganos. Conviene revisar las dos por separado.',
      ],
    },
    {
      titulo: 'Cuatro preguntas antes de elegir',
      parrafos: [
        'El consenso de 2026 se puede recorrer con cuatro preguntas [2].',
        '**¿Tuvo un infarto, un derrame o tiene las arterias enfermas?** Se usa un medicamento de la familia del GLP-1 con beneficio probado, o un inhibidor de SGLT2. Los primeros brillan en infarto y derrame. Los segundos, en la insuficiencia cardíaca y el riñón.',
        '**¿Tiene insuficiencia cardíaca?** El inhibidor de SGLT2, sin importar la fracción de eyección. Si además hay obesidad y la fracción está conservada, se suma la semaglutida o la tirzepatida, que mejoraron síntomas y capacidad para caminar [3,4].',
        '**¿Tiene enfermedad renal?** Inhibidor de SGLT2 hasta que haga falta diálisis o trasplante. Con diabetes y albuminuria, la semaglutida también frenó el daño [5]. Y si hay albúmina en la orina con filtración mayor de 25, entra a la conversación la finerenona.',
        '**¿Hay exceso de peso o hígado graso?** La familia del GLP-1 va primero. Para el hígado también se menciona la pioglitazona, siempre que no haya insuficiencia cardíaca.',
        '¿Y la metformina? Sigue siendo útil, segura y barata. Lo que cambió es que ya no es el peaje obligatorio. Quien tiene riesgo alto puede empezar con las familias que protegen, con o sin ella.',
      ],
    },
    {
      titulo: 'Veinte por ciento, ¿de cuánto?',
      parrafos: [
        'Aquí hay una trampa de números que vale la pena desarmar.',
        'Un medicamento «reduce el riesgo un 20 %». Suena igual para todos. Ahora ponle un punto de partida. Si de mil personas iban a tener el evento veinte, evitas **cuatro**. Si iban a tenerlo doscientas, evitas **cuarenta**. El porcentaje es el mismo. Las vidas, no.',
        'Por eso el consenso separa las dos cosas. En personas de bajo riesgo el beneficio absoluto suele ser modesto. Con riñón enfermo, albuminuria o un infarto previo, crece [2].',
        'Eso ayuda en un país donde no todo está disponible para todos. Cuando los recursos son limitados, se prioriza a quien más gana. No es negarle algo a los demás. Es saber **por quién empezar**.',
        'Y ayuda a leer publicidad. Si te muestran solo la reducción relativa, pregunta: «¿De cuánto a cuánto bajó?».',
      ],
    },
    {
      titulo: 'Sumar, sin olvidar restar',
      parrafos: [
        '¿Se pueden usar juntas las dos familias protectoras? Sí. Al reunir los ensayos, el efecto del inhibidor de SGLT2 fue parecido con y sin un agonista de GLP-1 [6]. El consenso acepta combinarlas en riesgo alto, **sin importar la hemoglobina glicosilada** [2].',
        'Hay sumas que no aportan. Un inhibidor de la DPP-4 junto a uno de la familia del GLP-1 repite el camino, sin beneficio adicional [7].',
        'Y hay sumas peligrosas. Si agregas un protector a una sulfonilurea o a la insulina, la glucosa puede caer de más. Por eso, muchas veces, **el primer paso es bajar algo** [8].',
        'Con la insulina, el consenso propone usarla cuando de verdad hace falta. Casi siempre una basal, casi siempre después de la familia del GLP-1, y sin quitar lo que protege. Hay excepciones que no esperan. Si hay síntomas de glucosa muy alta, una glicosilada mayor de 10 % o una glucosa de 300 o más, se considera insulina desde el comienzo [7].',
      ],
    },
    {
      titulo: 'Un cambio a la vez, con fecha',
      parrafos: [
        'Saber qué medicamento va es la mitad del trabajo. La otra mitad es **cuándo**.',
        'Imagina que a alguien le cambian cuatro cosas el mismo lunes. El miércoles está mareado. ¿Fue la presión, el azúcar, la deshidratación? No hay manera de saberlo. Y lo más probable es que la persona suelte todo.',
        'Un orden que ayuda: primero lo que es peligroso hoy, como una hipoglucemia o una dosis que no cabe en ese riñón. Después, el protector del órgano que manda. Luego, el segundo protector, cuando el primero ya se tolera. Y la glucosa se vuelve a mirar en el camino, porque va a cambiar sola.',
        'Con riesgo muy alto no conviene dormirse. Cuando se juntan arterias enfermas, daño renal e insuficiencia cardíaca, el consenso prefiere combinar **temprano** [2]. Escalonado no quiere decir lento. Quiere decir que cada cambio tiene fecha, un dato para vigilar y alguien pendiente.',
        'Ahí hay un lugar enorme para la farmacia. La persona ve al médico cada tres meses. A ti te ve cada vez que reclama. Tres preguntas bastan: «¿Qué le cambiaron? ¿Cómo le cayó? ¿Cuándo le toca el examen?».',
        'Y en una persona frágil, o con poca expectativa de vida, el camino puede ser al revés: menos medicamentos, una meta más tranquila y ningún bajón [2].',
      ],
    },
    {
      titulo: 'Lo que faltaba decirle',
      parrafos: [
        'Volvamos con Eufemia y su bolso con panela.',
        'Lo primero que faltaba: esos temblores de la tarde pueden ser **hipoglucemias**. La glibenclamida empuja la insulina aunque ella no haya almorzado y lleve dos horas bailando. El 6,9 puede ser un promedio de cifras altas y de bajones.',
        'Lo segundo: tuvo un infarto, y en su lista no hay **ninguno de los medicamentos para la glucosa que protegen las arterias**. Tiene la cifra. Le falta el escudo.',
        'No le dices que la atendieron mal. Le dices: «Su cifra es buena, y se la ganó. Me preocupan dos cosas y quiero que su médico las sepa». Le enseñas a medirse cuando tiemble, a tratar el bajón con azúcar de acción rápida y a anotarlo. Escribes la nota: infarto previo, índice de masa corporal de 34, temblores por la tarde con glibenclamida, y la pregunta por una terapia con beneficio cardiovascular [2].',
        'En los diez días siguientes anotó tres mediciones: 58, 61 y 64. El médico le retiró la glibenclamida y dejó la metformina. Después empezó un agonista de GLP-1, por escalones. Lo hizo **en ese orden**, para no juntar los dos efectos.',
        'Cuatro meses más tarde su hemoglobina glicosilada es de 6,8. Casi idéntica. Eufemia pone los dos papeles lado a lado y se ríe. «O sea que cambié todo para quedar igual». Le señalas el bolso, que ya no suena a panela. «Igual en el papel», le dices.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'El recorrido, órgano por órgano',
      alt: 'Diagrama de cuatro preguntas. Insuficiencia cardíaca: inhibidor de SGLT2 y evitar pioglitazona. Enfermedad renal: inhibidor de SGLT2, semaglutida y finerenona si hay albuminuria. Infarto o derrame: familia del GLP-1 o inhibidor de SGLT2. Exceso de peso o hígado graso: familia del GLP-1.',
      preguntas: [
        { pregunta: '¿Tiene insuficiencia cardíaca?', respuestas: [
          { cuando: 'Sí', hacer: 'Inhibidor de SGLT2. Pioglitazona, no.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene enfermedad renal crónica?', respuestas: [
          { cuando: 'Sí', hacer: 'Inhibidor de SGLT2. Valorar semaglutida, y finerenona si hay albuminuria.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tuvo un infarto o un derrame, o tiene las arterias enfermas?', respuestas: [
          { cuando: 'Sí', hacer: 'Familia del GLP-1 con beneficio probado, o inhibidor de SGLT2. A veces las dos.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El peso o el hígado graso son el problema principal?', respuestas: [
          { cuando: 'Sí', hacer: 'Familia del GLP-1 primero.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Se escoge según meta, hipoglucemia, costo y preferencia. La metformina sigue siendo una buena base.', tono: 'bien' },
        ] },
      ],
      nota: 'Las respuestas se suman: una persona puede contestar que sí varias veces. Es un mapa para conversar con quien formula, no una orden.',
      fuente: 'Elaborado con la referencia [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'El mismo 20 %, tres puntos de partida',
      alt: 'Gráfico de barras con los eventos evitados por cada mil personas. Con riesgo inicial del dos por ciento se evitan cuatro; con diez por ciento, veinte; con veinte por ciento, cuarenta.',
      eje: 'Eventos evitados por cada 1.000 personas',
      barras: [
        { etiqueta: 'Riesgo inicial 2 %', valor: 4, rotulo: '4', tono: 'normal' },
        { etiqueta: 'Riesgo inicial 10 %', valor: 20, rotulo: '20', tono: 'alerta' },
        { etiqueta: 'Riesgo inicial 20 %', valor: 40, rotulo: '40', tono: 'bien' },
      ],
      nota: 'Ejemplo inventado para aprender la cuenta. Eventos evitados = riesgo inicial por 0,20 por mil.',
      fuente: 'Elaboración propia. La idea se desarrolla en la referencia [2].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Lo que cada familia aporta y lo que hay que vigilar',
      alt: 'Tabla de seis familias. Compara el efecto en arterias, insuficiencia cardíaca y riñón, y el cuidado principal de cada una.',
      columnas: ['Familia', 'Arterias', 'Insuficiencia cardíaca', 'Riñón', 'Lo que se vigila'],
      filas: [
        ['Inhibidores de SGLT2', 'Protegen', 'Protegen', 'Protegen', 'Líquidos, hongos, cetonas'],
        ['Familia del GLP-1', 'Protege', 'Útil con obesidad y fracción conservada', 'Semaglutida protege', 'Náuseas, vesícula, deshidratación'],
        ['Metformina', 'Posible beneficio', 'Neutra', 'Neutra; tope según filtración', 'Vitamina B12, días de enfermedad'],
        ['Inhibidores de la DPP-4', 'Neutros', 'Neutros, salvo saxagliptina', 'Neutros', 'Pancreatitis, dolor articular'],
        ['Sulfonilureas', 'Neutras', 'Neutras', 'Neutras', 'Hipoglucemia y peso'],
        ['Pioglitazona', 'Posible beneficio', 'No se usa', 'No se recomienda si está dañado', 'Líquido, fracturas, peso'],
      ],
      nota: 'No todas las moléculas de una familia tienen el mismo respaldo. Se escoge la que lo demostró.',
      fuente: 'Elaborada con la referencia [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'Primero quitar el riesgo, luego poner el escudo',
      texto: 'Con sulfonilurea o insulina, revisa la hipoglucemia antes de agregar. A veces el mejor comienzo es una resta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con diabetes tipo 2 e insuficiencia cardíaca tiene la fracción de eyección en 52 %. ¿Qué familia va primero?',
      opciones: [
        { texto: 'La pioglitazona, porque mejora la resistencia', correcta: false, retro: 'Retiene líquido. En insuficiencia cardíaca no se usa.' },
        { texto: 'La saxagliptina, porque no toca el peso', correcta: false, retro: 'Aumentó los ingresos por insuficiencia cardíaca en su gran ensayo.' },
        { texto: 'Un inhibidor de SGLT2, aunque la fracción sea normal', correcta: true, retro: 'Correcto. El beneficio se vio con fracción baja y con fracción conservada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un volante dice: «Reduce el riesgo a la mitad». ¿Qué dato te falta para valorarlo?',
      opciones: [
        { texto: 'El riesgo que había al comenzar', correcta: true, retro: 'Eso. La mitad de dos por mil es uno. La mitad de doscientos por mil son cien.' },
        { texto: 'El país donde se fabricó el producto', correcta: false, retro: 'No cambia la cuenta del beneficio.' },
        { texto: 'La semivida que tiene en la sangre', correcta: false, retro: 'Sirve para otras decisiones. Aquí falta el punto de partida.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'A una persona con sitagliptina le inician semaglutida. ¿Qué revisas en la lista?',
      opciones: [
        { texto: 'Que se duplique la sitagliptina para que trabajen juntas', correcta: false, retro: 'Las dos usan el mismo camino. Subirla no agrega nada.' },
        { texto: 'Que se retire la sitagliptina, porque ya no suma', correcta: true, retro: 'Bien. Se le propone a quien formuló. Es una tableta menos.' },
        { texto: 'Que se agregue una sulfonilurea para equilibrarlas', correcta: false, retro: 'Eso agrega hipoglucemia sin necesidad.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Practica con comorbilidades',
      texto: 'Resuelve el examen y, antes de mirar las opciones, escribe qué órgano manda en cada pregunta.',
      boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades',
    },
    {
      titulo: 'Mira el conjunto metabólico',
      texto: 'En este caso, el peso, la presión y los lípidos llegan juntos. Ordena por prioridad.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/sindrome-metabolico',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres datos que cambian el orden',
    enunciado: 'Un hombre de 64 años tiene diabetes tipo 2, hemoglobina glicosilada de 7,9 %, filtración de 41 y albuminuria de 320 mg/g. No ha tenido infartos. Toma metformina 1.000 miligramos dos veces al día, sitagliptina 100 y losartán en dosis plena. Potasio de 4,4.',
    pasos: [
      { titulo: 'Busca el órgano', accion: 'Filtración de 41 con albuminuria alta: manda el riñón.', porque: 'La albúmina en la orina anuncia que el riñón y el corazón están en riesgo.' },
      { titulo: 'Corrige lo que sobra', accion: 'La metformina suma 2.000 y la sitagliptina está en 100. Las dos piden ajuste.', porque: 'Con filtración entre 30 y 44, el tope de metformina es de 1.000 al día [8]. La sitagliptina baja a 50 en ese rango [9].' },
      { titulo: 'Agrega lo que falta', accion: 'Un inhibidor de SGLT2, para el riñón.', porque: 'Se puede iniciar con filtración de 20 o más [8]. No se espera que baje mucho la glucosa.' },
      { titulo: 'Piensa el paso siguiente', accion: 'Semaglutida para la glucosa y el riñón. Si entra, la sitagliptina sale. La finerenona se conversa si la albuminuria persiste.', porque: 'La semaglutida frenó el daño renal en personas como él [5]. Un cambio a la vez permite saber qué hizo cada uno.' },
    ],
    conclusion: 'Nadie buscó primero la glucosa, y al final también va a mejorar. Todo esto se propone a su médico, con los datos en una hoja.',
  },
  practica: {
    titulo: 'Tres tarjetas sobre la mesa', objetivo: [1, 2, 5],
    enunciado: 'Tarjeta A: mujer de 45 años, sin comorbilidades, glicosilada de 7,4 % y poco presupuesto. Tarjeta B: hombre de 82 años, frágil, vive solo, toma glibenclamida, glicosilada de 6,2 %. Tarjeta C: mujer de 60 años con derrame cerebral hace un año, solo toma metformina, glicosilada de 6,7 %.',
    preguntas: [
      '¿Qué órgano o qué riesgo manda en cada una?',
      '¿Qué le propondrías al médico en cada caso?',
      '¿En cuál el primer paso es restar?',
    ],
    pistas: [
      'En una de las tres no hay un órgano en peligro inmediato.',
      'Una cifra muy baja en una persona frágil no es una buena noticia.',
      'En la tercera, olvida por un momento la glicosilada.',
    ],
    solucion: [
      'A: el control de la glucosa y el costo. B: la hipoglucemia. C: las arterias.',
      'A: metformina con hábitos, bien titulada, y control. B: revisar y retirar la glibenclamida, con una meta menos estricta. C: un medicamento con beneficio cardiovascular probado, como uno de la familia del GLP-1, aunque la cifra esté bien.',
      'En B. Vive solo y tiene una cifra que con sulfonilurea hace sospechar bajones.',
    ],
  },
  caso: {
    titulo: 'La cifra perfecta', objetivo: [4, 5],
    contexto: 'Un hombre de 71 años con diabetes tipo 2 e insuficiencia cardíaca recién diagnosticada toma metformina, pioglitazona y gliclazida. Su glicosilada es de 6,6 %. Tiene los tobillos hinchados. Filtración de 62. El cardiólogo le formuló empagliflozina y él pregunta si la agrega y ya.',
    pregunta: '¿Qué es lo primero que comunicas?',
    opciones: [
      { texto: 'Que la agregue y siga con todo lo demás sin cambios', correcta: false, retro: 'Se quedaría con pioglitazona, que retiene líquido, y con gliclazida en una cifra ya baja.' },
      { texto: 'Que no la inicie, porque su glicosilada ya está en meta', correcta: false, retro: 'La empagliflozina va por el corazón, no por la cifra.' },
      { texto: 'Que la pioglitazona no va con su corazón y la gliclazida se revisa', correcta: true, retro: 'Correcto. Se llama hoy al médico: retirar la pioglitazona, revisar la gliclazida para evitar bajones e iniciar la empagliflozina.' },
    ],
  },
  errores: [
    { error: 'Decir «está controlada» mirando solo la hemoglobina glicosilada.', correccion: 'Falta mirar corazón, riñón, peso e hipoglucemias. La protección no depende solo de la cifra [2].' },
    { error: 'Esperar a que la metformina falle para pensar en proteger.', correccion: 'Con riesgo alto, las familias que protegen se consideran desde el comienzo [2].' },
    { error: 'Agregar un tercer medicamento sin revisar la sulfonilurea o la insulina.', correccion: 'Puede bajar demasiado la glucosa. Se ajusta antes o al mismo tiempo, con quien formula [8].' },
    { error: 'Creer que cualquier molécula de una familia tiene la misma evidencia.', correccion: 'Se prefiere la que demostró el beneficio en un ensayo. La tirzepatida, por ejemplo, no fue inferior a la dulaglutida, sin mostrar superioridad [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la primera pregunta al leer el perfil de una persona con diabetes tipo 2?', respuesta: '¿Qué órgano está en peligro?' },
    { objetivo: 2, pregunta: 'Enfermedad renal con albuminuria. Nombra tres opciones que protegen el riñón.', respuesta: 'Inhibidor de SGLT2, semaglutida y finerenona, además del losartán o su familia.' },
    { objetivo: 3, pregunta: 'Un riesgo de 10 % baja un 20 %. ¿Cuántos eventos se evitan en mil personas?', respuesta: 'Veinte.' },
    { objetivo: 4, pregunta: '¿Por qué la glicosilada de Eufemia engañaba?', respuesta: 'Porque escondía hipoglucemias y no decía que le faltaba protección para las arterias.' },
    { objetivo: 5, pregunta: '¿Por qué se quitó la glibenclamida antes de iniciar el agonista de GLP-1?', respuesta: 'Para no sumar el riesgo de hipoglucemia y saber qué hacía cada cambio.' },
  ],
  resumen: [
    'La elección empieza por el órgano en riesgo, no por la cifra.',
    'Insuficiencia cardíaca y riñón llaman al inhibidor de SGLT2. Arterias, peso e hígado, a la familia del GLP-1.',
    'La misma reducción relativa salva a más personas cuando el riesgo inicial es alto.',
    'La DPP-4 no suma con la familia del GLP-1, y la pioglitazona no va con insuficiencia cardíaca.',
    'A veces el primer paso es retirar, sobre todo una sulfonilurea que ya causa bajones.',
  ],
  keywords: ['algoritmo diabetes tipo 2', 'comorbilidades', 'consenso ADA EASD 2026', 'riesgo cardiovascular', 'enfermedad renal crónica', 'insuficiencia cardíaca', 'reducción absoluta', 'desprescripción', 'agonistas de GLP-1', 'inhibidores de SGLT2'],
  referencias: [empaReg, consenso, stepHf, summit, flow, apperloo, ada9, adaKdigo, florentin, surpassCvot],
};
