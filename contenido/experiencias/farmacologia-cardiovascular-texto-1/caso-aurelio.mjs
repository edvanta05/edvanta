/**
 * Fuentes abiertas el 27-dic-2026. Aurelio y las demás personas y sus datos son ficticios.
 *
 * Texto completo: Awdishu 2025 (KDIGO 2024 para farmacéuticos), Calvo 2025 (metaanálisis de la triple
 *   combinación), Kunitsu 2025 (cohorte japonesa) y el caso de potasio alto de Johnson 2020.
 * El Decreto 780 se leyó para el Curso de Hipertensión de este sitio (capítulo 10).
 * Solo resumen: ninguna.
 *
 * Lo que las fuentes NO permiten decir: Calvo encontró certeza baja; el riesgo es de asociación.
 *   Kunitsu excluyó cremas, parches y ungüentos, y no comparó la seguridad del celecoxib con no tomar nada.
 *   La mediana de 6,5 días es de un estudio anterior del mismo grupo, citado en Kunitsu.
 * Errata: Awdishu, tabla 3, invierte las unidades de la RAC. Aquí: A2, 30 a 300 mg/g; A3, más de 300.
 * Criterio de esta clase (no de una fuente): remitir el mismo día con potasio de 5,7 y creatinina que sube 43 %.
 *
 * Cálculos propios: (2,0 - 1,4) / 1,4 = 42,9 %. CKD-EPI 2021, hombre de 67 años: creatinina 1,4 -> 55
 *   (G3a). Con 2,0 daría 36, pero la fórmula no vale mientras la creatinina está cambiando.
 *   Práctica: (1,1 - 1,0) / 1,0 = 10 %.  Ejemplo: (1,3 - 1,2) / 1,2 = 8,3 %.
 */
import { awdishu, triple, kunitsu, potasio, decreto780 } from './fuentes.mjs';

export default {
  titulo: 'Caso: paciente con HTA, DM2 y ERC en el programa de RCV',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Hoy atiendes a una sola persona, de principio a fin. Tiene la presión alta, diabetes y el riñón cansado. También tiene una rodilla que le duele, y ese detalle, que nadie había anotado, lo cambia todo.' },
  objetivo: 'El objetivo de esta clase es que puedas ordenar los datos de una persona con tres enfermedades, encontrar el medicamento que está haciendo daño y comunicarlo el mismo día con claridad.',
  gancho: {
    titulo: 'El sastre que no fallaba',
    texto: 'Aurelio tiene 67 años y es sastre en Barichara. En el programa de riesgo cardiovascular lo ponen de ejemplo: reclama todo, a tiempo. Toma losartán, hidroclorotiazida y metformina. Hoy trae exámenes nuevos y una presión de 148 sobre 86. La creatinina pasó de 1,4 a 2,0 en tres meses. «Yo no he fallado ni un día», dice, y es verdad. Entonces, ¿qué cambió?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/fondo-de-ojo-danado-por-la-presion-alta.webp', ancho: 787, alto: 296,
      alt: 'Fondo de los dos ojos en tonos verdes y rojizos, con manchas claras y puntos amarillos alrededor del centro.',
      pie: 'El fondo de los dos ojos de una mujer de 48 años. Las manchas claras y los puntos amarillos son daño en los vasos de la retina. Su presión había subido hasta 167 sobre 113 con un medicamento para el cáncer. Es otro ejemplo de algo que hoy vas a practicar: preguntar qué medicamento pudo cambiar las cosas.',
      credito: { fuente: 'Zhang X, Peng L, Xie Q, et al. Front Pharmacol. 2020;11:843, figura 2', url: 'https://doi.org/10.3389/fphar.2020.00843', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-con-potasio-de-ocho.webp', ancho: 786, alto: 397,
      alt: 'Electrocardiograma con ondas muy anchas y redondeadas, parecidas a las olas del mar, en todas las líneas.',
      pie: 'El electrocardiograma de un hombre de 78 años con enfermedad renal terminal y un potasio de 8. Las ondas, que deberían ser finas, se volvieron anchas como olas. Es una emergencia, y él murió ese día. Aurelio está lejos de ese número. Por eso se actúa ahora, cuando todavía es fácil.',
      credito: { fuente: 'Johnson D, Wiener D. J Educ Teach Emerg Med. 2020;5(3):V1–3, figura 1', url: 'https://doi.org/10.21980/J8KH1D', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Aurelio cumple con todo y aun así empeoró. Escribe tu primera sospecha antes de seguir.', respuesta: 'Guárdala. Si pensaste en algo que compra sin fórmula, vas por buen camino. Si pensaste que el losartán le dañó el riñón, al final vas a volver sobre esa idea.' },
    { pregunta: '¿Cómo le preguntarías qué más toma, sin que sienta que lo están regañando?', respuesta: 'Con una pregunta sobre su vida: «¿Qué hace usted cuando le duele algo?». La gente no suele llamar «medicamento» a lo que compra por su cuenta.' },
  ],
  objetivos: [
    'Ordenar presión, creatinina, potasio y albúmina en orina para saber qué urge.',
    'Calcular cuánto subió una creatinina y decidir si exige buscar la causa.',
    'Explicar por qué un antiinflamatorio es riesgoso con losartán y un diurético.',
    'Comunicar el hallazgo el mismo día, con datos y una pregunta concreta.',
  ],
  conceptos: [
    { icono: 'Bone', termino: 'AINE', definicion: 'Antiinflamatorio no esteroideo: naproxeno, ibuprofeno, diclofenaco y otros. Muchos se consiguen sin fórmula.' },
    { icono: 'AlertTriangle', termino: 'Triple combinación', definicion: 'Un AINE sumado a un diurético y a un medicamento como losartán o enalapril. En inglés la llaman «triple whammy» [1].' },
    { icono: 'Droplets', termino: 'Lesión renal aguda', definicion: 'Caída rápida de la función del riñón, en horas o días. Si se descubre pronto y se quita la causa, puede mejorar.' },
    { icono: 'Zap', termino: 'Hiperpotasemia', definicion: 'Potasio alto en la sangre. Puede no dar síntomas y aun así alterar el ritmo del corazón [2].' },
    { icono: 'TestTube', termino: 'RAC', definicion: 'Relación entre albúmina y creatinina en la orina. Por encima de 300 miligramos por gramo, la pérdida de albúmina es grave [3].' },
  ],
  mapa: {
    centro: 'Aurelio, 67 años',
    ramas: [
      { titulo: 'Lo que tiene', icono: 'User', nodos: ['Presión alta', 'Diabetes tipo 2', 'Riñón con albúmina en la orina'] },
      { titulo: 'Lo que cambió', icono: 'TrendingUp', nodos: ['Creatinina: 1,4 a 2,0', 'Potasio: 5,7', 'Presión: 148/86'] },
      { titulo: 'Lo que faltaba', icono: 'Search', nodos: ['Naproxeno, cinco semanas', 'Comprado sin fórmula', 'Nadie lo sabía'] },
      { titulo: 'Lo que sigue', icono: 'Phone', nodos: ['Parar el naproxeno', 'Valoración hoy', 'Repetir exámenes'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero se miran las medidas',
      parrafos: [
        'Un sastre no corta apenas entra el cliente. Mide. Haz lo mismo con Aurelio, y anota cuatro cosas en este orden.',
        '**La presión**: 148 sobre 86, después de sentarlo y repetirla. Hace tres meses estaba en 128. **La creatinina**: 2,0, cuando antes era de 1,4. **El potasio**: 5,7. El laboratorio marca como máximo 5,1. **La albúmina en la orina**: 420 miligramos por gramo, un valor que ya traía.',
        'La última medida explica por qué toma losartán en dosis completa. Cuando hay diabetes y se pierde albúmina, la guía KDIGO recomienda un medicamento de ese grupo, en la **dosis más alta que la persona tolere** [3]. Está bien formulado.',
        'Las otras tres se movieron juntas y para el mismo lado. Eso es una pista. Si la presión, la creatinina y el potasio suben a la vez, busca **una sola causa** antes de inventar tres.',
        '¿Y por qué repetir la presión? Porque llegó caminando, después de una subida y con afán. Una sola cifra tomada así no sirve para culpar a nadie. Cinco minutos sentado, el brazo apoyado, sin hablar, y otra vez. Si sigue alta, ya es un dato.',
      ],
    },
    {
      titulo: 'Cuánto es mucho',
      parrafos: [
        'De 1,4 a 2,0 parece poco. Sácale la cuenta. Subió 0,6. Divide 0,6 entre 1,4 y te da **cuarenta y tres por ciento**.',
        'La guía pone la raya en treinta. Con un medicamento como losartán, un aumento pequeño al comienzo es esperable, porque baja la presión dentro del filtro. Si sube treinta por ciento o más, hay que **buscar un daño agudo**. Y la guía dice dónde mirar primero: deshidratación, diuréticos y antiinflamatorios [3].',
        'Hay un detalle que muchos pasan por alto. El reporte también trae la filtración, calculada con esa creatinina. Pero esa fórmula sirve cuando el valor está quieto. Si está subiendo, el número engaña. No ajustes nada con él. Quédate con la dirección y con la prisa.',
        'Aurelio lleva años con el mismo losartán. Una subida que aparece ahora no se explica por un medicamento viejo. **Busca lo nuevo.**',
      ],
    },
    {
      titulo: 'La pregunta de la rodilla',
      parrafos: [
        '«Don Aurelio, usted pedalea la máquina todo el día. ¿Qué hace cuando le duele la rodilla?».',
        'Se le ilumina la cara. «Ah, para eso tengo unas pasticas buenísimas». Saca del bolsillo una tira de naproxeno. Toma dos al día desde hace cinco semanas, porque tiene que entregar los trajes de un matrimonio. ¿Por qué no lo dijo? «Porque usted me preguntó por los medicamentos del programa. Esto es para la rodilla».',
        'Ahí está el hilo suelto. No mintió. Contestó exactamente lo que le preguntaron.',
        'Pregunta también por lo demás que no se cuenta: hierbas, suplementos y sales «bajas en sodio», que muchas veces traen potasio. Y por los últimos días: vómito, diarrea, poca agua. Aurelio dice que no a todo. Queda una sola cosa nueva en su vida, y está en esa tira.',
        'La guía para farmacéuticos propone hacer estas preguntas antes de recomendar un antiinflamatorio. ¿Tiene diabetes, presión alta u otra enfermedad? ¿Toma losartán, enalapril o algo parecido? ¿Un diurético? [3]. Con Aurelio, las respuestas son **sí, sí y sí**.',
      ],
    },
    {
      titulo: 'Tres manos sobre el mismo filtro',
      parrafos: [
        'Imagina el filtro del riñón como una tela con agua corriendo. Para que cuele, el agua tiene que llegar con fuerza y encontrar algo de resistencia a la salida.',
        'El diurético saca líquido, y llega menos agua. El losartán abre la salida, y baja la fuerza. Hasta ahí, el riñón se defiende: abre más la entrada con unas sustancias llamadas prostaglandinas. **El naproxeno frena esas prostaglandinas** y la entrada se cierra [4]. Cada mano sola se aguanta. Las tres juntas dejan el filtro sin fuerza.',
        '¿Qué tan frecuente es? Un análisis con más de cuatrocientas mil personas encontró que la triple combinación se asoció con cerca del **doble de riesgo** de lesión renal aguda. Los autores avisan que la certeza es baja, porque los estudios eran muy distintos [1].',
        'En Japón siguieron a casi cuarenta y dos mil personas que ya tomaban los otros dos y agregaron un antiinflamatorio. El riesgo también fue de cerca del doble. Y no encontraron una diferencia clara entre los clásicos y los del tipo del celecoxib [4]. O sea que **cambiar uno por otro no resuelve el problema**.',
        'El riesgo no espera meses. En un trabajo anterior de ese mismo grupo, la mitad de los casos por agregar un antiinflamatorio apareció en la primera semana [4]. Además, estos medicamentos pueden subir el potasio [3]. Con la presión pasa algo parecido: el cuerpo retiene agua y sal, y la cifra crece.',
      ],
    },
    {
      titulo: 'Lo que se hace hoy, y quién lo hace',
      parrafos: [
        'Separa tu parte. El naproxeno lo compró Aurelio sin fórmula. Le pides que **no tome más** y le explicas por qué con la imagen de la tela.',
        'El losartán, la hidroclorotiazida y la metformina son otra historia. Tú no los suspendes. Pero alguien tiene que decidir hoy qué pasa con ellos, porque el riñón está filtrando menos y el potasio está alto. Quien dispensa no cambia la dosis: **consulta e informa** [5].',
        'Llamas a la médica del programa. No le cuentas toda la historia. Le dices: «Aurelio, 67 años, diabetes y enfermedad renal. La creatinina pasó de 1,4 a 2,0, un 43 por ciento. Potasio 5,7. Presión 148 sobre 86. Lleva cinco semanas con naproxeno, además de losartán e hidroclorotiazida. Ya le pedí parar el naproxeno. **¿Lo puede valorar hoy?**».',
        'Son menos de sesenta palabras. Llevan los datos, la sospecha, lo que hiciste y una pregunta que se contesta con sí o no.',
        'Si no contesta, no lo dejes para mañana. Busca a quien esté de turno en el programa. Si hoy nadie lo puede ver, el lugar es urgencias, con los exámenes en la mano y la lista completa de lo que toma. Anota la hora, el nombre de quien te respondió y lo que acordaron.',
        'A él le dices qué no puede esperar: debilidad intensa, palpitaciones, desmayo, falta de aire o que casi no orine. Con cualquiera de esas, va a **urgencias**.',
      ],
    },
    {
      titulo: 'La segunda prueba del traje',
      parrafos: [
        'La médica lo ve esa tarde. Le hace un electrocardiograma, que sale normal. Suspende unos días el diurético, le ajusta los otros medicamentos y repite los exámenes a los tres días.',
        'A las tres semanas, la creatinina está en 1,5 y el potasio en 4,8. La presión bajó a 132 sobre 80. El losartán continúa. **Quitarlo para siempre habría sido un segundo daño**: la guía pide tratar primero el potasio alto y volver a este medicamento apenas se pueda [3].',
        'Queda la rodilla. Si nadie le trata el dolor, en el próximo matrimonio vuelve el naproxeno. La médica le formula otra opción y lo manda a terapia. Tú anotas en el programa, en letras grandes: «Preguntar por antiinflamatorios en cada entrega».',
        'Aurelio se prueba el saco frente a tu mostrador. «Yo pensé que el problema era de los medicamentos», dice. «Era del que no conté». Ahora vuelve a tu primera sospecha, la que escribiste al comienzo. ¿La cambiarías?',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Las medidas de Aurelio',
      alt: 'En tres meses la presión subió de 128/78 a 148/86, la creatinina de 1,4 a 2,0 y el potasio de 4,6 a 5,7; la albúmina en orina siguió parecida.',
      columnas: ['Medida', 'Hace tres meses', 'Hoy', 'Qué dice'],
      filas: [
        ['Presión', '128/78', '**148/86**', 'Perdió el control'],
        ['Creatinina', '1,4 mg/dL', '**2,0 mg/dL**', 'Subió 43 %: buscar la causa [3]'],
        ['Potasio', '4,6', '**5,7**', 'Alto: no esperar al próximo control'],
        ['RAC', '405 mg/g', '420 mg/g', 'Pérdida grave de albúmina, ya conocida [3]'],
      ],
      nota: 'Tapa la última columna y complétala en voz alta. Si puedes, ya sabes por dónde empezar.',
      fuente: 'caso ficticio; los límites de creatinina y RAC son de la guía KDIGO [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Losartán, diurético y naproxeno',
      texto: 'Antes de vender un antiinflamatorio, pregunta por los otros dos. Lo mismo vale con enalapril, valsartán, ibuprofeno o diclofenaco.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'El riesgo sube, y no se sabe con exactitud cuánto',
      alt: 'El metaanálisis calculó 2,01 veces, con un margen de 1,30 a 3,10. La cohorte japonesa, 2,08 veces, con un margen de 1,58 a 2,74.',
      eje: 'Veces que aumenta el riesgo de lesión renal aguda. El número 1 significa «igual».',
      barras: [
        { etiqueta: 'Metaanálisis, 410.130 personas', valor: 2.01, min: 1.3, max: 3.1, rotulo: '2,01', tono: 'alerta' },
        { etiqueta: 'Cohorte de Japón', valor: 2.08, min: 1.58, max: 2.74, rotulo: '2,08', tono: 'alerta' },
      ],
      nota: 'Las dos cifras no miden lo mismo: la primera es una razón de posibilidades y la segunda, de tasas. Ninguna trae un grupo asignado al azar.',
      fuente: 'Calvo et al. [1] y Kunitsu et al. [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'La creatinina subió: qué haces',
      alt: 'Con señales de alarma se envía a urgencias; si la creatinina subió 30 % o más, o el potasio está alto, se consigue valoración el mismo día.',
      preguntas: [
        { pregunta: '¿Hay debilidad intensa, palpitaciones, desmayo, falta de aire o casi no orina?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, con la lista completa de lo que toma.', tono: 'alto' },
          { cuando: 'No', hacer: 'Calcula cuánto subió la creatinina.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Subió 30 % o más, o el potasio está alto?', respuestas: [
          { cuando: 'Sí', hacer: 'Busca antiinflamatorios, diarrea o poca agua. Consigue valoración médica hoy.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta igual por antiinflamatorios.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma alguno con losartán y un diurético?', respuestas: [
          { cuando: 'Sí', hacer: 'Pide no seguir con el que compró sin fórmula. Si es formulado, llama a quien lo indicó.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Informa el resultado y confirma la fecha del próximo examen.', tono: 'bien' },
        ] },
      ],
      nota: 'La raya del 30 % es de la guía. El plazo de «hoy» es criterio de esta clase; sigue el protocolo de tu institución.',
      fuente: 'elaborado con la guía KDIGO para farmacéuticos [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'Ocho semanas en la vida de Aurelio',
      alt: 'Empieza naproxeno, a las cinco semanas se detecta el daño, se suspende y a las ocho semanas los exámenes casi vuelven a su punto anterior.',
      hitos: [
        { cuando: 'Semana 0', titulo: 'La rodilla', texto: 'Compra naproxeno. Nadie le pregunta qué más toma.', tono: 'alerta' },
        { cuando: 'Semana 5', titulo: 'Los exámenes', texto: 'Creatinina 2,0 y potasio 5,7. Se encuentra la causa y lo valoran ese día.', tono: 'alto' },
        { cuando: 'Tres días después', titulo: 'La repetición', texto: 'Los valores empiezan a bajar.', tono: 'normal' },
        { cuando: 'Semana 8', titulo: 'La segunda prueba', texto: 'Creatinina 1,5, potasio 4,8 y presión 132/80. Sigue con losartán.', tono: 'bien' },
      ],
      fuente: 'caso ficticio. No todas las personas se recuperan así.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'A Gladys le subieron el enalapril hace tres semanas. Su creatinina pasó de 1,0 a 1,1 y el potasio está normal. ¿Qué piensas?',
      opciones: [
        { texto: 'Subió diez por ciento: se espera, se informa y se sigue.', correcta: true, retro: 'Un aumento pequeño al comienzo es esperable. La raya para buscar daño agudo está en treinta por ciento.' },
        { texto: 'Subió, y por eso hay que suspender el enalapril hoy.', correcta: false, retro: 'Perdería un medicamento que la protege por un cambio que era de esperar.' },
        { texto: 'Subió tan poco que no hace falta contárselo a nadie.', correcta: false, retro: 'Se informa y se anota. El próximo valor se compara con este.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Aurelio pregunta si puede cambiar el naproxeno por celecoxib, «que es más suave». ¿Qué le dices?',
      opciones: [
        { texto: 'Sí, porque el celecoxib protege el estómago y el riñón.', correcta: false, retro: 'En la cohorte japonesa no hubo una diferencia clara en el riñón entre los dos grupos.' },
        { texto: 'No por ahora: para el riñón el riesgo es parecido.', correcta: true, retro: 'Los dos frenan las prostaglandinas que mantienen abierta la entrada del filtro. El dolor se trata con otra opción que decida medicina.' },
        { texto: 'Sí, pero en la mitad de la dosis y con mucha agua.', correcta: false, retro: 'Ni la mitad de la dosis ni el agua quitan la combinación peligrosa, y no te corresponde indicarlo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Revisa la ficha del naproxeno', texto: 'Interacciones, precauciones y lo que debes preguntar antes de entregarlo.', boton: 'Abrir la ficha', ruta: '/vademecum/naproxeno' },
    { titulo: 'Sigue con otro riñón', texto: 'Un caso de enfermedad renal con preguntas y respuestas explicadas.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'Doña Bertilda y la diarrea de tres días',
    enunciado: 'Bertilda tiene 70 años, diabetes y presión alta. Toma enalapril, hidroclorotiazida y metformina. Lleva tres días con diarrea y casi no ha comido. Pide un suero y «algo para el dolor de cuerpo». No toma antiinflamatorios. Su última creatinina, de hace un mes, era 1,2.',
    pasos: [
      { titulo: 'Busca primero la alarma', accion: 'Preguntas si orina, si se marea al pararse y si está confundida. Orina poco y se marea.', porque: 'Puede estar deshidratada, y ese es uno de los primeros motivos de daño agudo del riñón que la guía pide revisar [3].' },
      { titulo: 'Reconoce la combinación', accion: 'Ya tiene dos de las tres manos: enalapril y diurético. No le vendes ibuprofeno ni naproxeno.', porque: 'Sería completar la triple combinación en el peor momento.' },
      { titulo: 'Piensa en los medicamentos de los días de enfermedad', accion: 'Llamas a su médica y le preguntas qué hacer hoy con la metformina, el enalapril y el diurético.', porque: 'Existen guías para pausar algunos medicamentos cuando hay deshidratación, y estos tres están en la lista [3]. La pausa la indica ella.' },
      { titulo: 'Consigue que la vean', accion: 'Con mareo y poca orina, necesita valoración hoy.', porque: 'Hacen falta un examen físico, creatinina y potasio. Eso no se resuelve en el mostrador.' },
      { titulo: 'Deja escrito el regreso', accion: 'Anotas qué se pausó, quién lo indicó y cuándo se reinicia.', porque: 'Una pausa sin fecha se vuelve un abandono.' },
    ],
    conclusion: 'No hubo antiinflamatorio, porque alguien preguntó antes de vender. La creatinina salió en 1,3, solo un ocho por ciento más. A los cuatro días su médica le indicó volver a sus medicamentos.',
  },
  practica: {
    titulo: 'El maestro de obra', objetivo: [2, 3, 4],
    enunciado: 'Wilson tiene 59 años. Toma valsartán e hidroclorotiazida. Un médico de urgencias le formuló diclofenaco por diez días para la espalda. Va por el día cuatro. Su creatinina de hoy es 1,3 y la de hace dos meses era 0,9. El potasio está normal. Se siente bien. Viene por la segunda caja.',
    preguntas: ['¿Cuánto subió la creatinina?', '¿En qué se diferencia de Aurelio al momento de actuar?', '¿Qué le dices a quien formuló, en pocas frases?'],
    pistas: ['Resta y divide entre el valor viejo.', 'Mira de dónde salió el antiinflamatorio.', 'Datos, sospecha, lo que hiciste y una pregunta.'],
    solucion: [
      '**Cuarenta y cuatro por ciento.** Cuatro décimas entre nueve décimas. Pasa la raya de treinta [3].',
      '**Este sí tiene fórmula.** Detienes la entrega y llamas a quien lo indicó antes de que tome otra dosis. No decides tú solo.',
      '**La llamada.** «Wilson, 59 años, con valsartán e hidroclorotiazida. Lleva cuatro días de diclofenaco. La creatinina pasó de 0,9 a 1,3 y el potasio está normal. No le he entregado la segunda caja. ¿Lo suspendemos y lo valora hoy?».',
    ],
  },
  caso: {
    titulo: 'La tía que sabe de medicina', objetivo: [1, 3],
    contexto: 'Una semana después, la hermana de Aurelio llega sola. Leyó que el losartán «acaba con el riñón» y quiere que él lo deje. Trae el examen de los tres días: creatinina 1,7 y potasio 5,0. Ya no toma naproxeno. La médica indicó seguir con el losartán.',
    pregunta: '¿Qué le explicas?',
    opciones: [
      { texto: 'Que tiene razón, y que lo suspenda mientras se recupera del todo.', correcta: false, retro: 'La médica ya decidió continuarlo. Dejarlo le quita la protección a un riñón que pierde albúmina.' },
      { texto: 'Que el losartán no tiene ningún efecto sobre el riñón.', correcta: false, retro: 'Sí lo tiene: baja la presión dentro del filtro. Por eso protege, y por eso se vigila con exámenes.' },
      { texto: 'Que lo mejor es bajarle la dosis a la mitad y volver a mirar.', correcta: false, retro: 'Cambiar la dosis no le corresponde a ella ni a ti.' },
      { texto: 'Que va mejorando, y que el losartán lo cuida si se vigila.', correcta: true, retro: 'La creatinina baja desde que paró el naproxeno. Con albúmina en la orina, el losartán es parte del cuidado.' },
    ],
  },
  errores: [
    { error: 'Preguntar solo por «los medicamentos del programa».', correccion: 'Pregunta qué hace cuando le duele algo. Ahí aparece lo que se compra sin fórmula.' },
    { error: 'Culpar al losartán porque es el que «toca el riñón».', correccion: 'Llevaba años con él. Busca primero lo que cambió en las últimas semanas.' },
    { error: 'Cambiar naproxeno por celecoxib y quedar tranquilo.', correccion: 'En el riñón el riesgo fue parecido [4]. Hay que buscar otra forma de tratar el dolor.' },
    { error: 'Ajustar dosis con una filtración calculada mientras la creatinina sube.', correccion: 'La fórmula supone un valor estable. Se decide con medicina y con un examen repetido.' },
    { error: 'Resolver el riñón y olvidar la rodilla.', correccion: 'Sin un plan para el dolor, el antiinflamatorio vuelve.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'De las cuatro medidas de Aurelio, ¿cuáles obligaban a actuar ese mismo día?', respuesta: 'La creatinina, que subió 43 por ciento, y el potasio alto. La presión era otra pista y la RAC ya se conocía.' },
    { objetivo: 2, pregunta: 'La creatinina pasa de 1,2 a 1,5. ¿Cuánto subió y qué haces?', respuesta: 'Subió 25 por ciento. No llega a treinta, pero está cerca: preguntas por antiinflamatorios, diarrea y poca agua, informas y se programa repetirla.' },
    { objetivo: 3, pregunta: '¿Qué hace cada una de las tres manos sobre el filtro?', respuesta: 'El diurético reduce el líquido que llega, el losartán abre la salida y el antiinflamatorio cierra la entrada.' },
    { objetivo: 4, pregunta: '¿Qué cuatro cosas lleva una buena llamada?', respuesta: 'Los datos, la sospecha, lo que ya hiciste y una pregunta concreta.' },
  ],
  resumen: [
    'Si presión, creatinina y potasio suben juntos, **busca una sola causa** y empieza por lo nuevo.',
    'Una creatinina que sube **30 % o más** obliga a buscar daño agudo.',
    'Losartán, diurético y antiinflamatorio se asocian con cerca del **doble de riesgo** de lesión renal aguda.',
    'Pregunta «¿qué hace cuando le duele algo?». **Lo que se compra sin fórmula también cuenta.**',
    'Tú detectas y llamas hoy. Medicina decide qué se pausa, qué sigue y **cuándo se reinicia**.',
  ],
  referencias: [triple, potasio, awdishu, kunitsu, decreto780],
  keywords: ['caso clínico hipertensión y diabetes', 'enfermedad renal crónica', 'triple whammy', 'naproxeno y losartán', 'antiinflamatorios y riñón', 'potasio alto', 'creatinina elevada', 'programa de riesgo cardiovascular'],
};
