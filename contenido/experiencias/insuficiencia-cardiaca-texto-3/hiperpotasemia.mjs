/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Rico-Fontalvo 2023 (consenso
 *     colombiano), Khan 2024, Beavers 2025, Michos 2026, Craciun 2026, DIAMOND
 *     2022, Gori 2026 y los casos de Naz 2021 y Mehdaoui 2026 (imágenes).
 *   Solo el resumen: REALIZE-K, Juurlink 2004 y Clase (conferencia KDIGO).
 *
 * NO se abrieron las fichas técnicas de los quelantes ni la guía ESC de 2026. No
 * se afirma cuáles están disponibles en Colombia.
 *
 * Diferencias entre fuentes. Clasificación: el consenso colombiano habla de leve
 * por debajo de 5,5, moderada de 5,5 a 6,0 y grave por encima de 6,0. Conducta
 * entre 5,5 y 5,9: Michos baja la eplerenona un escalón y la suspende desde 6,0;
 * Khan propone la mitad de la dosis o un quelante; Gori revisa causas y reduce o
 * suspende. La clase usa el esquema común: ajustar entre 5,5 y 5,9, suspender por
 * un tiempo desde 6,0. Sodio del ciclosilicato: unos 400 mg por 5 g según
 * Fauchier y por 10 g según Beavers; por eso no se da la cifra.
 *
 * Cálculos propios: Juurlink, fórmulas de 34 a 149 por mil: 4,4 veces; hospitalizaciones de 2,4 a 11,0 por mil: 4,6 veces.
 * REALIZE-K: 71 − 36 = 35 más de cada 100. Espironolactona 25 a 12,5: la mitad.
 */
import { BEAVERS, CLASE, CRACIUN, DIAMOND, GORI, JUURLINK, KHAN, MEHDAOUI, MICHOS, NAZ, REALIZE, RICO } from './fuentes.mjs';

export default {
  titulo: 'Hiperpotasemia en IC: umbrales de acción, ajuste de ARM y ARNI/IECA, y quelantes de potasio',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Un potasio alto asusta, y con razón. El susto, sin embargo, suele terminar en una orden demasiado corta: «suspenda». Hoy aprenderás qué viene antes de esa palabra y, sobre todo, qué viene después.' },
  objetivo: 'El objetivo de esta clase es que sepas confirmar un potasio alto, reconocer cuándo es una urgencia, encontrar lo que lo empuja y proteger el tratamiento del corazón mientras se corrige.',
  gancho: {
    titulo: 'Cinco con siete',
    texto: 'Mireya mueve cabinas por encima de los techos de Medellín. Tiene cincuenta y ocho años y trabaja en una estación del metrocable. Llega con uniforme, veinte minutos antes de su turno, y pone un examen sobre el mostrador. Potasio: 5,7. Alguien le puso un círculo rojo y escribió al lado, con mayúsculas: «NO MÁS ESPIRONOLACTONA». «Me la quitaron para siempre», dice. «Y es la que me dejó volver a subir las escaleras de la estación». Mira la hora. «¿Eso es así? ¿Se quita y ya?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres revisan una tableta en casa; sobre la mesa hay un pastillero y una libreta.',
      pie: 'La lista de lo que alguien toma se arma mejor en la casa, con los frascos a la vista. Los jarabes y los polvos casi nunca llegan al mostrador.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/electrocardiograma-con-potasio-de-ocho-y-medio.webp', ancho: 745, alto: 387,
      credito: { fuente: 'Naz A, Kansara T, Ruiz Santillan M, et al. Cureus. 2021;13(7):e16602, figura 1', url: 'https://doi.org/10.7759/cureus.16602', licencia: 'CC BY 3.0', cambios: 'Recorte: solo el trazado.' },
      alt: 'Electrocardiograma con complejos muy anchos y ondas T altas y puntiagudas en varias derivaciones.',
      pie: 'Una mujer de cuarenta y ocho años que faltó a su diálisis. Su potasio era de 8,5. Los latidos se ven anchos y las ondas que los siguen, altas y en punta [5].',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/electrocardiograma-tras-corregir-el-potasio.webp', ancho: 745, alto: 382,
      credito: { fuente: 'Naz A, Kansara T, Ruiz Santillan M, et al. Cureus. 2021;13(7):e16602, figura 3', url: 'https://doi.org/10.7759/cureus.16602', licencia: 'CC BY 3.0', cambios: 'Recorte: solo el trazado.' },
      alt: 'Electrocardiograma de la misma persona, con complejos angostos y ondas T de tamaño normal.',
      pie: 'La misma mujer después de la diálisis. El trazado volvió a la normalidad. Lo que el potasio había cambiado era eléctrico, y tuvo regreso.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/cristal-de-resina-en-el-colon.webp', ancho: 798, alto: 898,
      credito: { fuente: 'Mehdaoui C, Daoudi C, Haloui A, et al. Cureus. 2026;18(10):e118023, figura 3', url: 'https://doi.org/10.7759/cureus.118023', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
      alt: 'Tejido del colon al microscopio con un cristal incrustado, señalado por una flecha roja.',
      pie: 'La flecha señala un cristal de resina dentro del colon. Es de un hombre de setenta y dos años que tomó poliestireno sódico durante ocho meses y sangró [12]. Es raro, y es la razón para no dejarlo formulado sin fecha.',
    },
  ],
  activacion: [
    { pregunta: '¿Un potasio alto puede ser falso?', respuesta: 'Sí. Si se aprieta mucho el puño, el torniquete dura demasiado o la muestra se demora, las células sueltan potasio dentro del tubo. Por eso se repite antes de tomar decisiones largas, salvo que haya signos de peligro.' },
    { pregunta: '¿Qué se pierde al quitar la espironolactona para siempre?', respuesta: 'Una de las cuatro familias que alargan la vida en la insuficiencia cardíaca con fracción de eyección reducida. El riesgo del potasio se puede manejar. El beneficio perdido no se repone con otra cosa.' },
  ],
  objetivos: [
    'Confirmar un potasio alto y reconocer cuándo obliga a ir a urgencias.',
    'Buscar los medicamentos y productos que suben el potasio.',
    'Relacionar cada rango de potasio con una conducta sobre el tratamiento del corazón.',
    'Comparar los quelantes de potasio y saber qué han demostrado.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Hiperpotasemia', definicion: 'Potasio en sangre por encima de lo normal. Desde 5,0 se confirma con otra muestra [1].' },
    { icono: 'TestTube', termino: 'Falsa hiperpotasemia', definicion: 'El potasio subió dentro del tubo, no en la persona. Pasa por la forma de tomar o de guardar la muestra.' },
    { icono: 'Filter', termino: 'Quelante de potasio', definicion: 'Polvo que se toma por boca, atrapa potasio en el intestino y lo saca con las heces.' },
    { icono: 'RefreshCw', termino: 'Reintroducción', definicion: 'Volver a dar el medicamento, casi siempre en dosis menor, cuando el potasio ya bajó.' },
  ],
  mapa: {
    centro: 'Potasio alto en insuficiencia cardíaca',
    ramas: [
      { titulo: 'Confirmar', icono: 'TestTube', nodos: ['¿Muestra bien tomada?', 'Electrocardiograma si es 6 o más'] },
      { titulo: 'Quitar lo que empuja', icono: 'Search', nodos: ['Suplementos y sal de potasio', 'Antiinflamatorios y trimetoprim', 'Deshidratación'] },
      { titulo: 'Ajustar', icono: 'Settings', nodos: ['5,5 a 5,9: bajar', '6,0 o más: parar por ahora'] },
      { titulo: 'Regresar', icono: 'RefreshCw', nodos: ['Menos de 5,5: reintentar', 'Con quelante, si hace falta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que se hace cuando sopla el viento',
      parrafos: [
        'Le pides a Mireya que te cuente qué pasa en la línea cuando hay viento. Se endereza. Es su tema. «Primero suena la alerta», dice. «Entonces bajo la velocidad. Si sigue subiendo y llega al tope, paro. Y cuando afloja, vuelvo a arrancar. La gente tiene que llegar a la casa».',
        '¿Y alguna vez dejaron una línea parada para siempre por un ventarrón? Se ríe. «Nos sacan en el noticiero».',
        'Con el potasio se trabaja igual. **Hay una alerta, hay un tope y hay un regreso.** Lo que le pasó a Mireya es que alguien vio la alerta y desmontó el cable.',
        '¿Por qué le pasa a ella? El riñón bota nueve de cada diez partes del potasio que comemos [2]. La aldosterona es la que da la orden. La espironolactona calla esa orden, y el sacubitrilo con valsartán la debilita. Si además el riñón va lento, el potasio se queda. Y el corazón, que late con electricidad, lo resiente: un potasio muy alto puede desordenar los latidos o detenerlos. Por eso el número importa, aunque la persona se sienta como una flor.',
        'El susto tiene historia. Hace veinte años un ensayo mostró que la espironolactona salvaba vidas, y en una provincia de Canadá se empezó a formular cuatro veces más en personas mayores. Las hospitalizaciones por potasio alto pasaron de dos a once por cada mil personas [3]. La lección no fue dejar de usarla. Fue que **sin laboratorio no se usa**.',
      ],
    },
    {
      titulo: '¿Está en la sangre o en el tubo?',
      parrafos: [
        'Le preguntas por el día del examen. Fue difícil, cuenta. Le amarraron el brazo un buen rato, le pidieron abrir y cerrar el puño, y al final la chuzaron en la mano. Todo eso puede subir el potasio dentro del tubo. El consenso colombiano pide **confirmar con una segunda muestra** cualquier valor desde 5,0 [1].',
        'Confirmar no quiere decir esperar sentados. Mira a la persona. Debilidad en las piernas, palpitaciones o un desmayo mandan a urgencias, con el número que sea. También un potasio de 6,0 o más, porque necesita un electrocardiograma ese día [4].',
        'Y no te confíes si el trazado sale limpio. Incluso con potasio por encima de 6,5, apenas la mitad o poco más tiene cambios que se vean [5]. Un electrocardiograma normal no convierte un 6,8 en una cifra tranquila. El trazado sirve para confirmar el peligro, no para descartarlo.',
        'Mireya está fuerte, camina bien, no tiene palpitaciones y su pulso es de sesenta y seis. Llamas al laboratorio y le toman otra muestra esa misma mañana, sin apretar el puño. Sale 5,6. No era el tubo. Es de verdad, y todavía hay tiempo para pensar.',
      ],
    },
    {
      titulo: 'El jarabe con sabor a naranja',
      parrafos: [
        'Antes de tocar lo que la protege, buscas lo que la empuja. La lista de siempre: suplementos de potasio, antiinflamatorios, trimetoprim, sal para hipertensos [1,6]. Vas preguntando. No, no, no, no.',
        'Cambias la pregunta. «¿Y para los calambres?». Se le ilumina la cara. «Ah, el jarabe. Ese es una delicia. Sabe a naranja». Hace un año tomaba el doble de furosemida, le daban calambres y le formularon gluconato de potasio. Después le bajaron la furosemida. **El jarabe siguió.** Lo compra ella misma y se toma una cucharada cuando sale cansada del turno.',
        'Nadie se lo suspendió porque nadie supo que seguía. Es una historia muy común: se corrige el problema y se queda el remedio.',
        '¿Y la comida? No la mandes a pelear con el banano. Los expertos reconocen que hay poca prueba de que cambiar la dieta normalice el potasio. Las frutas y verduras traen beneficios propios [7]. Lo primero que se revisa son los productos procesados y las sales sustitutas [2].',
      ],
    },
    {
      titulo: 'Bajar la velocidad, parar, volver a arrancar',
      parrafos: [
        'Con el jarabe fuera, ¿qué se hace con la espironolactona? Depende del rango.',
        'Hasta 5,5 se mantiene y se vigila [4]. Entre **5,5 y 5,9 se baja la velocidad**: media dosis, y otro control en cinco a siete días [4,8]. Desde **6,0 se para**, se busca atención ese día y se deja escrito cuándo se vuelve a mirar. Por debajo de 5,5 se puede volver a empezar [8].',
        'Fíjate en a quién se le baja primero. Al antagonista de la aldosterona, no a todos. El sacubitrilo con valsartán y el IECA también suben el potasio, y se ajustan si lo anterior no alcanza. El iSGLT2 y el betabloqueador siguen [9].',
        'Quitarlos todos de un golpe se siente seguro. No lo es. Puede subir el riesgo de que el corazón empeore [9]. Es apagar las cinco líneas porque sopló en una.',
        'Mireya llama a su médico contigo al lado. Él deja la espironolactona en 12,5, la mitad de lo que tomaba. Y tacha la palabra «siempre» en la historia.',
      ],
    },
    {
      titulo: 'Un polvo que atrapa',
      parrafos: [
        'A la semana, el potasio está en 5,1. Al mes, el médico intenta volver a los veinticinco miligramos, y sube otra vez a 5,6. Ya no hay jarabe al cual culpar. Aquí entra otra herramienta: un quelante, que saca el potasio por el intestino.',
        'El viejo es el **poliestireno**. Es barato y conocido, pero nunca se probó bien a largo plazo, y en raros casos lesiona el colon [4]. Sirve para salir del paso, no para vivir con él.',
        'Los nuevos son el **patirómero** y el **ciclosilicato de circonio y sodio**. En un ensayo, con ciclosilicato, setenta y una de cada cien personas pudieron tomar espironolactona en buena dosis y con el potasio normal. Con placebo lo lograron treinta y seis [10]. Con patirómero hubo menos episodios de potasio alto y menos recortes de dosis [11].',
        'Ahora la parte honesta. Mantienen el tratamiento, y **no se ha demostrado que por eso la gente viva más**. En aquel ensayo, además, once personas del grupo con ciclosilicato empeoraron del corazón o murieron por él, contra tres del otro [10]. Son pocos casos y puede ser azar. Pero ese polvo trae sodio, así que se vigilan el peso y los tobillos.',
      ],
    },
    {
      titulo: 'La línea en servicio',
      parrafos: [
        'El médico le formula un quelante de los nuevos, después de confirmar contigo que se puede conseguir. Le explicas tres cosas. Se toma separado de otros medicamentos, según la ficha. Puede estreñir o soltar el estómago. Y si amanece con los zapatos apretados, llama ese día.',
        'Le das también la regla de los días malos. Con vómito, diarrea o fiebre, no espera al control: avisa, porque la deshidratación dispara el potasio y quizá haya que parar unos días [9]. «Alerta naranja», dice ella. Lo anota así.',
        'A las seis semanas trae otro papel. Potasio de 4,8, con la espironolactona completa. Sube las escaleras de la estación sin parar en el descanso. Se despide rápido, porque entra a las dos.',
        'Ya en la puerta, se devuelve con cara de culpa. «Una cosa. ¿De verdad no puedo tomarme ni una cucharadita?». Niegas con la cabeza. Suspira. «Voy a tener que comprarme una naranja», dice. Le aclaras que una naranja sí puede.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'De la alerta al regreso',
      alt: 'Con potasio hasta 5,5 se vigila; de 5,5 a 5,9 se baja a la mitad el antagonista de la aldosterona; desde 6,0 se suspende por un tiempo y se atiende ese día.',
      columnas: ['Potasio confirmado', 'Antagonista de la aldosterona', 'Además', 'Nuevo control'],
      filas: [
        ['5,1 a 5,4', 'Se mantiene; no se empieza ni se sube', 'Quitar lo que empuja', 'En 1 a 2 semanas'],
        ['5,5 a 5,9', 'La mitad de la dosis', 'Quitar lo que empuja; pensar en un quelante', 'En 5 a 7 días'],
        ['6,0 o más', 'Se suspende por ahora', 'Electrocardiograma y atención ese día', 'Lo define urgencias'],
        ['Cualquiera, con cambios en el electro o síntomas', 'Se suspende por ahora', 'Urgencia inmediata', 'Lo define urgencias'],
        ['Baja de 5,5', 'Se reintenta, con dosis menor', 'Fecha escrita', 'A la semana'],
      ],
      nota: 'Las fuentes no son idénticas. Una baja la dosis entre 5,5 y 5,9; otra acepta mantenerla con un quelante. El control de la primera fila es una propuesta prudente de esta clase.',
      fuente: 'referencias 4, 6 y 8.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Tres quelantes, tres historias',
      alt: 'El poliestireno tiene poca evidencia y riesgo para el colon; el patirómero baja el magnesio; el ciclosilicato actúa en una hora y trae sodio.',
      columnas: ['Pregunta', 'Poliestireno sódico', 'Patirómero', 'Ciclosilicato de circonio y sodio'],
      filas: [
        ['Dosis en los estudios', 'Sin ensayos largos adecuados', '8,4 g una vez al día; se ajusta', '10 g tres veces al día por 48 horas; luego 5 a 15 g al día'],
        ['Qué mostró', 'Baja el potasio a corto plazo', '76 de cada 100 con potasio normal a las 4 semanas', '98 de cada 100 con potasio normal a las 48 horas'],
        ['Qué vigilar', 'Dolor o sangrado del colon; sodio', 'Magnesio bajo, estreñimiento o diarrea', 'Edema, sobre todo con 15 g'],
        ['Para qué sirve', 'Salir del paso', 'Sostener el tratamiento', 'Sostener el tratamiento'],
      ],
      nota: 'Los porcentajes vienen de ensayos distintos y no se comparan entre sí. Confirma registro, presentación y separación con otros medicamentos antes de proponer uno. Ninguno reemplaza el tratamiento de urgencia.',
      fuente: 'referencia 4.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'Un potasio alto llega al mostrador',
      alt: 'Primero se miran los síntomas y el valor; solo si no hay peligro se confirma la muestra y se busca la causa.',
      preguntas: [
        { pregunta: '¿Hay debilidad, palpitaciones o desmayo?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira el valor.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Es de 6,0 o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Atención hoy, con electrocardiograma. Lleva la lista de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta cómo tomaron la muestra.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿La segunda muestra sigue en 5,0 o más?', respuestas: [
          { cuando: 'No', hacer: 'Era del tubo. Se sigue igual y se anota.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Busca qué lo empuja y llama a quien formula.', tono: 'alerta' },
        ] },
      ],
      fuente: 'referencias 1 y 4.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Un quelante para no soltar la espironolactona',
      alt: 'Con ciclosilicato, 71 de cada 100 lograron buena dosis con potasio normal, frente a 36 con placebo; los eventos del corazón fueron 11 y 3.',
      eje: 'Personas por cada 100',
      barras: [
        { etiqueta: 'Buena dosis y potasio normal, con quelante', valor: 71, rotulo: '71', tono: 'bien' },
        { etiqueta: 'Buena dosis y potasio normal, con placebo', valor: 36, rotulo: '36', tono: 'normal' },
        { etiqueta: 'Empeoró del corazón o murió, con quelante', valor: 11, rotulo: '11', tono: 'alerta' },
        { etiqueta: 'Empeoró del corazón o murió, con placebo', valor: 3, rotulo: '3', tono: 'normal' },
      ],
      nota: 'Fueron 203 personas. El ensayo no tenía tamaño para comparar los eventos del corazón: esa diferencia es una señal para vigilar, no una conclusión.',
      fuente: 'ensayo REALIZE-K, referencia 10.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Pregunta por el remedio que quedó',
      texto: 'Cuando a alguien le bajan la furosemida, revisa si tomaba potasio. El suplemento que ayer hacía falta hoy puede ser el problema.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre con insuficiencia cardíaca trae un potasio de 6,4. Dice que le apretaron mucho el brazo. Se siente bien. ¿Qué haces?',
      opciones: [
        { texto: 'Le pides repetir la muestra esta semana, porque pudo ser del torniquete.', correcta: false, retro: 'Pudo ser. Pero si es cierto, una semana es demasiado. Con 6,4 se confirma hoy, donde haya electrocardiograma.' },
        { texto: 'Lo envías hoy a urgencias para repetir la muestra y hacer un electro.', correcta: true, retro: 'Correcto. Desde 6,0 se atiende el mismo día, aunque no haya síntomas [4]. Allá se confirma si era real.' },
        { texto: 'Le vendes un quelante, para que el potasio empiece a bajar cuanto antes.', correcta: false, retro: 'Ningún quelante por boca reemplaza la atención de urgencia. Y nadie ha confirmado ni la cifra ni el riesgo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Potasio de 5,7, confirmado, sin síntomas y con electrocardiograma normal. Toma las cuatro familias. Ya se retiró un antiinflamatorio. ¿Qué ajuste esperas que ordene su médico?',
      opciones: [
        { texto: 'Suspender las cuatro familias hasta que el potasio baje de cinco.', correcta: false, retro: 'Deja el corazón sin protección por un problema que casi siempre se maneja. Dos de las cuatro ni siquiera suben el potasio de forma importante.' },
        { texto: 'Cambiar el iSGLT2 por otro diurético, para que elimine más potasio.', correcta: false, retro: 'El iSGLT2 no es el que lo sube. Puede continuar con potasio alto [9].' },
        { texto: 'Bajar a la mitad la espironolactona y repetir el examen en una semana.', correcta: true, retro: 'Así es. Se ajusta uno, el que más empuja, y se repite en cinco a siete días [4]. Si no basta, sigue el quelante o el ajuste de otro.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer empezó ciclosilicato hace diez días. El potasio va en 4,9. Hoy cuenta que subió dos kilos y se le marcan las medias. ¿Qué piensas?',
      opciones: [
        { texto: 'Puede estar reteniendo líquido por el sodio del polvo; hay que avisar hoy.', correcta: true, retro: 'Correcto. El edema fue más frecuente con las dosis altas [4]. No se suspende por su cuenta: su médico revisa dosis, peso y diurético.' },
        { texto: 'Es el efecto normal del quelante, y desaparece cuando termine la caja.', correcta: false, retro: 'No hay que esperar a que pase. Dos kilos en alguien con insuficiencia cardíaca son una alarma.' },
        { texto: 'El potasio está bajando demasiado, y eso es lo que le hincha los pies.', correcta: false, retro: 'Un 4,9 no está bajo. El peso y las medias marcadas hablan de líquido, no de potasio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira qué más sube el potasio', texto: 'En la ficha de la espironolactona, revisa las interacciones y haz tu propia lista de preguntas para el mostrador.', boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona' },
    { titulo: 'Cuando el riñón también opina', texto: 'Practica con casos de enfermedad renal crónica, donde el potasio alto es visita frecuente.', boton: 'Resolver casos', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'Tres exámenes en una mañana',
    enunciado: 'Revisas los laboratorios de tres personas con insuficiencia cardíaca. Todas toman espironolactona de 25 mg y sacubitrilo con valsartán. Elsy tiene 5,2. Hugo tiene 5,8 y toma naproxeno hace una semana. Berta tiene 6,3 y ayer se sintió débil de las piernas. ¿A quién llamas primero y qué dices en cada caso?',
    pasos: [
      { titulo: 'Ordena por peligro', accion: 'Berta, Hugo, Elsy.', porque: 'Pasa de 6,0 y tiene un síntoma. No se confirma por teléfono.' },
      { titulo: 'Berta', accion: 'A urgencias ya, con la lista de medicamentos. No toma la espironolactona de hoy mientras la valoran.', porque: 'Desde 6,0 se suspende por un tiempo y se hace un electrocardiograma [4,8].' },
      { titulo: 'Hugo', accion: 'Suspender el naproxeno hoy. Llamar a su médico: repetir la muestra y bajar la espironolactona a 12,5 mg.', porque: 'Está entre 5,5 y 5,9, con una causa clara. Se quita la causa y se baja la velocidad.' },
      { titulo: 'Elsy', accion: 'Repetir en una o dos semanas y preguntar por suplementos, sal y jarabes. La dosis sigue igual.', porque: 'Hasta 5,5 se mantiene y se vigila [4].' },
      { titulo: 'Escribe el regreso', accion: 'En las tres notas va una fecha: cuándo se mide y cuándo se reintenta la dosis.', porque: 'Sin fecha, la suspensión de Berta se vuelve definitiva por olvido.' },
    ],
    conclusion: 'El mismo medicamento, tres conductas. La cifra y los síntomas deciden la prisa. La causa decide qué se quita.',
  },
  practica: {
    titulo: 'Las bolsas de doña Alba',
    objetivo: [2, 3],
    enunciado: 'Alba tiene sesenta y nueve años y una filtración de 44. Toma enalapril de 10 mg cada doce horas, carvedilol, eplerenona de 50 mg y empagliflozina. Su potasio, confirmado, es de 5,6. No tiene síntomas. Vacía dos bolsas en el mostrador: un sobre de «sal light», un antiinflamatorio en gel, un multivitamínico, tabletas de cloruro de potasio vencidas hace dos meses y trimetoprim con sulfametoxazol, que empezó el lunes.',
    preguntas: ['¿Qué productos pueden estar subiendo el potasio?', '¿Qué ajuste propones y cuándo se repite el examen?', '¿Qué va escrito para que no pierda la eplerenona?'],
    pistas: ['Lee la etiqueta de la sal.', 'Está entre 5,5 y 5,9. ¿Qué escalón sigue debajo de 50 mg?', 'Piensa en la palabra «siempre».'],
    solucion: [
      'La sal light, si trae cloruro de potasio. Las tabletas de potasio, vencidas o no. Y el trimetoprim. El gel aporta poco, pero se pregunta cuánto usa y dónde.',
      'Suspender la sal y las tabletas. Llamar hoy a quien formuló el antibiótico, para buscar otro.',
      'Proponer eplerenona de 25 mg, que es el escalón de abajo, y repetir el potasio en cinco a siete días [4,8].',
      '«Ajuste temporal por potasio de 5,6, con antibiótico y sal de potasio. Reintentar 50 mg si baja de 5,5 y sin esos productos». Y la fecha.',
      'Si vomita, se siente débil o tiene palpitaciones, a urgencias.',
    ],
  },
  caso: {
    titulo: 'La nota que dice «alérgico a la espironolactona»',
    objetivo: [3, 4],
    contexto: 'Un hombre de sesenta y un años tiene fracción de eyección de 28 % y una filtración de 52. En su historia dice «alérgico a la espironolactona». Le preguntas qué le pasó. Hace ocho meses, con una diarrea fuerte, el potasio le subió a 6,1 y se la quitaron. Nunca tuvo brote ni hinchazón. Hoy su potasio es de 4,6, sin suplementos ni antiinflamatorios. Toma ARNI, bisoprolol y dapagliflozina.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Dejar la nota como está, porque un potasio de 6,1 pudo haberlo matado.', correcta: false, retro: 'Fue grave, y tuvo una causa que ya pasó. Llamarlo alergia le quita para siempre una familia que alarga la vida.' },
      { texto: 'Iniciar un quelante desde hoy, como prevención, y después la espironolactona.', correcta: false, retro: 'Con 4,6 no hace falta un quelante de entrada. Se reserva para cuando el potasio impide sostener el tratamiento.' },
      { texto: 'Corregir la nota y plantear un reintento con dosis baja y control temprano.', correcta: true, retro: 'Correcto. No fue alergia. Con potasio de 5,0 o menos y ese riñón se puede reintentar, con examen a la semana [8]. Y con una regla clara para los días de diarrea.' },
      { texto: 'Aumentar el ARNI al máximo, para compensar la familia que le hace falta.', correcta: false, retro: 'Ninguna familia reemplaza a otra. Y el ARNI también puede subir el potasio.' },
    ],
  },
  errores: [
    { error: 'Suspender la espironolactona ante un 5,3 y no volver a hablar del tema.', correccion: 'Hasta 5,5 se mantiene y se vigila. Si se suspende, se escribe la fecha para reintentar.' },
    { error: 'Descartar el peligro porque el electrocardiograma salió normal.', correccion: 'Con potasio muy alto, casi la mitad de los trazados no muestra cambios [5]. El valor cuenta por sí solo.' },
    { error: 'Prohibir todas las frutas y dejar la sal «light» en la mesa.', correccion: 'Primero se retiran suplementos, sal de potasio y procesados [2]. La dieta se ajusta con quien sabe de nutrición.' },
    { error: 'Formular poliestireno sin fecha de terminación.', correccion: 'No hay ensayos largos adecuados y puede lesionar el colon [4]. Es para corto plazo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué potasio obliga a buscar atención el mismo día, aunque no haya síntomas?', respuesta: 'Desde 6,0. Y cualquier valor alto si hay debilidad, palpitaciones, desmayo o cambios en el electrocardiograma.' },
    { objetivo: 2, pregunta: 'Nombra cinco cosas que suben el potasio, además de los medicamentos del corazón.', respuesta: 'Suplementos de potasio, sal sustituta, antiinflamatorios, trimetoprim y deshidratación.' },
    { objetivo: 3, pregunta: '¿Qué se hace con la espironolactona si el potasio confirmado es de 5,7?', respuesta: 'Se busca la causa, se baja a la mitad y se repite el potasio en cinco a siete días. Un quelante es otra opción.' },
    { objetivo: 4, pregunta: '¿Qué han demostrado los quelantes nuevos, y qué falta?', respuesta: 'Que permiten sostener la dosis con potasio normal. No se ha demostrado que con eso se viva más. El ciclosilicato obliga a vigilar edema.' },
  ],
  resumen: [
    'Un potasio desde 5,0 se confirma. Desde 6,0 se atiende ese día [1,4].',
    'Antes de tocar lo que protege, se quita lo que empuja: suplementos, sal, antiinflamatorios, trimetoprim.',
    'De 5,5 a 5,9 se baja. Desde 6,0 se para. Por debajo de 5,5 se regresa [8].',
    'Se ajusta un medicamento, no los cuatro. El iSGLT2 y el betabloqueador siguen.',
    'Los quelantes nuevos ayudan a sostener la dosis. Falta probar que alarguen la vida.',
  ],
  referencias: [RICO, BEAVERS, JUURLINK, KHAN, NAZ, GORI, CLASE, MICHOS, CRACIUN, REALIZE, DIAMOND, MEHDAOUI],
  keywords: ['hiperpotasemia', 'hiperkalemia', 'espironolactona y potasio', 'quelantes de potasio', 'patirómero', 'ciclosilicato de circonio y sodio', 'REALIZE-K', 'insuficiencia cardíaca'],
};
