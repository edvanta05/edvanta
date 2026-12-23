/**
 * El caso de Visitación es ficticio, construido para estudiar. También los de la práctica, el ejemplo y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026.
 * Texto completo: Shah 2025 (manejo médico del Graves), Tizianel 2023 (agranulocitosis y qué decirle al paciente),
 *   Andrès 2020 (30 casos), Khan 2023 (271 casos de daño del hígado), Yan 2017 (un caso con ictericia, de donde sale la
 *   descripción de los síntomas), Andersen 2020 (malformaciones) y Singh 2025 (embarazo).
 * Solo resumen: Andersen 2016 (28.998 personas en Dinamarca) y guía europea de Graves de 2018.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   Cambio de propiltiouracilo a metimazol en el embarazo: Shah, desde el segundo trimestre; Singh, puede hacerse
 *     después de la semana 16. No todas las guías obligan a cambiar.
 *   Duración: 12 a 18 meses en las dos guías.
 *
 * Qué no se encontró: una frecuencia única de daño del hígado. Khan cita un estudio con 2,5 %; el registro danés da
 *   0,03 % de falla hepática. Miden cosas distintas: una alteración del examen no es una falla. Se usa la segunda y se
 *   dice qué mide.
 *
 * Cálculos propios: 0,16 % = 16 de cada 10.000; 0,11 % = 11; 0,27 % = 27. 83 % ≈ 8 de cada 10.
 *   Equivalencia aproximada metimazol a propiltiouracilo de 1 a 15-20: 10 mg equivalen a 150-200 mg.
 */
import { shah, andres, eta18, andersen16, tizianel, yan, khan, andersen20, singh } from './fuentes.mjs';

export default {
  titulo: 'Antitiroideos: metimazol y propiltiouracilo; agranulocitosis y hepatotoxicidad',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. En la clase anterior faltaba hormona. Hoy sobra. Y vamos a conocer los medicamentos que la frenan, con una advertencia que cabe en una frase: a veces, un dolor de garganta no es de la garganta.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo frenan la tiroides el metimazol y el propiltiouracilo, reconocer los síntomas que obligan a suspenderlos y consultar ese mismo día, y contar qué se prefiere en cada etapa del embarazo y por qué.',
  gancho: {
    titulo: 'Unas pastillas para la garganta',
    texto: 'Viernes, casi las siete de la noche, en Málaga, Santander. Visitación entra a la droguería con las botas llenas de polvo rojo. Tiene treinta y cuatro años y administra una ladrillera. «Véndame unas pastillas para la garganta», pide, «de las que adormecen». Arde desde ayer y le duele al tragar. Le tocas la mano para darle el vuelto y está hirviendo. Le preguntas si toma algún medicamento. «Uno para la tiroides, hace cinco semanas. Metimazol, creo. Pero eso qué tiene que ver». En esa última frase está toda la clase.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan cajas y una tableta junto a los estantes de medicamentos.',
      pie: 'La pregunta «¿qué más toma?» parece de rutina. En esta historia decide a dónde va Visitación esa noche.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/gammagrafia-de-tiroides-en-graves.webp', ancho: 750, alto: 424, credito: { fuente: 'Chaari I, Idrissi A, Abainou L, et al. Cureus. 2025;17(12):e100076, figura 1', url: 'https://doi.org/10.7759/cureus.100076', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gammagrafía de tiroides. Los dos lóbulos de la glándula se ven grandes, oscuros y parejos sobre un fondo claro.',
      pie: 'Gammagrafía en la enfermedad de Graves. La glándula entera capta el trazador con fuerza y sin huecos. No es un punto el que trabaja de más: es toda.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/medula-sin-precursores-de-neutrofilos.webp', ancho: 750, alto: 216, credito: { fuente: 'Cartucho J, Ruivo A, Bonito I, et al. Cureus. 2025;17(10):e94983, figura 1', url: 'https://doi.org/10.7759/cureus.94983', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Imágenes al microscopio de una muestra de médula ósea, con células moradas dispersas sobre fondo claro.',
      pie: 'Médula ósea de una persona con agranulocitosis. Los autores describen que faltan las células que se convierten en neutrófilos. En este caso la causa fue otro medicamento, la dipirona. Se muestra porque el problema es el mismo: la fábrica de defensas, vacía.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-con-bilis-detenida-por-metimazol.webp', ancho: 600, alto: 236, credito: { fuente: 'Shen C, Zhao CY, Liu F, et al. BMC Gastroenterol. 2010;10:93, figura 3', url: 'https://doi.org/10.1186/1471-230X-10-93', licencia: 'CC BY 2.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos cortes de hígado al microscopio. En el primero, una flecha negra señala tapones de bilis entre las células. En el segundo se ven zonas ensanchadas entre los lobulillos.',
      pie: 'Hígado de una persona de 24 años con falla hepática por metimazol. La flecha señala bilis detenida entre las células. Tenía además una enfermedad del corazón de nacimiento. Por fuera, esa bilis se ve como piel y ojos amarillos.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/aplasia-de-piel-tras-carbimazol.webp', ancho: 800, alto: 809, credito: { fuente: 'McGrath C, O’Hanrahan N, Dennedy MC, et al. JCEM Case Rep. 2023;1(6):luad130, figura 1', url: 'https://doi.org/10.1210/jcemcr/luad130', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuero cabelludo de un recién nacido, visto de cerca. Hay zonas redondeadas sin piel, de color rojizo, rodeadas de pelo fino.',
      pie: 'Aplasia cutis: zonas del cuero cabelludo donde la piel no se formó. La madre había tomado carbimazol, que el cuerpo convierte en metimazol, durante el primer trimestre.',
    },
  ],
  activacion: [
    {
      pregunta: 'De la primera clase de la unidad: ¿cómo salen la TSH y la T4 libre cuando sobra hormona?',
      respuesta: 'La TSH, muy baja. La T4 libre, alta. La hipófisis se calla porque ve hormona de sobra.',
    },
    {
      pregunta: 'Si una ladrillera apaga los hornos hoy, ¿mañana ya no hay ladrillos para vender?',
      respuesta: 'Sí hay: los del patio. Se acaban en unas semanas. Con la hormona guardada en la tiroides pasa algo parecido.',
    },
  ],
  objetivos: [
    'Explicar cómo actúan el metimazol y el propiltiouracilo, y por qué tardan semanas.',
    'Reconocer los síntomas de agranulocitosis y qué se hace ese mismo día.',
    'Reconocer los síntomas de daño del hígado y qué se hace ese mismo día.',
    'Explicar qué antitiroideo se prefiere en cada etapa del embarazo.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Enfermedad de Graves', definicion: 'Las defensas empujan a la tiroides a trabajar sin pausa. Es la causa más frecuente de hipertiroidismo [1].' },
    { icono: 'Pill', termino: 'Metimazol', definicion: 'Antitiroideo de elección fuera del embarazo. Se toma una vez al día. También se llama tiamazol [1].' },
    { icono: 'Pill', termino: 'Propiltiouracilo', definicion: 'El otro antitiroideo. Se prefiere al comienzo del embarazo y en la tormenta tiroidea [1].' },
    { icono: 'ShieldCheck', termino: 'Neutrófilos', definicion: 'Células de la sangre que llegan primero a una infección por bacterias.' },
    { icono: 'AlertTriangle', termino: 'Agranulocitosis', definicion: 'Caída casi total de los neutrófilos. Una infección pequeña puede volverse grave [2].' },
  ],
  mapa: {
    centro: 'Antitiroideos',
    ramas: [
      { titulo: 'Qué hacen', icono: 'Settings', nodos: ['Frenan la fabricación', 'No vacían lo guardado', 'Efecto en 3 a 8 semanas'] },
      { titulo: 'Fiebre o garganta', icono: 'Thermometer', nodos: ['Suspender', 'Hemograma ese día', 'No pasar al otro'] },
      { titulo: 'Ojos amarillos', icono: 'Eye', nodos: ['Suspender', 'Urgencias ese día'] },
      { titulo: 'Embarazo', icono: 'Users', nodos: ['Antes y al comienzo: propiltiouracilo', 'Después: se puede volver a metimazol'] },
    ],
  },
  secciones: [
    {
      titulo: 'Apagar los hornos',
      parrafos: [
        'Antes de resolver la fiebre, veamos qué hace ese medicamento en el cuerpo de Visitación. Hace dos meses empezó a adelgazar, a sudar y a sentir el corazón en la garganta. Le encontraron **enfermedad de Graves**. Sus propias defensas le estaban dando la orden a la tiroides, sin parar [1].',
        'El metimazol frena la enzima que une el yodo a la proteína con la que se arma la hormona. Sin ese paso no hay T4 ni T3 nuevas [1]. Es como apagar los hornos de la ladrillera. Y ella lo entendería mejor que tú: apagar los hornos **no vacía el patio**. Queda hormona ya hecha y guardada, que sigue saliendo.',
        'Por eso hacen falta entre **tres y ocho semanas** para que los exámenes lleguen a lo normal [1]. Mientras tanto suele acompañarse de un betabloqueador, que calma el temblor y el pulso rápido sin tocar la glándula [1].',
        'El propiltiouracilo apaga los mismos hornos y hace algo más: dificulta que la T4 se convierta en T3 fuera de la tiroides [1]. Suena mejor, pero pierde en lo demás. Se toma tres veces al día y tiene más riesgo de dañar gravemente el hígado. Por eso, si no hay embarazo, el elegido suele ser el metimazol [1].',
        'El tratamiento dura, por lo general, de doce a dieciocho meses [1,3]. Se controla con T4 libre y T3 cada dos a seis semanas al comienzo. La TSH no sirve al principio: puede seguir apagada varios meses aunque la hormona ya esté en orden [1].',
      ],
    },
    {
      titulo: 'La garganta que no era gripa',
      parrafos: [
        'Volvemos al mostrador. Cinco semanas de metimazol, fiebre y dolor al tragar. Lo más probable es que sea una infección corriente. Pero hay una posibilidad pequeña que no se puede dejar para el lunes.',
        'En unas pocas personas, el antitiroideo hace desaparecer los **neutrófilos**. Son las células que llegan primero cuando entra una bacteria. Sin ellas, una garganta irritada puede terminar en una infección de la sangre. Eso es la agranulocitosis.',
        'Es rara. En Dinamarca siguieron a casi veintinueve mil personas que habían usado estos medicamentos. Les pasó a **dieciséis de cada diez mil**. Fue más frecuente con propiltiouracilo que con metimazol. Y ocho de cada diez casos de efectos graves llegaron en los primeros tres meses [4]. Visitación está justo en esa ventana.',
        'En un hospital de Francia revisaron treinta casos. Cuatro de cada diez llegaron con la garganta inflamada. Uno de cada cinco, solo con fiebre. Más de la cuarta parte tuvo una infección severa en el hospital, y murieron dos [2].',
        'La conducta es la misma en las fuentes que la describen. Ante **fiebre, dolor de garganta o las dos**: se suspende el antitiroideo, se hace un hemograma **de inmediato** y la ve un médico [5]. No mañana. No si sigue igual. Y no se tapa con pastillas que adormecen. Solo esconderían la señal.',
        '¿Y vigilar con un hemograma cada semana para adelantarse? En Estados Unidos no se hace de rutina. La caída es brusca, y un examen normal el lunes no promete nada para el jueves [1]. Lo que protege es que la persona sepa. Por eso se explica el primer día y **por escrito** [1].',
      ],
    },
    {
      titulo: 'Cuando el aviso es amarillo',
      parrafos: [
        'La segunda urgencia avisa por otro lado. Los ojos se ponen amarillos. La orina, oscura como panela derretida. Las heces, claras. Pica todo el cuerpo y no hay brote que lo explique [6]. Es el hígado.',
        'También es raro. En el registro danés hubo falla del hígado en unas tres de cada diez mil personas [4]. Pero cuando ocurre es serio. Una revisión reunió doscientos setenta y un casos de daño por estos medicamentos. La mayoría se recuperó del todo, en general en mes y medio. **Doce de cada cien murieron**, y seis necesitaron un trasplante [7].',
        'Esas cifras asustan más de lo que deben, y conviene saber por qué. Salen de casos publicados, y se publica lo grave. No son el riesgo de quien empieza el tratamiento. Son una razón para no perder tiempo cuando aparece el aviso.',
        'El metimazol suele detener la bilis, y tiende a dar la cara más temprano, hacia el primer mes. El propiltiouracilo ataca más a las células, tarda un poco más y deja los peores desenlaces [7].',
        'Con cualquiera de los dos se hace lo mismo: **suspender de inmediato** y evaluar el hígado ese día [7]. Hay un matiz que complica las cosas. El hipertiroidismo sin tratar también puede poner amarilla a una persona [6]. Distinguirlo es trabajo del hospital. El tuyo es no mandarla a la casa.',
      ],
    },
    {
      titulo: 'Si hay un bebé en los planes',
      parrafos: [
        'Mientras esperan el transporte, Visitación suelta algo que no había dicho. Quería quedar en embarazo este año. Ese dato habría cambiado la conversación desde el primer día.',
        'Empecemos por lo que no se discute. Un hipertiroidismo fuerte sin tratar es peligroso para la madre y para el bebé: más pérdidas, partos antes de tiempo, presión alta [1]. Así que en el embarazo también se trata. Dejar todo «para no hacerle daño» puede hacer más daño.',
        'La pregunta es con cuál. Entre las semanas seis y diez se forman los órganos, y ahí está el mayor riesgo [8]. El metimazol se ha asociado con defectos de la piel del cuero cabelludo, de la nariz y del esófago [1]. El propiltiouracilo también se asocia con malformaciones, pero suelen ser menos graves [8]. Por eso, **antes de concebir y en el primer trimestre, se prefiere propiltiouracilo** [1,9].',
        'Después cambia la balanza. Los órganos ya están formados, y lo que pesa es el hígado de la madre. Entonces se puede volver al metimazol. Una revisión estadounidense lo plantea desde el segundo trimestre [1]. Una británica, después de la semana dieciséis [9]. La fecha exacta la pone quien la trata.',
        'Fíjate en el problema práctico. Cuando una mujer descubre el embarazo, muchas veces ya va por la semana cinco o seis. Cambiar en ese momento puede llegar tarde [8]. La pregunta «¿piensa quedar en embarazo?» se hace **al entregar la primera caja**, no cuando ya hay prueba positiva.',
      ],
    },
    {
      titulo: 'Ni el uno ni el otro',
      parrafos: [
        'No le vendiste las pastillas. Le dijiste, despacio y mirándola: «Esto puede ser una gripa. También puede ser que el medicamento le haya bajado las defensas. No se tome la dosis de mañana. Necesita un hemograma hoy, no el lunes». Le escribiste el nombre, la dosis y la fecha de inicio en un papel. Y llamaste al hospital para avisar que iba.',
        'El hemograma mostró que casi no le quedaban neutrófilos. Se quedó hospitalizada, con antibióticos por la vena. En los casos descritos, las defensas tardan alrededor de una semana en volver [2]. A ella le tomó nueve días.',
        'Al salir trajo una duda lógica: «¿Y si me pasan al otro?». No. Los dos se parecen tanto que quien hizo agranulocitosis con uno puede repetirla con el otro. **El segundo queda contraindicado** [5]. Se busca un camino distinto: yodo radiactivo o cirugía [1]. Cuál conviene, y cómo encaja con sus planes de embarazo, lo decide con endocrinología.',
        'Le ayudaste con algo más pequeño. En su historia y en una tarjeta para la billetera quedó escrito: «Agranulocitosis por metimazol. No usar propiltiouracilo».',
        'Meses después mandó a un trabajador de la ladrillera por un jarabe para la tos. Traía un papel doblado con la letra de ella: «Pregúntele primero qué más toma».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Dónde frena cada uno',
      alt: 'Esquema de la fabricación de hormona tiroidea: el metimazol y el propiltiouracilo frenan la enzima; la hormona guardada sigue saliendo; el propiltiouracilo además frena el paso de T4 a T3.',
      origen: 'Llega yodo a la tiroides',
      nodos: [
        { icono: 'Settings', titulo: 'Enzima TPO', efecto: 'Frenada por los dos', texto: 'No se arma hormona nueva.', tono: 'bien' },
        { icono: 'Package', titulo: 'Hormona guardada', efecto: 'Sigue saliendo', texto: 'Por eso el efecto tarda de 3 a 8 semanas.', tono: 'alerta' },
        { dibujo: 'celula', titulo: 'Tejidos', efecto: 'Paso de T4 a T3', texto: 'Aquí también frena el propiltiouracilo.', tono: 'normal' },
        { dibujo: 'corazon', titulo: 'Corazón y manos', efecto: 'Pulso rápido, temblor', texto: 'Los calma el betabloqueador mientras tanto.', tono: 'normal' },
      ],
      resultado: 'La hormona baja en semanas. La TSH tarda meses en despertar.',
      fuente: 'Shah et al., 2025 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Metimazol y propiltiouracilo, lado a lado',
      alt: 'Tabla que compara metimazol y propiltiouracilo: cuándo se prefiere, tomas al día, agranulocitosis, hígado y embarazo.',
      columnas: ['Qué se compara', 'Metimazol', 'Propiltiouracilo'],
      filas: [
        ['Se prefiere', 'Casi en todas las personas adultas', 'Comienzo del embarazo y tormenta tiroidea'],
        ['Tomas', 'Una al día', 'Tres al día'],
        ['Agranulocitosis', '11 de cada 10.000', '27 de cada 10.000'],
        ['Hígado', 'Suele detener la bilis', 'Daña más las células; más grave'],
        ['Primer trimestre', 'Se evita', 'Se prefiere'],
      ],
      nota: 'Metimazol y tiamazol son el mismo medicamento. Como referencia, 10 mg de metimazol equivalen a unos 150 a 200 mg de propiltiouracilo. El cambio lo hace el médico.',
      fuente: 'Shah et al., 2025 [1]; frecuencias: Andersen et al., 2016, resumen [4]; hígado: Khan et al., 2023 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Toma un antitiroideo y se siente mal',
      alt: 'Flujo de decisión: fiebre o dolor de garganta lleva a suspender y hacer hemograma ese día; ojos amarillos u orina oscura lleva a suspender y urgencias; picazón leve sin otros signos lleva a consulta pronta.',
      preguntas: [
        {
          pregunta: '¿Tiene fiebre, dolor de garganta o las dos cosas?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Suspender. Hemograma y médico hoy mismo.', tono: 'alto' },
            { cuando: 'No', hacer: 'Mírale los ojos y pregunta por la orina.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Ojos o piel amarillos, orina oscura, heces claras o picazón en todo el cuerpo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Suspender. Urgencias hoy, con la caja en la mano.', tono: 'alto' },
            { cuando: 'No', hacer: 'Revisa si es una molestia menor.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Molestia de estómago o picazón leve, sin nada más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es de las molestias frecuentes. Llama al médico y cuéntalo.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Repasa las dos alarmas y pregunta por planes de embarazo.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Suspender aquí significa no tomar la próxima dosis mientras la valora un médico ese mismo día. No es dejar el tratamiento por cuenta propia.',
      fuente: 'Tizianel et al., 2023 [5]; Khan et al., 2023 [7]; síntomas del hígado: Yan et al., 2017 [6]; molestias menores: Shah et al., 2025 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Qué se prefiere, de los planes al parto',
      alt: 'Línea de tiempo del embarazo con el antitiroideo preferido en cada etapa y la razón.',
      hitos: [
        { cuando: 'Antes de concebir', titulo: 'Propiltiouracilo', texto: 'Se cambia con tiempo, no después de la prueba.', tono: 'bien' },
        { cuando: 'Semanas 6 a 10', titulo: 'La ventana más delicada', texto: 'Se forman los órganos. Se evita el metimazol.', tono: 'alto' },
        { cuando: 'Primer trimestre', titulo: 'Propiltiouracilo', texto: 'La dosis más baja que controle.', tono: 'bien' },
        { cuando: 'Segundo trimestre', titulo: 'Se puede volver a metimazol', texto: 'Para cuidar el hígado de la madre. Una fuente dice desde el comienzo; otra, después de la semana 16.', tono: 'alerta' },
        { cuando: 'Tercer trimestre', titulo: 'Metimazol, si aún hace falta', texto: 'A veces la enfermedad se calma y el médico puede retirarlo.', tono: 'normal' },
      ],
      fuente: 'Andersen y Andersen, 2020 [8]; Shah et al., 2025 [1]; Singh y Boelaert, 2025 [9].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'Fiebre o garganta con antitiroideo: hoy',
      texto: 'No se toma la dosis que sigue. Hemograma y médico el mismo día, aunque parezca una gripa.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'El otro no es el plan B',
      texto: 'Tras una agranulocitosis con uno de los dos, el otro queda contraindicado. Debe quedar escrito donde cualquiera lo vea.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer toma metimazol hace siete semanas. Anoche tuvo 38,6 grados y hoy amaneció sin fiebre. Su hemograma de hace diez días estaba perfecto. ¿Qué haces?',
      opciones: [
        { texto: 'Te tranquilizas: el hemograma es reciente y ya no hay fiebre', correcta: false, retro: 'La caída puede ser brusca. Un examen de hace diez días no habla de hoy.' },
        { texto: 'Le pides suspender la dosis y hacerse otro hemograma hoy', correcta: true, retro: 'Eso es. La fiebre cuenta aunque haya cedido. El examen que decide es el de hoy.' },
        { texto: 'Le das acetaminofén y le propones esperar a ver si repite', correcta: false, retro: 'Bajaría la fiebre y con ella la señal. Mientras tanto, la infección podría avanzar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre lleva dos meses con propiltiouracilo. «Me pica todo y estoy orinando del color del tinto», dice. No tiene fiebre. ¿Qué piensas primero?',
      opciones: [
        { texto: 'En el hígado: suspende y va hoy a urgencias', correcta: true, retro: 'Correcto. Picazón sin brote y orina oscura apuntan a la bilis. Con propiltiouracilo el daño puede ser más grave.' },
        { texto: 'En una alergia: le sirve un antihistamínico', correcta: false, retro: 'Una alergia no oscurece la orina. El antihistamínico callaría un aviso importante.' },
        { texto: 'En poca agua: que tome dos litros y espere', correcta: false, retro: 'La falta de agua no da picazón en todo el cuerpo. Esperar es lo que no conviene.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Por qué se prefiere propiltiouracilo al comienzo del embarazo si es el que más daña el hígado?',
      opciones: [
        { texto: 'Porque no atraviesa la placenta y el bebé no lo recibe', correcta: false, retro: 'No es así. También se asocia con malformaciones, aunque suelen ser menos graves.' },
        { texto: 'Porque funciona más rápido y basta una toma en la noche', correcta: false, retro: 'Es lo contrario: se toma tres veces al día.' },
        { texto: 'Porque el metimazol se asocia con defectos más graves', correcta: true, retro: 'Sí. En esas semanas pesa más la formación del bebé. Después pesa más el hígado de la madre.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Un caso para decidir',
      texto: 'Aquí hay otra persona con Graves y otras decisiones: qué elegir, cuánto tiempo y qué hacer después. Resuélvelo paso a paso.',
      boton: 'Resolver el caso de Graves', ruta: '/casos-clinicos/hipertiroidismo',
    },
    {
      titulo: 'El acompañante de las primeras semanas',
      texto: 'Mientras el antitiroideo hace efecto, el pulso lo calma un betabloqueador. Mira en quién no se puede usar.',
      boton: 'Abrir metoprolol', ruta: '/vademecum/metoprolol',
    },
  ],
  ejemploResuelto: {
    titulo: 'La primera caja',
    enunciado: 'Una mujer de 28 años trae su primera fórmula: metimazol de 20 mg, una vez al día, y propranolol. Tiene Graves recién diagnosticado. Hay tres personas en la fila y cuentas con dos minutos.',
    pasos: [
      { titulo: 'Pregunta lo que cambia todo', accion: '«¿Está en embarazo o lo está buscando?». Responde que quizás el próximo año.', porque: 'Si la respuesta fuera sí, llamas al médico antes de entregar.' },
      { titulo: 'Pon la expectativa', accion: 'Le dices que la mejoría de fondo llega en 3 a 8 semanas, y que el propranolol ayuda antes.', porque: 'Quien espera un efecto inmediato lo abandona a los ocho días.' },
      { titulo: 'Da la primera alarma', accion: '«Fiebre o dolor de garganta: no tome la siguiente, y hemograma ese día».', porque: 'La mayoría de los casos graves llega en los primeros tres meses.' },
      { titulo: 'Da la segunda', accion: '«Ojos amarillos, orina oscura o picazón en todo el cuerpo: lo mismo, a urgencias».', porque: 'Ante un daño del hígado, el medicamento se suspende de inmediato.' },
      { titulo: 'Escríbelo', accion: 'Cuatro renglones en la caja y una foto con el celular de ella.', porque: 'A las tres de la mañana, con fiebre, no se va a acordar de ti. Va a mirar la caja.' },
      { titulo: 'Compruébalo', accion: '«Cuénteme con sus palabras qué haría si le da fiebre un domingo».', porque: 'Si duda, repites. Es la parte que puede salvarle la vida.' },
    ],
    conclusion: 'Fueron dos minutos y cuatro renglones. Ningún examen de rutina reemplaza eso.',
  },
  practica: {
    titulo: 'Tres mensajes de WhatsApp', objetivo: [1, 2, 3, 4],
    enunciado: 'Abres el teléfono de la farmacia. Mensaje A: «Llevo diez días con metimazol y sigo temblando, ¿lo dejo?». Mensaje B: «Tomo metimazol y hoy me salió positiva la prueba de embarazo». Mensaje C: «Hace dos meses tomo propiltiouracilo. Me duele al tragar y tengo escalofrío».',
    preguntas: [
      '¿Cuál contestas primero y por qué?',
      '¿Qué le respondes a cada persona?',
      '¿Cuál de las tres puede seguir tomando el medicamento esta noche sin hablar con el médico?',
    ],
    pistas: [
      'Escalofrío casi siempre quiere decir fiebre.',
      'Diez días es menos de lo que tarda en vaciarse el patio.',
    ],
    solucion: [
      'Primero C. La garganta y el escalofrío, con dos meses de tratamiento, pueden ser una agranulocitosis. No toma la próxima dosis y va hoy por un hemograma y un médico.',
      'Después B, el mismo día. Que llame ya a su médico: en estas semanas se prefiere propiltiouracilo. No lo suspende por su cuenta, porque el hipertiroidismo sin control también le hace daño al bebé.',
      'A puede seguir. Diez días es pronto: hacen falta de 3 a 8 semanas. Le preguntas si le formularon un betabloqueador y le repites las dos alarmas.',
      'Si A contara dolor en el pecho, ahogo o el pulso desbocado en reposo, también iría a urgencias.',
    ],
  },
  caso: {
    titulo: 'El cambio que parecía lógico', objetivo: 2,
    contexto: 'Un hombre de 52 años tuvo agranulocitosis con metimazol y ya se recuperó. Llega con una fórmula nueva de propiltiouracilo, hecha en otra ciudad. Dice que allá no contó lo que le había pasado: «Me pidieron la lista de lo que tomo, y ese ya no lo tomo».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La entregas y le explicas las dos señales de alarma otra vez', correcta: false, retro: 'Explicar alarmas no basta cuando el medicamento está contraindicado.' },
      { texto: 'La entregas con la mitad de la dosis durante el primer mes', correcta: false, retro: 'Bajar la dosis no evita la reacción cruzada. Además, la dosis no la cambia la farmacia.' },
      { texto: 'No la entregas y llamas a quien la formuló para contarle', correcta: true, retro: 'Correcto. Quien hizo agranulocitosis con uno no recibe el otro. Ese médico no lo sabía, y tú sí.' },
    ],
  },
  errores: [
    { error: 'Vender algo para la garganta sin preguntar qué más toma.', correccion: 'Con un antitiroideo, fiebre o dolor de garganta obligan a un hemograma ese día [5].' },
    { error: 'Confiar en un hemograma de la semana pasada.', correccion: 'La agranulocitosis puede aparecer de golpe [1]. Vale el examen de hoy.' },
    { error: 'Pasar al otro antitiroideo después de una agranulocitosis.', correccion: 'Hay reacción cruzada: el otro queda contraindicado [5].' },
    { error: 'Suspender todo en el embarazo «para proteger al bebé».', correccion: 'El hipertiroidismo sin tratar también lo pone en riesgo [1]. Se cambia, con el médico.' },
    { error: 'Mirar la TSH al mes para saber si el metimazol funciona.', correccion: 'La TSH puede seguir baja varios meses. Al comienzo se miran la T4 libre y la T3 [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el metimazol tarda semanas en notarse?', respuesta: 'Porque frena la hormona nueva, pero la que ya estaba guardada sigue saliendo.' },
    { objetivo: 2, pregunta: 'Toma metimazol y tiene fiebre. ¿Cuáles son los dos pasos de hoy?', respuesta: 'No tomar la dosis que sigue y hacerse un hemograma con valoración médica el mismo día.' },
    { objetivo: 3, pregunta: 'Nombra tres avisos de daño del hígado.', respuesta: 'Ojos o piel amarillos, orina oscura, heces claras o picazón en todo el cuerpo.' },
    { objetivo: 4, pregunta: '¿Qué antitiroideo se prefiere en el primer trimestre y cuál se puede usar después?', respuesta: 'Propiltiouracilo en el primero. Después se puede volver a metimazol, para cuidar el hígado de la madre.' },
  ],
  resumen: [
    'Los dos antitiroideos frenan la fabricación de hormona. El efecto pleno tarda de tres a ocho semanas.',
    'Fiebre o dolor de garganta: suspender, hemograma y médico ese mismo día.',
    'Ojos amarillos, orina oscura o picazón en todo el cuerpo: suspender y urgencias.',
    'Tras una agranulocitosis no se usa el otro antitiroideo.',
    'Propiltiouracilo antes de concebir y en el primer trimestre. La pregunta se hace con la primera caja.',
  ],
  referencias: [shah, andres, eta18, andersen16, tizianel, yan, khan, andersen20, singh],
  keywords: ['metimazol', 'tiamazol', 'propiltiouracilo', 'agranulocitosis', 'antitiroideos', 'enfermedad de Graves', 'hepatotoxicidad por propiltiouracilo', 'hipertiroidismo en el embarazo'],
};
