/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Fichas técnicas en CIMA: Epanutin 100 mg (fenitoína; 4.4 y 5.2: saturación del citocromo,
 * pequeños incrementos de dosis que alargan la semivida, metabolizadores lentos, higiene bucal
 * para minimizar la hiperplasia gingival, alcohol agudo y crónico, efectos cardiacos) y
 * Tegretol 200 mg (carbamazepina; 4.4 y 4.8: situaciones en que se miden niveles, efectos
 * sobre el sistema nervioso, suspensión brusca que puede provocar crisis).
 * Textos en PubMed Central: Johannessen Landmark 2023 (monitorización terapéutica y su papel
 * actual) y Gupta 2026 (caso de agrandamiento gingival por fenitoína; de ahí las dos imágenes).
 *
 * NO se abrieron: rangos de referencia de concentraciones plasmáticas. La clase no da cifras
 * de niveles objetivo.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Antiepilépticos clásicos y monitorización de niveles plasmáticos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy toca el grupo con el que más errores se cometen: los antiepilépticos clásicos. Son eficaces y baratos, y por eso siguen muy vigentes. También son los que tienen la cinética más traicionera y los efectos adversos más visibles. Vas a entender por qué aquí sí se miden niveles en sangre.' },
  objetivo: 'El objetivo de esta clase es que expliques por qué la fenitoína exige tanto cuidado y para qué sirve medir niveles.',
  gancho: {
    titulo: 'Un ajuste pequeño, un efecto grande',
    texto: 'A don Nicolás, de 63 años, le subieron un poco la dosis de fenitoína porque seguía con crisis ocasionales. Tres semanas después llega a la farmacia caminando inseguro, con la vista doble y arrastrando las palabras. La familia cree que tuvo un derrame. No fue un derrame: fue una intoxicación por fenitoína. El cambio de dosis fue pequeño; el cambio en la sangre, no. Esta clase explica por qué eso pasa justo con este medicamento.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/encias-crecidas-por-fenitoina.webp', ancho: 750, alto: 892,
      alt: 'Boca abierta en primer plano, con las encías muy engrosadas y enrojecidas que cubren buena parte de los dientes.',
      pie: 'Encías de una mujer de 21 años tras 18 meses de tratamiento con fenitoína. El tejido creció hasta tapar parte de los dientes, con dolor y dificultad para masticar. Es uno de los efectos adversos más visibles de este medicamento, y en buena parte prevenible.',
      credito: { fuente: 'Gupta D, Chowdhary Z, Mehrotra S, et al. Cureus. 2026;18(1):e101660, figura 1', url: 'https://doi.org/10.7759/cureus.101660', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/encias-seis-meses-despues-de-la-cirugia.webp', ancho: 750, alto: 985,
      alt: 'La misma boca seis meses después, con las encías de tamaño normal y los dientes completamente visibles.',
      pie: 'La misma paciente seis meses después del tratamiento periodontal y la cirugía de encías. El contraste con la imagen anterior muestra hasta dónde llega el problema y que tiene solución, aunque exija pasar por un quirófano.',
      credito: { fuente: 'Gupta D, Chowdhary Z, Mehrotra S, et al. Cureus. 2026;18(1):e101660, figura 5', url: 'https://doi.org/10.7759/cureus.101660', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué un aumento pequeño de fenitoína puede disparar los niveles?', respuesta: 'Porque la enzima que la metaboliza se satura: a partir de cierto punto, el cuerpo ya no puede eliminar más por unidad de tiempo.' },
    { pregunta: '¿Sirve de algo medir niveles de un antiepiléptico?', respuesta: 'Sí, en situaciones concretas: sospecha de toxicidad, dudas sobre el cumplimiento, embarazo, niños o varios medicamentos a la vez.' },
  ],
  objetivos: [
    'Explicar la cinética saturable de la fenitoína y sus consecuencias.',
    'Reconocer los signos de intoxicación por antiepilépticos clásicos.',
    'Describir los efectos adversos característicos de este grupo.',
    'Indicar cuándo tiene sentido medir niveles plasmáticos.',
  ],
  conceptos: [
    { icono: 'TrendingUp', termino: 'Cinética saturable', definicion: 'El sistema que elimina el medicamento se satura; pequeños aumentos de dosis elevan mucho los niveles [1].' },
    { icono: 'Ruler', termino: 'Margen estrecho', definicion: 'La distancia entre la dosis que sirve y la que intoxica es pequeña.' },
    { icono: 'Activity', termino: 'Intoxicación', definicion: 'Inestabilidad al caminar, visión doble, habla arrastrada y somnolencia.' },
    { icono: 'TestTube', termino: 'Monitorización', definicion: 'Medir concentraciones en sangre para orientar la dosis en situaciones definidas [2].' },
  ],
  mapa: {
    centro: 'Antiepilépticos clásicos',
    ramas: [
      { titulo: 'Fenitoína', icono: 'TrendingUp', nodos: ['Cinética saturable', 'Hiperplasia gingival', 'Efectos cardiacos', 'Muchas interacciones'] },
      { titulo: 'Carbamazepina', icono: 'Waves', nodos: ['Mareo y visión doble', 'Hiponatremia', 'Inductor potente'] },
      { titulo: 'Valproato y fenobarbital', icono: 'ShieldCheck', nodos: ['Espectro amplio', 'Sedación', 'Riesgos propios'] },
      { titulo: 'Cuándo medir niveles', icono: 'TestTube', nodos: ['Sospecha de toxicidad', 'Dudas de cumplimiento', 'Embarazo y niños', 'Varios medicamentos'] },
    ],
  },
  secciones: [
    {
      titulo: 'La trampa de la fenitoína',
      parrafos: [
        'La fenitoína tiene una peculiaridad que no comparte casi ningún medicamento de uso común, y es la causa del caso que abre la clase.',
        'Su ficha lo explica así. El sistema del citocromo que la hidroxila en el hígado **se satura** con concentraciones altas. A partir de ahí, pequeños incrementos de dosis pueden alargar su vida media. Y los niveles en plasma suben mucho más de lo esperado [1].',
        'Dicho en lenguaje de mostrador: hasta cierto punto, más dosis es un poco más de medicamento en sangre. Pasado ese punto, un poco más de dosis puede ser mucho más medicamento en sangre.',
        'Hay además diferencias entre personas. La misma ficha describe pacientes que metabolizan la fenitoína más lentamente, por una disponibilidad enzimática limitada que parece determinada genéticamente [1].',
        'Y el alcohol complica el cuadro: el consumo agudo puede aumentar los niveles séricos, mientras que el crónico puede disminuirlos [1].',
        'Conviene recordar también por qué sigue usándose un medicamento tan exigente. Es muy eficaz, cuesta poco y existe en presentación intravenosa para urgencias. En muchos lugares es lo que hay, y lo que hay se maneja bien o se maneja mal.',
        'Por eso la fenitoína es, probablemente, el medicamento de esta unidad donde más se justifica medir concentraciones en sangre.',
      ],
    },
    {
      titulo: 'Cómo se ve una intoxicación',
      parrafos: [
        'Lo valioso es que la intoxicación por estos medicamentos **se ve antes de que sea grave**, si uno sabe qué mirar.',
        'Los signos clásicos son cinco: inestabilidad al caminar, visión doble, movimientos oculares anormales, habla arrastrada y somnolencia. La ficha de la carbamazepina describe ese mismo grupo. Aparece sobre todo al inicio, con dosis altas o en personas mayores [3].',
        'La confusión con otros diagnósticos es frecuente. Lo que la familia de don Nicolás interpretó como un derrame era un efecto adverso de su propio medicamento.',
        'La ficha de la fenitoína añade un dato menos conocido: se han notificado bradicardia y asístole, más comúnmente asociadas a la toxicidad, pero también con dosis y niveles recomendados [1].',
        'Para el mostrador, la regla es simple. Si alguien que toma fenitoína o carbamazepina llega caminando inestable, con la vista doble o la lengua torpe, **eso se consulta hoy**, no en el próximo control.',
        'Hay un detalle que ayuda a distinguir: en una intoxicación los síntomas aparecen o empeoran tras un cambio, y afectan a los dos lados del cuerpo por igual. Una debilidad de un solo lado apunta a otra cosa y es una urgencia distinta.',
        'Y conviene preguntar qué cambió: dosis, marca, otro medicamento nuevo o alcohol.',
      ],
    },
    {
      titulo: 'Los efectos que se ven',
      parrafos: [
        'Las dos imágenes de esta clase muestran el efecto adverso más visible de la fenitoína: el **crecimiento de las encías**.',
        'Puede cubrir parte de los dientes y dificultar la masticación y el habla. También afecta la vida social de quien lo sufre [4]. En el caso de la imagen apareció tras 18 meses de tratamiento, en una mujer de 21 años [4].',
        'Lo importante es que **es en parte prevenible**. La propia ficha de la fenitoína insiste en la importancia de una buena higiene bucal para minimizar su aparición y las complicaciones [1].',
        'El mecanismo no se conoce del todo. Participan las células del tejido de la encía, el recambio del colágeno y la inflamación que produce la placa bacteriana. Esto último es lo que explica que la higiene cambie tanto el desenlace.',
        'Eso convierte una recomendación aparentemente trivial en una intervención farmacéutica real: explicar, desde la primera entrega, que el cepillado cuidadoso y las visitas al odontólogo forman parte del tratamiento.',
        'La segunda imagen muestra el desenlace del caso tras limpieza profunda y cirugía de encías [4]. Se resuelve, pero el camino es largo y no siempre disponible.',
        'Hay más efectos visibles que conviene conocer, porque pesan en la vida diaria y nadie los consulta: el aumento del vello corporal y el engrosamiento de los rasgos faciales con fenitoína, descritos desde hace décadas en tratamientos prolongados.',
        'La carbamazepina tiene su propia lista: mareo, somnolencia, visión doble y, de forma característica, **hiponatremia**, que en personas mayores puede manifestarse como confusión o caídas.',
      ],
    },
    {
      titulo: 'Para qué sirve medir niveles',
      parrafos: [
        'La monitorización de concentraciones en sangre no es un trámite ni una reliquia: sigue siendo parte del tratamiento personalizado de la epilepsia [2].',
        'La ficha de la carbamazepina enumera cuándo se justifica. Para verificar el cumplimiento del tratamiento. En el embarazo. En niños y adolescentes. Ante sospecha de trastornos de absorción. Y ante sospecha de toxicidad cuando la persona toma más de un medicamento [3].',
        'Esa lista es útil porque descarta el uso rutinario. Medir niveles cada control, sin una pregunta clínica detrás, no mejora el tratamiento y sí gasta tiempo y dinero del sistema.',
        'Fíjate en la primera: **verificar el cumplimiento**. Un nivel bajo puede significar dosis insuficiente, mala absorción, una interacción o, sencillamente, que la persona no está tomando el medicamento.',
        'Hay un detalle técnico que vale conocer. La fenitoína circula unida a proteínas, y su ficha advierte que los niveles de fenitoína **libre** pueden alterarse en personas cuya unión a proteínas no es la normal [1]. Por eso en ciertos casos se mide la fracción libre y no solo el total.',
        'Y otro que sorprende: cambiar entre la sal sódica y la forma ácida de fenitoína puede exigir ajuste de dosis y control de niveles, porque la forma ácida contiene cerca de un 8 por ciento más de medicamento [1].',
        'También importa cuándo se toma la muestra. Un nivel sacado poco después de la toma no significa lo mismo que uno sacado antes de la siguiente dosis, y esa diferencia explica muchos resultados que parecen contradictorios.',
        'La regla de oro es que el número **no manda sobre la persona**. Se trata a quien tiene crisis o efectos adversos, no a un valor de laboratorio.',
      ],
    },
    {
      titulo: 'Qué haces tú',
      parrafos: [
        'Cinco conductas, todas al alcance del mostrador.',
        'Y una idea previa. Muchas de estas personas llevan el mismo medicamento desde hace años y nadie les ha vuelto a preguntar nada. La entrega mensual es, muchas veces, el único control que tienen.',
        '**Pregunta por el caminar y la vista.** Inestabilidad y visión doble son las señales tempranas de intoxicación [1,3].',
        '**Mira las encías.** Si alguien lleva fenitoína, basta una mirada y una pregunta. Y explica la higiene bucal desde el primer día [1].',
        '**Registra cualquier cambio reciente.** Dosis, marca, un antibiótico nuevo, alcohol. En este grupo, casi todo altera los niveles [1].',
        '**Entiende para qué se pidió el examen.** Si le midieron niveles, pregunta por qué: eso orienta qué vigilar [2,3].',
        '**Nunca sugieras suspender.** La ficha de la carbamazepina advierte que la suspensión brusca puede provocar crisis, y que debe hacerse de forma gradual [3].',
        'Con don Nicolás, la conducta es clara: lo remites hoy, cuentas qué cambió en las últimas semanas y señalas que los signos son compatibles con toxicidad por fenitoína. Y de paso le miras las encías, porque lleva años con el medicamento y nadie se lo ha mirado.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Señales que debes reconocer',
      alt: 'La inestabilidad, la visión doble y el habla arrastrada apuntan a toxicidad; las encías crecidas y la hiponatremia son efectos característicos.',
      columnas: ['Señal', 'Qué sugiere', 'Qué haces'],
      filas: [
        ['**Camina inestable, ve doble, habla arrastrado**', 'Toxicidad por fenitoína o carbamazepina [1,3]', 'Consultar hoy; preguntar qué cambió'],
        ['**Encías crecidas**', 'Efecto de la fenitoína [4]', 'Reforzar higiene bucal y remitir a odontología [1]'],
        ['Confusión o caídas en persona mayor', 'Puede ser hiponatremia por carbamazepina', 'Consultar: necesita control de sodio'],
        ['Crisis que reaparecen', 'Falta de adherencia, interacción o dosis baja', 'Revisar adherencia y medicamentos nuevos [3]'],
      ],
      fuente: 'fichas técnicas de fenitoína [1] y carbamazepina [3], y caso de agrandamiento gingival [4].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Con fenitoína, pequeño no significa poco',
      texto: 'El sistema enzimático que la elimina se satura. Por eso un aumento pequeño de dosis puede alargar su vida media y elevar mucho los niveles en sangre. Lo mismo vale al revés: cualquier medicamento nuevo puede desequilibrar ese ajuste fino.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Alguien con un antiepiléptico clásico llega distinto',
      alt: 'Se buscan señales de toxicidad, se pregunta qué cambió y se revisa la boca y la adherencia.',
      preguntas: [
        { pregunta: '¿Camina inestable, ve doble o arrastra las palabras?', respuestas: [
          { cuando: 'Sí', hacer: 'Consultar hoy: puede ser toxicidad, no un problema nuevo [1,3].', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Preguntar por crisis recientes y por efectos molestos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cambió la dosis, la marca, se sumó otro medicamento o hubo alcohol?', respuestas: [
          { cuando: 'Sí', hacer: 'Registrarlo: en este grupo casi todo altera los niveles [1].', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Revisar la boca si toma fenitoína.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Las encías están crecidas o sangran?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir a odontología y reforzar la higiene bucal [1,4].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Confirmar higiene bucal y dejar por escrito cuándo volver.', tono: 'bien' },
        ] },
      ],
      fuente: 'fichas técnicas de fenitoína [1] y carbamazepina [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por qué un aumento pequeño de fenitoína puede causar toxicidad?',
      opciones: [
        { texto: 'Porque el medicamento se acumula en la grasa corporal.', correcta: false, retro: 'El problema no es la distribución, sino la eliminación.' },
        { texto: 'Porque el sistema enzimático que la elimina se satura.', correcta: true, retro: 'Pasado ese punto, pequeños incrementos alargan la semivida y elevan mucho los niveles [1].' },
        { texto: 'Porque se absorbe mejor con el tiempo.', correcta: false, retro: 'La absorción no explica el salto brusco de concentraciones.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un nivel de antiepiléptico sale bajo en alguien sin crisis y sin efectos adversos. ¿Qué corresponde?',
      opciones: [
        { texto: 'Subir la dosis hasta que el número del laboratorio quede dentro del rango.', correcta: false, retro: 'Se trata a la persona, no al número: sin crisis ni efectos, subir solo añade riesgo.' },
        { texto: 'Interpretarlo junto con la clínica.', correcta: true, retro: 'Un nivel bajo puede indicar falta de cumplimiento, mala absorción o interacción [2,3].' },
        { texto: 'Repetir el examen cada semana hasta que suba.', correcta: false, retro: 'Repetir sin una pregunta clínica detrás no aporta información útil.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un medicamento emparentado', texto: 'Qué vigilar al entregar clonazepam y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La primera entrega de fenitoína',
    enunciado: 'Un hombre de 34 años empieza fenitoína tras una crisis. Es su primera vez en la farmacia con este medicamento y nadie le ha explicado nada más allá de la dosis.',
    pasos: [
      { titulo: 'Explica el horario', accion: 'Insistes en tomarla siempre a la misma hora y no saltar dosis.', porque: 'La protección depende de mantener la concentración estable.' },
      { titulo: 'Habla de la boca desde hoy', accion: 'Le explicas que el cepillado cuidadoso y el control odontológico previenen el crecimiento de las encías.', porque: 'La propia ficha pide insistir en la higiene bucal para minimizar ese efecto [1].' },
      { titulo: 'Nombra las señales de alarma', accion: 'Le dices qué es caminar inestable, ver doble o arrastrar las palabras, y que eso se consulta.', porque: 'Son los signos tempranos de toxicidad [1].' },
      { titulo: 'Advierte sobre el alcohol y lo nuevo', accion: 'Le explicas que el alcohol y cualquier medicamento nuevo pueden alterar sus niveles.', porque: 'El consumo agudo puede subirlos y el crónico bajarlos [1].' },
      { titulo: 'Deja la puerta abierta', accion: 'Le pides que vuelva si algo cambia, aunque le parezca menor.', porque: 'En este medicamento, los cambios pequeños importan.' },
    ],
    conclusion: 'Cinco minutos en la primera entrega evitan los dos problemas más frecuentes de este medicamento: la intoxicación silenciosa y unas encías que ya no se pueden recuperar sin cirugía.',
  },
  practica: {
    titulo: 'Sodio bajo y caídas', objetivo: [3],
    enunciado: 'Doña Lastenia, de 78 años, toma carbamazepina desde hace años. En los últimos dos meses se ha caído dos veces, está más confundida y come poco. La familia lo atribuye a la edad.',
    preguntas: ['¿Qué sospechas?', '¿Qué más revisas?', '¿Qué haces?'],
    pistas: ['Hay un electrolito implicado.', 'Mira qué más toma.', 'No es para esperar al control.'],
    solucion: [
      '**Hiponatremia por carbamazepina.** En personas mayores puede manifestarse como confusión, caídas y poco apetito, y se atribuye con frecuencia a la edad.',
      '**Revisas qué más toma**, en especial diuréticos y otros medicamentos que bajan el sodio, y si hubo cambios recientes de dosis.',
      '**La remites para control de sodio**, dejando por escrito los dos episodios de caída y el cambio de comportamiento. No propones suspender el antiepiléptico: esa decisión es médica y la retirada brusca puede provocar crisis [3].',
    ],
  },
  caso: {
    titulo: 'Encías que sangran', objetivo: [3],
    contexto: 'Una joven que toma fenitoína desde hace un año comenta que le sangran las encías al cepillarse y que las siente hinchadas. Le da pena sonreír.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Decirle que es normal con ese medicamento y que no hay nada que hacer.', correcta: false, retro: 'Es un efecto conocido, pero tiene prevención y tratamiento [1,4].' },
      { texto: 'Reforzar la higiene bucal, remitir a odontología y registrar el efecto.', correcta: true, retro: 'La ficha pide insistir en la higiene bucal, y el caso muestra que el tratamiento periodontal resuelve [1,4].' },
      { texto: 'Sugerirle que suspenda la fenitoína hasta que mejore.', correcta: false, retro: 'Suspender un antiepiléptico por su cuenta la deja sin protección.' },
      { texto: 'Recomendar un enjuague y dejarlo así.', correcta: false, retro: 'Un enjuague no sustituye la evaluación odontológica de un agrandamiento ya instalado.' },
    ],
  },
  errores: [
    { error: 'Ajustar fenitoína como si su cinética fuera lineal.', correccion: 'El sistema que la elimina se satura: pequeños cambios elevan mucho los niveles [1].' },
    { error: 'Confundir una intoxicación con un problema neurológico nuevo.', correccion: 'Inestabilidad, visión doble y habla arrastrada son signos típicos de toxicidad [1,3].' },
    { error: 'Dejar la higiene bucal fuera de la consejería.', correccion: 'La ficha pide insistir en ella para minimizar la hiperplasia gingival [1].' },
    { error: 'Tratar el número del laboratorio en vez de a la persona.', correccion: 'Los niveles se interpretan junto con las crisis y los efectos adversos [2].' },
    { error: 'Pasar por alto un cambio entre presentaciones de fenitoína.', correccion: 'La forma ácida contiene cerca de un 8 % más de medicamento y puede exigir ajuste [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significa que la fenitoína tenga cinética saturable?', respuesta: 'Que su enzima se satura y pequeños aumentos de dosis elevan mucho los niveles.' },
    { objetivo: 1, pregunta: '¿Cómo afecta el alcohol a sus niveles?', respuesta: 'El consumo agudo puede subirlos y el crónico puede bajarlos.' },
    { objetivo: 2, pregunta: 'Menciona tres signos de intoxicación.', respuesta: 'Inestabilidad al caminar, visión doble y habla arrastrada.' },
    { objetivo: 3, pregunta: '¿Qué efecto visible produce la fenitoína en la boca?', respuesta: 'Crecimiento de las encías, en parte prevenible con buena higiene bucal.' },
    { objetivo: 3, pregunta: '¿Qué alteración del sodio produce la carbamazepina?', respuesta: 'Hiponatremia, que en personas mayores puede dar confusión y caídas.' },
    { objetivo: 4, pregunta: 'Menciona dos situaciones en que se miden niveles.', respuesta: 'Sospecha de toxicidad con varios medicamentos y verificación del cumplimiento.' },
  ],
  resumen: [
    'La **fenitoína** tiene cinética saturable: pequeños cambios de dosis, grandes cambios en sangre [1].',
    'La intoxicación se reconoce: **inestabilidad, visión doble y habla arrastrada** [1,3].',
    'El crecimiento de las **encías** es visible y en parte prevenible con higiene bucal [1,4].',
    'La **carbamazepina** da mareo, visión doble e hiponatremia.',
    'Los **niveles** se piden por una razón clínica y se interpretan con la persona delante [2,3].',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Epanutin 100 mg cápsulas duras [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/45695/FT_45695.html', url: 'https://cima.aemps.es/cima/dochtml/ft/45695/FT_45695.html' },
    { cita: 'Johannessen Landmark C, Eyal S, Burns ML, Franco V, Johannessen SI. Pharmacological aspects of antiseizure medications: From basic mechanisms to clinical considerations of drug interactions and use of therapeutic drug monitoring. Epileptic Disord. 2023;25(4):454-71.', url: 'https://doi.org/10.1002/epd2.20069' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tegretol 200 mg comprimidos [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html', url: 'https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html' },
    { cita: 'Gupta D, Chowdhary Z, Mehrotra S, Chaudhary B, Bhatnagar A. Multidisciplinary Management of Phenytoin-Induced Gingival Enlargement: A Case Report. Cureus. 2026;18(1):e101660.', url: 'https://doi.org/10.7759/cureus.101660' },
  ],
  keywords: ['fenitoína', 'cinética saturable', 'intoxicación por antiepilépticos', 'hiperplasia gingival', 'carbamazepina', 'hiponatremia', 'monitorización de niveles plasmáticos', 'margen terapéutico estrecho'],
};
