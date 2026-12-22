/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: consenso ADA/EASD de tipo 1 (2021) y de tipo 2 (2026), guía
 *     ISPAD 2022 de hipoglucemia (escrita para niños y adolescentes; de ahí
 *     salen los productos de glucagón, que incluyen la dosis de adultos),
 *     Geller 2014, Matsuhisa 2020, Campbell-Thompson 2021, Phillip 2023 e
 *     Itagaki 2022;
 *   resumen: guía de la Endocrine Society (McCall 2023).
 *
 * No se verificó qué presentaciones de glucagón se consiguen en Colombia, y así
 * se dice en la clase. El consenso de tipo 1 recomienda unos 15 g; el de
 * sistemas automatizados, de 5 a 10 g cuando la bomba ya frenó la insulina.
 *
 * Cálculo propio: 15 g + 15 g = 30 g.
 */
import { T1D, CAMPBELL, ISPADHIPO, AID, NASAL, GELLER, T2D26, MCCALL } from './fuentes.mjs';

export default {
  titulo: 'Hipoglucemia: clasificación, regla de los 15, glucagón y prevención',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Si solo pudieras enseñarle una cosa a la familia de alguien que usa insulina, debería ser esta clase. Se aprende en pocos minutos, no necesita aparatos caros y un día cualquiera, en una cocina, puede salvar a alguien.' },
  objetivo: 'El objetivo de esta clase es que reconozcas una hipoglucemia aunque se disfrace, que sepas tratarla según el estado de la persona y que encuentres la causa para que no se repita.',
  gancho: {
    titulo: 'La vecina creyó que era un derrame',
    texto: 'Doña Inés tiene ochenta y dos años y vive sola con un gato. A las nueve de la noche su vecina la oye golpear la pared. La encuentra en la cocina, con la bata al revés, diciendo cosas que no se entienden y con un brazo torpe. «Es un derrame», piensa. Mientras llama a la ambulancia, le acerca un vaso de aguapanela a la boca. Doña Inés tose y se atora. Sobre la mesa hay una pluma de insulina destapada y un plato de arroz con huevo sin tocar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija miran juntas una tableta; sobre la mesa hay un pastillero.',
      pie: 'Quien vive con una persona que usa insulina también tiene que saber qué hacer.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/nervios-y-celulas-alfa-del-islote.webp', ancho: 646, alto: 344,
      alt: 'Microscopía con fondo negro: células verdes y fibras blancas con puntos brillantes. Unas flechas marcan los lugares donde casi se tocan.',
      pie: 'Un islote del páncreas de una persona que tuvo diabetes tipo 1 por muchos años. En verde, las células que fabrican glucagón. En blanco, los nervios que les avisan que la glucosa bajó. Las flechas marcan dónde quedan muy cerca. Las células siguen ahí; lo que falla es la respuesta. Una foto fija no puede mostrar por qué.',
      credito: { fuente: 'Campbell-Thompson M, Butterworth EA, Boatwright JL, et al. Sci Rep. 2021;11:6562, figura 4', url: 'https://doi.org/10.1038/s41598-021-85659-8', licencia: 'CC BY 4.0', cambios: 'Recorte: panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/electrocardiograma-tras-hipoglucemia.webp', ancho: 750, alto: 821,
      alt: 'Dos electrocardiogramas de la misma persona, A y B. En las derivaciones del pecho las ondas apuntan hacia el piso y en B el trazo queda un poco elevado.',
      pie: 'El electrocardiograma de una mujer de cincuenta y un años que llegó en coma por hipoglucemia. A es el del ingreso y B, el del segundo día. El trazo cambió porque el corazón perdió fuerza por el estrés, un cuadro que se llama síndrome de takotsubo. Su hipoglucemia venía de una anorexia nerviosa, no de la insulina. Es raro, pero muestra que una glucosa muy baja no afecta solo al cerebro.',
      credito: { fuente: 'Itagaki H, Abe Y, Endo T. Cureus. 2022;14(12):e32527, figura 1', url: 'https://doi.org/10.7759/cureus.32527', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una persona con insulina está confundida y somnolienta. ¿Le das jugo?',
      respuesta: 'Si no puede tragar bien, no. Puede irse a los pulmones. Se acuesta de lado, se aplica glucagón si hay y se llama a emergencias.',
    },
    {
      pregunta: '¿Un chocolate sirve para subir una glucosa de 58?',
      respuesta: 'Sirve poco y tarde. La grasa retrasa la absorción del azúcar. Primero, glucosa o azúcar; el chocolate no es un tratamiento.',
    },
  ],
  objetivos: [
    'Clasificar una hipoglucemia según la glucosa y el estado de la persona.',
    'Aplicar la regla de los 15 y saber cuándo no se debe usar.',
    'Explicar a la familia qué es el glucagón y qué hacer mientras llega la ayuda.',
    'Buscar la causa y armar un plan para que no se repita.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Hipoglucemia', definicion: 'Una glucosa por debajo de 70 mg/dL en alguien con diabetes. Por debajo de 54 ya compromete al cerebro.' },
    { icono: 'Activity', termino: 'Síntomas de alarma', definicion: 'Temblor, sudor frío, palpitaciones y hambre. Los produce la adrenalina y avisan temprano.' },
    { icono: 'Eye', termino: 'Hipoglucemia inadvertida', definicion: 'Cuando el cuerpo deja de avisar. La persona pasa de sentirse bien a estar confundida, sin temblor en el medio.' },
    { icono: 'Timer', termino: 'Regla de los 15', definicion: 'Quince gramos de azúcar rápida, quince minutos de espera y volver a medir. Se repite hasta pasar de 70.' },
    { icono: 'Syringe', termino: 'Glucagón', definicion: 'La hormona que le ordena al hígado soltar glucosa. Se aplica cuando la persona no puede comer ni beber.' },
  ],
  mapa: {
    centro: 'Una glucosa que baja',
    ramas: [
      { titulo: 'Reconocer', icono: 'Eye', nodos: ['Temblor, sudor y hambre', 'Confusión, habla enredada, conducta rara', 'Medir ante la duda'] },
      { titulo: 'Tratar', icono: 'Timer', nodos: ['Despierta: 15 gramos y 15 minutos', 'No puede tragar: nada por la boca', 'Glucagón y emergencias'] },
      { titulo: 'Investigar', icono: 'Search', nodos: ['¿Comió menos?', '¿Insulina equivocada o dosis cambiada?', '¿Ejercicio, alcohol, riñón?'] },
      { titulo: 'Prevenir', icono: 'ShieldCheck', nodos: ['Revisar metas y dosis', 'Enseñar a la familia', 'Azúcar en el bolsillo y en la mesa de noche'] },
    ],
  },
  secciones: [
    {
      titulo: 'El cerebro no tiene despensa',
      parrafos: [
        'El músculo guarda azúcar. El hígado también. El cerebro casi nada: vive de lo que le llega por la sangre, minuto a minuto. Por eso, cuando la glucosa cae, lo primero que se daña es la forma de pensar.',
        'Antes de eso suele haber un aviso. El cuerpo suelta adrenalina y aparecen el temblor, el sudor frío, las palpitaciones y un hambre desesperada. Si nadie responde, siguen los síntomas del cerebro: confusión, habla enredada, visión borrosa, terquedad, sueño y, al final, convulsiones o coma [1].',
        'Ahí está la trampa de doña Inés. **Una hipoglucemia puede parecer un derrame, una borrachera o un ataque de mal genio.** Ante cualquier cambio raro en alguien que usa insulina, se mide la glucosa. Toma menos de un minuto. Y si no hay con qué medir, se trata como si fuera baja.',
        'Las guías la ordenan en tres niveles. El primero, entre 54 y 69 mg/dL. El segundo, menos de 54. El tercero no depende del número: es cuando la persona ya no puede ayudarse sola y necesita a alguien más [2]. Doña Inés está en el tres, marque lo que marque el aparato.',
      ],
    },
    {
      titulo: 'Cuando el cuerpo deja de avisar',
      parrafos: [
        'En una persona sin diabetes esto casi nunca pasa. Si la glucosa baja, el páncreas deja de soltar insulina y libera glucagón, que le pide al hígado que abra sus reservas. Dos frenos, sin que nadie piense en ellos.',
        'Con insulina inyectada, el primer freno desaparece: lo que ya está debajo de la piel sigue entrando. Y en la diabetes tipo 1 se va dañando también el segundo, porque el glucagón no sale como debería cuando la glucosa cae [3].',
        'Queda la adrenalina. Pero también se cansa. Cada hipoglucemia hace que la próxima avise menos. Cerca de una de cada cuatro personas con diabetes tipo 1 tiene esa alarma apagada, y su riesgo de un episodio grave es seis veces mayor [2].',
        'La parte buena es que la alarma se recupera. Evitar las bajas durante dos o tres semanas puede devolver los síntomas [1]. Así que cuando alguien te diga con orgullo «yo ya ni las siento», no lo felicites. Es una de las frases más importantes que vas a oír en el mostrador.',
      ],
    },
    {
      titulo: 'Quince gramos, quince minutos',
      parrafos: [
        'Si la persona está despierta, te entiende y puede tragar, el tratamiento es dulce y corto. Quince gramos de glucosa o de azúcar. Se espera un cuarto de hora. Se mide otra vez, en el dedo. Si sigue por debajo de 70, se repite [2].',
        '¿Qué son quince gramos? Las tabletas de glucosa lo dicen en el empaque y son la mejor opción. El jugo sirve, aunque rinde menos: en un estudio, cuarenta gramos de carbohidrato en jugo subieron la glucosa lo mismo que veinte en tabletas [1]. Un ejercicio que funciona es pesar quince gramos de azúcar en casa, una sola vez, y ver cuántas cucharaditas son. Esa imagen no se olvida.',
        'La espera es lo más difícil. A los cinco minutos la persona se siente igual de mal y abre la nevera. Come pan, torta, gaseosa y termina en 320. **El azúcar ya entró; lo que falta es tiempo.** Acompáñala esos quince minutos.',
        'Después de recuperarse viene un segundo paso, que casi todos olvidan. Hay que comer unos veinte gramos de un carbohidrato más lento, o la comida que tocaba [2]. Sin eso, la insulina que queda puede tumbarla de nuevo.',
        'Hay una excepción. Con una bomba automatizada, el sistema ya venía frenando la insulina, y suelen bastar entre cinco y diez gramos [4]. Con quince, muchos se pasan de largo.',
      ],
    },
    {
      titulo: 'Si no puede tragar',
      parrafos: [
        'Vuelve a la cocina de doña Inés. La vecina hizo lo que haría cualquiera, y por eso conviene enseñarlo antes. A quien está somnoliento o no responde **no se le da nada por la boca**. Ni aguapanela, ni miel, ni azúcar debajo de la lengua. Se puede ir a los pulmones.',
        'Se acuesta de lado. Se llama a emergencias. Y si hay glucagón en la casa, se aplica sin esperar a nadie. La presentación clásica es un polvo que se mezcla con su líquido: un miligramo para adultos, en el músculo o debajo de la piel. Existe también un polvo nasal de tres miligramos, que se pone en la nariz, sin agujas [1].',
        '¿Es igual de bueno? En un estudio con adultos japoneses, el nasal y el inyectado recuperaron la glucosa en todos los participantes evaluados [5]. La diferencia está en las manos de quien ayuda. Mezclar un polvo mientras tu mamá convulsiona no es fácil. La guía de endocrinología prefiere las formas que no necesitan preparación [6]. Qué presentaciones se consiguen en tu ciudad es algo que debes averiguar antes, no esa noche.',
        'Dos avisos para la familia. Al despertar es común vomitar; por eso va de lado. Y el glucagón trabaja con las reservas del hígado. Si la persona lleva muchas horas sin comer o tomó alcohol, puede funcionar poco y hará falta glucosa por la vena [1].',
      ],
    },
    {
      titulo: 'La pregunta que evita la próxima',
      parrafos: [
        'Una hipoglucemia nunca sale de la nada. Cuando pasa el susto, empieza tu trabajo. ¿Comió menos? ¿Se la puso y no comió? ¿Se puso la que no era? En las urgencias por insulina de Estados Unidos, lo más frecuente, cuando se sabía la causa, fue justamente eso: insulina sin comida suficiente. Después, la insulina equivocada [7].',
        'Sigue con lo que cambió. Un sitio de inyección nuevo. Ejercicio la tarde anterior, que puede bajar la glucosa de madrugada. Unos tragos. Un riñón que se está dañando. O una sulfonilurea que nadie retiró al empezar la insulina.',
        'La edad pesa mucho. En ese mismo estudio, los mayores de ochenta años tratados con insulina llegaron a urgencias por hipoglucemia más del doble de veces que los de mediana edad. Y fueron hospitalizados casi cinco veces más [7]. Para una persona frágil o que vive sola, el consenso de 2026 propone metas menos exigentes y simplificar el tratamiento [8].',
        'Eso no es rendirse. Es entender que para doña Inés una glucosa de 180 a la hora de dormir es mucho menos peligrosa que una de 60.',
      ],
    },
    {
      titulo: 'La cocina, un mes después',
      parrafos: [
        'La glucosa de doña Inés esa noche era 34. En la ambulancia le pusieron dextrosa y a los diez minutos preguntó por el gato. No era un derrame.',
        'Lo que pasó cabe en una línea. Se aplicó su premezcla a las seis, como todos los días. El arroz le supo a nada y lo dejó. La premezcla no sabe si uno come: lleva una parte que espera la cena, y la cena no llegó.',
        'Su hija llega a la farmacia con el resumen de egreso. Tú no cambias la insulina, pero ayudas a armar lo demás. Primero la comida, después la pluma, nunca al revés. Si no tiene hambre, no se la pone y llama. Su médico simplificó el esquema y subió la meta. Ese tipo de decisión es la que el consenso pide pensar en personas mayores que viven solas [8].',
        'También hablan con la vecina. Le muestras cómo acostarla de lado y le explicas qué no hacer. En la nevera queda una hoja con letra grande: el número de emergencias, el nombre de la insulina y una frase que doña Inés dictó riéndose: «Si digo bobadas, mídanme el azúcar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Tres niveles y qué hacer en cada uno',
      alt: 'Tabla con los tres niveles de hipoglucemia, lo que se ve en la persona y la conducta.',
      columnas: ['Nivel', 'Cómo se define', 'Qué se ve', 'Qué se hace'],
      filas: [
        ['1', 'De 54 a 69 mg/dL', 'Temblor, sudor, hambre. O nada', '15 g de azúcar rápida y medir a los 15 minutos'],
        ['2', 'Menos de 54 mg/dL', 'Confusión, mala coordinación, irritabilidad', '15 g o más, no dejarla sola y repetir si hace falta'],
        ['3', 'No puede ayudarse sola, con cualquier número', 'No responde bien, convulsión, coma', 'Nada por la boca. De lado, glucagón y emergencias'],
      ],
      nota: 'Una persona con la alarma apagada puede estar en el nivel 2 sin sentir nada.',
      fuente: 'Consenso ADA/EASD de diabetes tipo 1, 2021.',
    },
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Los tres frenos, y cuáles quedan',
      alt: 'Esquema de las defensas contra la hipoglucemia: la insulina que se detiene, el glucagón y la adrenalina.',
      origen: 'La glucosa empieza a caer',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Menos insulina', efecto: 'Se pierde al inyectar insulina', texto: 'El páncreas se frena solo. Una dosis inyectada no se puede devolver.', tono: 'alto' },
        { dibujo: 'higado', titulo: 'Más glucagón', efecto: 'Falla en la diabetes tipo 1', texto: 'El hígado recibe la orden tarde o débil y suelta poca glucosa.', tono: 'alerta' },
        { dibujo: 'corazon', titulo: 'Adrenalina', efecto: 'Se apaga con las repeticiones', texto: 'Da el temblor y el sudor. Se recupera al evitar bajas por 2 o 3 semanas.', tono: 'alerta' },
      ],
      resultado: 'Sin frenos, el primer síntoma puede ser la confusión',
      fuente: 'Holt et al., 2021; Abraham et al., 2022; Campbell-Thompson et al., 2021.',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Sospechas una hipoglucemia',
      alt: 'Flujo de tres preguntas: si puede tragar, si a los quince minutos pasó de 70 y si ya se sabe por qué ocurrió.',
      preguntas: [
        { pregunta: '¿Está despierta y puede tragar?', respuestas: [
          { cuando: 'No', hacer: 'De lado, glucagón y emergencias. Nada por la boca.', tono: 'alto' },
          { cuando: 'Sí', hacer: '15 gramos de glucosa o azúcar y esperar 15 minutos.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: 'A los 15 minutos, ¿pasó de 70 mg/dL?', respuestas: [
          { cuando: 'No', hacer: 'Otros 15 gramos y otros 15 minutos. Si empeora, emergencias.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Comer algo más lento, unos 20 gramos, o la comida que tocaba.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Ya sabes por qué pasó?', respuestas: [
          { cuando: 'No', hacer: 'Repasar comida, dosis, sitio, ejercicio, alcohol y medicamentos nuevos.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Anotarlo y contárselo a quien formula.', tono: 'bien' },
        ] },
      ],
      fuente: 'Consenso ADA/EASD de diabetes tipo 1, 2021.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Dormida o confundida: nada por la boca',
      texto: 'Ni jugo, ni miel, ni azúcar bajo la lengua. Se acuesta de lado, se aplica glucagón si lo hay y se llama a emergencias. Cuando despierte y pueda tragar, entonces sí se le da algo dulce y después comida.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre marca 61 mg/dL, no atiende lo que le dicen y su esposa tiene que sentarlo. ¿En qué nivel está?',
      opciones: [
        { texto: 'En el 1, porque pasa de 54', correcta: false, retro: 'El número diría eso. Pero ya no puede ayudarse solo, y eso manda.' },
        { texto: 'En el 2, porque está confundido', correcta: false, retro: 'El nivel 2 se define por una glucosa menor de 54. Aquí lo decisivo es que necesita ayuda.' },
        { texto: 'En el 3, porque depende de otro', correcta: true, retro: 'Correcto. El nivel 3 se define por la necesidad de ayuda, no por la cifra.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Tomó 15 gramos de azúcar hace seis minutos. Sigue temblando y pide un pedazo de torta. ¿Qué haces?',
      opciones: [
        { texto: 'Le das la torta, porque los síntomas siguen', correcta: false, retro: 'La grasa retrasa la absorción y el exceso la llevará a una glucosa alta.' },
        { texto: 'La acompañas y mides al completar los quince', correcta: true, retro: 'Eso es. El azúcar necesita ese tiempo. Si a los quince sigue por debajo de 70, se repite.' },
        { texto: 'Le aplicas glucagón de una vez', correcta: false, retro: 'Está despierta y puede tragar. El glucagón es para cuando no se puede dar nada por la boca.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Sigue el rastro de la otra causa',
      texto: 'La insulina no es la única que baja la glucosa. Este caso de diabetes tipo 2 te deja practicar la búsqueda completa.',
      boton: 'Ir al caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
    {
      titulo: 'Una hipoglucemia grave se reporta',
      texto: 'Repasa cómo identificar y notificar un evento adverso con preguntas explicadas.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una hipoglucemia en el mostrador',
    enunciado: 'Sandra tiene 38 años y diabetes tipo 1. Mientras espera su fórmula se pone pálida y suda. Te habla bien. Su glucómetro marca 57 mg/dL. Se había aplicado 7 unidades de lispro hace cuarenta minutos, contando con almorzar, pero se demoró en la fila.',
    pasos: [
      { titulo: 'Mira si puede tragar', accion: 'Está consciente, responde y se sienta sola: nivel 1.', porque: 'De esa respuesta depende si se le da algo por la boca.' },
      { titulo: 'Da la primera dosis', accion: '15 gramos de glucosa en tabletas. Miras el reloj: 12:40.', porque: 'La glucosa pura se absorbe más rápido que un jugo o una galleta.' },
      { titulo: 'Espera y mide', accion: '12:55. Marca 66 mg/dL. Otros 15 gramos.', porque: 'Todavía está por debajo de 70 y la lispro sigue activa.' },
      { titulo: 'Vuelve a medir', accion: '13:10. Marca 91 mg/dL.', porque: 'Ya pasó de 70. En total fueron 30 gramos.' },
      { titulo: 'Asegura el resto', accion: 'Come su almuerzo allí mismo, sin aplicarse más insulina por esos 30 gramos.', porque: 'Las 7 unidades eran para ese almuerzo. Si no come, vuelve a caer.' },
      { titulo: 'Encuentra la causa', accion: '«La rápida, cuando el plato esté servido». Y tabletas en el bolso.', porque: 'El error no fue la dosis: fue la hora. Si llega a manejar, se mide antes.' },
    ],
    conclusion: 'Media hora de tu tiempo, dos dosis de azúcar y una causa clara. Lo que evita el próximo episodio es esa última conversación.',
  },
  practica: {
    titulo: 'La maleta de Ignacio', objetivo: [1, 3, 4],
    enunciado: 'Ignacio tiene 19 años, diabetes tipo 1 y se va a vivir con dos compañeros a otra ciudad. Ya tuvo una hipoglucemia con convulsión. Dice: «Yo ahora ni las siento, me doy cuenta cuando ya estoy hablando raro». Le entregas una caja de glucagón en polvo. Los compañeros lo esperan en la puerta.',
    preguntas: [
      '¿Qué te preocupa de lo que dijo y qué se puede hacer?',
      '¿Qué les enseñas a los compañeros?',
      'Menciona dos situaciones de su vida nueva que conviene planear.',
    ],
    pistas: [
      'Hay un nombre para eso, y tiene arreglo.',
      'Dos cosas que hacer, una que no hacer y una que es normal que pase.',
      'Piensa en un viernes por la noche y en un partido por la tarde.',
    ],
    solucion: [
      'Es hipoglucemia inadvertida, con un riesgo de episodios graves unas seis veces mayor. Hay que avisar a su equipo hoy: evitar las bajas dos o tres semanas puede devolverle los síntomas, y un sensor con alarmas ayudaría.',
      'A medirle la glucosa si está raro, a acostarlo de lado, a preparar y aplicar el glucagón y a llamar a emergencias. A no darle nada por la boca si está dormido. Y que es normal que vomite al despertar.',
      'El alcohol, que puede bajar la glucosa hasta 24 horas después y hace que el glucagón funcione menos. El ejercicio, que puede bajarla entre 7 y 11 horas más tarde, ya de madrugada.',
      'Antes de que se vayan, uno de los compañeros te explica los pasos con sus palabras. Si puede hacerlo ahí, podrá hacerlo una noche.',
    ],
  },
  caso: {
    titulo: 'Un mensaje a las once de la noche', objetivo: [2, 3],
    contexto: 'Te escribe el hijo de una paciente: «Mi mamá se puso la insulina y no cenó. Está dormida, sudando, y si le hablo solo se queja. El aparato dice 43. Tengo miel, gaseosa y una caja de glucagón que nos dieron hace un año, todavía no está vencida».',
    pregunta: '¿Qué le respondes primero?',
    opciones: [
      { texto: 'Póngale miel en las encías y mida otra vez en quince minutos', correcta: false, retro: 'No traga con seguridad y la miel puede irse a los pulmones. Además se perderían quince minutos.' },
      { texto: 'Despiértela como pueda y dele la gaseosa en sorbos pequeños', correcta: false, retro: 'Si solo se queja, no está en condiciones de beber. Es el camino a una aspiración.' },
      { texto: 'Déjela dormir y repita la medida cuando se despierte', correcta: false, retro: 'No está dormida: está perdiendo la conciencia con 43 mg/dL. Es una emergencia.' },
      { texto: 'Acuéstela de lado, aplique el glucagón y llame a emergencias', correcta: true, retro: 'Correcto. Es nivel 3. El glucagón está vigente y nada debe entrar por la boca. Quédate en línea mientras lo prepara.' },
    ],
  },
  errores: [
    { error: 'Dar jugo a alguien que no responde bien.', correccion: 'Puede aspirarlo. Se acuesta de lado, se usa glucagón y se llama a emergencias.' },
    { error: 'Comer hasta sentirse bien.', correccion: 'La mejoría tarda unos quince minutos. Se toma una cantidad medida, se espera y se vuelve a medir.' },
    { error: 'Tratar con chocolate, galletas o gaseosa sin azúcar.', correccion: 'La grasa retrasa la absorción y la gaseosa sin azúcar no sube la glucosa. Se usa glucosa o azúcar.' },
    { error: 'Celebrar que la persona ya no siente las bajas.', correccion: 'Perdió la alarma y su riesgo es mayor. Se avisa y se evitan las bajas por unas semanas.' },
    { error: 'Dar el episodio por cerrado cuando la glucosa sube.', correccion: 'Falta comer algo más lento y encontrar la causa. Si no se encuentra, vuelve a pasar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué define una hipoglucemia de nivel 3?', respuesta: 'Que la persona necesita ayuda de alguien más porque su estado mental o físico está alterado. No depende de una cifra.' },
    { objetivo: 2, pregunta: '¿Cuáles son los pasos de la regla de los 15?', respuesta: 'Quince gramos de glucosa o azúcar, quince minutos de espera y medir. Si sigue por debajo de 70, se repite. Después se come algo más lento.' },
    { objetivo: 3, pregunta: '¿Por qué el glucagón puede fallar después de una noche de tragos?', respuesta: 'Porque actúa sobre las reservas del hígado. Con alcohol o ayuno largo quedan pocas y puede hacer falta glucosa por la vena.' },
    { objetivo: 3, pregunta: '¿Por qué se acuesta de lado a la persona?', respuesta: 'Porque puede vomitar, sobre todo al despertar después del glucagón. De lado es menos probable que se atragante.' },
    { objetivo: 4, pregunta: '¿Cuál es la causa conocida más frecuente en las urgencias por insulina?', respuesta: 'Aplicarse la insulina y comer poco o nada. Le sigue ponerse la insulina equivocada.' },
  ],
  resumen: [
    'Ante cualquier conducta rara en quien usa insulina, primero se mide la glucosa.',
    'Despierta y tragando: quince gramos, quince minutos y medir. Luego, comida.',
    'Si no puede tragar, nada por la boca: de lado, glucagón y emergencias.',
    'No sentir las bajas es un signo de alarma y puede mejorar si se evitan por dos o tres semanas.',
    'El episodio termina cuando se conoce la causa y hay un plan.',
  ],
  referencias: [ISPADHIPO, T1D, CAMPBELL, AID, NASAL, MCCALL, GELLER, T2D26],
  keywords: ['hipoglucemia', 'regla de los 15', 'glucagón', 'glucagón nasal', 'niveles de hipoglucemia', 'hipoglucemia inadvertida', 'insulina en adultos mayores', 'prevención de la hipoglucemia'],
};
