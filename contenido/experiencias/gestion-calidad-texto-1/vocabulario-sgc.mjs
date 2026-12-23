/**
 * Fuentes abiertas el 22 y 23-dic-2026.
 *
 * ISO 9000 NO se leyó: es de pago y iso.org no abre desde aquí. Las definiciones de requisito,
 * conformidad, no conformidad, defecto, proceso, eficacia y eficiencia salen de los extractos que
 * el buscador muestra de la ficha pública de ISO 9000:2026 y del listado público de términos del
 * comité ISO/TC 176, que trae las de la edición de 2015. La clase las parafrasea y dice que falta
 * contrastarlas con el texto completo de 2026. La traducción es nuestra.
 *
 * Texto completo de las partes citadas: Resolución 1403 de 2007 (artículo 4, artículo 18 y
 * glosario, «Eficacia»), Resolución 1160 de 2016 (Anexo 1, definiciones y 1.2) e ICH Q9(R1) (sección 7).
 * Sandler 2024 y Lächele 2024: resumen, pie y texto de la figura.
 *
 * Diferencia entre fuentes: la Resolución 1403 usa tres palabras (eficiencia, eficacia y
 * efectividad) e ISO usa dos. La clase lo dice.
 *
 * Cálculos rehechos: 376/400 = 94 % y 392/400 = 98 %; 376/47 = 8 y 392/70 = 5,6 entregas a tiempo
 * por hora; 20/80 = 25 %. Práctica: 114/120 = 95 %; 114/19 = 6. Datos inventados.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Vocabulario esencial del SGC: requisito, conformidad, proceso, eficacia, eficiencia',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Cerramos la primera unidad con cinco palabras que usas a diario y que casi nadie usa igual: requisito, conformidad, proceso, eficacia y eficiencia. No es un asunto de diccionario. Vas a ver cómo una sola palabra mal puesta en un informe hizo que dos jefes salieran de la misma reunión con órdenes contrarias.' },
  objetivo: 'El objetivo de esta clase es que escribas y leas informes de calidad en los que cada palabra signifique una sola cosa, y que sepas demostrar con números si algo fue eficaz, eficiente o ninguna de las dos.',
  gancho: {
    titulo: 'Dos órdenes de una misma frase',
    texto: 'Programa de entrega de medicamentos a domicilio, Medellín. Libia lo coordina y presenta el informe de abril con orgullo: «El proceso fue muy eficiente. Entregamos a tiempo el noventa y ocho por ciento y no tuvimos no conformidades, solo ocho entregas tarde». La directora financiera sale de la reunión convencida de que ahora se gasta menos. El director médico sale convencido de que los pacientes están mejor atendidos. Esa tarde, una pide recortar un mensajero y el otro pide ampliar la ruta. Los dos citan el informe.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Mujer mayor y mujer joven miran juntas una tableta en la mesa de su casa. Junto a ellas hay un pastillero semanal y una taza de café.',
      pie: 'Del otro lado de cada entrega hay alguien que organizó su día para recibirla. Ese dato no sale en el porcentaje.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tabletas-dosificadas-junto-a-una-regla.webp', ancho: 790, alto: 335,
      alt: 'Cuatro tabletas blanquecinas y redondas, de menor a mayor, numeradas del 1 al 4 sobre una regla en centímetros.',
      pie: 'Tabletas de propranolol hechas con un equipo que las dosifica una por una. Pesan 200, 300, 400 y 500 miligramos. Se hicieron en más de treinta farmacias de ocho países de Europa. Al ojo se ven bien las cuatro, y eso no dice nada: lo que se podía exigir y comprobar era el peso. Con los ajustes, la exactitud pasó de cerca del 90 % al 100 % entre la primera y la última fase [3].',
      credito: { fuente: 'Sandler Topelius N, Shokraneh F, Bahman M, et al. Pharmaceutics. 2024;16(5):678, figura 5', url: 'https://doi.org/10.3390/pharmaceutics16050678', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/metformina-mal-calificada-en-placa.webp', ancho: 750, alto: 311,
      alt: 'Dos cajas de metformina de 500 miligramos con su blíster. Junto a cada una, una placa verde con cuatro manchas: dos de referencia y dos de la muestra.',
      pie: 'Dos marcas de metformina de Nigeria, cada una con su placa de cromatografía. Ref es la referencia y S, la muestra. Al leer las manchas, las dos se reportaron como no conformes. Un análisis más preciso mostró que sí cumplían: tenían el 95,1 % y el 100,6 % de lo declarado. La primera era de liberación prolongada, y es probable que no se hubiera extraído completa [4].',
      credito: { fuente: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. J Pharm Policy Pract. 2024;17(1):2432471, figura 4', url: 'https://doi.org/10.1080/20523211.2024.2432471', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Sin buscar nada, explica en una frase la diferencia entre eficaz y eficiente.',
      respuesta: 'Si dijiste algo parecido a «uno es lograrlo y el otro es lograrlo con menos», vas bien. Al final de la clase vas a poder demostrarlo con números.',
    },
    {
      pregunta: 'En el informe de Libia hubo ocho entregas tarde. ¿Eso es una no conformidad?',
      respuesta: 'Depende de una sola cosa: qué se había prometido. Si el compromiso con cada persona era entregarle en su franja horaria, cada entrega tarde lo es, aunque el mes haya cumplido la meta.',
    },
  ],
  objetivos: [
    'Distinguir un requisito de una opinión y reconocer de dónde viene.',
    'Escribir una no conformidad con el requisito y la evidencia.',
    'Calcular y comparar eficacia y eficiencia con los datos de un proceso.',
    'Diferenciar la eficacia de un proceso, la efectividad de un servicio y la eficacia de un medicamento.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Requisito', definicion: 'Necesidad o expectativa que está escrita, que se da por entendida o que es obligatoria [1].' },
    { icono: 'CheckCircle2', termino: 'Conformidad y no conformidad', definicion: 'Conformidad es que un requisito se cumplió. No conformidad, que no se cumplió [2]. Sin requisito no hay ninguna de las dos.' },
    { icono: 'Workflow', termino: 'Proceso', definicion: 'Actividades relacionadas que toman una entrada y entregan un resultado previsto [1].' },
    { icono: 'Target', termino: 'Eficacia', definicion: 'Qué tanto se hizo lo planeado y se lograron los resultados que se buscaban [2]. Responde si se llegó.' },
    { icono: 'Percent', termino: 'Eficiencia', definicion: 'La relación entre lo que se logró y los recursos que se usaron [2]. Responde cuánto costó llegar.' },
  ],
  mapa: {
    centro: 'Una palabra, una pregunta',
    ramas: [
      { titulo: 'Requisito', icono: 'ClipboardList', nodos: ['¿Qué se exige?', 'Escrito, entendido u obligatorio'] },
      { titulo: 'Conformidad', icono: 'CheckCircle2', nodos: ['¿Se cumplió?', 'Con evidencia'] },
      { titulo: 'Proceso', icono: 'Workflow', nodos: ['¿Qué entra y qué sale?', 'No es el documento'] },
      { titulo: 'Eficacia', icono: 'Target', nodos: ['¿Se logró?', 'Resultado frente a meta'] },
      { titulo: 'Eficiencia', icono: 'Percent', nodos: ['¿Con cuánto?', 'Resultado por recurso'] },
      { titulo: 'Efectividad', icono: 'Users', nodos: ['¿Le sirvió a la gente?', 'Resolución 1403'] },
    ],
  },
  secciones: [
    {
      titulo: 'Requisito: lo que alguien puede exigir',
      parrafos: [
        'Todo el vocabulario cuelga de esta palabra. Un requisito es una necesidad o una expectativa. Lo que lo hace especial es de dónde sale. Puede estar escrito, como la hora de entrega que Libia le confirma a cada persona. Puede darse por entendido, como que la caja llegue cerrada y seca, aunque nadie lo haya firmado. Y puede ser obligatorio, porque lo pone una norma [1].',
        'El segundo tipo es el que más problemas trae. Nadie reclama por escrito que el mensajero no deje la insulina al sol en la portería. Se supone. Cuando un requisito se da por entendido, conviene escribirlo antes de que falle, no después.',
        'Hay una prueba sencilla para saber si tienes un requisito o un deseo. Pregúntate cómo comprobarías que se cumplió. «Entregar rápido» no se puede comprobar. «Entregar entre las ocho y las doce del día acordado» sí. En el informe de Libia, la palabra «tarde» solo tiene sentido porque existe esa franja.',
        'Fíjate también en quién lo pide. La temperatura de la insulina la fija el fabricante en la etiqueta. La franja la prometió el programa. La caja cerrada la espera cualquiera. Si mezclas los tres en una sola lista, tarde o temprano alguien negociará la temperatura como si fuera la hora.',
      ],
    },
    {
      titulo: 'Conformidad: se cumplió o no se cumplió',
      parrafos: [
        'Con el requisito claro, lo siguiente casi se responde solo. Si se cumplió, hay conformidad. Si no, hay una no conformidad [2]. No es un insulto ni una sanción. Tampoco depende de si estuvo grave o de si alguien se quejó.',
        'Libia escribió que no hubo no conformidades, solo ocho entregas tarde. La frase se contradice sola. Ocho personas tenían una franja confirmada y no se les cumplió: son ocho. La meta del mes era llegar a tiempo al menos al noventa y cinco por ciento, y esa sí se logró. El mes puede cumplir su meta y tener casos no conformes por dentro. Las dos cosas se escriben.',
        'Declarar una no conformidad exige evidencia, y también que la forma de medir sea buena. En Nigeria, dos metforminas quedaron reportadas como no conformes por la lectura de una placa. Un análisis más preciso mostró que cumplían [4]. Antes de escribir la palabra, asegúrate de que lo que falló fue el producto y no tu manera de mirarlo.',
        'Dos vecinas se confunden con ella. Un defecto es una no conformidad que afecta el uso previsto [2], como una caja que llegó mojada. Y en la norma de manufactura vas a encontrar desviación, que hay que reportar, investigar y registrar [5]. En tu servicio, define por escrito cómo usas cada una y no las mezcles.',
      ],
    },
    {
      titulo: 'Proceso: lo que ocurre, no lo que dice el papel',
      parrafos: [
        'Un proceso es un grupo de actividades que se relacionan para convertir una entrada en un resultado [1]. En el programa de Libia entra una fórmula vigente con una dirección. Sale una persona con su medicamento, su información y su firma. En el medio alguien valida, alista, empaca, arma la ruta y toca una puerta.',
        'El procedimiento es otra cosa: es la descripción de cómo se hace. Puedes tener un procedimiento perfecto y un proceso que va por otro lado. Si el documento dice que se llama antes de salir y los mensajeros nunca llaman, el proceso real no incluye la llamada.',
        'La diferencia se nota cuando algo falla. Quien piensa en procedimientos pregunta si se siguió el papel. Quien piensa en procesos pregunta en qué paso se perdió el resultado. Siete de las ocho entregas tarde de abril eran del mismo barrio, y salieron en la última vuelta. Eso no estaba en ningún documento. Lo contó un mensajero cuando Libia le pidió que la dejara acompañarlo.',
      ],
    },
    {
      titulo: 'Eficacia y eficiencia: llegar, y cuánto costó',
      parrafos: [
        'Vamos a los números, que aquí sí separan. En marzo el programa hizo cuatrocientas entregas y trescientas setenta y seis llegaron a tiempo. Es el noventa y cuatro por ciento, un punto por debajo de la meta. Los mensajeros trabajaron cuarenta y siete horas. En abril, con las mismas cuatrocientas, llegaron a tiempo trescientas noventa y dos. Noventa y ocho por ciento, meta cumplida. Las horas subieron a setenta.',
        'Eficacia es qué tanto se logró lo planeado [2]. Abril fue más eficaz que marzo. Sobre eso, el director médico tenía razón.',
        'Eficiencia es lo que se logró frente a lo que se gastó [2]. Marzo dio ocho entregas a tiempo por cada hora de trabajo. Abril, menos de seis. Abril fue menos eficiente. La directora financiera entendió lo contrario, porque el informe decía «muy eficiente» donde quería decir «muy eficaz».',
        'Ninguna de las dos es mejor en abstracto. Gastar más horas para que nadie se quede sin su anticoagulante puede ser una excelente decisión. Lo que no se vale es tomarla sin saberlo. Y un proceso muy eficiente en lo que no hacía falta solo se equivoca más barato.',
      ],
    },
    {
      titulo: 'Una palabra más, y una trampa',
      parrafos: [
        'Las normas colombianas agregan una tercera. La Resolución 1403 pide evaluar el servicio farmacéutico al menos en eficiencia, eficacia y efectividad. La primera mira la mejor relación entre costos y resultados. La segunda, si se alcanzaron los resultados previstos en cantidad y calidad. La tercera, si esos resultados respondieron a las necesidades de los usuarios [6].',
        'Libia llamó a ochenta personas. Veinte le dijeron que la franja de la mañana les cuesta medio día de trabajo. A todas les había llegado a tiempo. Un servicio puede ser eficaz, porque cumple su meta, y poco efectivo, porque la meta no era la que la gente necesitaba. Si solo miras la puntualidad, no lo ves.',
        'Ahora la trampa. En farmacología, eficacia es otra cosa: la aptitud de un medicamento para producir los efectos que se proponen. La misma Resolución 1403 la define así en su glosario [6]. Si en un comité dices «hay que evaluar la eficacia», la mitad de la mesa pensará en ensayos clínicos y la otra mitad en indicadores. Basta con agregar dos palabras: del proceso, o del medicamento.',
      ],
    },
    {
      titulo: 'El informe, otra vez',
      parrafos: [
        'Libia volvió a escribirlo esa noche. Quedó así: «En abril fuimos más eficaces: entregamos a tiempo 392 de 400, el 98 %, con una meta del 95 %. Fuimos menos eficientes: pasamos de ocho a menos de seis entregas a tiempo por hora. Hubo ocho no conformidades, siete en el mismo barrio. De ochenta usuarios consultados, veinte necesitan otra franja».',
        'Son cuatro frases y nadie puede salir con órdenes contrarias. En la siguiente reunión no se habló de recortar ni de ampliar. Se habló del barrio, de la última vuelta y de abrir una franja en la noche. Era la conversación correcta, y llevaba un mes atrapada en una palabra.',
        'Con esto terminas la primera unidad. La idea de fondo la dice la guía ICH Q9 cuando define la calidad como el grado en que se cumplen los requisitos [7]. Ahora sabes qué es un requisito, cómo se comprueba y con qué palabras se cuenta. En la próxima unidad vas a ver cuáles pone la ley en Colombia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Marzo y abril, medidos con dos preguntas',
      alt: 'Abril fue más eficaz que marzo, 98 frente a 94 %, pero menos eficiente: 5,6 entregas a tiempo por hora frente a 8.',
      columnas: ['Dato', 'Marzo', 'Abril', 'Qué mide'],
      filas: [
        ['Entregas programadas', '400', '400', 'Lo planeado'],
        ['Entregas a tiempo', '376', '392', 'Lo logrado'],
        ['Horas de mensajería', '47', '70', 'El recurso'],
        ['A tiempo sobre programadas', '94 %', '**98 %**', '**Eficacia.** Meta: 95 %'],
        ['A tiempo por hora', '**8,0**', '5,6', '**Eficiencia**'],
      ],
      nota: 'Eficacia: 392 ÷ 400. Eficiencia: 392 ÷ 70. Los datos son inventados para la clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Qué palabra necesitas?',
      alt: 'Según lo que quieres decir, escoges conformidad, eficacia, eficiencia o efectividad.',
      preguntas: [
        { pregunta: '¿Hablas de un caso o del desempeño de un periodo?', respuestas: [
          { cuando: 'De un caso', hacer: 'Conforme o no conforme. Di frente a qué requisito.', tono: 'normal' },
          { cuando: 'De un periodo', hacer: 'Necesitas comparar con una meta, un recurso o una necesidad.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Con qué lo vas a comparar?', respuestas: [
          { cuando: 'Con la meta', hacer: 'Eficacia.', tono: 'bien' },
          { cuando: 'Con horas, dinero o material', hacer: 'Eficiencia.', tono: 'bien' },
          { cuando: 'Con lo que la gente necesitaba', hacer: 'Efectividad, en el sentido de la Resolución 1403 [6].', tono: 'bien' },
        ] },
      ],
      nota: 'Guía nuestra. Si hablas del efecto de un fármaco, escribe siempre «eficacia del medicamento».',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las palabras y sus vecinas',
      alt: 'Requisito se confunde con deseo, no conformidad con queja, proceso con procedimiento, eficacia con eficiencia y efectividad con eficacia.',
      columnas: ['Palabra', 'Se confunde con', 'Cómo las separas'],
      filas: [
        ['Requisito', 'Deseo', 'El requisito se puede comprobar'],
        ['No conformidad', 'Queja', 'Puede haber una sin la otra: nadie se quejó, pero no se cumplió'],
        ['No conformidad', 'Defecto', 'El defecto afecta el uso previsto [2]'],
        ['Proceso', 'Procedimiento', 'Uno ocurre, el otro lo describe'],
        ['Eficacia', 'Eficiencia', 'Llegar frente a cuánto costó llegar'],
        ['Eficacia del proceso', 'Eficacia del medicamento', 'Una se mide con indicadores, la otra con estudios clínicos'],
        ['Efectividad', 'Eficacia', 'La meta se cumplió. ¿Era la que la gente necesitaba?'],
      ],
      nota: 'Eficacia y eficiencia son términos de ISO. La Resolución 1403 agrega efectividad.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'Tres datos para escribir una no conformidad',
      texto: 'Qué se exigía, qué pasó y cómo lo sabes. Si no puedes escribir el primero, todavía no tienes una no conformidad: tienes una observación.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estas frases es un requisito que se puede comprobar?',
      opciones: [
        { texto: 'El medicamento se entrega con la mejor atención.', correcta: false, retro: 'Todos estarían de acuerdo y nadie podría medirlo. Falta decir qué se espera ver.' },
        { texto: 'La caja llega cerrada, seca y con el nombre del usuario.', correcta: true, retro: 'Son tres cosas que se pueden mirar en la puerta. Quizá antes se daban por entendidas. Escribirlas las volvió comprobables.' },
        { texto: 'El mensajero debería apurarse cuando va retrasado.', correcta: false, retro: 'Es un consejo, y uno peligroso en la calle. No dice qué resultado se exige.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En mayo se entregan a tiempo 384 de 400 con 48 horas de trabajo. Comparado con abril, ¿qué pasó?',
      opciones: [
        { texto: 'Bajó la eficacia y también bajó la eficiencia.', correcta: false, retro: 'La eficacia sí bajó, de 98 a 96 %. Pero 384 entre 48 da 8 por hora, más que las 5,6 de abril.' },
        { texto: 'Subió la eficacia, porque se trabajó con menos horas.', correcta: false, retro: 'Las horas no entran en la eficacia. Esa se compara con lo planeado: 384 de 400 es 96 %.' },
        { texto: 'Bajó un poco la eficacia y subió la eficiencia.', correcta: true, retro: 'Queda en 96 %, todavía sobre la meta del 95, y vuelve a ocho entregas por hora. Puede ser un buen equilibrio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'En el comité, alguien dice: «La nueva insulina no fue eficaz: el 30 % llegó tarde». ¿Qué le corriges?',
      opciones: [
        { texto: 'La palabra: habla de la entrega y no de la insulina.', correcta: true, retro: 'La eficacia de la insulina es su efecto sobre la glucosa. Lo que falló fue la eficacia del proceso de entrega. Con esa frase alguien podría pedir que la cambien.' },
        { texto: 'El dato: un 30 % de retraso se considera aceptable.', correcta: false, retro: 'No hay nada que permita decir eso. Depende de la meta, y el problema de la frase es otro.' },
        { texto: 'La fuente: eso solo lo puede decir el laboratorio.', correcta: false, retro: 'La puntualidad la mide quien entrega. Lo que no puede hacer es atribuírsela al medicamento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'El otro significado de eficacia', texto: 'Potencia, eficacia y efecto máximo en un medicamento. Repásalos con preguntas de farmacología general.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Usa este vocabulario en una auditoría', texto: 'Quien audita vive de estas palabras: requisito, evidencia, conformidad. Este curso te enseña a trabajar con ellas.', boton: 'Ver el curso de auditoría', ruta: '/curso-de-auditoria-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Corregir una frase, palabra por palabra',
    enunciado: 'Toma la frase original de Libia: «El proceso fue muy eficiente. Entregamos a tiempo el 98 % y no tuvimos no conformidades, solo ocho entregas tarde». Tienes los datos de marzo y abril, la meta del 95 % y la franja que se le confirmó a cada persona. ¿Cómo la corriges sin escribir un tratado?',
    pasos: [
      { titulo: 'Pregunta con qué se comparó', accion: 'El 98 % compara entregas a tiempo con entregas programadas. Es eficacia.', porque: 'La palabra depende de la comparación, no del tono. Donde hay una meta, se habla de eficacia [2].' },
      { titulo: 'Calcula lo que sí es eficiencia', accion: '392 ÷ 70 = 5,6 por hora. En marzo, 376 ÷ 47 = 8.', porque: 'La frase decía «muy eficiente» y los datos dicen lo contrario. Ese es el error que confundió a la reunión.' },
      { titulo: 'Busca el requisito de cada caso', accion: 'Cada persona tenía una franja confirmada. A ocho no se les cumplió.', porque: 'Hay requisito y hay evidencia. Son ocho no conformidades, aunque la meta del mes se haya logrado.' },
      { titulo: 'Agrega lo que ayuda a decidir', accion: 'Siete de las ocho fueron en el mismo barrio y en la última vuelta.', porque: 'Un número dice cuánto. Para actuar hace falta saber dónde.' },
      { titulo: 'Lee en voz alta como si fueras otra persona', accion: 'Pruebas la frase nueva con alguien de finanzas y con alguien médico. Los dos entienden lo mismo.', porque: 'Es la mejor prueba de un informe. Si dos lectores deciden cosas opuestas, falta precisión.' },
    ],
    conclusion: 'La versión nueva sale de los mismos registros del programa. Lo que cambió fue poner cada palabra junto a la comparación que le corresponde.',
  },
  practica: {
    titulo: 'Las neveritas de la insulina', objetivo: [1, 2, 3],
    enunciado: 'El mismo programa entrega 120 insulinas al mes. La etiqueta pide conservarlas entre 2 y 8 °C, y cada neverita lleva un registrador de temperatura. En junio, 114 llegaron dentro del rango y 6 marcaron 11 °C al llegar. La meta es que lleguen bien todas. Se usaron 19 horas de mensajería. Osiris, que arma las rutas, escribe: «Hubo unas neveras un poco calientes, pero en general fuimos eficientes».',
    preguntas: [
      '¿Cuál es el requisito y de dónde sale?',
      'Escribe la no conformidad con sus tres datos.',
      '¿Se logró la meta? ¿Puedes decir si junio fue eficiente?',
    ],
    pistas: [
      '«Un poco calientes» es una opinión. Busca el número que la reemplaza.',
      'Tres datos: qué se exigía, qué pasó, cómo lo sabes.',
      'Para decir que algo mejoró necesitas compararlo con otra cosa. ¿La tienes?',
    ],
    solucion: [
      '**El requisito.** Conservarla entre 2 y 8 °C. Está escrito en la etiqueta del producto, así que no es una expectativa de Osiris ni tuya.',
      '**La no conformidad.** «La insulina debe conservarse entre 2 y 8 °C. En junio, 6 de 120 llegaron a 11 °C, según el registrador de cada neverita». Sin adjetivos y sin culpables. Antes que el informe van las personas: esas seis insulinas se retienen, se reemplazan y se consulta al fabricante si se pueden usar.',
      '**La meta.** 114 de 120 es el 95 %. La meta era el 100 %, así que no se logró. Fíjate en que ese mismo 95 % habría sido un éxito en la puntualidad.',
      '**La eficiencia.** 114 entre 19 horas da 6 insulinas bien entregadas por hora. No puedes decir si es bueno o malo sin otro mes para comparar. Osiris no se equivocó de número: escogió una palabra que no podía demostrar.',
    ],
  },
  caso: {
    titulo: 'Qué frase va en el acta', objetivo: [2, 4],
    contexto: 'Julio. Se abrió la franja de la noche. A tiempo: 388 de 400, el 97 %. Horas: 68. De ochenta usuarios consultados, solo cuatro piden otra franja; antes eran veinte. La dirección quiere una sola frase para el acta y hay cuatro propuestas sobre la mesa.',
    pregunta: '¿Cuál dice lo que muestran los datos?',
    opciones: [
      { texto: 'El programa fue más eficiente, porque ahora hay menos usuarios que piden un cambio de franja.', correcta: false, retro: 'Eso no es eficiencia. Con 68 horas da 5,7 entregas por hora, casi igual que en abril. Lo que mejoró es la respuesta a los usuarios.' },
      { texto: 'El programa mantuvo su eficacia sobre la meta y ganó efectividad, con un uso de horas parecido.', correcta: true, retro: '97 % sigue sobre el 95. Los usuarios sin su franja bajaron de 20 a 4 de 80. Y las horas pasaron de 70 a 68. Cada palabra tiene su dato.' },
      { texto: 'El programa perdió eficacia, porque el porcentaje a tiempo bajó de 98 a 97, y conviene devolverse.', correcta: false, retro: 'Bajó un punto y sigue cumpliendo la meta. Mirar solo ese dato esconde que quienes necesitaban otra franja bajaron de veinte a cuatro.' },
      { texto: 'Los medicamentos fueron más eficaces, porque los usuarios los recibieron en un mejor horario.', correcta: false, retro: 'La eficacia del medicamento es su efecto, y aquí nadie lo midió. Mejoró el servicio.' },
    ],
  },
  errores: [
    { error: 'Escribir «eficiente» para decir que salió bien.', correccion: 'Si comparaste con una meta, es eficaz. Eficiente necesita un recurso en la cuenta: horas, dinero, material.' },
    { error: 'Callar las no conformidades porque se cumplió la meta del mes.', correccion: 'Escribe las dos cosas. La meta habla del conjunto y la no conformidad habla de a quién no se le cumplió.' },
    { error: 'Registrar una no conformidad sin decir frente a qué requisito.', correccion: 'Sin el requisito es una opinión. Búscalo primero. Si no existe, quizá lo que hay que hacer es escribirlo.' },
    { error: 'Creer que el proceso es el documento.', correccion: 'El documento es el procedimiento. Para conocer el proceso, acompaña una ruta completa.' },
    { error: 'Hablar de eficacia a secas en un comité clínico.', correccion: 'Di siempre de qué: del proceso o del medicamento. La Resolución 1403 usa la palabra en los dos sentidos [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Un requisito puede existir sin estar escrito?', respuesta: 'Sí, cuando se da por entendido, como que un medicamento llegue cerrado. Conviene escribirlo para poder comprobarlo.' },
    { objetivo: 2, pregunta: 'Nadie se quejó, pero una dosis salió sin fecha de vencimiento y el procedimiento la exige. ¿Hay no conformidad?', respuesta: 'Sí. Había un requisito y no se cumplió. La queja no es necesaria para que exista.' },
    { objetivo: 3, pregunta: 'Un servicio atiende 90 de 100 fórmulas con 10 horas, y otro 80 de 100 con 5 horas. ¿Cuál es más eficaz y cuál más eficiente?', respuesta: 'El primero es más eficaz: 90 % frente a 80 %. El segundo es más eficiente: 16 por hora frente a 9.' },
    { objetivo: 4, pregunta: 'Da un ejemplo de un servicio eficaz y poco efectivo.', respuesta: 'Uno que cumple su meta de entregar en la mañana, cuando la mayoría de sus usuarios trabaja a esa hora y no puede recibir.' },
    { objetivo: 4, pregunta: '¿Qué significa eficacia cuando se habla de un antibiótico?', respuesta: 'Su aptitud para producir el efecto que se propone, en este caso contra la infección. No tiene que ver con si llegó a tiempo.' },
  ],
  resumen: [
    'Requisito es lo que se puede exigir y comprobar. Está escrito, se da por entendido o es obligatorio.',
    'Conforme o no conforme se dice siempre frente a un requisito, con evidencia y con un método que sirva.',
    'El proceso es lo que ocurre. El procedimiento es lo que está escrito.',
    'Eficacia compara con la meta. Eficiencia compara con el recurso. Se puede subir una y bajar la otra.',
    'Efectividad pregunta si le sirvió a la gente. Y la eficacia de un medicamento es otro asunto: dilo completo.',
  ],
  referencias: [
    F.iso9000,
    F.isoTerminos,
    F.sandler,
    F.lachele,
    F.res1160('Anexo 1, numeral 1.2, literal j'),
    F.res1403('Artículo 18 y glosario, definición de eficacia'),
    F.q9('Sección 7, definición de calidad'),
  ],
  keywords: [
    'vocabulario ISO 9000', 'diferencia entre eficacia y eficiencia', 'qué es una no conformidad', 'requisito y conformidad',
    'proceso y procedimiento', 'eficacia eficiencia y efectividad', 'indicadores servicio farmacéutico', 'SGC farmacéutico',
  ],
};
