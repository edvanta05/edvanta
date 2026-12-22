/**
 * El caso de Blasina es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026), con sus figuras 3 y 4. El informe completo de GINA no se abrió.
 * Solo resumen: Pedrozo-Pupo 2022, Nwaru 2020, Price 2018 y Xie 2026.
 * De Du 2026 (resonancia) y Kurudagi 2026 (corticoide oral) se usan una figura,
 *   su leyenda y la descripción del caso, leídas en PubMed Central.
 *
 * Diferencia entre fuentes: Nwaru encontró 2,35 veces más riesgo de morir con 11
 * o más frascos al año; GINA cita otro estudio donde la muerte por asma se
 * multiplicó por 31. Miden cosas distintas (morir y morir de asma) en
 * poblaciones distintas. En la clase se usa el primero, que sí se leyó.
 *
 * Cálculos propios: tres respuestas afirmativas de cuatro = no controlada;
 * 3 frascos en 3 meses = 1 al mes, un ritmo de 12 al año.
 */
import { GINA, SABINA_COL, NWARU, OCS_DANOS, XIE } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: metas y ciclo de manejo del asma según GINA 2026',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida a la tercera unidad del Curso de Farmacoterapia del Asma y la EPOC. Ya conoces los medicamentos. Ahora vamos a usarlos con un propósito. Y para eso hay que contestar una pregunta que parece boba y no lo es: ¿qué significa que un asma «esté bien»?' },
  objetivo: 'El objetivo de esta clase es que sepas mirar el asma con dos ojos, el que ve los síntomas de hoy y el que ve la crisis que podría venir, y que uses ese doble vistazo cada vez que alguien pide un inhalador.',
  gancho: {
    titulo: 'El río está manso',
    texto: 'Blasina lee el Magdalena. Vive en Honda y cada mañana, a las seis, baja a la orilla, mira una regla pintada en un muro y manda el número por el celular. Hoy viene por salbutamol. Es el tercer frasco en tres meses. Le preguntas cómo sigue del asma. «Mansita», contesta. «Un ahoguito aquí, otro allá, pero nada». Luego se queda pensando y agrega, casi con orgullo: «Yo de cosas mansas sé. El río también estaba manso el día antes de la creciente».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan una caja y una tableta mientras otra acomoda medicamentos en el estante.',
      pie: 'Un tercer frasco de salbutamol en tres meses es información clínica. A menudo, la primera persona que puede verla es quien lo entrega.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/aire-desigual-en-asma-por-resonancia.webp', ancho: 866, alto: 244,
      alt: 'Catorce cortes de los pulmones de una misma persona, pintados de colores. Predomina el verde, con zonas azules en unos cortes y manchas rojas y naranjas en otros.',
      pie: 'Pulmones de una mujer de 55 años con asma, en tratamiento, vistos con resonancia mientras retiene un gas que se deja fotografiar. En verde, las zonas que reciben el aire esperado. En naranja, las que reciben poco. En rojo, las que casi no reciben. En azul, las que reciben de más. El aire no llega parejo, y eso no se adivina con un «¿cómo sigue?».',
      credito: { fuente: 'Du K, Mummy D, Tighe R, et al. Front Physiol. 2026;17:1835158, figura 6', url: 'https://doi.org/10.3389/fphys.2026.1835158', licencia: 'CC BY 4.0', cambios: 'Recorte: solo las imágenes en color del panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cara-redonda-por-corticoide-oral-en-asma.webp', ancho: 750, alto: 377,
      alt: 'Dos fotos de un hombre. En la A, la cara se ve redonda y llena, con los ojos cubiertos por una franja negra. En la B, el abdomen, abultado y con manchas oscuras.',
      pie: 'Un hombre de 60 años con asma que tomó dexametasona todos los días durante unos tres años. En A, la cara redonda y llena. En B, manchas oscuras en el abdomen. Son señales de exceso de corticoide en todo el cuerpo. No es lo que deja un curso corto. Si alguien toma corticoide a diario desde hace meses, no se le dice que lo suspenda: se remite, porque quitarlo de golpe es peligroso.',
      credito: { fuente: 'Kurudagi N, Sajjan B, Morabad S, et al. Cureus. 2026;18(7):e112250, figura 2', url: 'https://doi.org/10.7759/cureus.112250', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'El nivel de un río está bajo y en la cordillera lleva tres días lloviendo. ¿El pueblo está tranquilo?',
      respuesta: 'Hoy sí. Mañana, quién sabe. La regla del muro dice cómo está el río ahora; la lluvia de la cordillera dice qué puede venir. Con el asma hacen falta las dos lecturas.',
    },
    {
      pregunta: 'Alguien no tuvo síntomas esta semana, pero hace cuatro meses terminó en urgencias por asma. ¿Dirías que está bien?',
      respuesta: 'Está bien esta semana. Haber tenido una crisis grave en el último año es una de las señales que mejor anuncian otra.',
    },
  ],
  objetivos: [
    'Explicar por qué la meta del asma tiene dos partes: controlar los síntomas y bajar el riesgo.',
    'Clasificar el control de las últimas cuatro semanas con cuatro preguntas.',
    'Reconocer factores que anuncian una crisis aunque haya pocos síntomas.',
    'Recorrer el ciclo evaluar, ajustar y revisar, y decir qué hace la farmacia en cada parada.',
    'Señalar cuándo una persona con asma necesita que la remitan pronto.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Control de los síntomas', definicion: 'Cómo ha estado la persona en las últimas cuatro semanas: síntomas de día, despertares, uso del inhalador de alivio y actividades que dejó de hacer [1].' },
    { icono: 'AlertTriangle', termino: 'Riesgo futuro', definicion: 'La posibilidad de tener una crisis, de que los bronquios queden estrechos para siempre o de que el tratamiento haga daño [1].' },
    { icono: 'RefreshCw', termino: 'Ciclo de manejo', definicion: 'Evaluar, ajustar y revisar, una y otra vez. No termina cuando la persona mejora [1].' },
    { icono: 'Flame', termino: 'Crisis grave', definicion: 'Empeoramiento que necesita corticoides por boca o inyectados. También se le dice exacerbación grave [1].' },
    { icono: 'CheckCircle2', termino: 'Remisión clínica', definicion: 'Al menos doce meses sin crisis graves y sin corticoides orales de mantenimiento. Muchas definiciones piden, además, casi ningún síntoma [1].' },
  ],
  mapa: {
    centro: '¿Está bien esta asma?',
    ramas: [
      { titulo: 'Hoy', icono: 'Waves', nodos: ['Síntomas de día', 'Despertares', 'Uso del alivio', 'Actividades limitadas'] },
      { titulo: 'Mañana', icono: 'AlertTriangle', nodos: ['Crisis en el último año', 'Tres o más frascos al año', 'Sin corticoide inhalado', 'Humo de tabaco o vapeo'] },
      { titulo: 'Evaluar', icono: 'Search', nodos: ['¿Es asma?', 'Técnica y adherencia', 'Otras enfermedades', 'Qué quiere la persona'] },
      { titulo: 'Ajustar', icono: 'Wrench', nodos: ['Corregir riesgos', 'Medicamentos', 'Educación y plan de acción'] },
      { titulo: 'Revisar', icono: 'CalendarClock', nodos: ['Síntomas y crisis', 'Efectos adversos', 'Función pulmonar'] },
    ],
  },
  secciones: [
    {
      titulo: 'La regla del muro y la lluvia lejana',
      parrafos: [
        'La regla que lee Blasina mide una sola cosa: el agua que hay ahí, a las seis de la mañana. Es un dato bueno y es un dato corto. Para saber si el pueblo puede dormir tranquilo, alguien tiene que llamar a la cordillera y preguntar si está lloviendo.',
        'El asma se mira igual. GINA, la estrategia mundial para el asma, pide valorar dos cosas en cada visita. Una es **el control de los síntomas**, que es la regla del muro. La otra es **el riesgo futuro**, que es la lluvia: la posibilidad de una crisis, de un daño fijo en los bronquios o de un efecto adverso del tratamiento [1].',
        '¿Por qué separarlas, si suelen ir juntas? Porque no siempre van juntas. Hay personas con pocos síntomas que un día terminan en urgencias. En ellas la pared del bronquio sigue inflamada en silencio. Por eso GINA desconfía de la palabra «leve». Dice que confunde, porque una persona con asma llamada leve también puede tener una crisis que la mate [1].',
        'Esta clase se apoya en el resumen oficial de GINA 2026, publicado en una revista médica por su comité científico. El informe completo es más largo, y aquí no lo citamos.',
      ],
    },
    {
      titulo: 'Cuatro preguntas, cuatro semanas',
      parrafos: [
        '«¿Cómo sigue?» es una pregunta amable que produce respuestas inútiles. La gente se acostumbra al ahogo. Contesta «bien» y lo dice de verdad.',
        'GINA propone cambiarla por cuatro preguntas sobre las últimas cuatro semanas. ¿Tuvo síntomas de día más de dos veces por semana? ¿Se despertó alguna noche por el asma? ¿Usó salbutamol para los síntomas más de dos veces por semana? ¿Dejó de hacer algo por el asma? [1].',
        'Se cuentan los «sí». Ninguno: bien controlada. Uno o dos: parcialmente controlada. **Tres o cuatro: no controlada** [1].',
        'Se las haces a Blasina. Síntomas de día, tres o cuatro días por semana. Despertares, uno, «pero esa noche había mucha humedad». Salbutamol, los mismos tres o cuatro días. ¿Dejó de hacer algo? «Nada, yo bajo al río como siempre». Son tres «sí». La que decía estar mansita tiene un asma no controlada.',
        'Fíjate en la frase de la humedad. Casi todo el mundo trae una excusa para su síntoma. Anótala, porque puede ser un desencadenante. Pero el «sí» se cuenta igual.',
      ],
    },
    {
      titulo: 'Llamar a la cordillera',
      parrafos: [
        'Ahora la lluvia. Hay señales que anuncian una crisis **aunque los síntomas sean pocos**. La primera la tienes en la mano: el salbutamol que entregas. Tres frascos o más en un año ya se asocian con más crisis y más visitas a urgencias [1].',
        'En Suecia siguieron a más de trescientas sesenta mil personas con asma. Frente a quienes retiraban dos frascos al año o menos, el riesgo de morir fue subiendo con cada escalón. Con once o más, fue más del doble [2]. Es un estudio de observación: el frasco puede ser causa, o puede ser la huella de un asma muy mala. Para ti da lo mismo. En los dos casos hay que actuar.',
        'No es un problema lejano. En un estudio con doscientas cincuenta personas de siete centros colombianos, treinta y nueve de cada cien tenían formulados tres frascos o más en el año. Y cincuenta y ocho de cada cien no estaban bien controladas [3].',
        'La segunda señal es la historia. Una crisis grave en los últimos doce meses anuncia otra. También haber estado alguna vez en cuidados intensivos o con un tubo para respirar por asma [1]. La tercera es la falta de corticoide inhalado: porque nadie lo formuló, porque la persona no lo usa o porque lo usa mal [1].',
        'Y hay más: humo de tabaco, vapeo, obesidad, rinosinusitis, reflujo, alergia a alimentos, embarazo, dificultades económicas o emocionales grandes. En los exámenes, una función pulmonar baja y los eosinófilos altos [1]. No tienes que memorizar la lista. Ten a mano tres preguntas: cuántos frascos, cuándo fue la última crisis y dónde está el corticoide.',
        '«En agosto me pusieron prednisona cinco días», recuerda Blasina. «Y me dieron un inhalador café. Ese lo guardo para cuando me ponga mala». El café era beclometasona. Ahí está la lluvia.',
      ],
    },
    {
      titulo: 'También cuenta el daño de la cura',
      parrafos: [
        'Hay un riesgo del que se habla poco: el que pone el propio tratamiento. Cinco días de prednisona parecen inofensivos. Y pueden salvar una vida. El asunto es la cuenta, porque se suman.',
        'En el Reino Unido compararon a veinticuatro mil personas con asma que recibieron corticoides por boca o inyectados con otras tantas que no. En los años siguientes, las primeras tuvieron tres veces más osteoporosis o fracturas por hueso débil. También más neumonía, cataratas y diabetes [4]. El riesgo empezaba a notarse con una dosis acumulada de entre medio gramo y un gramo, que son unos cuatro cursos cortos **en toda la vida** [4].',
        'Por eso evitar una crisis vale doble. Le ahorra a la persona el susto y le ahorra la prednisona. Cuando alguien te diga «a mí me ponen el corticoide y quedo nuevo», pregunta cuántas veces van.',
        'Los corticoides inhalados son otra historia. La dosis es mucho menor y casi toda se queda en el bronquio. Los problemas aparecen sobre todo con dosis altas por mucho tiempo, o cuando otro medicamento impide que el cuerpo los elimine [1].',
      ],
    },
    {
      titulo: 'Tres paradas y vuelta a empezar',
      parrafos: [
        'Con las dos lecturas en la mano, ¿qué sigue? GINA lo dibuja como una rueda de tres paradas [1].',
        '**Evaluar.** ¿De verdad es asma? ¿Cómo están el control y el riesgo? ¿Usa bien el inhalador, y lo usa? ¿Tiene otras enfermedades que empeoran todo? ¿Qué le importa a la persona? **Ajustar.** Se corrigen los riesgos que se pueden corregir, se escoge el medicamento y se enseña a usarlo, con un plan de acción por escrito. **Revisar.** Se mira qué pasó con los síntomas, las crisis, los efectos adversos y la función pulmonar.',
        'Y otra vez a la primera parada. La rueda no se detiene cuando la persona mejora. Si lleva tres meses bien, puede tocar bajar la dosis poco a poco, sin quitar el corticoide inhalado [1]. La espirometría se hace al empezar, entre los tres y los seis meses de tratamiento, y después cada cierto tiempo [1].',
        'Hay un orden que ahorra mucho dinero y muchos disgustos: **antes de subir de medicamento, se revisan la técnica y la adherencia** [1]. Ese es tu terreno. Un análisis de dieciocho ensayos encontró que, con acompañamiento farmacéutico, la gente con asma o EPOC usaba mejor el inhalador y llegaba menos a urgencias [5].',
        '¿Hasta dónde se puede llegar? Algunas personas alcanzan la remisión: un año o más sin crisis graves y sin corticoides orales fijos. Es una buena meta para hablar, no una promesa. Todavía hoy, la mayoría no cumple los criterios [1].',
      ],
    },
    {
      titulo: 'Lo que Blasina se lleva',
      parrafos: [
        'No le entregas un regaño con el frasco. Le muestras las cuatro respuestas y las tres señales: tres frascos en tres meses, una prednisona en agosto, un corticoide guardado. «Usted lee el río todos los días», le dices. «¿Quién está leyendo la lluvia?».',
        'Se ríe, pero guarda silencio un rato. «O sea que el café no era para cuando me pusiera mala».',
        'No le cambias la fórmula, porque no te toca. Le explicas para qué es cada inhalador, corriges la técnica con el que trae y acuerdan pedir la cita esta misma semana. Escribes una nota para la médica con los datos. Y le dejas claro cuándo no se espera la cita: si no puede hablar de corrido, si el salbutamol no la alivia o si el alivio se le acaba pronto, va a urgencias.',
        'Algunas personas necesitan más que una consulta general, y rápido. GINA pide remitir pronto si el diagnóstico está en duda, si el asma parece venir del trabajo, si hay pólipos en la nariz o reacciones a la aspirina, o si los corticoides orales se repiten [1].',
        'En enero vuelve. Trae la fórmula nueva: un solo inhalador, con corticoide y formoterol, que usa cuando lo necesita y del que hablaremos en la clase siguiente. Trae también un cuaderno. En la columna izquierda anota el nivel del río. En la derecha, si se despertó. «Dos reglas», dice. «Ya no me creo la mansedumbre».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las cuatro preguntas, con las respuestas de Blasina',
      alt: 'Tabla con cuatro preguntas sobre las últimas cuatro semanas. Blasina responde sí a tres de ellas, así que su asma no está controlada.',
      columnas: ['En las últimas 4 semanas', 'Blasina', '¿Cuenta?'],
      filas: [
        ['¿Síntomas de día más de 2 veces por semana?', '3 o 4 días por semana', 'Sí'],
        ['¿Algún despertar por asma?', 'Uno, «por la humedad»', 'Sí'],
        ['¿Salbutamol para los síntomas más de 2 veces por semana?', '3 o 4 días por semana', 'Sí'],
        ['¿Alguna actividad limitada?', '«Nada»', 'No'],
        ['Resultado: 0 = bien; 1 o 2 = parcial; 3 o 4 = no controlada', '3 de 4', 'No controlada'],
      ],
      nota: 'La tercera pregunta es para quien alivia con salbutamol. Mide las últimas semanas; no dice nada sobre el riesgo de crisis.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026, figura 3 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Más frascos, más riesgo de morir',
      alt: 'Gráfico de barras: frente a dos frascos o menos al año, el riesgo de morir se multiplica por 1,26 con 3 a 5 frascos, por 1,67 con 6 a 10 y por 2,35 con 11 o más.',
      eje: 'Veces que se multiplica el riesgo de morir, frente a 2 frascos o menos al año',
      barras: [
        { etiqueta: '2 o menos', valor: 1, rotulo: '1 (referencia)', tono: 'normal' },
        { etiqueta: '3 a 5', valor: 1.26, rotulo: '1,26', tono: 'alerta' },
        { etiqueta: '6 a 10', valor: 1.67, rotulo: '1,67', tono: 'alerta' },
        { etiqueta: '11 o más', valor: 2.35, rotulo: '2,35', tono: 'alto' },
      ],
      nota: 'Registros de 365.324 personas con asma en Suecia. Es una asociación: no prueba que el salbutamol sea la causa.',
      fuente: 'Nwaru et al., 2020 [2].',
    },
    {
      tipo: 'esquema', despuesDe: 5, titulo: 'La rueda del asma y el trabajo de la farmacia',
      alt: 'Esquema de tres paradas: evaluar, ajustar y revisar, con lo que puede hacer el servicio farmacéutico en cada una.',
      origen: 'Una persona con asma pide su inhalador',
      nodos: [
        { icono: 'Search', titulo: 'Evaluar', efecto: 'Cuatro preguntas y tres señales', texto: 'Cuenta los frascos, pregunta por la última crisis y mira la técnica.', tono: 'normal' },
        { icono: 'Wrench', titulo: 'Ajustar', efecto: 'Corrige lo que se puede hoy', texto: 'Enseña, resuelve dudas y le manda los hallazgos a quien formula.', tono: 'alerta' },
        { icono: 'CalendarClock', titulo: 'Revisar', efecto: 'Vuelve a preguntar lo mismo', texto: 'En la próxima entrega compara las respuestas con las de antes.', tono: 'bien' },
      ],
      resultado: 'Y se empieza otra vez, también cuando la persona está bien.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'El frasco también habla',
      texto: 'Tres o más frascos de salbutamol en un año son una señal de riesgo, aunque la persona diga que está bien. No basta con entregar: pregunta, anota y avisa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un vigilante no tiene síntomas de día, no usa salbutamol y trabaja normal. En el último mes se despertó dos noches con tos y pito. ¿Cómo está su control?',
      opciones: [
        { texto: 'Bien controlado, porque de día está perfecto', correcta: false, retro: 'Los despertares cuentan por sí solos. Basta una noche para que la respuesta sea «sí».' },
        { texto: 'Parcialmente controlado, porque hay un «sí»', correcta: true, retro: 'Correcto. Fueron dos noches, pero es una sola pregunta respondida con «sí». Uno o dos «sí» es control parcial.' },
        { texto: 'No controlado, porque se despertó dos veces', correcta: false, retro: 'Se cuentan las preguntas con «sí», no las noches. Para «no controlada» hacen falta tres o cuatro.' },
      ],
    },
    {
      despuesDe: 3, objetivo: [1, 3],
      pregunta: 'Una estudiante tiene cero síntomas este mes. En marzo estuvo hospitalizada por asma y dejó el corticoide inhalado en mayo. ¿Qué piensas?',
      opciones: [
        { texto: 'Que está controlada, y con eso ya se cumplió la meta', correcta: false, retro: 'Se cumplió la mitad. Falta mirar el riesgo, y ahí tiene dos señales serias.' },
        { texto: 'Que el corticoide ya no le hacía falta, y por eso está bien', correcta: false, retro: 'El asma sube y baja sola. Un mes tranquilo no prueba que la inflamación se haya ido.' },
        { texto: 'Que hoy está controlada y su riesgo de crisis es alto', correcta: true, retro: 'Eso es. Una crisis grave en el último año y la falta de corticoide inhalado pesan más que un mes bueno.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre sigue con síntomas a pesar de su inhalador. ¿Qué va antes de subirle el tratamiento?',
      opciones: [
        { texto: 'Mirar cómo lo usa y con qué frecuencia lo usa', correcta: true, retro: 'Así es. Si el medicamento no llega al bronquio, subir la dosis solo sube el costo y los efectos adversos.' },
        { texto: 'Pasarlo a un inhalador más nuevo y potente', correcta: false, retro: 'Puede que al final cambie, pero primero hay que saber si el actual está llegando.' },
        { texto: 'Esperar tres meses para ver si mejora solo', correcta: false, retro: 'Con síntomas no se espera. Los tres meses son para pensar en bajar, cuando todo va bien.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'El azul, por dentro',
      texto: 'Repasa qué hace el salbutamol, cuánto dura y qué se vigila cuando alguien lo usa demasiado.',
      boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol',
    },
    {
      titulo: 'Practica con un caso completo',
      texto: 'Resuelve el caso clínico de asma y, antes de mirar los medicamentos, separa lo que es síntoma de lo que es riesgo.',
      boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma',
    },
  ],
  ejemploResuelto: {
    titulo: 'Dos hermanas y una misma respuesta',
    enunciado: 'Dos hermanas con asma vienen juntas. Las dos dicen «bien». La mayor tiene síntomas unas tres veces por semana, no se despierta, no ha tenido crisis en años y usa su corticoide inhalado a diario. La menor no tiene síntomas, pero en el último año fue dos veces a urgencias, le pusieron prednisona y solo tiene salbutamol. ¿Cuál te preocupa más?',
    pasos: [
      { titulo: 'Lee la regla del muro', accion: 'La mayor tiene un «sí», síntomas de día: control parcial. La menor, ninguno: bien controlada.', porque: 'Es la foto de las últimas cuatro semanas. Por sí sola, haría pensar que la mayor está peor.' },
      { titulo: 'Llama a la cordillera', accion: 'La mayor no tiene señales grandes. La menor tiene dos crisis graves en un año y ningún corticoide inhalado.', porque: 'Haber tenido una crisis y no recibir corticoide inhalado son de los factores que más anuncian otra.' },
      { titulo: 'Junta las dos lecturas', accion: 'La menor es la prioridad, aunque hoy no se queje.', porque: 'El riesgo de una crisis pesa más que un síntoma leve.' },
      { titulo: 'Decide qué haces con cada una', accion: 'A la menor le consigues valoración pronto y le explicas por qué el salbutamol solo no la protege. A la mayor le revisas la técnica y la citas a control.', porque: 'Las dos necesitan algo. Cambia la prisa.' },
    ],
    conclusion: 'Si solo hubieras preguntado «¿cómo sigue?», habrías atendido primero a la que menos lo necesitaba.',
  },
  practica: {
    titulo: 'La planilla de diciembre', objetivo: [2, 3, 5],
    enunciado: 'Revisas las entregas del mes. Un panadero de 44 años retiró su octavo frasco de salbutamol del año. No hay registro de corticoide inhalado. Cuando lo llamas, cuenta que tose casi todas las madrugadas, que respira mejor en vacaciones y que a mediados de año le pusieron un corticoide en urgencias.',
    preguntas: [
      '¿Qué sabes ya de su control y qué te falta preguntar?',
      'Nombra tres señales de riesgo.',
      '¿Qué dato obliga a pensar en algo más que un ajuste de inhalador?',
    ],
    pistas: [
      'Tienes la respuesta a una de las cuatro preguntas. Faltan tres.',
      'Mira los frascos, la historia y lo que no aparece en el registro.',
      'Piensa en dónde pasa las madrugadas y qué respira allí.',
    ],
    solucion: [
      'Se despierta o tose de madrugada, así que ya hay por lo menos un «sí». Falta preguntar por síntomas de día, por la frecuencia del salbutamol y por actividades limitadas.',
      'Ocho frascos en el año, una crisis con corticoide y ningún corticoide inhalado registrado. Cualquiera de las tres ya merece una llamada.',
      'Mejora en vacaciones y trabaja con harina: puede ser asma del trabajo. GINA pide remitir pronto cuando se sospecha.',
      'No le dices que renuncie ni que deje el salbutamol. Le consigues la valoración, envías los datos y le recuerdas las señales para ir a urgencias.',
    ],
  },
  caso: {
    titulo: 'El control de los cinco minutos', objetivo: [1, 3, 4],
    contexto: 'En tu servicio preparan una lista para clasificar a las personas con asma y decidir a quién llamar primero. Un compañero propone llamar solo a quienes tengan síntomas más de dos veces por semana, «porque los demás están bien». Hay tiempo para agregar una sola cosa a la lista.',
    pregunta: '¿Qué agregarías?',
    opciones: [
      { texto: 'Las crisis del último año y los frascos de salbutamol retirados', correcta: true, retro: 'Correcto. Con eso la lista ve el riesgo y no solo los síntomas. Los dos datos ya están en la historia y en el registro de entregas.' },
      { texto: 'El color y la marca del inhalador que cada persona usa hoy', correcta: false, retro: 'Sirve para enseñar la técnica, pero no dice quién puede terminar en urgencias.' },
      { texto: 'La edad en que le dijeron por primera vez que tenía asma', correcta: false, retro: 'Ayuda a entender el tipo de asma. No ordena a quién hay que llamar primero.' },
    ],
  },
  errores: [
    { error: 'Dar por bueno el «estoy bien».', correccion: 'La gente se acostumbra al ahogo. Pregunta por las últimas cuatro semanas con las cuatro preguntas y cuenta los «sí» [1].' },
    { error: 'Creer que pocos síntomas quiere decir poco riesgo.', correccion: 'Son dos lecturas distintas. Una crisis en el último año o varios frascos de salbutamol pesan aunque hoy no haya síntomas [1].' },
    { error: 'Pensar que un curso corto de prednisona no deja huella.', correccion: 'Uno solo suele tolerarse. El riesgo se acumula: en un estudio se notó desde unos cuatro cursos en la vida [4].' },
    { error: 'Subir el tratamiento sin mirar la técnica.', correccion: 'Primero se revisa si el medicamento llega y si se usa. Después se decide si hay que subir [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las dos partes de la meta en el asma?', respuesta: 'Controlar los síntomas y bajar el riesgo de crisis, de daño fijo en los bronquios y de efectos adversos del tratamiento.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro preguntas del control?', respuesta: 'Síntomas de día más de dos veces por semana, algún despertar, uso del alivio más de dos veces por semana y alguna actividad limitada.' },
    { objetivo: 3, pregunta: 'Di tres señales de riesgo que puedas encontrar sin exámenes.', respuesta: 'Tres o más frascos de salbutamol al año, una crisis grave en los últimos doce meses y no usar corticoide inhalado.' },
    { objetivo: 4, pregunta: '¿Por qué la rueda no se detiene cuando la persona mejora?', respuesta: 'Porque el asma cambia. Tras unos tres meses de buen control se puede pensar en bajar la dosis, y hay que revisar que siga bien.' },
    { objetivo: 5, pregunta: '¿A quién hay que remitir pronto?', respuesta: 'A quien tenga un diagnóstico dudoso, sospecha de asma por el trabajo, pólipos nasales o reacción a la aspirina, o corticoides orales repetidos.' },
  ],
  resumen: [
    'El asma se lee dos veces: cómo está hoy y qué puede pasar mañana.',
    'Cuatro preguntas sobre las últimas cuatro semanas valen más que un «¿cómo sigue?».',
    'Los frascos de salbutamol, la última crisis y el corticoide que falta son las señales que la farmacia ve primero.',
    'Evaluar, ajustar, revisar y volver a empezar. Antes de subir, técnica y adherencia.',
    'Evitar una crisis también evita la prednisona, cuyo daño se va sumando.',
  ],
  referencias: [GINA, NWARU, SABINA_COL, OCS_DANOS, XIE],
  keywords: ['GINA 2026', 'control del asma', 'riesgo de exacerbaciones', 'ciclo de manejo del asma', 'salbutamol', 'corticoides orales', 'remisión clínica del asma', 'servicio farmacéutico'],
};
