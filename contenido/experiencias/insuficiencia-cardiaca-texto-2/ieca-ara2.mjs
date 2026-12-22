/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes citadas: Craciun 2026 (dosis y vigilancia), Sharma
 *     2022 (cortes para empezar y para actuar), Hu 2023 (tos), Suffritti 2025
 *     (angioedema) y el caso de Palmquist 2017.
 *   Solo el resumen: SOLVD, CONSENSUS, ATLAS, CHARM-Alternative, Val-HeFT, HEAAL,
 *     Bangalore 2010 y Mullens 2020.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. Las dosis de
 * enalapril y candesartán salen de Craciun; las de lisinopril, losartán y
 * valsartán son las que se usaron en los ensayos.
 *
 * Punto en discusión: algunas revisiones aceptan un ARA-II después de un
 * angioedema por IECA, con espera y vigilancia (Suffritti 2025). Se presenta como
 * decisión médica, no como regla.
 *
 * Cálculos propios: creatinina de 1,1 a 1,35 = 23 % más; de 0,9 a 1,3 = 44 % más.
 * CONSENSUS: 44 − 26 = 18 puntos. CHARM-Alternative: 40 − 33 = 7 puntos.
 */
import { ATLAS, BANGALORE, CHARM_ALT, CONSENSUS, CRACIUN, HEAAL, HU, MULLENS, PALMQUIST, SHARMA, SOLVD, SUFFRITTI, VALHEFT } from './fuentes.mjs';

export default {
  titulo: 'IECA y ARA-II en la IC con FEVI reducida: cuándo usarlos, dosis objetivo y efectos adversos',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy hablamos de medicamentos viejos, baratos y conocidos. Tan conocidos que casi nadie los mira dos veces. Y ahí está el problema, porque uno de ellos puede arruinar un ensayo de coro durante meses sin que nadie sospeche de una tableta blanca.' },
  objetivo: 'El objetivo de esta clase es que sepas cuándo un IECA o un ARA-II siguen siendo la opción, hasta qué dosis conviene llevarlos y qué señal distingue una molestia de un peligro.',
  gancho: {
    titulo: 'El cuarto frasco de jarabe',
    texto: 'Aida dirige un coro en Popayán desde hace treinta años. Tiene sesenta y siete, y una fracción de eyección de 34 %. Llega al mostrador a comprar un jarabe para la tos, el cuarto desde agosto. «Es una picazón aquí», dice, y se toca la garganta. «Seca, de día y de noche. En el ensayo tengo que salirme a mitad de canción». Ya le dieron un antialérgico, un antibiótico y un té. Le pides que te muestre qué más toma. Saca furosemida, carvedilol y enalapril. El enalapril se lo pusieron en julio.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica explica con un pastillero en la mano a un grupo de personas mayores sentadas a su alrededor.',
      pie: 'Una tos que dura meses se cuenta en cualquier parte menos en la consulta. Por eso conviene preguntar qué se empezó a tomar antes de que apareciera.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/arteria-renal-estrecha-antes-y-despues-del-stent.webp', ancho: 596, alto: 843,
      credito: { fuente: 'Omar MB, Kogler W, Maharaj S, et al. Clin Hypertens. 2020;26:6, figura 3', url: 'https://doi.org/10.1186/s40885-020-00140-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos radiografías con contraste de la arteria que llega a un riñón: en a, con una zona estrecha señalada por flechas; en b, más ancha después del stent.',
      pie: 'La arteria que alimenta el riñón izquierdo de una mujer de treinta y ocho años. En a, las flechas señalan un tramo estrecho; en b, el mismo sitio después de abrirlo con un stent. Ella tenía la presión muy alta tras un parto, no insuficiencia cardíaca. Cuando las dos arterias están estrechas, el riñón depende de la angiotensina para filtrar, y frenarla puede hacerlo caer.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/intestino-hinchado-por-lisinopril.webp', ancho: 709, alto: 669,
      credito: { fuente: 'Palmquist S, Mathews B. Clin Case Rep. 2017;5(5):707–10, figura 2', url: 'https://doi.org/10.1002/ccr3.925', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tomografía del abdomen vista de frente, con una flecha que señala un tramo del intestino de paredes engrosadas.',
      pie: 'El abdomen de una mujer de cuarenta y dos años que llegó con dolor, náuseas y vómito doce horas después de su primera tableta de lisinopril. La flecha señala el intestino hinchado. No tenía la cara ni la lengua inflamadas. Suspendieron el medicamento y en cuarenta y ocho horas estaba bien [13]. Es raro, y por eso se demora tanto en descubrirse.',
    },
  ],
  activacion: [
    { pregunta: 'Antes de leer: ¿qué le preguntarías a Aida para saber si la tos viene del corazón o de la tableta?', respuesta: 'Si empeora acostada, si trae flema, si le falta el aire, si subió de peso y si tiene los pies hinchados. Todo eso apunta al corazón. Una picazón seca que empezó después del enalapril, sin nada de lo anterior, apunta a la tableta.' },
    { pregunta: 'Si existe un medicamento más nuevo que le ganó al enalapril, ¿para qué estudiar el enalapril?', respuesta: 'Porque no todo el mundo puede recibir el nuevo. La presión, el riñón, el costo o el trámite lo impiden muchas veces. Y un enalapril bien usado también salva vidas.' },
  ],
  objetivos: [
    'Reconocer cuándo un IECA o un ARA-II es la opción adecuada en la fracción de eyección reducida.',
    'Comparar la dosis formulada con la dosis que demostró beneficio en los ensayos.',
    'Interpretar un aumento de creatinina o de potasio después de empezar o de subir la dosis.',
    'Diferenciar la tos por IECA, la tos por congestión y el angioedema, y decidir qué hacer con cada uno.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'IECA', definicion: 'Inhibidor de la enzima convertidora de angiotensina, como enalapril o lisinopril. Fabrica menos angiotensina quien lo toma, y elimina más despacio la bradicinina [1].' },
    { icono: 'Lock', termino: 'ARA-II', definicion: 'Bloqueador del receptor de angiotensina, como candesartán, losartán o valsartán. No toca la enzima, y por eso da mucha menos tos [1].' },
    { icono: 'Target', termino: 'Dosis objetivo', definicion: 'La que se buscó en los ensayos que mostraron beneficio. Es una meta para quien la tolera, no una obligación.' },
    { icono: 'Gauge', termino: 'Creatinina', definicion: 'Un desecho que el riñón elimina. Si sube, el riñón está filtrando menos. Subir un poco al empezar estos medicamentos se espera [2].' },
  ],
  mapa: {
    centro: 'IECA y ARA-II',
    ramas: [
      { titulo: 'Cuándo un IECA', icono: 'Filter', nodos: ['Si no se puede un ARNI', 'Enalapril, lisinopril'] },
      { titulo: 'Cuándo un ARA-II', icono: 'Lock', nodos: ['Si no tolera IECA ni ARNI', 'Candesartán'] },
      { titulo: 'La dosis', icono: 'Target', nodos: ['Empezar bajo', 'Subir hasta la meta tolerada'] },
      { titulo: 'Vigila', icono: 'Gauge', nodos: ['Presión', 'Potasio', 'Creatinina'] },
      { titulo: 'Nunca', icono: 'XCircle', nodos: ['Los dos juntos', 'En el embarazo'] },
      { titulo: 'Urgencia', icono: 'AlertTriangle', nodos: ['Lengua o garganta hinchada'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una picazón que ningún jarabe quita',
      parrafos: [
        'La enzima que frena el enalapril tiene dos oficios. Fabrica angiotensina y, de paso, destruye bradicinina. Al frenarla, baja la primera, que es lo que buscas, y se queda la segunda. En algunas personas esa bradicinina irrita las vías respiratorias y produce una tos seca, que pica.',
        'No es una rareza. Al reunir ciento veinticinco estudios, tosía cerca de **once de cada cien personas con enalapril**. La etiqueta del medicamento hablaba de una de cada cien [3]. Con razón nadie le creía a quien se quejaba.',
        'Suele empezar en el primer mes y es más común en mujeres y en quienes no fuman. No depende de la dosis, así que partir la tableta no la arregla. Cuando se suspende, desaparece en una a cuatro semanas [1].',
        'Pero hay un cuidado antes de culpar a la tableta. La insuficiencia cardíaca también da tos. Le preguntas a Aida si tose más acostada, si amanece sentada, si le sale flema, si ha subido de peso, si se le hinchan los pies. A todo responde que no. Se pesa cada lunes y sigue igual. Las dos cosas pueden parecerse, y la segunda no puede esperar.',
      ],
    },
    {
      titulo: 'Por qué no los hemos jubilado',
      parrafos: [
        'En 1987, tener una insuficiencia cardíaca grave era casi una sentencia. Un grupo de hospitales escandinavos les dio enalapril o placebo a doscientas cincuenta y tres personas que no podían moverse sin ahogarse. A los seis meses había muerto cuarenta y cuatro por ciento del grupo con placebo y **veintiséis por ciento del grupo con enalapril** [4].',
        'Cuatro años después, otro ensayo mostró lo mismo en personas menos graves, aunque con una diferencia más modesta [5]. Desde entonces, frenar la angiotensina es el piso del tratamiento.',
        'Hoy hay algo mejor. El sacubitrilo con valsartán le ganó al enalapril y es el preferido cuando la presión y el acceso lo permiten. Esa condición no es un detalle. Cuando no se puede, el enalapril es la alternativa. Y si la persona no tolera ninguno de los dos, entra el ARA-II [6].',
        'Entonces la escalera es corta: ARNI, IECA, ARA-II. Lo que no tiene sentido es que alguien se quede sin ninguno de los tres mientras espera el primero.',
      ],
    },
    {
      titulo: 'Quedarse en la dosis de entrada',
      parrafos: [
        'Estos medicamentos se empiezan bajo, y con motivo. En aquel ensayo de 1987, siete personas tuvieron que suspender el enalapril por presión baja. Cuando la primera dosis se redujo a dos miligramos y medio, pasó menos [4].',
        'El error viene después: nadie la sube. La persona se acostumbra a la tableta pequeña, los controles se espacian y pasan los años.',
        '¿Importa? Un ensayo comparó dosis muy bajas de lisinopril con dosis altas durante unos cuatro años. Las muertes fueron parecidas. Pero con la dosis alta hubo **veinticuatro por ciento menos hospitalizaciones por insuficiencia cardíaca** [7]. Con losartán pasó algo semejante: ciento cincuenta miligramos fueron mejores que cincuenta [8].',
        'Mira la cifra de losartán otra vez. La tableta de cincuenta, una vez al día, es la que más vas a ver sobre el mostrador. En hipertensión puede bastar. Para el corazón débil, fue la dosis que perdió.',
        'Eso no significa empujar a todo el mundo. Los autores del ensayo con lisinopril aclararon que la dosis baja vale cuando es la única que se tolera, y que entre una intermedia y una alta la diferencia debe de ser muy pequeña [7]. La meta es la mejor dosis que la persona aguante, revisada en cada control.',
      ],
    },
    {
      titulo: 'Los tres números que se piden después',
      parrafos: [
        'Una o dos semanas después de empezar, y de cada aumento, se revisan presión, potasio y creatinina [6]. Conviene saber de antemano qué esperar, porque uno de los tres casi siempre se mueve.',
        'La angiotensina mantiene apretado el vaso por donde la sangre sale del filtro del riñón, y así conserva la presión adentro. Al frenarla, ese vaso se afloja y se filtra un poco menos. La creatinina sube algo y se queda quieta. **Eso no es daño: es el medicamento actuando.** Los especialistas advierten que leer mal ese cambio es una de las razones por las que tanta gente se queda con dosis pobres [11].',
        '¿Dónde está el límite? Una revisión de 2022 propone reconsiderar la dosis si la creatinina sube más de treinta por ciento en las primeras cuatro semanas, si el potasio pasa de 5,4 o si hay mareo al ponerse de pie [2]. Reconsiderar no es suspender. Primero se busca qué más cambió.',
        'Y casi siempre cambió algo. Un ibuprofeno para la rodilla, tres días de diarrea, un diurético que quedó alto, una sal «baja en sodio» que está hecha de potasio. Esa búsqueda es tuya más que de nadie, porque buena parte de esas cosas se compran sin fórmula.',
        'Queda una causa que no se ve en el mostrador: las arterias de los dos riñones estrechas. Si la creatinina se dispara al empezar, sin otra explicación, hay que avisar pronto.',
      ],
    },
    {
      titulo: 'Cuando la solución es cambiar de familia',
      parrafos: [
        'Aida es la persona típica de un ensayo que se hizo pensando en ella. Reunió a dos mil veintiocho personas con fracción de eyección reducida que no habían tolerado un IECA. A siete de cada diez las había vencido la tos. Con candesartán, treinta y tres de cada cien murieron de causa cardiovascular o fueron hospitalizadas por el corazón; con placebo, cuarenta [9]. La meta era de treinta y dos miligramos al día.',
        'Cambiar por un ARA-II quita la tos sin quitar la protección. Lo que no se hace es sumarlo. En otro ensayo se agregó valsartán a lo que cada quien ya tomaba, y las muertes no bajaron. En quienes recibían a la vez IECA, betabloqueador y valsartán, **el resultado fue peor** [10]. Era un análisis hecho después, no el objetivo del ensayo, pero bastó como advertencia.',
        'Otra cosa muy distinta es que se hinche la lengua, los labios o la cara. Eso es angioedema. Le pasa a menos de una de cada cien personas con un IECA. Dos de cada tres casos ocurren en los primeros noventa días, pero puede aparecer después de diez años [12]. Haber tomado enalapril una década sin problemas no descarta nada.',
        'También puede hinchar el intestino, y entonces lo que llega es un dolor de barriga con vómito que nadie relaciona con la presión. Con cualquiera de los dos, el IECA se suspende para siempre. ¿Y después un ARA-II? Antes se le tenía mucho miedo. Hoy hay revisiones que lo consideran razonable si se deja un tiempo de espera y se vigila de cerca [12]. Es una decisión del médico, con el antecedente escrito a la vista.',
      ],
    },
    {
      titulo: 'Un ensayo completo, sin salirse',
      parrafos: [
        'No le vendes el cuarto jarabe. Le explicas que quizá la tos no esté en la garganta, sino en la bolsa. Y le pides algo difícil: que no suspenda el enalapril por su cuenta esta noche. Sin él, su corazón se queda sin una de las cuatro familias, y eso es peor que toser unos días más.',
        'Escribes a su cardióloga lo que averiguaste. Tos seca desde agosto, tres semanas después de empezar enalapril. Sin ahogo, sin edema, peso estable. Presión de 108 sobre 66. Le preguntas si considera cambiarlo.',
        'La respuesta llegó al día siguiente. La cardióloga pensó primero en sacubitrilo con valsartán, pero el trámite tardaba. No quiso dejarla sin nada mientras tanto. Le formuló candesartán en la dosis de entrada, cuatro miligramos al día [6], con control de potasio y creatinina en dos semanas y la idea de ir subiendo.',
        'Aida volvió en octubre. Compró pastillas de menta, por costumbre. Contó que el lunes cantaron completa una pieza de once minutos y que ella no se salió. «Lo raro», dijo, «es que me revisaron la garganta tres veces y nadie me preguntó qué me tomaba».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1,
      titulo: 'Tos en alguien que toma un IECA',
      alt: 'Una hinchazón va a urgencias; una tos con ahogo o aumento de peso se remite pronto; una tos seca aislada se consulta para cambiar el medicamento.',
      preguntas: [
        { pregunta: '¿Tiene hinchados los labios, la lengua o la cara, o le cambió la voz?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias de inmediato. No toma otra dosis.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue preguntando.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Empeora acostado, hay ahogo, edema o subió de peso en pocos días?', respuestas: [
          { cuando: 'Sí', hacer: 'Puede ser congestión. Remite para valoración ese mismo día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue preguntando.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay fiebre, flema o alguien enfermo en casa?', respuestas: [
          { cuando: 'Sí', hacer: 'Piensa en una infección y orienta la consulta. El IECA puede no ser el culpable.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Compara la fecha de inicio de la tos con la del IECA.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Empezó después del IECA y es seca, con picazón?', respuestas: [
          { cuando: 'Sí', hacer: 'Escribe al médico y pregunta por el cambio. Que no lo suspenda solo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Busca otra causa y remite si dura más de lo esperado.', tono: 'normal' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1 y 3.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Muertes con enalapril y con placebo en dos ensayos',
      alt: 'En los dos ensayos murieron menos personas con enalapril; la diferencia fue mayor en quienes estaban más graves.',
      eje: 'Personas que murieron, en porcentaje',
      barras: [
        { etiqueta: 'Enfermedad grave, placebo, 6 meses', valor: 44, rotulo: '44 %', tono: 'alto' },
        { etiqueta: 'Enfermedad grave, enalapril, 6 meses', valor: 26, rotulo: '26 %', tono: 'bien' },
        { etiqueta: 'Enfermedad menos grave, placebo, 41 meses', valor: 39.7, rotulo: '39,7 %', tono: 'alto' },
        { etiqueta: 'Enfermedad menos grave, enalapril, 41 meses', valor: 35.2, rotulo: '35,2 %', tono: 'bien' },
      ],
      nota: 'Compara cada enalapril con su placebo. Los dos ensayos duraron distinto y no existían las otras tres familias.',
      fuente: 'referencias 4 y 5.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'De dónde se parte y hasta dónde se llega',
      alt: 'Cada medicamento tiene una dosis de inicio baja y una dosis buscada mucho mayor; losartán de 50 mg al día queda por debajo.',
      columnas: ['Medicamento', 'Inicio', 'Dosis que se busca', 'De dónde sale'],
      filas: [
        ['Enalapril', '2,5 mg cada 12 horas', '10 a 20 mg cada 12 horas', 'Revisión alineada con la guía de 2026 [6]'],
        ['Lisinopril', 'Baja, según tolerancia', '32,5 a 35 mg al día', 'Dosis alta del ensayo [7]'],
        ['Candesartán', '4 a 8 mg al día', '32 mg al día', 'Revisión y ensayo [6,9]'],
        ['Losartán', 'Baja, según tolerancia', '150 mg al día', 'Dosis alta del ensayo [8]'],
        ['Valsartán', 'Baja, según tolerancia', '160 mg cada 12 horas', 'Dosis del ensayo [10]'],
      ],
      nota: 'Son metas para quien las tolera. Las presentaciones y las indicaciones aprobadas cambian según el país: revisa la ficha vigente de cada producto.',
      fuente: 'referencias 6, 7, 8, 9 y 10.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Juntos, nunca',
      texto: 'Un IECA y un ARA-II en la misma bolsa son una duplicidad, aunque los hayan formulado dos médicos distintos. Suben el potasio y dañan el riñón sin proteger más. Llama antes de entregar.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre con fracción de eyección de 30 % toma losartán 50 mg al día desde hace dos años. Tiene presión de 126 sobre 78, potasio de 4,4 y creatinina estable. ¿Qué anotas?',
      opciones: [
        { texto: 'Que está en su dosis, porque la presión ya se encuentra en la meta.', correcta: false, retro: 'Aquí el objetivo no es solo la presión. En el ensayo con losartán, 50 mg fue la dosis que tuvo peores resultados [8].' },
        { texto: 'Que la dosis es baja y conviene preguntar si hay espacio para subirla.', correcta: true, retro: 'Eso es. Tiene presión, potasio y riñón para intentarlo. También vale preguntar por qué recibe un ARA-II y no las opciones que van primero.' },
        { texto: 'Que hay que agregarle enalapril para completar el freno que le falta.', correcta: false, retro: 'Combinarlos no protege más y puede hacer daño [10].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer toma enalapril hace ocho años sin problemas. Hoy amaneció con el labio inferior hinchado, sin ronchas ni picazón. ¿Qué le dices?',
      opciones: [
        { texto: 'Que después de ocho años ya no puede ser el enalapril y busque otra causa.', correcta: false, retro: 'Puede aparecer hasta diez años después [12]. El tiempo no lo descarta.' },
        { texto: 'Que tome un antialérgico y vuelva mañana si el labio no se desinflama.', correcta: false, retro: 'Los antialérgicos no actúan sobre la bradicinina. Y la hinchazón puede pasar del labio a la garganta.' },
        { texto: 'Que no tome otra tableta y vaya a urgencias ahora, aunque respire bien.', correcta: true, retro: 'Correcto. Que falten las ronchas y la picazón hace pensar todavía más en un angioedema por bradicinina.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Compara con la dosis de hipertensión', texto: 'Abre el losartán y fíjate en qué dosis se usa para la presión. Después piensa en la que se estudió para el corazón.', boton: 'Ver losartán', ruta: '/vademecum/losartan' },
    { titulo: 'Ponte a prueba', texto: 'Resuelve el examen de farmacología cardiovascular y revisa las preguntas sobre el sistema renina angiotensina.', boton: 'Empezar el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La creatinina subió: ¿se suspende?',
    enunciado: 'Un hombre de sesenta y cuatro años pasó de enalapril 5 mg a 10 mg cada 12 horas hace dos semanas. Su creatinina subió de 1,1 a 1,35 mg/dL. El potasio está en 4,9 y la presión en 112 sobre 70, sin mareo. Le dijeron en otra farmacia que «le está dañando el riñón».',
    pasos: [
      { titulo: 'Calcula cuánto subió', accion: 'La diferencia es 0,25. Dividida entre 1,1 da 0,227: subió 23 %.', porque: 'El corte se mide en porcentaje. «Subió un cuarto de punto» no dice nada por sí solo.' },
      { titulo: 'Compara con el límite', accion: 'Está por debajo de 30 %, y pasaron dos semanas.', porque: 'La revisión de 2022 propone reconsiderar la dosis por encima de 30 % en las primeras cuatro semanas [2].' },
      { titulo: 'Mira los otros dos', accion: 'El potasio no pasa de 5,4 y no hay mareo.', porque: 'Un solo número tranquilo no basta. Aquí los tres coinciden.' },
      { titulo: 'Busca lo que pudo empujar', accion: 'Pregunta por antiinflamatorios, diarrea y sal de potasio. No hay.', porque: 'Si apareciera uno, se corrige eso antes de tocar el enalapril.' },
      { titulo: 'Decide qué informar', accion: 'Le explicas que es un cambio esperado y le recuerdas el próximo laboratorio. Dejas anotado el porcentaje.', porque: 'Suspender por miedo le quitaría una protección real a cambio de un número más bonito.' },
    ],
    conclusion: 'Sube 23 %, con potasio y presión en orden: no hay motivo para suspender. El siguiente control dirá si se quedó quieta.',
  },
  practica: {
    titulo: 'La misma pregunta, otra respuesta',
    objetivo: 3,
    enunciado: 'Una mujer de setenta años empezó candesartán 8 mg al día hace tres semanas. La creatinina pasó de 0,9 a 1,3 mg/dL y el potasio de 4,5 a 5,6. Se siente débil. Al revisar su bolsa encuentras naproxeno, que compró hace diez días para un dolor de espalda.',
    preguntas: ['¿Cuánto subió la creatinina, en porcentaje?', '¿Qué cortes se pasaron?', '¿Qué haces hoy, y qué no haces?'],
    pistas: ['Resta y divide entre el valor inicial, no entre el final.', 'Son dos cortes: uno de creatinina y uno de potasio.', 'Piensa cuál de los dos medicamentos se compró sin fórmula.'],
    solucion: [
      'Subió 0,4. Dividido entre 0,9 da 0,44: un aumento de 44 %.',
      'Se pasaron los dos: más de 30 % en menos de cuatro semanas, y potasio por encima de 5,4.',
      'Le pides que deje el naproxeno, que compró por su cuenta y daña el riñón en esta combinación, y llamas al médico hoy mismo con los números. Un potasio de 5,6 con debilidad no espera a la próxima cita.',
      'No le suspendes el candesartán por tu decisión ni la despachas con un «es normal». El médico definirá si lo baja o lo detiene mientras se repite el examen.',
    ],
  },
  caso: {
    titulo: 'Dos médicos, dos frenos',
    objetivo: [1, 4],
    contexto: 'Una mujer de setenta y tres años con fracción de eyección de 36 % recibe enalapril 10 mg cada 12 horas de su cardiólogo. En medicina general le agregaron losartán 50 mg porque «la presión estaba en 142». Trae las dos fórmulas para reclamar juntas. No tiene tos y se siente bien.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregas las dos, porque cada médico conoce una parte distinta de su historia.', correcta: false, retro: 'Justamente por eso ninguno ve el problema completo. Tú sí tienes las dos fórmulas en la mano.' },
      { texto: 'Detienes el losartán y llamas para aclarar cuál freno queda y cómo se controla la presión.', correcta: true, retro: 'Correcto. Es una duplicidad: sube el potasio y puede dañar el riñón sin proteger más. La presión de 142 merece otra respuesta, como subir una dosis o completar otra familia, y esa la decide el médico.' },
      { texto: 'Le recomiendas dejar el enalapril, porque el losartán es más moderno y no da tos.', correcta: false, retro: 'No tiene tos ni otra razón para cambiar. El IECA va antes que el ARA-II, y ese cambio no te corresponde.' },
      { texto: 'Le sugieres separarlos, uno en la mañana y otro en la noche, para que no choquen.', correcta: false, retro: 'El problema no es la hora. Los dos frenan el mismo sistema todo el día.' },
    ],
  },
  errores: [
    { error: 'Tratar con jarabe una tos que empezó después del IECA.', correccion: 'Pregunta qué se empezó a tomar antes de la tos. El jarabe no quita la bradicinina, y la tos cede entre una y cuatro semanas después del cambio [1].' },
    { error: 'Suspender el IECA por tos sin poner nada en su lugar.', correccion: 'La persona pierde una de las cuatro familias. Se cambia, no se elimina.' },
    { error: 'Dejar 2,5 mg de enalapril o 50 mg de losartán para siempre.', correccion: 'Son dosis de entrada. Si la presión, el potasio y el riñón lo permiten, pregunta si se puede subir.' },
    { error: 'Detener el medicamento ante cualquier aumento de creatinina.', correccion: 'Hasta 30 % en el primer mes se espera. Por encima, se busca la causa y se avisa [2].' },
    { error: 'Creer que años de uso sin problemas descartan el angioedema.', correccion: 'Puede aparecer hasta diez años después del inicio [12]. Labios, lengua o cara hinchados son una urgencia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuándo se usa un ARA-II en lugar de un IECA?', respuesta: 'Cuando la persona no tolera un IECA ni un ARNI, casi siempre por tos. Se usa en su lugar, nunca además.' },
    { objetivo: 2, pregunta: '¿Qué enseñaron los ensayos que compararon dosis altas y bajas?', respuesta: 'Que las altas evitan más hospitalizaciones por insuficiencia cardíaca, aunque la diferencia en muertes no fue clara. Vale la pena subir hasta donde se tolere.' },
    { objetivo: 3, pregunta: 'La creatinina subió 18 % a las dos semanas y el potasio está en 4,8. ¿Qué piensas?', respuesta: 'Que es el cambio esperado. No hay motivo para suspender. Se revisa que no haya antiinflamatorios ni deshidratación y se mantiene el siguiente control.' },
    { objetivo: 4, pregunta: '¿Qué separa la tos por IECA de la tos por congestión?', respuesta: 'La del IECA es seca, pica, empezó después del medicamento y no cambia con la postura. La de la congestión empeora acostado y viene con ahogo, edema o aumento de peso.' },
    { objetivo: 4, pregunta: '¿Por qué bajar la dosis no quita la tos?', respuesta: 'Porque no parece depender de la dosis. Lo que funciona es cambiar de familia, con indicación médica.' },
  ],
  resumen: [
    'El ARNI va primero si se puede. Si no, un IECA. Y si no se tolera ninguno, un ARA-II [6].',
    'Se empieza bajo y se sube: enalapril hasta 10 o 20 mg cada 12 horas, candesartán hasta 32 mg al día.',
    'Una creatinina que sube menos de 30 % y se queda quieta es lo esperado.',
    'La tos seca se resuelve cambiando de familia. Un IECA y un ARA-II no se juntan.',
    'Labios, lengua o cara hinchados, aunque hayan pasado años, van a urgencias.',
  ],
  referencias: [HU, SHARMA, BANGALORE, CONSENSUS, SOLVD, CRACIUN, ATLAS, HEAAL,
    CHARM_ALT, VALHEFT, MULLENS, SUFFRITTI, PALMQUIST],
  keywords: ['IECA', 'ARA-II', 'enalapril dosis insuficiencia cardíaca', 'tos por enalapril', 'candesartán', 'losartán 150 mg', 'angioedema', 'creatinina y enalapril', 'FEVI reducida'],
};
