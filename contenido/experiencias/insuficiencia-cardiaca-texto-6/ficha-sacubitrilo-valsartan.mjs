/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Duggan 2026 (tabla de dosis), Sharma
 *     2022, Craciun 2026, TITRATION y los casos de las imágenes
 *     (Nazzal 2024, Kashiwagi 2022).
 *   Solo el resumen: Akahori 2017, Ayalasomayajula 2017, Sunaga 2022, Falconi 2024
 *     y Albassam 2021.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA. Por eso la
 * clase no dice si la tableta se puede partir, cómo se conserva ni qué hacer con
 * horas exactas si se olvida una toma: remite al prospecto del producto.
 *
 * Diferencias entre fuentes: Duggan dobla la dosis cada 2 a 4 semanas; TITRATION
 * lo hizo en 3 o en 6 semanas en total. El control de laboratorio: 1 a 2 semanas
 * (Craciun) o dentro de las 2 semanas (Duggan).
 *
 * Cálculos propios: 24 + 26 = 50; 49 + 51 = 100; 97 + 103 = 200. Dos tabletas de
 * 49 con 51 son 98 con 102. Sesenta tabletas ÷ 4 al día = 15 días; ÷ 2 = 30 días.
 * Comida: 100 − 40 = 60; 100 − 21 = 79; 100 − 8 = 92.
 */
import { AKAHORI, ALBASSAM, AYALA, CRACIUN, DUGGAN, FALCONI, KASHIWAGI, NAZZAL, SHARMA, SUNAGA, TITRATION } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Sacubitrilo/valsartán',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Aquí empieza el anexo de fichas: lo que conviene saber cuando ya tienes la caja en la mano y alguien espera al otro lado del mostrador. Esta primera ficha es de una tableta que tiene dos medicamentos, tres tamaños y seis maneras de nombrarse.' },
  objetivo: 'El objetivo de esta clase es que puedas leer sin error una fórmula de sacubitrilo con valsartán, revisar qué más toma la persona y entregarla con instrucciones que se entiendan en la casa.',
  gancho: {
    titulo: 'Me dieron la mitad',
    texto: 'Heriberto pinta zócalos en Guatapé: esas figuras en relieve que adornan la parte baja de las fachadas. Tiene sesenta y dos años y una fracción de eyección de 31 %. Llega con la gorra salpicada de amarillo y una queja. «El mes tiene treinta días y a mí la caja me duró quince», dice. Pone la fórmula sobre el mostrador: «sacubitrilo con valsartán 100 mg, una tableta cada doce horas». Al lado pone la caja vacía, de sesenta tabletas. La caja dice otra cosa: 49 mg y 51 mg. «Como me dieron la mitad, yo completé: dos por la mañana y dos por la noche». Se agarra del borde del mostrador. «Lo raro es que desde el lunes el andamio se me mueve».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre joven sonríe mientras lee una hoja impresa frente a un computador portátil.',
      pie: 'Leer con calma lo que dice el papel y lo que dice la caja. En este medicamento, buena parte del riesgo de la entrega está en esa comparación.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/torax-al-ingreso-y-al-alta-con-fevi-baja.webp', ancho: 750, alto: 390,
      credito: { fuente: 'Kashiwagi Y, Nagoshi T, Ogawa K, et al. Cureus. 2022;14(3):e22762, figura 1', url: 'https://doi.org/10.7759/cureus.22762', licencia: 'CC BY 3.0', cambios: 'Recorte: sin los rótulos en inglés.' },
      alt: 'Dos radiografías de tórax de la misma persona: en A el corazón es muy ancho y las bases están blancas; en B el corazón es más angosto y los pulmones se ven oscuros.',
      pie: 'Un hombre de setenta y seis años con fracción de eyección de 25 a 30 %. En A, al ingresar. En B, al salir del hospital. Mira la sombra blanca del centro: ocupaba 73 % del ancho del tórax y pasó a 56 %. Recibió diuréticos primero y sacubitrilo con valsartán después [5]. No se puede decir cuánto aportó cada uno.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/campanilla-hinchada-en-tomografia.webp', ancho: 400, alto: 285,
      credito: { fuente: 'Nazzal MA, Iter A, Dawabsheh AQ, et al. Heliyon. 2024;10(21):e39423, figura 2', url: 'https://doi.org/10.1016/j.heliyon.2024.e39423', licencia: 'CC BY 4.0', cambios: 'Recorte: región de la boca y la garganta.' },
      alt: 'Tomografía de perfil de la cabeza: detrás de la lengua cuelga el paladar blando con la campanilla engrosada, cerca de la pared de la garganta.',
      pie: 'Tomografía de perfil de un hombre de setenta y cinco años. La nariz queda a la izquierda. Detrás de la lengua cuelga la campanilla, gruesa e hinchada, justo donde pasa el aire. Llevaba más de dos años con sacubitrilo con valsartán sin problemas. Le costaba hablar y tragar. Mejoró al suspenderlo [11]. Es un caso, no una estadística.',
    },
  ],
  activacion: [
    { pregunta: 'Si una caja dice 49 mg y 51 mg, ¿por qué alguien la llamaría «de cien»?', respuesta: 'Porque suma los dos componentes: 49 de sacubitrilo y 51 de valsartán dan 100. Los primeros estudios la nombraban así, y muchas personas siguen formulando por la suma.' },
    { pregunta: 'Alguien toma losartán hace años y le formulan sacubitrilo con valsartán. ¿Qué pasa con el losartán?', respuesta: 'Se retira. El valsartán ya viene adentro de la tableta nueva y hace el mismo trabajo. Si toma los dos, la presión puede bajar demasiado y el potasio subir.' },
  ],
  objetivos: [
    'Traducir las tres presentaciones de sacubitrilo con valsartán a los nombres que usan las fórmulas.',
    'Verificar la dosis de inicio y el ritmo de aumento según la presión, el riñón y los tratamientos previos.',
    'Encontrar duplicidades e interacciones entre los demás medicamentos de la persona.',
    'Explicar cómo se toma, qué se controla y qué señales no esperan.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Combinación a dosis fija', definicion: 'Dos medicamentos en una sola tableta, en una proporción que no se puede cambiar. Aquí van un frenador de la neprilisina y un ARA-II.' },
    { icono: 'Tag', termino: 'Dosis por suma', definicion: 'Forma de nombrar la tableta que junta los dos números. La de 24 y 26 mg se llama «de 50»; la de 97 y 103 mg, «de 200» [1].' },
    { icono: 'Layers', termino: 'Duplicidad', definicion: 'Dos productos que hacen lo mismo en la misma persona. Con esta tableta ocurre si queda en la casa otro ARA-II, como el losartán.' },
    { icono: 'Activity', termino: 'Sacubitrilato', definicion: 'Lo que el cuerpo fabrica a partir del sacubitrilo. Es la parte que de verdad frena la neprilisina [2].' },
  ],
  mapa: {
    centro: 'Una tableta, dos medicamentos',
    ramas: [
      { titulo: 'Leer', icono: 'Search', nodos: ['24 con 26 es «de 50»', '49 con 51 es «de 100»', '97 con 103 es «de 200»'] },
      { titulo: 'Empezar', icono: 'Route', nodos: ['Cada 12 horas', 'Dosis baja si hay riesgo', 'Doblar cada 2 a 4 semanas'] },
      { titulo: 'Retirar', icono: 'Trash2', nodos: ['IECA: esperar 36 horas', 'Otro ARA-II: sin espera'] },
      { titulo: 'Controlar', icono: 'ClipboardCheck', nodos: ['Presión', 'Potasio', 'Creatinina'] },
      { titulo: 'No espera', icono: 'AlertTriangle', nodos: ['Labios, lengua o garganta', 'Desmayo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un color hecho de dos tarros',
      parrafos: [
        'Le pides a Heriberto que te explique cómo saca el naranja de los zócalos. Mezcla amarillo y rojo, dice, y siempre en la misma proporción. ¿Y cómo pide un galón? Pues un galón de naranja. Nadie pide medio de amarillo y medio de rojo, aunque eso sea lo que hay adentro.',
        'Con su tableta pasa igual. La caja nombra los dos tarros por separado: cuarenta y nueve de sacubitrilo y cincuenta y uno de valsartán. La fórmula nombra la mezcla: cien. **No le dieron la mitad. Le dieron la tableta exacta.**',
        'La confusión tiene historia. En los ensayos se hablaba de cincuenta, cien y doscientos miligramos [1]. Las cajas salieron al mercado con los dos números. Desde entonces conviven las dos costumbres, a veces en el mismo hospital.',
        'Por eso, cuando entregues esta caja, no leas el número y ya. Di la equivalencia en voz alta: «Aquí dice cuarenta y nueve y cincuenta y uno. Sumados son los cien de su fórmula. Es una, no dos». Se demora menos que atender a alguien que se cayó de un andamio.',
      ],
    },
    {
      titulo: 'Los escalones que se saltó',
      parrafos: [
        'Haz la cuenta de lo que tomó. Dos tabletas por la mañana son noventa y ocho con ciento dos. Es casi idéntico a la dosis más alta que existe. Pasó a ella de un día para otro, sin que nadie le midiera la presión. Se la mides tú: noventa sobre cincuenta y seis, de pie, con mareo.',
        'La dosis alta no es un veneno. De hecho, es la meta. Lo que falló fue el camino. Se empieza con la tableta de veinticuatro o con la de cuarenta y nueve, cada doce horas, y se dobla **cada dos a cuatro semanas**, si la persona la tolera [3].',
        '¿Quién empieza por la más pequeña? Quien tiene la presión baja o el riñón comprometido, quien venía con poca dosis de un IECA o de un ARA-II, o con ninguna. También quien tiene un daño moderado del hígado [4]. Hay una razón detrás. Cuando el riñón filtra poco, el sacubitrilato se acumula: llega a ser más del doble. Con el hígado moderadamente enfermo ocurre algo parecido [2].',
        'Y hay un dato del ensayo que comparó subir rápido con subir despacio. No recibió a nadie con presión sistólica menor de cien ni con filtración menor de treinta [1]. Así que, por debajo de esos números, nadie te puede prometer cómo va a salir. Se puede intentar, pero lo decide quien formula y con controles más cercanos.',
      ],
    },
    {
      titulo: 'Preguntas de quien ya va para la puerta',
      parrafos: [
        '«¿Con comida o sin comida?». Se estudió en hombres sanos de Japón. Con comida entró menos valsartán, cerca de **cuarenta por ciento menos**. En cambio, el sacubitrilato casi no se movió [6]. Ese estudio midió sangre, no cómo le va a la gente. Lo prudente es que Heriberto escoja una forma y la mantenga. Si un día lo toma en ayunas y otro con bandeja paisa, le estará cambiando la dosis sin saberlo.',
        '«¿Y si se me olvida una?». Quisieras tener una respuesta con horas. Una revisión de más de mil quinientos medicamentos vendidos en el Reino Unido encontró que la mitad no traía ninguna instrucción para eso. Solo nueve de cada cien daban una precisa [7]. Busca la del producto que tienes en la mano. Mientras tanto hay algo seguro: **nunca dos juntas**. Heriberto acaba de mostrarte qué pasa.',
        '«¿La puedo partir?». Ninguna de las fuentes de esta clase lo estudió. Si le cuesta tragar o quiere ahorrar, eso se consulta con el prospecto y con quien formuló. Hay tres tamaños precisamente para no tener que improvisar.',
        'Falta una pregunta que tal vez no te haga nadie en Guatapé, pero sí una mujer joven con el corazón débil después de un parto. En el embarazo no se usa [8]. En la lactancia hay un dato nuevo. Se midió la leche de cinco mujeres que lo tomaban, y lo que pasaba al bebé era menos de la centésima parte de la dosis de la madre, ajustada por el peso [9]. Son cinco. Alcanza para que el equipo lo converse con ella, no para que tú lo autorices en el mostrador.',
      ],
    },
    {
      titulo: 'La mesa de noche de Heriberto',
      parrafos: [
        'Le preguntas qué más toma y saca el celular. Tiene una foto de la mesa de noche. Hay un tarro de pintura con pinceles, un santo y tres cajas. Amplías la imagen. La segunda es losartán. «Esa es para la presión», explica. «La otra es para el corazón».',
        'Otra vez el mismo problema: dos nombres para una sola cosa. El valsartán y el losartán hacen lo mismo, y esta tableta **no se combina con otro ARA-II ni con un IECA** [8]. El losartán se retira sin esperar. Si fuera enalapril, habría que dejar pasar treinta y seis horas antes de la primera toma. Esa cuenta ya la practicaste en la unidad dos.',
        'La tercera caja es atorvastatina. Aquí hay un cruce pequeño. Al tomarlas juntas, el pico de atorvastatina se duplicó, y la cantidad total subió cerca de treinta por ciento; con simvastatina no pasó nada [2]. ¿Es peligroso? En los reportes de Estados Unidos, la pareja no dio una señal de daño muscular mayor que la esperada [10]. Entonces no se quita la atorvastatina. Se le dice a la persona que avise si aparece dolor muscular fuerte o la orina oscura.',
        'Quedan los de siempre, los que suben el potasio o dañan el riñón: suplementos y sales de potasio, trimetoprim y antiinflamatorios. Se preguntan uno por uno, porque nadie los llama medicamentos.',
      ],
    },
    {
      titulo: 'Tres números y una garganta',
      parrafos: [
        'La vigilancia cabe en una hoja pequeña. Son tres números, **presión, potasio y creatinina**, en las dos semanas que siguen al inicio y a cada aumento. Cuando ya está estable, cada seis a doce meses [3].',
        'Si la presión baja y hay mareo, no se corre a quitar la tableta. Primero se busca qué otra cosa la está bajando: un losartán escondido, un vasodilatador que ya no hace falta, un diurético que quedó alto [8]. En Heriberto fueron dos cosas al tiempo, la dosis doble y el losartán.',
        'El otro asunto es la hinchazón de labios, lengua o garganta. Solemos advertirlo el primer día y olvidarlo. Pero mira el caso de un hombre de setenta y cinco años que tomaba esta combinación desde hacía más de dos. Un día empezó a costarle hablar y tragar. Tenía hinchada la campanilla, nada más [11].',
        'De ahí sale una frase para repetir en cada entrega, no solo en la primera. «Si se le hincha la boca o siente la garganta cerrada, va a urgencias, aunque lleve años tomándola».',
      ],
    },
    {
      titulo: 'El zócalo de la calle del recuerdo',
      parrafos: [
        'Llamas a la cardióloga con todo en una sola frase. Heriberto toma el doble desde hace quince días, sigue con losartán, tiene noventa de presión y se marea. Ella suspende el losartán y lo cita esa misma tarde para examen de potasio y creatinina. Mañana vuelve a una tableta cada doce horas, si la presión se recupera.',
        'También te pide un favor: que no lo dejes ir pensando que es un medicamento malo. Es una preocupación razonable. Quien se asusta en el primer mes no llega al segundo, y ahí es donde se pierde el beneficio.',
        'En la caja nueva escribes con marcador: «Una es una. 49 y 51 son los 100». Él la mira un rato. «Eso debería venir así de fábrica», dice.',
        'A las cinco semanas, con la presión en ciento catorce y el potasio en 4,6, la cardióloga le subió la dosis. Le formuló la tableta de noventa y siete con ciento tres. Terminó tomando casi lo mismo que en aquellos quince días, pero **llegó por la escalera** y no se volvió a marear. A eso se le llama titular: subir la dosis con permiso del cuerpo [3].',
        'Te trajo una foto del último zócalo. Es una fila de girasoles sobre una pared azul. En la esquina, donde los pintores firman, puso dos tarritos y un signo de suma.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Tres cajas y sus otros nombres',
      alt: 'La tableta de 24 y 26 mg se llama de 50; la de 49 y 51, de 100; la de 97 y 103, de 200.',
      columnas: ['La caja dice', 'Sacubitrilo', 'Valsartán', 'La fórmula puede decir', 'Papel'],
      filas: [
        ['24/26 mg', '24 mg', '26 mg', '50 mg', 'Inicio con precaución'],
        ['49/51 mg', '49 mg', '51 mg', '100 mg', 'Inicio usual o segundo escalón'],
        ['97/103 mg', '97 mg', '103 mg', '200 mg', 'Dosis meta'],
      ],
      nota: 'Siempre una tableta cada 12 horas. Confirma en la consulta de registros del INVIMA qué presentaciones están vigentes en Colombia.',
      fuente: 'referencias 1 y 3.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto entra a la sangre si se toma con comida',
      alt: 'Con comida entra menos valsartán y algo menos de sacubitrilo, pero casi la misma cantidad de sacubitrilato.',
      eje: 'Porcentaje de lo que entra en ayunas',
      barras: [
        { etiqueta: 'Sacubitrilato, la parte activa', valor: 92, rotulo: '92 %', tono: 'bien' },
        { etiqueta: 'Sacubitrilo', valor: 79, rotulo: '79 %', tono: 'normal' },
        { etiqueta: 'Valsartán', valor: 60, rotulo: '60 %', tono: 'alerta' },
      ],
      referencia: { valor: 100, texto: 'En ayunas' },
      nota: 'Hombres sanos, una sola dosis. No midió si eso cambia la presión o las hospitalizaciones.',
      fuente: 'estudio de Akahori, referencia 6.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Cuatro preguntas antes de entregar la caja',
      alt: 'Se pregunta por hinchazón previa o embarazo, por IECA u otro ARA-II, por la presión y el riñón, y por el nombre de la dosis.',
      preguntas: [
        { pregunta: '¿Está embarazada, o alguna vez se le hincharon los labios o la lengua?', respuestas: [
          { cuando: 'Sí', hacer: 'No entregas. Llamas a quien formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pides ver todas las cajas de la casa.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay otro medicamento de la misma familia?', respuestas: [
          { cuando: 'Un IECA, como enalapril', hacer: 'Se retira y se esperan 36 horas.', tono: 'alto', sigue: true },
          { cuando: 'Un ARA-II, como losartán', hacer: 'Se retira. No hay espera.', tono: 'alerta', sigue: true },
          { cuando: 'Ninguno', hacer: 'Sigues con la dosis.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Presión sistólica menor de 100, filtración menor de 30 o es su primer tratamiento de este tipo?', respuestas: [
          { cuando: 'Sí', hacer: 'Confirmas que quien formuló quiso la dosis de inicio menor.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'La dosis de 49/51 mg es un inicio usual.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El número de la fórmula coincide con el de la caja?', respuestas: [
          { cuando: 'No', hacer: 'Haces la suma con la persona y lo escribes en la caja.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entregas y dejas la fecha del laboratorio.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'dato',
      dato: '49 + 51 = 100',
      titulo: 'La suma que evita una dosis doble',
      texto: 'Si la fórmula dice 100 y la caja dice 49/51, es una sola tableta. Dilo y escríbelo.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La ficha en una mirada',
      alt: 'Resumen de inicio, meta, forma de tomarla, qué se retira, controles, embarazo, lactancia y señales de urgencia.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Para qué', 'Insuficiencia cardíaca con fracción de eyección reducida [8]'],
        ['Inicio', '24/26 o 49/51 mg cada 12 horas [3]'],
        ['Meta', '97/103 mg cada 12 horas, si la tolera [3]'],
        ['Con comida', 'De la misma manera todos los días'],
        ['No juntar con', 'IECA ni otro ARA-II [8]'],
        ['Se controla', 'Presión, potasio y creatinina en las 2 semanas siguientes [3]'],
        ['Para vigilar el corazón', 'NT-proBNP. El BNP puede subir por el medicamento'],
        ['Embarazo', 'No se usa [8]'],
        ['Lactancia', 'Muy poco en leche, visto en 5 mujeres. Decide el equipo [9]'],
        ['Partir, triturar, conservar', 'Según el prospecto del producto'],
        ['Urgencias', 'Hinchazón de boca o garganta, o desmayo'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'La fórmula dice «sacubitrilo con valsartán 200 mg cada 12 horas». En el estante hay cajas de 97/103 mg y de 49/51 mg. ¿Qué entregas?',
      opciones: [
        { texto: 'La de 97/103 mg, una tableta por toma.', correcta: true, retro: 'Así es: 97 más 103 son 200. Es la dosis meta. Antes de entregarla, pregunta de qué dosis viene.' },
        { texto: 'La de 97/103 mg, dos tabletas por toma.', correcta: false, retro: 'Serían 400 en total, el doble de la dosis más alta. Es el mismo error de Heriberto.' },
        { texto: 'La de 49/51 mg, una tableta por toma.', correcta: false, retro: 'Esa es la de 100. Se quedaría con la mitad de lo formulado.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer de ochenta años nunca ha tomado un IECA ni un ARA-II. Filtra 38 y su presión es de 106. Le formulan 49/51 mg cada 12 horas para empezar. ¿Qué haces?',
      opciones: [
        { texto: 'Entregas, porque esa es la dosis con la que empieza todo el mundo.', correcta: false, retro: 'Es una de las dos dosis de inicio. Para ella hay razones para preferir la menor: riñón comprometido y ningún tratamiento previo.' },
        { texto: 'Le dices que tome media tableta durante los primeros quince días.', correcta: false, retro: 'Es cambiar la dosis por tu cuenta, y partiendo una tableta que quizá no se deba partir. Existe la de 24/26 mg.' },
        { texto: 'Llamas para preguntar si prefiere que empiece con la de 24/26 mg.', correcta: true, retro: 'Correcto. Tiene dos de las condiciones que aconsejan empezar abajo [4]. La decisión es de quien formula, y tú llevas los datos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira de cerca uno de los dos tarros', texto: 'El valsartán tiene su propia página. Revisa qué otros medicamentos se cruzan con él: valen igual para la combinación.', boton: 'Ver valsartán', ruta: '/vademecum/valsartan' },
    { titulo: 'Practica la entrega completa', texto: 'Un examen con situaciones de mostrador, para ver si haces las preguntas en el orden que importa.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Subir un escalón, o esperar',
    enunciado: 'Una mujer de cincuenta y ocho años lleva tres semanas con 49/51 mg cada 12 horas. Trae una fórmula nueva de 97/103 mg. Su presión es de 118 sobre 70 y no se marea. El potasio de la semana pasada fue de 5,3 y la creatinina no cambió. En la cocina usa una sal «baja en sodio».',
    pasos: [
      { titulo: 'Lee el salto', accion: 'De 100 pasa a 200. Es doblar la dosis, que es lo usual.', porque: 'El paso es correcto y el tiempo también: van tres semanas [3].' },
      { titulo: 'Mira la presión', accion: 'Tiene 118 y no hay mareo.', porque: 'Con menos de 95 no se debería subir [3]. Aquí hay margen.' },
      { titulo: 'Mira el potasio', accion: 'Tiene 5,3. Está por encima de 5,0.', porque: 'Con más de 5,0 no se sube la dosis, aunque lo demás esté bien [3].' },
      { titulo: 'Busca la causa', accion: 'Lees la etiqueta de la sal: cloruro de potasio.', porque: 'Es una causa que se puede quitar hoy sin tocar el medicamento.' },
      { titulo: 'Llama con una propuesta', accion: 'Preguntas si sigue con 49/51 mg, sin esa sal, y repite el potasio antes de subir.', porque: 'No se niega el aumento. Se aplaza hasta que el número lo permita.' },
    ],
    conclusion: 'Se queda en 49/51 mg, sale la sal de la cocina y se repite el examen. Cuando el potasio esté en 5,0 o menos, sube.',
  },
  practica: {
    titulo: 'Tres fórmulas con letra de afán',
    objetivo: [1, 2, 3],
    enunciado: 'Llegan tres fórmulas. **Una:** «Sacubitrilo con valsartán 50, una cada 12 horas», para un hombre que ayer dejó el losartán. **Dos:** «Sacubitrilo con valsartán 49/51, dos tabletas cada 12 horas», para una mujer que ya venía con una. **Tres:** «Sacubitrilo con valsartán 24/26, una al día», para un hombre que toma enalapril y se tomó una tableta esta mañana.',
    preguntas: ['¿Qué caja corresponde a la primera?', '¿Qué te hace dudar de la segunda, y qué propones?', '¿Cuántos problemas tiene la tercera?'],
    pistas: ['Busca las dos cantidades que suman 50.', 'Suma las dos tabletas y compara con la presentación más grande.', 'En la tercera, mira la frecuencia y también el otro medicamento.'],
    solucion: [
      'La primera es la de 24/26 mg. Viene de un ARA-II, así que puede empezar sin esperar.',
      'La segunda suma 98 con 102: es la dosis meta. Puede ser intencional, para gastar una caja. Pero también puede ser un error de lectura, así que se confirma. Si quiso la meta, una sola tableta de 97/103 mg es más fácil de tomar bien.',
      'La tercera tiene dos problemas. Se toma cada 12 horas, no una vez al día. Y todavía está tomando enalapril: hay que retirarlo y esperar 36 horas.',
      'En las tres escribes en la caja cuántas tabletas son por toma.',
    ],
  },
  caso: {
    titulo: 'La señora que ya no confía',
    objetivo: [3, 4],
    contexto: 'Una mujer de sesenta y siete años toma 97/103 mg desde hace un año, con bisoprolol y espironolactona. Va muy bien. Ayer se despertó con el labio de arriba hinchado, «como si me hubiera picado una avispa». En dos horas se le bajó con un antialérgico que tenía en la casa. Hoy viene por la caja del mes.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entregas la caja y le recomiendas tener más antialérgico guardado por si se repite.', correcta: false, retro: 'Que haya cedido no la protege. El siguiente episodio puede ser en la garganta, y ahí el antialérgico casi nunca sirve.' },
      { texto: 'No entregas hoy, la remites para valoración inmediata y avisas a quien la trata.', correcta: true, retro: 'Correcto. Un angioedema puede aparecer después de años de uso [11]. Mientras la valoran no debe tomar otra dosis, y el equipo definirá con qué se reemplaza.' },
      { texto: 'Le propones volver a la dosis de 49/51 mg hasta que la vea su cardiólogo el otro mes.', correcta: false, retro: 'No es un efecto que se arregle bajando la dosis. Y esperar un mes tomando lo que pudo causarlo es el riesgo que hay que evitar.' },
      { texto: 'Le explicas que con un año de uso ya no puede ser por el medicamento.', correcta: false, retro: 'Sí puede. En el caso publicado habían pasado más de dos años [11].' },
    ],
  },
  errores: [
    { error: 'Entregar la caja de 49/51 mg sin explicar que es «la de 100».', correccion: 'La persona puede creer que le faltó la mitad y doblarla. Se hace la suma en voz alta.' },
    { error: 'Dejar el losartán «porque es el de la presión».', correccion: 'El valsartán ya viene en la tableta. No se combina con otro ARA-II [8].' },
    { error: 'Suspenderla ante la primera presión baja.', correccion: 'Primero se busca qué más la está bajando: duplicidades, vasodilatadores o exceso de diurético [8].' },
    { error: 'Advertir sobre la hinchazón solo el primer día.', correccion: 'Puede aparecer años después [11]. Se recuerda en cada entrega.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Te dictan por teléfono «la de cincuenta». ¿Qué caja buscas?', respuesta: 'La de 24/26 mg. Repites los dos números a quien dicta para confirmar.' },
    { objetivo: 2, pregunta: 'Menciona tres condiciones para empezar con la dosis más baja.', respuesta: 'Presión baja, riñón comprometido, poca o ninguna exposición previa a un IECA o un ARA-II, o daño moderado del hígado.' },
    { objetivo: 3, pregunta: '¿Qué le dices a alguien que también toma atorvastatina?', respuesta: 'Que puede seguir con las dos. Que avise si aparece dolor muscular fuerte o la orina se pone oscura.' },
    { objetivo: 4, pregunta: '¿Qué tres números se controlan y cuándo?', respuesta: 'Presión, potasio y creatinina. En las dos semanas que siguen al inicio y a cada aumento, y luego cada seis a doce meses.' },
    { objetivo: 4, pregunta: '¿Qué sabemos y qué no sobre la comida?', respuesta: 'Con comida entra menos valsartán, y casi la misma cantidad de la parte activa del sacubitrilo. No sabemos si eso cambia los resultados. Se aconseja tomarla siempre igual.' },
  ],
  resumen: [
    'La caja nombra dos cantidades y la fórmula puede nombrar la suma: 24 con 26 es 50, 49 con 51 es 100, 97 con 103 es 200.',
    'Es una tableta cada 12 horas. Se dobla cada dos a cuatro semanas, si la presión, el potasio y el riñón lo permiten.',
    'No se junta con un IECA ni con otro ARA-II. Pide ver todas las cajas.',
    'Presión, potasio y creatinina en las dos semanas siguientes a cada cambio.',
    'Una boca o una garganta hinchada es una urgencia, el primer día o después de dos años.',
  ],
  referencias: [TITRATION, AYALA, DUGGAN, SHARMA, KASHIWAGI, AKAHORI, ALBASSAM, CRACIUN, FALCONI, SUNAGA, NAZZAL],
  keywords: ['sacubitrilo valsartán', 'sacubitrilo valsartán dosis', '49/51 mg', '24/26 mg', '97/103 mg', 'sacubitrilo valsartán 100 mg', 'sacubitrilo valsartán con comida', 'sacubitrilo valsartán losartán', 'sacubitrilo valsartán lactancia', 'ARNI ficha'],
};
