/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Fichas técnicas en CIMA: Fentanilo Matrix Cinfa 25 µg/h parches (4.2 y 4.4: cambio cada 72
 * horas, equilibrio a los seis días, fiebre y fuentes de calor), Oxicodona Sandoz 10 mg de
 * liberación prolongada (5.2: no partir ni machacar, biodisponibilidad), Sevredol 10 mg
 * (morfina, 4.2) y Tramadol Normon 50 mg (5.2: metabolito activo y variabilidad).
 * Imágenes: Sommerfeld-Klatta 2023 (partes de un sistema transdérmico) y Liu 2024 (cristales
 * en matrices de parche).
 *
 * NO se abrieron: tablas de conversión entre opioides; la clase no da equivalencias numéricas.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Farmacocinética de los opioides y particularidades por molécula',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Ya sabes qué hacen los opioides en el receptor. Hoy toca lo otro: qué hace el cuerpo con ellos. Esta clase explica por qué un parche tarda un día en servir, por qué partir una tableta puede matar y por qué dos personas con la misma dosis tienen efectos distintos.' },
  objetivo: 'El objetivo de esta clase es que anticipes el comportamiento de cada opioide según su vía, su formulación y su metabolismo.',
  gancho: {
    titulo: 'La tableta partida',
    texto: 'Doña Herminia tiene 74 años y acaba de salir del hospital con oxicodona de liberación prolongada cada doce horas. En casa, su hija ve que la tableta es grande y decide partirla por la mitad «para que pase mejor». Esa misma tarde la señora está muy somnolienta y respira lento. No tomó más medicamento del indicado: tomó la misma cantidad, pero toda de una vez. Esta clase trata de por qué eso ocurre.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/partes-de-un-parche-transdermico.webp', ancho: 752, alto: 360,
      alt: 'Esquema por capas de un parche: la película protectora, la capa adhesiva, la membrana que controla la velocidad, el depósito del medicamento y el respaldo.',
      pie: 'Un parche visto por dentro, en inglés. De abajo arriba: la película que se retira, el adhesivo, la membrana que controla la velocidad de salida, el depósito con el medicamento y el respaldo. A la derecha, lo bueno y lo malo: mejor control de la dosis, pero riesgo si el parche se daña y libera de golpe.',
      credito: { fuente: 'Sommerfeld-Klatta K, Jiers W, Łukasik-Głębocka M, et al. Toxics. 2023;11(10):872, figura 2', url: 'https://doi.org/10.3390/toxics11100872', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cristal-de-parche-de-rotigotina.webp', ancho: 728, alto: 275,
      alt: 'A la izquierda, un cristal redondo con puntas visto al microscopio; a la derecha, seis fotos en gris de superficies, unas con cristales y otras lisas.',
      pie: 'Cristales formados dentro de la matriz de un parche, en un estudio con rotigotina y no con un opioide. Cuando el medicamento cristaliza, deja de salir de manera uniforme. Por eso los parches tienen condiciones de conservación y no se usan si se ven alterados.',
      credito: { fuente: 'Liu Q, Li X, Liu B, et al. Pharmaceutics. 2024;16(5):630, figura 2', url: 'https://doi.org/10.3390/pharmaceutics16050630', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué una tableta de liberación prolongada no se puede partir?', respuesta: 'Porque su sistema de liberación lenta se rompe y la dosis pensada para doce horas entra en minutos.' },
    { pregunta: 'Si alguien tiene fiebre y lleva un parche, ¿cambia algo?', respuesta: 'Sí. El calor aumenta la absorción, así que la misma dosis puede dar más efecto del esperado.' },
  ],
  objetivos: [
    'Relacionar la vía de administración con la rapidez y la duración del efecto.',
    'Explicar los cuidados propios de las formas de liberación prolongada y de los parches.',
    'Describir por qué el metabolismo cambia la respuesta entre personas.',
    'Identificar los ajustes necesarios en riñón, hígado y edad avanzada.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'Liberación prolongada', definicion: 'Formulación que entrega el medicamento poco a poco. Si se rompe, libera toda la dosis de una vez [1].' },
    { icono: 'Bandage', termino: 'Sistema transdérmico', definicion: 'Parche con depósito y control de salida. Mantiene una concentración estable durante días [2].' },
    { icono: 'Repeat', termino: 'Estado de equilibrio', definicion: 'Momento en que entra y sale la misma cantidad. Con el parche puede tardar días [2].' },
    { icono: 'Split', termino: 'Metabolito activo', definicion: 'Producto de la transformación del medicamento que también actúa. En el tramadol es el que más analgesia da [3].' },
  ],
  mapa: {
    centro: 'Qué hace el cuerpo con el opioide',
    ramas: [
      { titulo: 'Cómo entra', icono: 'DoorOpen', nodos: ['Oral', 'Parche', 'Subcutánea o vena', 'Mucosa'] },
      { titulo: 'Cómo se procesa', icono: 'Factory', nodos: ['Hígado', 'Metabolitos activos', 'Variación entre personas'] },
      { titulo: 'Cómo sale', icono: 'Filter', nodos: ['Riñón', 'Acumulación si falla', 'Ajuste de dosis'] },
      { titulo: 'Qué cuidar', icono: 'ShieldAlert', nodos: ['No partir', 'Calor y parches', 'Edad avanzada', 'Cambios de formulación'] },
    ],
  },
  secciones: [
    {
      titulo: 'La vía manda',
      parrafos: [
        'La misma molécula se comporta de forma muy distinta según por dónde entre.',
        'Por **vía oral**, el opioide pasa primero por el hígado antes de llegar a la circulación general. Parte se destruye en ese paso, así que la dosis oral siempre es mayor que la inyectada. La ficha de la oxicodona lo cuantifica: su biodisponibilidad oral es cerca de dos tercios de la que se obtiene por vía parenteral [1].',
        'Por **vena o subcutánea** el efecto llega rápido y es predecible, por eso son las vías de las urgencias y de las bombas de infusión.',
        'Por **parche**, el medicamento atraviesa la piel despacio. Eso da comodidad y concentraciones estables, pero cuesta tiempo entrar y, sobre todo, **cuesta tiempo salir**.',
        'Hay una vía más que conviene nombrar: las presentaciones por **mucosa**, como las de fentanilo bucal o nasal, pensadas para el dolor que aparece de golpe en personas que ya reciben opioides. Actúan en minutos y no son intercambiables entre sí ni con el parche.',
        'Y hay un principio que vale para los tres: **rápido entra, rápido sale**. Una forma de acción corta sirve para el dolor que aparece de repente; una de liberación prolongada, para el dolor constante. Mezclar los papeles es un error frecuente.',
      ],
    },
    {
      titulo: 'Por qué no se parte una tableta',
      parrafos: [
        'Volvamos a doña Herminia. Una tableta de liberación prolongada no es una tableta normal más grande: es un sistema diseñado para soltar el medicamento poco a poco durante doce horas.',
        'La ficha de la oxicodona de liberación prolongada es explícita: los comprimidos **se tragan enteros y no se deben dividir, romper, machacar ni masticar**, porque eso produce una liberación rápida y la absorción de una dosis potencialmente mortal [1].',
        'La frase «potencialmente mortal» no es un adorno legal. Lo que iba a entrar en doce horas entra en minutos, y en una persona mayor eso puede significar depresión respiratoria.',
        'Lo mismo vale para abrir cápsulas o disolver tabletas «para que pase mejor». Cuando alguien tiene dificultad para tragar, la solución no es romper: es pedir otra presentación.',
        'Conviene además distinguir dos cosas que la gente confunde. Una forma de **liberación prolongada** sostiene el dolor de fondo; una de **acción corta** cubre los picos. Tomar la prolongada «cuando duele» no funciona, y tomar la corta a toda hora deja huecos sin cubrir.',
        'Y es una conversación que casi nunca ocurre. La hija de doña Herminia no hizo nada malintencionado: hizo lo que parecía razonable. Nadie le dijo lo contrario al entregar la caja.',
      ],
    },
    {
      titulo: 'Los parches, con calma',
      parrafos: [
        'El parche de fentanilo es cómodo y peligroso en la misma medida, y eso se entiende mirando el esquema de esta clase: un depósito, una membrana que controla la salida y un adhesivo [4].',
        'Tres datos de su ficha ordenan todo. **Se cambia cada 72 horas** [2]. Tras un aumento de dosis, la persona puede tardar **hasta seis días** en alcanzar el nuevo equilibrio, así que no se sube otra vez antes de dos aplicaciones completas [2]. Y si un parche se cae antes de tiempo, se pone otro en una zona distinta de piel, con vigilancia estrecha [2].',
        'El **calor** es el riesgo que menos se explica. Fiebre, una bolsa de agua caliente, una manta eléctrica o un baño muy caliente aumentan la absorción. Hay casos publicados de intoxicación mortal asociada a exposición al calor con el parche puesto.',
        'La segunda imagen muestra otro problema de estas formulaciones: cuando el medicamento **cristaliza** dentro de la matriz, deja de salir de forma uniforme. Ese estudio es con rotigotina, no con un opioide, y de hecho buscaba evitar la cristalización añadiendo polímeros [5]. Ilustra por qué los parches tienen condiciones de conservación y no se usan si están alterados.',
        'Tres instrucciones tuyas evitan casi todos los accidentes. **No cortar** el parche. **Retirar el anterior** antes de poner el nuevo. Y **desechar** el usado doblado sobre sí mismo, lejos de niños y mascotas, porque conserva medicamento.',
      ],
    },
    {
      titulo: 'El hígado y el riñón deciden',
      parrafos: [
        'Dos personas con la misma dosis pueden tener efectos muy distintos, y casi siempre la explicación está aquí.',
        'El **tramadol** es el mejor ejemplo. Su ficha dice que solo el O-desmetiltramadol es farmacológicamente activo y que existen diferencias cuantitativas considerables entre personas en su formación [3]. Quien transforma poco siente poca analgesia; quien transforma mucho puede tener más efectos de los esperados.',
        'Esa variabilidad tiene nombre: hay personas que metabolizan muy rápido y otras muy despacio, y eso viene escrito en los genes. No se mide de rutina, pero explica respuestas que parecen inexplicables.',
        'Algo parecido ocurre con la **codeína**, que necesita convertirse en morfina para funcionar. Por eso su uso en niños está muy restringido.',
        'La **morfina** deja metabolitos que se eliminan por el riñón. Si el riñón falla, se acumulan, y eso explica la somnolencia o las sacudidas musculares que aparecen días después en alguien que estaba estable.',
        'Por eso la ficha de la morfina aconseja considerar dosis menores en personas mayores de 65 años [6]. No es la edad en sí: es el riñón, el hígado y la sensibilidad del cerebro.',
        'Hay un grupo más que conviene conocer: los opioides cuya eliminación depende poco del riñón, como la metadona o la buprenorfina. Por eso aparecen en pacientes con enfermedad renal avanzada. La metadona, a cambio, tiene una vida media larga y variable, y su manejo exige experiencia.',
        'La regla práctica es simple. En riñón o hígado comprometidos, y en edad avanzada, se empieza bajo y se sube despacio. Y si alguien estable empeora sin cambio de dosis, hay que mirar su función renal.',
      ],
    },
    {
      titulo: 'Lo que explicas al entregar',
      parrafos: [
        'Esta clase se convierte en cuatro frases en el mostrador.',
        'Y en una pregunta previa que ahorra problemas: **¿quién prepara los medicamentos en la casa?** Muchas veces no es el paciente. Si la explicación se la das solo a quien recibe la caja, puede que nunca llegue a la persona que parte las tabletas o cambia el parche.',
        '**«Esta tableta se traga entera.»** Y preguntar si puede tragarla. Si no, es una conversación con quien formuló, no un corte con cuchillo [1].',
        '**«El parche se cambia cada tres días y se retira el anterior.»** Con la fecha escrita en el empaque o, mejor, un calendario pegado en la nevera [2].',
        '**«Nada de calor sobre el parche.»** Ni bolsa de agua caliente, ni manta eléctrica, ni baños muy calientes. Y si hay fiebre, avisar.',
        '**«Si lleva días estable y de pronto le da mucho sueño, avísenos.»** Puede ser acumulación por el riñón, y es mejor detectarla temprano.',
        'Y el cierre del caso. A doña Herminia la remites hoy, por la somnolencia y la respiración lenta. A su hija le explicas, sin reproche, qué pasó: la tableta estaba hecha para soltar el medicamento en doce horas y, al partirla, entró de golpe. Le anotas que nunca se parte y que, si cuesta tragarla, hay otras presentaciones. Esa frase, dicha dos días antes, habría evitado la urgencia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Cada vía, su tiempo',
      alt: 'La vía oral tarda y pasa por el hígado, la inyectada actúa rápido y el parche tarda en entrar y en salir.',
      columnas: ['Vía', 'Qué tan rápido actúa', 'Para qué sirve mejor'],
      filas: [
        ['Oral de acción corta', 'Minutos a una hora', 'Dolor que aparece de repente'],
        ['**Oral de liberación prolongada**', 'Horas; efecto sostenido', 'Dolor constante; **no se parte** [1]'],
        ['Subcutánea o intravenosa', 'Minutos', 'Urgencias y bombas de infusión'],
        ['**Parche transdérmico**', 'Horas para empezar; **días** para el equilibrio [2]', 'Dolor estable en quien no puede tragar'],
      ],
      nota: 'Un parche no sirve para un dolor que empezó hoy, ni se retira para «quitar» rápido un efecto adverso.',
      fuente: 'fichas técnicas de la oxicodona [1] y del fentanilo en parches [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Partir, machacar o masticar',
      texto: 'En una forma de liberación prolongada, romper el comprimido libera de golpe la dosis pensada para medio día. La ficha de la oxicodona la describe como potencialmente mortal. Si la persona no puede tragar, se cambia la presentación.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Un parche de fentanilo, paso a paso',
      alt: 'Se aplica, tarda horas en hacer efecto, se cambia cada 72 horas y tras subir la dosis el equilibrio llega hasta seis días después.',
      hitos: [
        { cuando: 'Horas 0 a 12', titulo: 'Empieza a entrar', texto: 'El efecto no es inmediato; a veces hace falta analgesia de rescate.', tono: 'normal' },
        { cuando: 'Cada 72 horas', titulo: 'Cambio de parche', texto: 'Se retira el anterior y se pone en otra zona de piel [2].', tono: 'bien' },
        { cuando: 'Tras subir la dosis', titulo: 'Hasta seis días', texto: 'Se esperan dos aplicaciones completas antes de volver a subir [2].', tono: 'alerta' },
        { cuando: 'Si se cae', titulo: 'Reponer y vigilar', texto: 'Otro parche de la misma dosis en zona distinta, con vigilancia estrecha [2].', tono: 'alerta' },
        { cuando: 'Al retirarlo', titulo: 'Sigue actuando', texto: 'La piel guarda medicamento: el efecto no termina al quitarlo.', tono: 'alto' },
      ],
      fuente: 'ficha técnica del fentanilo en parches [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Entregas un opioide de liberación prolongada o un parche',
      alt: 'Se confirma que puede tragar, se explica el calendario del parche y se advierte sobre el calor y la acumulación.',
      preguntas: [
        { pregunta: '¿Puede tragar la tableta entera?', respuestas: [
          { cuando: 'No', hacer: 'Consultar otra presentación: no se parte ni se machaca [1].', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Explicar el horario fijo y el rescate si lo tiene.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Si es parche, ¿sabe cada cuánto se cambia y dónde ponerlo?', respuestas: [
          { cuando: 'No', hacer: 'Escribir el calendario y recordar retirar el anterior [2].', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Advertir sobre el calor y la fiebre.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene enfermedad renal, hepática o más de 65 años?', respuestas: [
          { cuando: 'Sí', hacer: 'Vigilar somnolencia creciente: puede haber acumulación [6].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Dejar por escrito las alarmas y cuándo volver.', tono: 'bien' },
        ] },
      ],
      fuente: 'fichas técnicas de la oxicodona [1], el fentanilo [2] y la morfina [6].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una cuidadora parte por la mitad una tableta de oxicodona de liberación prolongada. ¿Qué ocurre?',
      opciones: [
        { texto: 'Nada: recibe la misma dosis repartida en dos tomas.', correcta: false, retro: 'La dosis total es la misma, pero deja de liberarse despacio.' },
        { texto: 'Se libera de golpe la dosis pensada para doce horas.', correcta: true, retro: 'La ficha advierte que eso puede producir la absorción de una dosis potencialmente mortal [1].' },
        { texto: 'Pierde efecto y la persona se queda con dolor.', correcta: false, retro: 'El riesgo es el contrario: demasiado efecto en poco tiempo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre con parche de fentanilo tiene fiebre de 39 grados por una infección. ¿Qué adviertes?',
      opciones: [
        { texto: 'Que el parche puede absorberse más y conviene vigilarlo.', correcta: true, retro: 'El calor aumenta la absorción, y con ella el riesgo de somnolencia y depresión respiratoria.' },
        { texto: 'Que debe ponerse un parche adicional porque la fiebre reduce el efecto.', correcta: false, retro: 'Es justo al revés, y añadir parches sin indicación es peligroso.' },
        { texto: 'Que no cambia nada mientras no se moje el parche.', correcta: false, retro: 'La temperatura sí cambia la absorción.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa un opioide con metabolito activo', texto: 'Por qué el tramadol funciona distinto en cada persona y qué vigilar.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'El calendario del parche',
    enunciado: 'A don Sabas, de 80 años, le formularon fentanilo en parche. Vive con su esposa, que tiene problemas de memoria. Te preguntan cómo organizarse para no equivocarse.',
    pasos: [
      { titulo: 'Fija el día y la hora', accion: 'Eliges un horario cómodo y marcas en un calendario los cambios cada 72 horas.', porque: 'El parche se sustituye cada tres días, y perder la cuenta es el error más común [2].' },
      { titulo: 'Enseña a retirar el anterior', accion: 'Les muestras cómo despegarlo y dónde anotar que ya se retiró.', porque: 'Dos parches a la vez duplican la dosis sin que nadie lo note.' },
      { titulo: 'Rota los sitios', accion: 'Les indicas cambiar de zona cada vez y no repetir el mismo sitio enseguida.', porque: 'La ficha pide esperar varios días antes de volver a la misma área [2].' },
      { titulo: 'Explica el calor', accion: 'Nada de bolsas de agua caliente, mantas eléctricas ni baños muy calientes; avisar si hay fiebre.', porque: 'El calor aumenta la absorción del fentanilo.' },
      { titulo: 'Cierra con el desecho', accion: 'Doblar el parche usado sobre sí mismo y guardarlo lejos de niños y mascotas hasta desecharlo.', porque: 'Un parche usado conserva medicamento suficiente para intoxicar.' },
    ],
    conclusion: 'El tratamiento no cambió. Lo que cambió fue que ahora hay un sistema, y eso es lo que evita el accidente.',
  },
  practica: {
    titulo: 'Estable hasta que dejó de estarlo', objetivo: [2,3],
    enunciado: 'Doña Visitación, de 79 años, lleva un mes con morfina oral por dolor óseo, estable y sin cambios de dosis. En los últimos tres días está muy somnolienta, con sacudidas musculares breves. Tuvo diarrea la semana pasada y ha comido poco.',
    preguntas: ['¿Qué sospechas?', '¿Por qué ahora, si la dosis no cambió?', '¿Qué haces?'],
    pistas: ['Piensa por dónde salen los metabolitos.', 'Algo cambió, aunque no fuera el medicamento.', 'No es para esperar al control.'],
    solucion: [
      '**Acumulación de metabolitos de la morfina.** La somnolencia y las sacudidas musculares son típicas cuando se acumulan.',
      '**Porque su riñón funciona peor.** La diarrea y la poca ingesta la deshidrataron, y con ello baja la eliminación. La dosis es la misma, pero el cuerpo ya no la maneja igual.',
      '**La remites hoy** y propones medir función renal. Señalas que puede necesitar ajuste de dosis o cambio de opioide, y recuerdas que en mayores de 65 años la ficha ya aconseja dosis menores [6].',
    ],
  },
  caso: {
    titulo: 'El parche que no quitó el dolor', objetivo: [4,1],
    contexto: 'A una mujer le pusieron un parche de fentanilo ayer por la tarde por dolor oncológico intenso. Hoy llama angustiada porque el dolor sigue igual y pregunta si puede ponerse otro parche encima.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que se ponga encima otro parche, para alcanzar así la dosis que necesita.', correcta: false, retro: 'Duplicar parches sin indicación es una de las causas típicas de intoxicación.' },
      { texto: 'Que el parche tarda en hacer efecto y necesita rescate.', correcta: true, retro: 'El fentanilo transdérmico tarda horas en empezar y días en equilibrarse [2]; para el intervalo existe el rescate.' },
      { texto: 'Que se lo quite, porque claramente no le sirve.', correcta: false, retro: 'Retirarlo deja el dolor sin cobertura, y el efecto tampoco desaparece de inmediato.' },
      { texto: 'Que lo caliente con una almohadilla para que se absorba mejor.', correcta: false, retro: 'El calor aumenta la absorción de forma incontrolada y puede provocar una intoxicación.' },
    ],
  },
  errores: [
    { error: 'Partir o machacar una forma de liberación prolongada.', correccion: 'Libera de golpe la dosis de medio día; la ficha la describe como potencialmente mortal [1].' },
    { error: 'Esperar que un parche actúe de inmediato.', correccion: 'Tarda horas en empezar y hasta seis días en equilibrarse tras subir la dosis [2].' },
    { error: 'Olvidar retirar el parche anterior.', correccion: 'Dos parches a la vez duplican la dosis sin que nadie lo note.' },
    { error: 'Aplicar calor sobre un parche.', correccion: 'Aumenta la absorción y se han descrito intoxicaciones graves.' },
    { error: 'Usar la misma dosis en una persona mayor o con falla renal.', correccion: 'Se acumulan metabolitos; se empieza bajo y se sube despacio [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la dosis oral es mayor que la inyectada?', respuesta: 'Porque parte del medicamento se destruye al pasar por el hígado antes de llegar a la circulación.' },
    { objetivo: 2, pregunta: '¿Cada cuánto se cambia un parche de fentanilo?', respuesta: 'Cada 72 horas, retirando siempre el anterior.' },
    { objetivo: 2, pregunta: '¿Cuánto puede tardar el equilibrio tras subir la dosis del parche?', respuesta: 'Hasta seis días; por eso no se sube antes de dos aplicaciones completas.' },
    { objetivo: 3, pregunta: '¿Por qué el tramadol funciona distinto en cada persona?', respuesta: 'Porque depende de un metabolito activo y la capacidad de formarlo varía mucho.' },
    { objetivo: 4, pregunta: '¿Qué pasa con la morfina si falla el riñón?', respuesta: 'Se acumulan sus metabolitos y aparecen somnolencia y sacudidas musculares.' },
    { objetivo: 4, pregunta: '¿Qué recomienda la ficha de la morfina en mayores de 65 años?', respuesta: 'Considerar una reducción de la dosis habitual del adulto.' },
  ],
  resumen: [
    'La **vía** decide la rapidez: oral con paso por el hígado, inyectable inmediata, parche lento en entrar y en salir.',
    'Una forma de **liberación prolongada no se parte**: libera de golpe la dosis de medio día [1].',
    'El parche se cambia **cada 72 horas**, se retira el anterior y no se expone al calor [2].',
    'El **metabolismo** explica por qué el mismo opioide rinde distinto en cada persona [3].',
    'En riñón, hígado y edad avanzada: **empezar bajo y subir despacio** [6].',
  ],
  referencias: [
{ cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Oxicodona Sandoz 10 mg comprimidos de liberación prolongada EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/70687/FT_70687.html', url: 'https://cima.aemps.es/cima/dochtml/ft/70687/FT_70687.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Fentanilo Matrix Cinfa 25 microgramos/h parches transdérmicos EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/71853/FT_71853.html', url: 'https://cima.aemps.es/cima/dochtml/ft/71853/FT_71853.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tramadol Normon 50 mg cápsulas duras EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html', url: 'https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html' },
{ cita: 'Sommerfeld-Klatta K, Jiers W, Łukasik-Głębocka M, Tezyk A, Dolińska-Kaczmarek K, Walter K, et al. Severe and Fatal Fentanyl Poisonings from Transdermal Systems after On-Skin and Ingestion Application. Toxics. 2023;11(10):872.', url: 'https://doi.org/10.3390/toxics11100872' },
    { cita: 'Liu Q, Li X, Liu B, Kong J, Wang Q, Gao Z. Using Polymers as Crystal Inhibitors to Prevent the Crystallization of the Rotigotine Patch. Pharmaceutics. 2024;16(5):630.', url: 'https://doi.org/10.3390/pharmaceutics16050630' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevredol 10 mg comprimidos recubiertos con película [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html', url: 'https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html' },
  ],
  keywords: ['farmacocinética de opioides', 'liberación prolongada', 'parche de fentanilo', 'oxicodona', 'tramadol metabolito activo', 'acumulación de morfina', 'ajuste por función renal', 'dispensación de opioides'],
};
