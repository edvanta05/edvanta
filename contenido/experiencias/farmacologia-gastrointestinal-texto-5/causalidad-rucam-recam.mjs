/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Danan 2015 (tablas 2 y 3 de RUCAM actualizado), Hayashi 2022 (tablas 1a,
 * 1b y 1c de RECAM), García-Cortés 2025, Zhao 2024, Fontana 2023, Björnsson 2026 y Ahmad 2021.
 * Solo el resumen: Ciricillo.
 *
 * Desacuerdos que la clase cuenta:
 *   Zhao (China): RECAM discrimina mejor. Ciricillo (Estados Unidos): RUCAM coincide mejor
 *   con los expertos. La AASLD escribe «< -4» para «improbable»; el original de RECAM dice
 *   «-4 o menos», y se usa el original.
 *
 * La categoría B de moxifloxacino en LiverTox y la C de metronidazol salen de Björnsson
 * 2026; LiverTox no se abrió. Tampoco se abrió la ficha del moxifloxacino: en el caso se
 * dice que la ficha consultada menciona hepatitis, y se explica qué pasaría si no.
 *
 * Cálculos propios, rehechos aparte. LSN: ALT 40, fosfatasa 120.
 *   Gumersindo, 58 años, moxifloxacino 7 días, síntomas el día 12 (5 días tras terminar).
 *     ALT 760 (19 veces), fosfatasa 180 (1,5 veces), R 12,7. A los 20 días del pico: 210.
 *     RUCAM: baja 550 de los 720 que separan el pico del límite = 76 %.
 *     RECAM: la mitad del pico es 380; 210 está por debajo.
 *     Primera hoja, día 14 (sin evolución y sin VHA ni VHE, 5 de 7 causas descartadas):
 *       RUCAM 2+0+1+0+0+2+0 = 5. RECAM 4+0+0+3-6 = 1.
 *     Día 16, virus y autoinmunidad negativos: RUCAM 7. RECAM 7.
 *     Día 34, con la caída de la ALT: RUCAM 9. RECAM 11.
 *     Si la reacción solo estuviera publicada, RUCAM terminaría en 8.
 *   Ubaldina, 60 años, terbinafina, 36 días; ALT 120 (3), fosfatasa 480 (4), R 0,75.
 *     A los 90 días 180: baja 300 de 360 = 83 %. RUCAM 2+2+1-2+1+1+0 = 5.
 *   Reinaldo, 44 años, metronidazol, día 5. ALT 480 (12), fosfatasa 120 (1), R 12.
 *     Día 30: 290, baja 190 de 440 = 43 %. Día 45: 150, 75 % y menos de 240.
 *     RUCAM 2+0+0+0+0+1+0 = 3; con VHE negativo, 4. RECAM 3+0+3+1-3 = 4; con VHE negativo, 7;
 *     con VHE positivo, 3+0+3+1-6 = 1 y se considera excluida.
 *
 * Todas las personas son ficticias, salvo las de las imágenes y la figura de Ahmad.
 */
import { AASLD, RUCAM, RECAM, GARCIA, BJORNSSON, AHMAD, ZHAO, CIRICILLO } from './fuentes.mjs';

export default {
  titulo: 'Evaluación de causalidad (RUCAM/RECAM) y manejo',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Sospechar de un medicamento toma un minuto. Demostrar que fue él es otro oficio, más parecido al de un investigador que arma un expediente. Hoy vas a llenar ese expediente punto por punto, con dos escalas, y a decidir qué se hace mientras tanto.' },
  objetivo: 'El objetivo de esta clase es que apliques RUCAM y RECAM a un caso con un solo fármaco sospechoso, expliques por qué pueden dar resultados distintos y acompañes el manejo sin volver a exponer a la persona.',
  gancho: {
    titulo: 'Tres culpables para un solo hígado',
    texto: 'En la familia de Gumersindo cada quien tiene su teoría. Él es ceramista en Ráquira, tiene 58 años y lleva tres días con náuseas y los brazos sin fuerza. La hija le echa la culpa al agua del pozo. El hermano, a unas empanadas de la feria. La vecina, al esmalte de las materas. Nadie menciona la caja vacía que hay en el nochero: siete tabletas de moxifloxacino para una neumonía, terminadas el lunes. La ALT llegó en 760. La médica del hospital te llama con una pregunta concreta: «Usted que sabe de esto, ¿qué tan probable es que haya sido el antibiótico? No me diga que puede ser. Deme un número».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata blanca revisan juntos una tableta.',
      pie: 'Una escala no reemplaza la conversación entre profesionales: obliga a que los dos miren los mismos datos.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/vias-biliares-sin-obstruccion.webp', ancho: 750, alto: 618,
      alt: 'Resonancia de las vías biliares: los conductos se ven como líneas blancas y continuas, sin un corte.',
      pie: 'Buscar otro culpable también es esto. Es la resonancia de los conductos biliares de la paciente de la terbinafina que conociste en la clase anterior. Los autores no vieron cálculos en el conducto ni obstrucción. La imagen no prueba que fuera el fármaco. Solo borra un sospechoso de la lista, y eso suma puntos.',
      credito: { fuente: 'Jilani M, Zaidi S, Cazares Parson M, et al. Cureus. 2023;15(12):e50749, figura 2', url: 'https://doi.org/10.7759/cureus.50749', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/cilindro-de-biopsia-de-higado.webp', ancho: 632, alto: 380,
      alt: 'Un cilindro delgado y alargado de tejido de hígado, obtenido con una aguja.',
      pie: 'Un hilo de tejido como este es una biopsia de hígado. Esta muestra es de una persona de 45 años con una enfermedad autoinmune de los conductos biliares, no de una lesión por fármacos. Después de la punción sangró dentro del tórax, una complicación rara. Por eso la biopsia no se pide a todo el mundo: se guarda para cuando la duda cambia el tratamiento.',
      credito: { fuente: 'Yang JR, Wu S, Li J, et al. J Med Case Rep. 2024;18:303, figura 1', url: 'https://doi.org/10.1186/s13256-024-04619-8', licencia: 'CC BY 4.0', cambios: 'Recorte del panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/colestasis-tras-ciprofloxacina.webp', ancho: 800, alto: 839,
      alt: 'Tejido de hígado al microscopio con flechas rosadas en depósitos de bilis y una flecha amarilla en una gota de grasa.',
      pie: 'Otra quinolona, otro hígado. Es la biopsia de una mujer de 32 años que tomó ciprofloxacina diez días. Las flechas rosadas señalan bilis detenida; la amarilla, una gota de grasa. Se la hicieron porque mejoraba despacio y querían aclarar la causa. A las seis semanas sus exámenes eran normales. Es un solo caso y no dice con qué frecuencia ocurre.',
      credito: { fuente: 'Ahmad W, Waqar M, Hadi MH, et al. Cureus. 2021;13(2):e13340, figura 1', url: 'https://doi.org/10.7759/cureus.13340', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Gumersindo tiene ALT 760 con límite de 40, y fosfatasa alcalina 180 con límite de 120. ¿Qué patrón es?',
      respuesta: '760 entre 40 es 19. 180 entre 120 es 1,5. 19 entre 1,5 da 12,7: hepatocelular. Hay que saberlo antes de puntuar, porque RUCAM tiene una hoja para cada patrón.',
    },
    {
      pregunta: 'Si alguien mejora después de suspender un fármaco, ¿queda demostrado que fue el fármaco?',
      respuesta: 'No. Una hepatitis viral también mejora sola. La mejoría suma, pero hay que descartar lo demás.',
    },
  ],
  objetivos: [
    'Reunir los datos que piden RUCAM y RECAM antes de puntuar.',
    'Calcular los dos puntajes en un caso con un fármaco y traducirlos a una categoría.',
    'Explicar en qué se diferencian las dos escalas y qué límites comparten.',
    'Acompañar el manejo: suspender, vigilar, aliviar, remitir y evitar una nueva exposición.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Causalidad', definicion: 'Qué tan probable es que un fármaco haya producido el daño. No existe un examen que lo confirme: se construye con tiempo, evolución y descarte [1].' },
    { icono: 'ClipboardList', termino: 'RUCAM', definicion: 'Escala con siete criterios. Suma y resta entre menos 9 y 14 puntos. Tiene una hoja para el patrón hepatocelular y otra para el colestásico y el mixto [2].' },
    { icono: 'Calculator', termino: 'RECAM', definicion: 'Versión electrónica y revisada de RUCAM. Quitó la edad, el alcohol como factor de riesgo y los fármacos acompañantes. Va de menos 6 a 20 [3].' },
    { icono: 'RefreshCw', termino: 'Reexposición', definicion: 'Volver a tomar el fármaco que causó el daño. A veces ocurre por descuido. Como regla general se evita [1].' },
    { icono: 'BookOpen', termino: 'LiverTox', definicion: 'Sitio público y gratuito que clasifica los fármacos según cuántos casos de daño hepático se han publicado [1].' },
  ],
  mapa: {
    centro: '¿Fue el fármaco?',
    ramas: [
      { titulo: 'Tiempo', icono: 'CalendarClock', nodos: ['Primera dosis', 'Última dosis', 'Primer síntoma'] },
      { titulo: 'Evolución', icono: 'LineChart', nodos: ['Pico', 'Día en que baja a la mitad'] },
      { titulo: 'Otros sospechosos', icono: 'Search', nodos: ['Virus A, B, C y E', 'Ecografía', 'Alcohol', 'Autoinmune', 'Hipotensión'] },
      { titulo: 'Antecedentes', icono: 'BookOpen', nodos: ['Ficha técnica', 'LiverTox'] },
      { titulo: 'Qué hacer', icono: 'ShieldCheck', nodos: ['Suspender', 'Vigilar', 'No reexponer', 'Reportar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres fechas valen más que un presentimiento',
      parrafos: [
        'A la médica no le respondes todavía. Le pides diez minutos y llamas a la hija. No preguntas quién cree ella que fue. Preguntas **cuándo**.',
        'La primera tableta: el martes de hace dos semanas. La última: el lunes pasado. Las primeras náuseas: el sábado. Cuentas con el dedo sobre el calendario. Entre la primera tableta y el síntoma hay doce días. Entre la última y el síntoma, cinco.',
        'Esas tres fechas son el esqueleto del expediente. Sin ellas, ninguna escala funciona. Si el síntoma hubiera empezado **antes** de la primera tableta, el fármaco quedaría libre y no habría nada que sumar [2]. Parece obvio, y es el error más común en los relatos: «se enfermó con el antibiótico» muchas veces significa «ya estaba enfermo cuando se lo dieron».',
        'Después preguntas por lo demás. ¿Otra medicina, un té, un suplemento? Nada, insiste ella; trae hasta la bolsa del mercado para que revises. ¿Licor? Una cerveza en la feria. ¿Desmayos, presión baja? No. Ahora sí tienes con qué empezar.',
      ],
    },
    {
      titulo: 'RUCAM: siete preguntas con precio',
      parrafos: [
        'RUCAM nació en 1993 y se actualizó hace unos años. Funciona como un fiscal ordenado: hace siete preguntas y a cada respuesta le pone puntos, a favor o en contra [2]. Vas llenando la hoja hepatocelular, que es la que le toca a Gumersindo.',
        '**Tiempo.** Entre 5 y 90 días desde la primera dosis: **2 puntos**. **Evolución.** Es el primer día y la ALT apenas se midió una vez. Sin información van **0**. Si en un mes cae más de la mitad, serán 2.',
        '**Riesgo.** Tiene 55 años o más: **1 punto**. El alcohol no llega al límite. **Acompañantes.** Ninguno: **0**. Un ibuprofeno en esos días le habría restado 2, porque sería otro sospechoso.',
        '**Otras causas.** Miras la carpeta. Hay hepatitis B y C, ecografía, alcohol y presión. Faltan la hepatitis A y la E. De siete causas principales, solo cinco están descartadas: **0 puntos**. **Antecedentes.** La ficha del producto menciona hepatitis: **2 puntos**. **Reexposición.** No hubo: **0**.',
        'Suma: **5**. En RUCAM, de 3 a 5 es **posible**. Ya tienes un número, y suena tibio. Pero mira dónde están los huecos: en el tiempo que no ha pasado y en dos exámenes que nadie pidió.',
      ],
    },
    {
      titulo: 'El examen que falta también puntúa',
      parrafos: [
        'Aquí muchos cuelgan con su «posible». Tú vuelves a llamar: «Doctora, voy en cinco. Me faltan la hepatitis A y la E. Si no las descartamos, puede ser un virus vestido de antibiótico». Ella se ríe y las pide.',
        'Es la parte que más protege a la persona. La hepatitis E, por ejemplo, puede parecerse mucho a una lesión por fármacos. Si la culpa se la lleva el moxifloxacino, nadie estudia el agua del pozo. La hija podría tener razón [1].',
        'Los resultados llegan dos días después: negativas las dos. También salieron negativos los otros virus y los anticuerpos de la hepatitis autoinmune. Con todo descartado, el renglón pasa de 0 a **2 puntos**. RUCAM sube a **7**: **probable** [2]. Gumersindo es el mismo del lunes. Cambió lo que sabes de él.',
        'Queda el renglón de la evolución, y ese no se apura. Veinte días después del pico, la ALT bajó de 760 a 210. Cayó más de la mitad en menos de un mes: otros **2 puntos**. Total: **9**, **altamente probable**. ¿Y si la ficha no mencionara la hepatitis, y solo hubiera casos publicados? Serían 8, y volvería a «probable». Haz siempre esa prueba: si un solo dato te cambia la categoría, dilo.',
      ],
    },
    {
      titulo: 'RECAM: la misma historia, otro contador',
      parrafos: [
        'RUCAM tiene fama de caprichosa. En un estudio, cuatro expertos le pusieron el mismo puntaje apenas al 37 % de los casos [4]. Por eso un grupo de Estados Unidos y España construyó RECAM. Es una calculadora gratuita en internet: tú pones fechas y resultados, y ella puntúa.',
        'Repites el caso con todo lo que ya sabes. Doce días desde la primera dosis: **4 puntos**. Cinco días desde la última: no resta. La ALT bajó a menos de la mitad del pico antes de 30 días: **4 puntos** [3]. El moxifloxacino es categoría B en LiverTox [5]: **3 puntos**. Van 11.',
        'El descarte de otras causas solo puede restar. Con todo negativo no quita nada: **11, altamente probable** [3]. ¿Y si la hubieras usado el primer día? Sin la caída de la ALT y con dos virus sin pedir, a 3 puntos cada uno, habría dado **1**: apenas posible. Las dos escalas arrancan en duda y terminan de acuerdo.',
        'Fíjate en la diferencia de carácter. A RUCAM le importa que Gumersindo tenga 58 años. A RECAM no, porque sus autores comprobaron que la edad y el alcohol no ayudaban a acertar [3]. En cambio, castiga más duro el examen que no se hizo.',
      ],
    },
    {
      titulo: 'Lo que se hace mientras se suma',
      parrafos: [
        'El expediente toma días. El tratamiento no espera. Lo primero ya estaba hecho: el fármaco terminado y **no repetirlo**. Cuando la persona todavía lo toma, se suspende con la sola sospecha. No se aguarda el puntaje [1].',
        'Después viene **vigilar**. Bilirrubina e INR dicen si el hígado cumple; la ALT dice si el incendio cede. Si aparecen confusión e INR alto, la persona va de inmediato a un centro que haga trasplantes. En esa situación, solo una de cada cuatro se recupera por su cuenta [1].',
        'Y **aliviar**. Gumersindo pregunta qué puede tomar para el dolor de espalda. Acetaminofén, sin pasar de 2 gramos al día [1]. Antiinflamatorios no. A quien le pica mucho el cuerpo, el médico puede formularle ácido ursodesoxicólico, aunque nadie ha demostrado bien que funcione [1]. La acetilcisteína se reserva para adultos con falla hepática aguda. Los corticoides, para casos escogidos.',
        'La mayoría mejora. Ocho de cada diez personas se recuperan por completo, casi siempre en seis meses [1]. Dilo temprano: quita miedo y ayuda a que vuelvan a los controles.',
      ],
    },
    {
      titulo: 'El número, la médica y el nochero',
      parrafos: [
        'Llamas de nuevo. «Nueve en RUCAM, once en RECAM. Altamente probable en las dos, con virus y autoinmunidad descartados. El dato más débil es el de la ficha técnica; sin él, RUCAM quedaría en probable». Hay un silencio corto. «Eso es lo que necesitaba», dice ella, y lo copia en la historia.',
        'Conviene que sepas qué tan firme es ese número. En pacientes chinos, RECAM distinguió mejor que RUCAM los casos verdaderos [7]. En pacientes de Estados Unidos ocurrió lo contrario: RUCAM coincidió más con los expertos [8]. Ninguna ganó. Y las dos se tambalean con las plantas y con varios sospechosos a la vez. De eso trata la próxima clase.',
        'Falta cerrar la puerta. A Gumersindo le escribes una tarjeta para la billetera: «Lesión hepática altamente probable por moxifloxacino. No recibir de nuevo. Consultar antes de usar otras quinolonas». La advertencia abarca a todo el grupo de antibióticos, porque se ha descrito reacción cruzada [6]. Reportas el caso a farmacovigilancia, con las tres fechas y los dos puntajes.',
        'La hija se queda mirando la tarjeta. «Entonces no fue el agua». No fue el agua, ni las empanadas, ni el esmalte. Un mes después llega una caja pequeña a la farmacia. Adentro hay una matera de barro con una raya sin esmaltar. En la nota dice: «Esta raya es donde iba la culpa».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'El calendario de Gumersindo',
      alt: 'Primera tableta el día 1, última el día 7, síntomas el día 12, ALT de 760 el día 14 y de 210 el día 34.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Primera tableta', texto: 'Moxifloxacino para una neumonía. Desde aquí se cuenta el tiempo principal.', tono: 'normal' },
        { cuando: 'Día 7', titulo: 'Última tableta', texto: 'Desde aquí se cuenta el segundo reloj.', tono: 'normal' },
        { cuando: 'Día 12', titulo: 'Náuseas y debilidad', texto: 'Aquí se detienen los dos relojes.', tono: 'alerta' },
        { cuando: 'Día 14', titulo: 'ALT de 760', texto: 'Es el pico, con R de 12,7. Se piden hepatitis A y E. RUCAM: 5.', tono: 'alto' },
        { cuando: 'Día 16', titulo: 'Virus negativos', texto: 'También los anticuerpos. RUCAM: 7.', tono: 'alerta' },
        { cuando: 'Día 34', titulo: 'ALT de 210', texto: 'Bajó más de la mitad en 20 días. RUCAM: 9.', tono: 'bien' },
      ],
      fuente: 'Caso ficticio de esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'RUCAM, hoja hepatocelular',
      alt: 'Siete criterios de RUCAM con sus puntos y los de Gumersindo, que suman 5 el primer día y 9 al final.',
      columnas: ['Criterio', 'Puntos posibles', 'Día 14', 'Día 34'],
      filas: [
        ['Tiempo desde la primera dosis', '5 a 90 días: 2. Menos de 5 o más de 90: 1', '2', '2'],
        ['Caída de la ALT de 50 % o más', 'En 8 días: 3. En 30 días: 2. Después: 0. No cae: menos 2', '0', '2'],
        ['Riesgo', '55 años o más: 1. Alcohol, más de 2 tragos al día en mujeres o 3 en hombres: 1', '1', '1'],
        ['Fármacos acompañantes', 'Ninguno: 0. Compatible: menos 1. Hepatotóxico conocido: menos 2', '0', '0'],
        ['Otras causas', 'Todas descartadas: 2. Las 7 principales: 1. De 5 a 6: 0. Menos de 5: menos 2', '0', '2'],
        ['Daño ya conocido', 'En la ficha técnica: 2. Solo publicado: 1. Desconocido: 0', '2', '2'],
        ['Reexposición accidental', 'Positiva: 3. Dudosa: 1. Negativa: menos 2. No hubo: 0', '0', '0'],
      ],
      nota: 'Hasta 0, excluida. De 1 a 2, improbable. De 3 a 5, posible. De 6 a 8, probable. Desde 9, altamente probable. La caída se mide entre el pico y el límite normal.',
      fuente: 'Danan y Teschke 2015, tabla 2 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'RECAM, los puntos principales',
      alt: 'RECAM da hasta 4 puntos por tiempo, 4 por evolución y 3 por antecedentes, y resta por exámenes que faltan. Gumersindo pasa de 1 a 11.',
      columnas: ['Dominio', 'Puntos posibles', 'Día 14', 'Día 34'],
      filas: [
        ['Desde la primera dosis', '2 a 9 días: 3. 10 a 60: 4. 61 a 90: 2. Más de 90: 0. Hasta 1 día: menos 6', '4', '4'],
        ['Desde la última dosis', 'Hasta 30 días: 0. Luego resta de 1 a 6', '0', '0'],
        ['Días hasta bajar a menos de la mitad del pico', '1 a 30: 4. 31 a 90: 3. 91 a 182: 2. 183 a 365: 1', '0', '4'],
        ['Categoría en LiverTox', 'A o B: 3. C o D: 1. E: 0', '3', '3'],
        ['Otras causas', 'Cada examen que falta: menos 3. Un virus agudo positivo: menos 6', 'Menos 6', '0'],
        ['Datos adicionales', 'Biopsia típica: 1. Reexposición positiva: 6', '0', '0'],
      ],
      nota: 'Menos 4 o menos, improbable o excluida. De menos 3 a 3, posible. De 4 a 7, probable. Desde 8, altamente probable. Es un resumen: la calculadora tiene más renglones.',
      fuente: 'Hayashi y colaboradores 2022, tablas 1a a 1c [3].',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Fosfatasa alcalina después de suspender la ciprofloxacina',
      alt: 'La fosfatasa alcalina baja de 866 a 87 en seis semanas y cruza el límite normal de 129.',
      eje: 'Unidades por litro',
      barras: [
        { etiqueta: 'Ingreso', valor: 866, rotulo: '866', tono: 'alto' },
        { etiqueta: 'Semana 1', valor: 778, rotulo: '778', tono: 'alto' },
        { etiqueta: 'Semana 2', valor: 345, rotulo: '345', tono: 'alerta' },
        { etiqueta: 'Semana 4', valor: 236, rotulo: '236', tono: 'alerta' },
        { etiqueta: 'Semana 6', valor: 87, rotulo: '87', tono: 'bien' },
      ],
      referencia: { valor: 129, texto: 'Límite normal: 129' },
      nota: 'Es una sola paciente, la misma de la imagen de esta sección. La primera semana casi no bajó: por eso se necesita paciencia antes de puntuar la evolución.',
      fuente: 'Ahmad y colaboradores 2021, tabla 1 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'No se prueba «a ver si le vuelve a pasar»',
      texto: 'La reexposición da muchos puntos porque casi confirma la causa. Pero el precio puede ser una lesión peor que la primera. Solo la decide un especialista cuando el fármaco es indispensable y no hay otro [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona empezó un antibiótico el día 10. Tenía la orina oscura desde el día 8. ¿Qué haces?',
      opciones: [
        { texto: 'Sumo 1 punto, porque pasaron menos de cinco días.', correcta: false, retro: 'Ese renglón es para síntomas que empiezan después de la primera dosis. Aquí empezaron antes.' },
        { texto: 'Descarto ese antibiótico y busco qué pasó antes del día 8.', correcta: true, retro: 'Si el daño ya estaba, el fármaco no lo inició [2]. Quizá la orina oscura fue la razón de la consulta.' },
        { texto: 'Aplico la escala y dejo que el puntaje total decida.', correcta: false, retro: 'La escala no arregla un orden imposible. Podría darte un número respetable para un fármaco inocente.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En la hoja final de Gumersindo aparece ahora un ibuprofeno, tomado del día 6 al 10. ¿Cómo cambia RUCAM?',
      opciones: [
        { texto: 'Pasa de 9 a 7, y hay que puntuar aparte el ibuprofeno.', correcta: true, retro: 'Es un hepatotóxico conocido con un tiempo compatible: resta 2. Cada producto lleva su propia hoja [2].' },
        { texto: 'Sigue en 9, porque el antibiótico ya era muy probable.', correcta: false, retro: 'Un segundo sospechoso debilita al primero. RUCAM lo castiga de forma explícita.' },
        { texto: 'Pasa de 9 a 11, porque los dos fármacos pueden dañar.', correcta: false, retro: 'Los puntos no se juntan entre fármacos. Se calcula un expediente para cada uno.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer con lesión hepática por un antibiótico amanece confundida, y su INR pasó de 1,2 a 2,1. ¿Qué es lo urgente?',
      opciones: [
        { texto: 'Completar RECAM, para saber si de verdad fue el fármaco.', correcta: false, retro: 'El puntaje puede esperar. La confusión con INR alto indica falla hepática aguda.' },
        { texto: 'Darle vitamina K y repetir los exámenes en una semana.', correcta: false, retro: 'Una semana es demasiado. En esta situación cada hora cuenta.' },
        { texto: 'Remitirla de inmediato a un centro que haga trasplantes.', correcta: true, retro: 'En la falla aguda por una lesión idiosincrásica, solo cerca de una de cada cuatro personas se recupera sin trasplante [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'La acetilcisteína, por dentro', texto: 'Revisa para qué se usa y por qué no se le da a toda persona con ALT alta.', boton: 'Ver acetilcisteína', ruta: '/vademecum/acetilcisteina' },
    { titulo: 'Prueba tu ojo para la causalidad', texto: 'Un examen de farmacovigilancia para practicar sospecha, evaluación y reporte.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Ubaldina y la hoja colestásica',
    enunciado: 'Ubaldina, de 60 años, hornea amasijos en Moniquirá. Tomó terbinafina durante 36 días y empezó con rasquiña. ALT 120, con límite de 40. Fosfatasa 480, con límite de 120. En esos mismos días tomó ibuprofeno. A los 90 días de suspender los dos, la fosfatasa está en 180. Se descartaron las siete causas principales, pero no los otros virus. Para el daño conocido, cuentas solo los casos publicados. ¿Qué puntaje RUCAM tiene la terbinafina?',
    pasos: [
      { titulo: 'Elige la hoja', accion: '3 veces entre 4 veces da **0,75**: colestásica.', porque: 'La hoja cambia los plazos. La fosfatasa baja más despacio que la ALT y tiene 180 días para hacerlo [2].' },
      { titulo: 'Tiempo y evolución', accion: '36 días: **2**. La fosfatasa bajó 300 de 360, un 83 %: **2**.', porque: 'La caída se mide desde el pico hasta el límite normal, no hasta cero.' },
      { titulo: 'Riesgo y acompañantes', accion: 'Edad: **1**. Ibuprofeno: **menos 2**.', porque: 'El ibuprofeno está entre los fármacos más implicados en América Latina [1]. Es un rival serio.' },
      { titulo: 'Descarte y antecedentes', accion: 'Las siete principales: **1**. Casos publicados: **1**.', porque: 'Faltan los otros virus, y por eso no llega a 2.' },
      { titulo: 'Suma', accion: '2, 2, 1, menos 2, 1 y 1 dan **5**: posible.', porque: 'Sin el ibuprofeno serían 7, probable.' },
    ],
    conclusion: 'Queda en «posible», y eso también es una respuesta. Haces la hoja del ibuprofeno por separado y dices cuál sale más alta. Mientras tanto, Ubaldina no toma ninguno de los dos. Y en el informe escribes qué faltó: los otros virus y la ficha técnica.',
  },
  practica: {
    titulo: 'Un punto de diferencia', objetivo: [2, 3],
    enunciado: 'Reinaldo, de 44 años, repara motos en Sahagún. Al quinto día de metronidazol tuvo náuseas y lo suspendió. ALT 480, con límite de 40; fosfatasa 120, con límite de 120. A los 30 días la ALT está en 290, y a los 45, en 150. No bebe ni toma nada más. Se descartaron seis causas principales y la hepatitis autoinmune; falta la hepatitis E. El metronidazol es categoría C en LiverTox [5]. Cuenta el daño como publicado, pero no incluido en la ficha.',
    preguntas: [
      '¿Cuánto suma en RUCAM y qué categoría es?',
      '¿Cuánto suma en RECAM y qué categoría es?',
      '¿Qué haces con la diferencia?',
    ],
    pistas: [
      'Es hepatocelular. Mira cuánto había bajado la ALT justo al día 30.',
      'RECAM mide si la ALT llegó a menos de la mitad del pico, y en cuántos días.',
      'Hay un examen que mueve las dos escalas.',
    ],
    solucion: [
      '**RUCAM.** Tiempo, 2. Evolución: al día 30 bajó 190 de 440, un 43 %; cruzó la mitad después, así que 0. Riesgo, 0. Acompañantes, 0. Seis causas descartadas, 0. Publicado, 1. Total: **3**, posible.',
      '**RECAM.** Día 5, 3 puntos. Desde la última dosis, 0. Menos de 240 a los 45 días, 3. Categoría C, 1. Falta la hepatitis E, menos 3. Total: **4**, probable.',
      '**La diferencia.** No escoges la que más te gusta. Informas las dos y pides la hepatitis E.',
      'Si sale negativa, RUCAM sube a 4 y sigue en posible; RECAM sube a 7 y sigue en probable. Si sale positiva, el culpable es el virus: RECAM resta 6 y pide considerar excluida la lesión por fármaco [3].',
      'Si te dio 5 en RUCAM, le diste 2 puntos a una caída que llegó tarde.',
    ],
  },
  caso: {
    titulo: 'La prueba definitiva', objetivo: 4,
    contexto: 'Casilda se recuperó de una lesión hepática con ictericia tres meses después de tomar nitrofurantoína. RUCAM dio 5, posible. Tiene otra infección urinaria, sensible a varios antibióticos. Su sobrino, que estudia medicina, propone darle nitrofurantoína dos días y medir la ALT: «Así salimos de la duda y completas tus puntos».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que es buena idea si se mide la ALT todos los días.', correcta: false, retro: 'Medir no impide el daño. Una segunda lesión puede ser más rápida y más grave que la primera.' },
      { texto: 'Que con un puntaje de «posible» el fármaco queda libre.', correcta: false, retro: '«Posible» no es «excluido». Con ictericia previa y otras opciones, el riesgo no se justifica.' },
      { texto: 'Que se escoge otro antibiótico y se vive con la duda.', correcta: true, retro: 'La reexposición se evita salvo que el beneficio sea muy alto y no haya alternativa [1]. Aquí hay varias. El puntaje sirve para cuidar a Casilda, no al revés.' },
      { texto: 'Que se use media dosis, porque el daño depende de la dosis.', correcta: false, retro: 'La lesión idiosincrásica casi no depende de la dosis. Media tableta no es una protección.' },
    ],
  },
  errores: [
    { error: 'Esperar el puntaje para suspender el fármaco sospechoso.', correccion: 'Se suspende con la sospecha [1]. La escala ordena la discusión después; no es un permiso.' },
    { error: 'Usar la hoja hepatocelular para todos los casos.', correccion: 'Con un índice R por debajo de 5 se usa la otra. Cambian los plazos y la enzima que se sigue [2].' },
    { error: 'Dejar en blanco lo que no se investigó.', correccion: 'En RUCAM, tener menos de cinco causas descartadas resta 2. En RECAM, cada examen esencial que falta resta 3 [2,3].' },
    { error: 'Sumar los puntos de dos fármacos en una sola hoja.', correccion: 'Cada producto tiene su expediente. Se informa el de mayor puntaje y se dice cuál fue el segundo.' },
    { error: 'Presentar «altamente probable» como una certeza.', correccion: 'Las escalas dependen de los datos y de quien las llena. Informa el puntaje, la categoría y el dato más débil.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres fechas indispensables?', respuesta: 'La primera dosis, la última dosis y el primer síntoma o examen alterado.' },
    { objetivo: 2, pregunta: 'RUCAM da 8 y RECAM da 8. ¿Qué categoría es en cada una?', respuesta: 'En RUCAM, 8 es probable. En RECAM, 8 ya es altamente probable. El mismo número no significa lo mismo.' },
    { objetivo: 3, pregunta: '¿Qué datos pide RUCAM que RECAM eliminó?', respuesta: 'Los factores de riesgo, como la edad y el alcohol, y los fármacos acompañantes.' },
    { objetivo: 3, pregunta: '¿Cuál de las dos escalas es mejor?', respuesta: 'No hay acuerdo. En China discriminó mejor RECAM; en Estados Unidos, RUCAM coincidió más con los expertos.' },
    { objetivo: 4, pregunta: '¿Cuál es el tope de acetaminofén para una persona con lesión hepática por fármacos?', respuesta: 'Dos gramos al día, repartidos en varias tomas.' },
    { objetivo: 4, pregunta: '¿Qué le entregas a la persona para evitar una reexposición?', respuesta: 'Una tarjeta con el fármaco, la reacción, la fecha y la indicación de no recibirlo de nuevo.' },
  ],
  resumen: [
    'Primero **tres fechas**: primera dosis, última dosis y primer síntoma. Si el síntoma llegó antes, el fármaco no fue [2].',
    '**RUCAM**: siete criterios; probable de 6 a 8, altamente probable desde 9. **RECAM**: probable de 4 a 7, altamente probable desde 8 [2,3].',
    'El examen que no se hizo **resta puntos** y puede esconder un virus.',
    'Se **suspende con la sospecha**, se vigilan bilirrubina e INR y se remite con confusión o INR en ascenso [1].',
    '**No se reexpone** para confirmar. Tarjeta, reporte y controles.',
  ],
  referencias: [AASLD, RUCAM, RECAM, GARCIA, BJORNSSON, AHMAD, ZHAO, CIRICILLO],
  keywords: [
    'RUCAM', 'RECAM', 'calcular RUCAM', 'causalidad DILI', 'evaluación de causalidad', 'hepatotoxicidad', 'moxifloxacino hígado', 'LiverTox',
    'manejo de la DILI', 'reexposición a fármacos', 'farmacovigilancia', 'hepatitis E y fármacos', 'acetilcisteína falla hepática', 'farmacología gastrointestinal',
  ],
};
