/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Gembillo 2026, PUSH-AHF 2023,
 *     Nassar 2025, Wu 2024, Craciun 2026 y Rola 2021 (imagen).
 *   Solo el resumen: CLOROTIC y ADVOR.
 *
 * NO se pudo abrir la guía ESC de 2026: lo que se dice de ella lo recoge Craciun.
 *
 * Diferencias entre fuentes. Sodio urinario a las dos horas: PUSH-AHF actuó por
 * debajo de 70 mmol/L, el único corte probado en un ensayo aleatorizado; un
 * consenso propone 50; Wu recoge 50 a 70. Orina a las seis horas: 100 mL por hora
 * (Wu) o 100 a 150 (Gembillo). Dosis máxima diaria de furosemida: 400 a 600 mg
 * (Wu). No hay una definición única de resistencia.
 *
 * Cálculos propios: 40 → 80 → 160 mg son dos duplicaciones. 160 mg cada 12 horas
 * son 320 mg al día. Solución salina al 0,9 %: 9 g de sal por litro; a 42 mL por
 * hora son 1008 mL al día, unos 9 g de sal. Peso: 91,8 − 87,6 = 4,2 kg. Creatinina
 * de 1,4 a 1,6: 0,2 ÷ 1,4 = 14 %. CLOROTIC: 2,3 − 1,5 = 0,8 kg. ADVOR: 42,2 −
 * 30,5 = 11,7, es decir, 12 más de cada 100.
 */
import { ADVOR, CLOROTIC, CRACIUN, GEMBILLO, NASSAR, PUSH, ROLA, WU } from './fuentes.mjs';

export default {
  titulo: 'Resistencia diurética: evaluación con sodio urinario y bloqueo secuencial de la nefrona',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Esta clase ocurre en una sala de hospital, junto a la cama de un hombre que conoce el río Magdalena por dentro. Lleva dos días con diurético por la vena y la balanza casi no se mueve.' },
  objetivo: 'El objetivo de esta clase es que sepas comprobar si un diurético de verdad dejó de funcionar, leer un sodio en la orina y entender por qué a veces se necesita un segundo medicamento en otro punto del riñón.',
  gancho: {
    titulo: 'La balanza terca',
    texto: 'Onésimo lleva cuarenta años sacando arena del Magdalena, en Honda. Tiene sesenta y cuatro, unas manos enormes y las piernas llenas de líquido hasta el muslo. Ingresó hace dos días con furosemida por la vena, cuarenta miligramos cada doce horas. Esta mañana lo pesaron: noventa y uno con ocho. El día que llegó pesaba noventa y dos con uno. Haces la ronda con el equipo. «Es resistente», dice alguien. Onésimo levanta la cabeza de la almohada. «Resistente soy», contesta. «Pero yo creo que es esa agüita, que no hace nada». Señala el soporte del suero.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud revisa datos en una tableta alrededor de una mesa.',
      pie: 'En la ronda, la pregunta «¿cuánto orinó después de la dosis?» vale más que «¿cuánto diurético tiene?».',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/flujo-venoso-del-rinon-congestionado.webp', ancho: 750, alto: 558,
      credito: { fuente: 'Kanitkar S, Soni K, Vaishnav B. Cureus. 2024;16(8):e66003, figura 5', url: 'https://doi.org/10.7759/cureus.66003', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Ecografía del riñón con una gráfica de flujo por debajo; el flujo de la vena aparece en golpes separados y no de forma continua.',
      pie: 'La sangre que sale del riñón, medida con ecografía. Debería correr sin parar. Aquí avanza solo a ratos, porque las venas están repletas. Un riñón así filtra mal, y no por falta de agua.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/venas-congestionadas-antes-y-despues-de-sacar-liquido.webp', ancho: 767, alto: 606,
      credito: { fuente: 'Rola P, Miralles-Aguiar F, Argaiz E, et al. Ultrasound J. 2021;13:32, figura 5', url: 'https://doi.org/10.1186/s13089-021-00232-8', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos columnas de ecografías de cuatro venas: en la columna A se ven llenas y con flujo cortado; en la B, tras sacar líquido, el flujo mejora.',
      pie: 'Las mismas cuatro venas antes, en la columna A, y después de sacar dos litros y medio con una máquina, en la B. La furosemida por vena no lo había hecho orinar. Al aliviar la congestión, volvió a responder [7]. Es un caso, no una regla: la máquina no se usa de rutina.',
    },
  ],
  activacion: [
    { pregunta: 'Alguien recibe furosemida por la vena y no baja de peso. ¿Qué preguntarías antes de subir la dosis?', respuesta: 'Si la dosis se puso de verdad, cuánto orinó después, cuánta sal y cuánto líquido le están entrando, y si toma algún antiinflamatorio. Muchas «resistencias» están en esas respuestas.' },
    { pregunta: '¿Por qué medir el sodio en la orina y no solo la cantidad de orina?', respuesta: 'Porque el líquido sigue a la sal. Una orina abundante y sin sodio no descongestiona. El dato, además, está listo a las dos horas de la dosis.' },
  ],
  objetivos: [
    'Descartar las causas corregibles antes de hablar de resistencia diurética.',
    'Interpretar el sodio urinario a las dos horas y la orina a las seis horas de la dosis.',
    'Explicar por qué se bloquea un segundo punto del riñón y qué gana y qué arriesga la persona.',
    'Vigilar potasio, sodio, magnesio y creatinina mientras se combinan diuréticos.',
  ],
  conceptos: [
    { icono: 'TestTube', termino: 'Sodio urinario', definicion: 'Cantidad de sodio en una muestra de orina. Tomada dos horas después del diurético, dice si el riñón está soltando sal.' },
    { icono: 'Waves', termino: 'Frenado', definicion: 'Con el uso prolongado de un diurético de asa, los tramos siguientes del riñón crecen y recogen más sal [1].' },
    { icono: 'Layers', termino: 'Bloqueo secuencial', definicion: 'Sumar un diurético que actúa en otro tramo del riñón, para que la sal que escapa de uno no la recoja el siguiente.' },
    { icono: 'Search', termino: 'Falsa resistencia', definicion: 'El medicamento sí serviría, pero no llega, no alcanza o se está reponiendo la sal que saca.' },
  ],
  mapa: {
    centro: 'La balanza no baja',
    ramas: [
      { titulo: 'Primero, descartar', icono: 'Search', nodos: ['¿Se puso la dosis?', '¿Entra sal o suero?', '¿Hay un antiinflamatorio?'] },
      { titulo: 'Después, medir', icono: 'TestTube', nodos: ['Sodio en orina a las 2 horas', 'Orina a las 6 horas'] },
      { titulo: 'Luego, subir', icono: 'LineChart', nodos: ['Duplicar la dosis', 'Hasta dos veces'] },
      { titulo: 'Al final, sumar', icono: 'Layers', nodos: ['Tiazida o acetazolamida', 'Potasio y sodio cada día'] },
    ],
  },
  secciones: [
    {
      titulo: 'La agüita del soporte',
      parrafos: [
        'La palabra «resistente» tiene un peligro. Cuando se dice, todos dejan de buscar.',
        'Tú empiezas por lo aburrido. Miras la hoja de enfermería: las dosis de furosemida se pusieron, y a la hora. Revisas la fórmula: no hay antiinflamatorios. Entonces sigues el dedo de Onésimo hasta el soporte. De ahí cuelga una bolsa de solución salina, a cuarenta y dos mililitros por hora. Es de urgencias. Se la pusieron «para mantener la vena» y nadie la quitó.',
        'Haces la cuenta en el borde de la hoja. A ese ritmo entra **un litro al día, con nueve gramos de sal**. Le estaban sacando sal por un lado y devolviéndosela por el otro.',
        'Las causas que se pueden corregir son siempre las mismas. Una dosis corta o tardía, una pastilla que no se absorbe, mucha sal, un antiinflamatorio, poca albúmina o un riñón al que le llega poca sangre [2]. Ninguna se arregla con la palabra resistencia. La bolsa se retira esa misma mañana.',
        'Mientras la desconectan, notas un olor. Onésimo mira para otro lado. En la mesa de noche, envuelto en hoja de plátano, hay medio bocachico salado. «Me lo trajo mi mujer», admite. «Aquí la comida no sabe a nada».',
      ],
    },
    {
      titulo: 'Preguntarle a la orina',
      parrafos: [
        'Quitada la sal que sobraba, queda saber si la dosis sirve. Antes se esperaba al peso del día siguiente. Ahora se puede preguntar a las dos horas.',
        'Se pone la dosis, se espera y se toma una muestra de orina. La de Onésimo trae treinta y ocho milimoles de sodio por litro. ¿Es poco? En el ensayo que probó este método, **menos de setenta** era la señal para actuar [3]. Otros expertos prefieren esperar a que baje de cincuenta [1]. Con treinta y ocho no hay discusión: no alcanzó.',
        'El otro dato es la cantidad. A las seis horas debería ir orinando al menos cien mililitros por hora [4]. Él va en sesenta.',
        'Un umbral no es una ley. El número engaña si el riñón está lesionado por dentro, y se diluye en quien toma un iSGLT2 [1]. Por eso se lee junto a la persona: cuánto pesa, cómo respira, hasta dónde llega el edema.',
      ],
    },
    {
      titulo: 'Subir hasta donde sirve',
      parrafos: [
        'El primer paso no es otro medicamento. Es una dosis suficiente. El diurético de asa necesita pasar un umbral para funcionar, y ese umbral sube cuando el riñón está enfermo o congestionado [4]. Por debajo no hace la mitad del efecto. No hace casi nada.',
        'Esa es la parte que cuesta explicar. Repartir cuarenta miligramos en más horas no ayuda a quien necesita ochenta de una vez. **Primero se busca la dosis que responde. Después se decide cada cuánto se repite.**',
        'El equipo duplica: ochenta miligramos. A las dos horas, el sodio está en cuarenta y cuatro. Duplica otra vez: ciento sesenta. Sube a cincuenta y uno. La orina va en noventa por hora. Mejora, pero no arranca.',
        'Después de dos duplicaciones sin respuesta suficiente, insistir con lo mismo rinde poco [1]. También hay un techo: el diagrama europeo pone el máximo entre cuatrocientos y seiscientos miligramos al día [4]. Es hora de mirar río abajo.',
      ],
    },
    {
      titulo: 'Los que esperan río abajo',
      parrafos: [
        'Le preguntas a Onésimo qué pasa si él saca menos arena una mañana. «Pues la recogen los de más abajo», contesta. «Uno la deja pasar y ellos felices. Con los años hasta compraron canoa más grande».',
        'Acaba de explicar el frenado mejor que cualquier libro. En el asa trabaja una cuadrilla fuerte, que recoge entre un quinto y un cuarto de la sal filtrada. Más abajo hay otra más pequeña, en el túbulo distal, que recoge del cinco al siete por ciento [1]. Si la furosemida detiene a la primera, la arena sigue de largo. **La segunda cuadrilla la recoge.** Y como lleva meses recibiendo de más, creció.',
        'La solución es detener también a esa. La hidroclorotiazida y la metolazona trabajan ahí. La acetazolamida actúa al comienzo, antes del asa, para que llegue más sal a donde está la furosemida. A eso se le llama bloqueo secuencial.',
        'En la ronda te preguntan qué dosis. Onésimo tiene una filtración de cincuenta y cuatro. En el ensayo que probó la hidroclorotiazida, quienes tenían más de cincuenta recibieron veinticinco miligramos al día [1]. Su sodio en sangre es de 138 y el potasio de 4,2. Hay con qué empezar.',
      ],
    },
    {
      titulo: 'Más orina, no más vida',
      parrafos: [
        'Conviene saber qué se le promete. Con hidroclorotiazida, las personas bajaron **ochocientos gramos más** en tres días. No se ahogaron menos ni vivieron más. Y el riñón se resintió en cuarenta y seis de cada cien, frente a diecisiete sin ella [5].',
        'Con acetazolamida por vena, doce personas más de cada cien quedaron descongestionadas al tercer día. Las muertes y los reingresos fueron parecidos [6]. Y guiar la dosis con el sodio de la orina hizo eliminar más sal, sin cambiar los reingresos ni las muertes a los seis meses [3].',
        '¿Entonces para qué? Para salir del hospital seco, que no es poca cosa. La revisión que recoge la guía de 2026 lo pone con cuidado. El sodio urinario **se puede usar** en los primeros días. Un segundo diurético, por poco tiempo, es algo **para considerar** en quien ya venía tomando furosemida y sigue cargado [2].',
        '¿Y la máquina que filtra la sangre y saca el líquido directamente? No es el paso siguiente. Cuando se comparó con un plan escalonado de medicamentos, no hizo bajar más de peso y causó más eventos adversos [2]. Se reserva para quien ya no responde a nada.',
        'El riesgo grande es el potasio. Dos cuadrillas detenidas dejan ir mucho. Conviene tenerlo por encima de 3,5 y el sodio por encima de 135 antes de empezar, y medir a diario [1].',
      ],
    },
    {
      titulo: 'Lo que dejó el río',
      parrafos: [
        'Con la primera pastilla de hidroclorotiazida, el sodio de la orina salta a noventa y dos. Onésimo pide el pato cuatro veces antes del almuerzo. A los tres días pesa ochenta y siete con seis. Son más de cuatro kilos. Por primera vez en semanas se le ven los tobillos.',
        'La creatinina pasó de 1,4 a 1,6. Es un aumento del catorce por ciento, y mientras la persona se descongestiona es lo esperable [1]. El potasio cayó a 3,3. Lo viste esa mañana, se repuso esa mañana y la segunda pastilla esperó al resultado.',
        'Queda el trabajo menos vistoso y el más tuyo. La hidroclorotiazida se suspende antes de la salida. En la casa, sin laboratorio, esa pareja es peligrosa: así llegó a un potasio de 2,1 una mujer que tomaba las dos cosas por su cuenta [8]. En la hoja de egreso lo escribes con todas las letras.',
        'Su mujer viene a recogerlo con otra hoja de plátano. La abres. Bocachico, pero lavado, sin sal y con mucho limón. Onésimo prueba un pedazo y pone cara de velorio. «Sabe a que uno se salvó», dice. Y se lo come todo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Dos horas, seis horas, y decidir',
      alt: 'Primero se descartan causas corregibles; luego, según el sodio urinario y la orina, se continúa, se duplica la dosis o se suma otro diurético.',
      preguntas: [
        { pregunta: '¿Hay una causa que se pueda corregir?', respuestas: [
          { cuando: 'Sí: sal, suero, antiinflamatorio, dosis no puesta', hacer: 'Corrígela primero y vuelve a medir.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mide el sodio en orina dos horas después de la dosis.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El sodio urinario llega a 70 mmol/L?', respuestas: [
          { cuando: 'Sí, y orina más de 100 mL por hora', hacer: 'La dosis sirve. Se repite.', tono: 'bien' },
          { cuando: 'No', hacer: 'Duplicar la dosis y volver a medir.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Ya se duplicó dos veces y sigue bajo?', respuestas: [
          { cuando: 'No', hacer: 'Otra duplicación, sin pasar el máximo del día.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Sumar un diurético de otro tramo, con electrolitos diarios.', tono: 'alerta' },
        ] },
      ],
      nota: 'El corte de 70 es el que usó el ensayo PUSH-AHF; un consenso propone 50. Es una guía para hospital, con furosemida por vena.',
      fuente: 'referencias 1, 3 y 4.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'La sal que escapa de un tramo la recoge el siguiente',
      alt: 'Cada tramo del riñón recoge una parte de la sal y tiene su propio diurético; bloquear solo uno deja trabajando a los demás.',
      origen: 'La sangre deja agua y sal en el riñón',
      nodos: [
        { icono: 'Droplets', titulo: 'Al comienzo', efecto: 'Acetazolamida', texto: 'Hace que siga más sal hacia el asa.', tono: 'normal' },
        { icono: 'Waves', titulo: 'En el asa', efecto: 'Furosemida', texto: 'Recoge del 20 al 25 % de la sal. Es el freno más fuerte.', tono: 'bien' },
        { icono: 'Filter', titulo: 'En el túbulo distal', efecto: 'Tiazidas', texto: 'Recoge del 5 al 7 %, y más si creció por meses de furosemida.', tono: 'alerta' },
        { icono: 'Droplet', titulo: 'Al final', efecto: 'Espironolactona', texto: 'Recoge del 2 al 5 %. Además, guarda potasio.', tono: 'normal' },
      ],
      resultado: 'Se suma un segundo punto cuando el primero, con dosis suficiente, no alcanza.',
      nota: 'Los iSGLT2 también eliminan algo de sal al comienzo. Se usan por sus otros beneficios, no como rescate.',
      fuente: 'referencia 1.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué lograron tres ensayos, y qué no',
      alt: 'Los tres métodos sacaron más líquido o más sal; ninguno redujo las muertes ni los reingresos.',
      columnas: ['Se probó', 'Lo que mejoró', 'Lo que no cambió', 'El costo'],
      filas: [
        ['Hidroclorotiazida por boca', '2,3 frente a 1,5 kilos menos en 72 horas', 'Ahogo, muertes y reingresos', 'Daño renal: 46 frente a 17 de cada 100'],
        ['Acetazolamida por vena, 500 mg al día', 'Descongestión: 42 frente a 31 de cada 100', 'Muertes y reingresos', 'Los efectos adversos no aumentaron'],
        ['Guiarse por el sodio urinario', 'Sodio eliminado: 409 frente a 345 mmol en 24 horas', 'Muertes y reingresos a 6 meses', 'Exige muestras a tiempo'],
      ],
      nota: 'El daño renal en el primer ensayo fue un aumento de la creatinina o una caída de la filtración definidos por el estudio.',
      fuente: 'referencias 3, 5 y 6.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Busca la sal escondida',
      texto: 'Un litro de solución salina trae nueve gramos de sal. También hay sodio en los diluyentes, en algunos antibióticos y en las tabletas efervescentes. Súmalo antes de decir que el diurético no sirve.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer toma furosemida por boca y sube de peso desde hace una semana. Hace diez días empezó ibuprofeno por un dolor de espalda. ¿Qué propones primero?',
      opciones: [
        { texto: 'Duplicar la furosemida, porque es claro que la dosis ya se le quedó corta.', correcta: false, retro: 'Quizá no se quedó corta. El ibuprofeno retiene sal y le quita efecto a la furosemida. Si sigue tomándolo, la dosis doble también puede fallar.' },
        { texto: 'Avisar que toma ibuprofeno y pedir otra opción para el dolor.', correcta: true, retro: 'Correcto. Es una causa que se corrige. Además, ese trío con diurético y sacubitrilo o IECA lastima el riñón.' },
        { texto: 'Sumar hidroclorotiazida, para bloquear un segundo punto en el riñón.', correcta: false, retro: 'Ese es el último escalón. Antes hay que quitar lo que estorba y comprobar que la dosis sea suficiente.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Dos horas después de 80 mg de furosemida por vena, el sodio urinario es de 104 mmol/L. A las seis horas orina 180 mL por hora. ¿Qué significa?',
      opciones: [
        { texto: 'Que está perdiendo demasiada sal, y conviene suspender hoy el diurético.', correcta: false, retro: 'En alguien congestionado, perder sal es justo lo que se busca. Se vigilan presión y electrolitos.' },
        { texto: 'Que el dato no sirve si no se compara con la muestra de otro día.', correcta: false, retro: 'Se interpreta por sí solo. Pasa de 70 y la orina supera los 100 mL por hora.' },
        { texto: 'Que esa dosis funciona y se puede repetir mientras haya congestión.', correcta: true, retro: 'Así es. Ya se encontró la dosis que responde. Ahora se repite y se vigilan potasio y sodio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Ayer sumaron hidroclorotiazida a la furosemida. Hoy hay buena orina. El potasio pasó de 4,0 a 3,1 y el sodio está en 134. ¿Qué haces?',
      opciones: [
        { texto: 'Avisas ya para reponer el potasio y revisar si va la próxima dosis.', correcta: true, retro: 'Correcto. Está por debajo de 3,5 y el sodio también bajó. Es el momento en que tu llamada evita una arritmia.' },
        { texto: 'Esperas al laboratorio de mañana, porque la orina está respondiendo bien.', correcta: false, retro: 'La buena respuesta es la causa de la caída. Con otra dosis, mañana puede estar bastante peor.' },
        { texto: 'Pides suspender la furosemida y dejar solamente la hidroclorotiazida.', correcta: false, retro: 'La tiazida sola es débil en este contexto. Se corrige el potasio y se decide si la combinación continúa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Conoce a la segunda cuadrilla', texto: 'Abre la ficha de la hidroclorotiazida y anota qué electrolitos baja. Compárala con la de furosemida.', boton: 'Ver hidroclorotiazida', ruta: '/vademecum/hidroclorotiazida' },
    { titulo: 'Sube la dificultad', texto: 'Este examen trae situaciones de cardiología aguda, como las que se deciden en una ronda.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-cardiologia-aguda' },
  ],
  ejemploResuelto: {
    titulo: '¿Resistente o mal alimentada de diurético?',
    enunciado: 'Una mujer de setenta y tres años ingresa con edema y ahogo. En su casa toma furosemida de 80 mg dos veces al día, por boca. En urgencias le pusieron 40 mg por vena. A las dos horas, el sodio urinario es de 45 mmol/L. Creatinina de 1,8 mg/dL. La remiten como «resistente a la furosemida».',
    pasos: [
      { titulo: 'Compara con lo que ya tomaba', accion: 'En casa: 80 por 2, 160 mg por boca al día. Por vena, eso equivale a unos 80 mg.', porque: 'Por boca se absorbe cerca de la mitad.' },
      { titulo: 'Mide la dosis que recibió', accion: 'Recibió 40 mg. Es menos de lo que su cuerpo ya conocía.', porque: 'El diagrama europeo sugiere empezar por vena con una o dos veces la dosis diaria que tomaba por boca [4].' },
      { titulo: 'Calcula la dosis que correspondía', accion: 'Entre 160 y 320 mg al día por vena, repartidos.', porque: 'Una vez 160 son 160. Dos veces son 320.' },
      { titulo: 'Interpreta el 45', accion: 'La respuesta fue mala, y la dosis también.', porque: 'No se puede hablar de resistencia sin haber pasado el umbral [1].' },
      { titulo: 'Propón', accion: 'Duplicar la dosis hoy y repetir el sodio a las dos horas. Potasio y creatinina mañana.', porque: 'Si responde, no hacía falta un segundo diurético.' },
    ],
    conclusion: 'No era resistencia. Era una dosis menor que la de su casa. Se ve en el papel, antes que en el riñón.',
  },
  practica: {
    titulo: 'Ronda de las siete: la cama doce',
    objetivo: [1, 2, 3],
    enunciado: 'Ramiro tiene cincuenta y ocho años. Recibe furosemida de 160 mg por vena cada doce horas, después de dos duplicaciones. No hay suero, ni antiinflamatorios, y la dieta es baja en sal. Sodio urinario a las dos horas: 48 mmol/L. Orina: 70 mL por hora. Potasio de 4,4, sodio en sangre de 137, filtración de 41. Sigue con edema hasta la rodilla.',
    preguntas: ['¿Aquí sí hablarías de resistencia? ¿Por qué?', '¿Qué opción plantearías y a qué dosis?', '¿Qué dejas pedido para mañana?'],
    pistas: ['Repasa cuántas veces se duplicó y qué se descartó.', 'La dosis de hidroclorotiazida del ensayo dependía de la filtración.', 'Piensa en lo que pierde cuando se detienen dos tramos.'],
    solucion: [
      'Sí. Se corrigió lo corregible, se duplicó dos veces y el sodio no llega ni a 50. Aun así, no existe una definición única.',
      'Sumar un segundo punto. Con hidroclorotiazida, el ensayo usó 50 mg al día con filtraciones de 20 a 50 [1]. La acetazolamida por vena es otra opción. Escoge el equipo tratante.',
      'Potasio, sodio, magnesio y creatinina mañana temprano. Peso y orina de 24 horas. Presión de pie si se levanta.',
      'Y una fecha para suspender la combinación: unos días, no de por vida.',
    ],
  },
  caso: {
    titulo: 'La creatinina sube mientras baja la hinchazón',
    objetivo: [3, 4],
    contexto: 'Una mujer de setenta años lleva tres días con furosemida por vena e hidroclorotiazida. Bajó cuatro kilos, ya duerme acostada y le queda edema leve. Presión de 112 sobre 68. Orina bien. La creatinina pasó de 1,3 a 1,5 mg/dL. Potasio de 3,8 y sodio de 136. Un residente propone suspender todos los diuréticos y ponerle un litro de suero.',
    pregunta: '¿Qué opinas?',
    opciones: [
      { texto: 'De acuerdo: una creatinina en ascenso significa que ya está deshidratada.', correcta: false, retro: 'No siempre. Subió 15 %, con buena presión, buena orina y edema todavía. Esa combinación habla de descongestión, no de sequía.' },
      { texto: 'Suspender el sacubitrilo con valsartán, que es lo que más daña el riñón.', correcta: false, retro: 'No hay motivo. La subida es pequeña y ella está mejor. Quitar un medicamento que protege sería el error más caro.' },
      { texto: 'Añadir acetazolamida, para que termine de deshincharse antes de su salida.', correcta: false, retro: 'Está respondiendo. Un tercer diurético solo sumaría riesgo de electrolitos.' },
      { texto: 'Seguir con vigilancia y planear el retiro de la tiazida al llegar al peso seco.', correcta: true, retro: 'Correcto. Un aumento de 10 a 20 % mientras mejora es esperable [1]. Con más de 30 % habría que buscar otra causa. El litro de suero le devolvería nueve gramos de sal.' },
    ],
  },
  errores: [
    { error: 'Llamar resistente a quien recibió menos dosis que en su casa.', correccion: 'Compara siempre con lo que ya tomaba. Por vena se empieza con una o dos veces la dosis diaria oral [4].' },
    { error: 'Pedir el sodio urinario a cualquier hora del día.', correccion: 'Se interpreta a las dos horas de la dosis por vena. Fuera de ese momento, los cortes de 50 y 70 no aplican.' },
    { error: 'Enviar a la casa con furosemida y tiazida, sin laboratorio programado.', correccion: 'Es la combinación que más potasio y sodio bota. Si sale con ella, lleva fecha de control en días [8].' },
    { error: 'Prometer que el segundo diurético alarga la vida.', correccion: 'Saca más líquido. En los ensayos no bajaron las muertes ni los reingresos [5,6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra cuatro causas corregibles de mala respuesta a la furosemida.', respuesta: 'Dosis insuficiente o no administrada, exceso de sal o de suero, antiinflamatorios y mala absorción de la pastilla.' },
    { objetivo: 2, pregunta: '¿Qué valores indican que una dosis por vena no alcanzó?', respuesta: 'Sodio urinario menor de 70 mmol/L a las dos horas, o de 50 según otro consenso, y menos de 100 mL de orina por hora a las seis horas.' },
    { objetivo: 3, pregunta: '¿Por qué una tiazida ayuda a la furosemida?', respuesta: 'Porque frena el tramo siguiente del riñón, que recoge la sal que la furosemida deja pasar y que se agranda con los meses.' },
    { objetivo: 4, pregunta: '¿Qué se mide cada día al combinar dos diuréticos?', respuesta: 'Potasio, sodio, magnesio y creatinina, además del peso y la orina.' },
  ],
  resumen: [
    'Antes de decir resistencia: dosis puesta, sal, suero, antiinflamatorios y absorción.',
    'Sodio urinario a las dos horas: con menos de 70 hay que actuar, según el único corte probado en un ensayo [3].',
    'Se duplica la dosis hasta dos veces. Si no alcanza, se suma otro punto del riñón.',
    'Combinar saca más líquido y no ha demostrado salvar vidas [5,6].',
    'Potasio y sodio todos los días, y la combinación con fecha de retiro.',
  ],
  referencias: [GEMBILLO, CRACIUN, PUSH, WU, CLOROTIC, ADVOR, ROLA, NASSAR],
  keywords: ['resistencia diurética', 'sodio urinario', 'bloqueo secuencial de la nefrona', 'hidroclorotiazida', 'acetazolamida', 'furosemida intravenosa', 'CLOROTIC', 'ADVOR'],
};
