/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía AGA de Crohn (2025), resumen de la guía BSG 2025,
 *     consenso australiano (Leong 2025), guía canadiense de vacunas vivas (2021),
 *     Turbayne 2022, CPIC 2025, Sousa 2024, Kenawi 2026, reemergencia de fiebre
 *     amarilla en Colombia (Cuéllar-Sáenz 2025) y Espinosa 2023 (MIPRES);
 *   resumen: SONIC (2010), PANTS (2019), Keane (2001) y guía AGA de hepatitis B
 *     (2025); Lemaitre 2017 y Kotlyar 2011 (linfoma);
 *     letalidad de la fiebre amarilla, 2024-2026 (Vásquez-Serna 2026).
 *
 * Sistema de salud: solo se afirma lo que dice Espinosa 2023 (lista explícita de
 * beneficios, pedidos caso por caso por MIPRES, lista de exclusiones). No se pudo
 * abrir una norma ni un listado que diga si infliximab o azatioprina están
 * cubiertos para esta indicación, ni plazos de autorización: la clase no lo
 * afirma y pide verificarlo.
 *
 * Sin fuente abierta: cuánto esperar entre el inicio del tratamiento de la
 * tuberculosis latente y la primera dosis, y cuántas semanas entre una vacuna viva
 * y el inmunosupresor. La clase dice que lo define el equipo.
 *
 * El paciente, sus resultados y su recorrido son inventados.
 *
 * Cálculos propios: 5 × 72 = 360 mg, 4 viales de 100 mg; 2 × 72 = 144 mg;
 * 25 a 33 % de 144 = 36 a 48 mg; 50 ÷ 72 = 0,69 mg/kg; semanas 0, 2, 6 y 14.
 * En la práctica: 5 × 58 = 290 mg, 3 viales; 2 × 58 = 116 mg.
 */
import { AGACROHN, BSGCROHN, SONIC, PANTS, LINFOMA, HEPATOESPLENICO, LEONG, KEANE, VHBAGA, FIEBREAMARILLA, FALETALIDAD, CAG, TURBAYNE, CPIC, EMBARAZO, MIPRES } from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: inicio de infliximab con azatioprina en el sistema de salud colombiano',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Esta es la última clase de la unidad y es distinta: un solo paciente, de principio a fin. Todo lo que aprendiste va a aparecer desordenado, como aparece en la vida. Tu trabajo es ponerlo en orden antes de la primera dosis.' },
  objetivo: 'El objetivo de esta clase es que acompañes el inicio de infliximab con azatioprina desde la fórmula hasta la segunda infusión: qué revisar, qué detener, qué autorizar y qué dejar escrito.',
  gancho: {
    titulo: 'Una carpeta con café',
    texto: 'La carpeta llega con una mancha de café, y no es casualidad. Yesid recoge café en una finca del Líbano, en el Tolima. Tiene veintinueve años, setenta y dos kilos, que antes eran ochenta y cuatro, y enfermedad de Crohn. Bajó en bus hasta Ibagué con dos fórmulas: infliximab y azatioprina. El gastroenterólogo escribió «iniciar pronto». Yesid pregunta si se puede hoy, porque el bus de regreso sale a las tres. Tú abres la carpeta y empiezas a leer. En la tercera página dice que toma alopurinol. En la quinta, donde deberían estar las pruebas de tuberculosis, no hay nada.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un farmacéutico lee con atención una caja de medicamento frente a los estantes de la farmacia.',
      pie: 'Leer antes de entregar. En este caso, casi todo lo importante estaba en lo que faltaba.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/torax-antes-de-infliximab.webp', ancho: 1400, alto: 1190,
      alt: 'Radiografía de tórax normal: los dos pulmones se ven oscuros y limpios.',
      pie: 'Radiografía de un hombre de treinta y dos años con colitis ulcerosa, antes de recibir infliximab. No muestra nada anormal, y su prueba de tuberculosis en sangre también era negativa. Mírala bien y compárala con la que sigue.',
      credito: { fuente: 'Kenawi A, Zahid N, Humeda M, et al. Cureus. 2026;18(10):e117581, figura 2', url: 'https://doi.org/10.7759/cureus.117581', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/torax-tuberculosis-miliar-con-infliximab.webp', ancho: 1400, alto: 1236,
      alt: 'Radiografía de tórax con los dos pulmones llenos de puntos claros muy pequeños; cuatro flechas naranjas los señalan.',
      pie: 'El mismo hombre, después de dos dosis de infliximab. Los puntos que señalan las flechas son tuberculosis diseminada. Llegó con tos seca, sudores en la noche y tres kilos menos. Un tamizaje negativo baja la sospecha, no la borra. Es un solo caso y sirve para no confiarse, no para calcular el riesgo.',
      credito: { fuente: 'Kenawi A, Zahid N, Humeda M, et al. Cureus. 2026;18(10):e117581, figura 1', url: 'https://doi.org/10.7759/cureus.117581', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/fiebre-amarilla-colombia-2024-2025.webp', ancho: 600, alto: 827,
      alt: 'Mapa de Colombia por departamentos. En naranja aparecen Tolima, Caldas, Huila, Meta, Caquetá y Putumayo.',
      pie: 'Fiebre amarilla en Colombia. En verde, departamentos con casos en otras épocas. En amarillo, los que tuvieron en 2024 y 2025. En naranja, los que están en los dos grupos; ahí queda el Tolima. El mapa muestra dónde hubo casos hasta septiembre de 2025, no el riesgo de hoy: consulta el boletín vigente.',
      credito: { fuente: 'Cuéllar-Sáenz JA, Rodríguez-Morales AJ, Faccini-Martínez ÁA. Emerg Infect Dis. 2025;31(12):2209–15, figura 1', url: 'https://doi.org/10.3201/eid3112.251209', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de leer: ¿qué cuatro cosas buscarías en la carpeta de alguien que va a empezar infliximab?',
      respuesta: 'Tuberculosis, hepatitis B, vacunas e infecciones activas. Con azatioprina se suman la TPMT, el hemograma, las pruebas hepáticas y el alopurinol.',
    },
    {
      pregunta: 'Si todo está bien formulado, pero la segunda dosis llega tres semanas tarde, ¿qué puede pasar?',
      respuesta: 'Baja el nivel del medicamento y el cuerpo tiene más oportunidad de fabricar anticuerpos. Se puede perder un tratamiento que iba bien.',
    },
  ],
  objetivos: [
    'Comprobar que la combinación de infliximab y azatioprina está bien indicada.',
    'Completar e interpretar el tamizaje de tuberculosis y hepatitis B, y decidir qué hacer con las vacunas.',
    'Resolver la dosis de azatioprina en alguien que toma alopurinol.',
    'Organizar la autorización, la dispensación y las fechas para que el tratamiento no se interrumpa.',
  ],
  conceptos: [
    { icono: 'Bug', termino: 'Tuberculosis latente', definicion: 'La bacteria está en el cuerpo, dormida. No hay síntomas ni contagio, pero puede despertar.' },
    { icono: 'TestTube', termino: 'IGRA', definicion: 'Un examen de sangre que mide si los linfocitos reconocen la bacteria de la tuberculosis.' },
    { icono: 'Puzzle', termino: 'Terapia combinada', definicion: 'Un anti-TNF más un inmunomodulador. El segundo protege al primero de los anticuerpos.' },
    { icono: 'FileCheck', termino: 'Autorización', definicion: 'El permiso del asegurador para que un servicio o medicamento se entregue. Tiene fecha y cantidad.' },
    { icono: 'Repeat', termino: 'Continuidad', definicion: 'Que cada dosis llegue en su fecha. En un biológico, eso también es eficacia.' },
  ],
  mapa: {
    centro: 'De la fórmula a la segunda infusión',
    ramas: [
      { titulo: 'Indicación', icono: 'Target', nodos: ['Crohn moderado a grave', 'Corticoides que no bastan', 'Combinación con respaldo'] },
      { titulo: 'Tamizaje', icono: 'Search', nodos: ['Tuberculosis: IGRA y radiografía', 'Hepatitis B: tres marcadores', 'Vacunas y zona de fiebre amarilla'] },
      { titulo: 'Interacción', icono: 'AlertTriangle', nodos: ['Alopurinol más azatioprina', 'TPMT y NUDT15', 'Hemograma cada dos semanas'] },
      { titulo: 'Sistema', icono: 'FileCheck', nodos: ['Autorizar todas las dosis', 'Un responsable y un teléfono', 'Fechas escritas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primera pregunta: ¿es el tratamiento correcto?',
      parrafos: [
        'No empieces por la dosis. Empieza por la razón.',
        'Yesid tiene inflamados el íleon y el colon derecho, con úlceras profundas en la colonoscopia. Lleva nueve semanas con prednisona y cada vez que baja de quince miligramos vuelve al baño ocho veces. Su calprotectina está en 1.200. Una muestra descartó infección en el intestino. Hay enfermedad, está activa y el corticoide ya no alcanza.',
        'Para un Crohn así, la guía estadounidense recomienda infliximab, y sugiere sumarle una tiopurina si la persona nunca la ha usado [1]. La británica aconseja lo mismo [2]. En el ensayo que las comparó, la pareja dejó sin corticoides y en remisión a más personas que cada medicamento solo [3]. Parte de la explicación está en los anticuerpos: con un inmunomodulador al lado, aparecen menos [4].',
        'La pareja también tiene un precio, y Yesid merece oírlo. En una cohorte francesa, el linfoma apareció en 0,95 de cada mil personas al año con los dos medicamentos. Sin ellos, en 0,26 [5]. Es poco frecuente y es real.',
        'Hay una forma todavía más rara y casi siempre mortal, el linfoma hepatoesplénico. Una revisión reunió 36 casos en personas con enfermedad inflamatoria intestinal. Todas habían recibido una tiopurina, sola o con infliximab. Casi todas eran hombres y la mayoría no había cumplido 35 años [6]. Yesid tiene veintinueve. Los autores piden reservar la pareja, en hombres jóvenes, para cuando el beneficio es claro. Con úlceras profundas y sin poder dejar la prednisona, el equipo decidió que lo era. Pero lo decidió con él, y no a sus espaldas.',
        'Por eso se agrega al tamizaje el virus de Epstein-Barr, sobre todo cuando habrá una tiopurina [7]. Y por eso, más adelante, se conversa si la azatioprina todavía hace falta.',
        'Entonces la fórmula tiene sentido. **Que un tratamiento sea correcto no quiere decir que se pueda empezar hoy.** Yesid mira el reloj. Le dices que el bus de las tres sí lo va a alcanzar, pero sin infusión. Y le explicas por qué, con la carpeta abierta entre los dos.',
      ],
    },
    {
      titulo: 'La página cinco',
      parrafos: [
        'No hay prueba de tuberculosis. Nunca le hicieron una. Le preguntas con quién vive y con quién trabaja. Hace dos años compartió el cuarto de la cosecha con un hombre que tosía y que después estuvo en tratamiento «como seis meses». Nadie le dijo a Yesid que se hiciera un examen.',
        'Cuando salieron los primeros casos de tuberculosis con infliximab, muchos aparecieron con tres infusiones o menos [8]. No hay margen para averiguarlo después.',
        'Se piden dos cosas: una prueba en sangre o en la piel, y una radiografía de tórax [7]. A la semana llega el resultado. La prueba en sangre es positiva. La radiografía está limpia. No tiene tos, ni fiebre, ni sudores. El peso lo perdió por el Crohn, aunque eso también había que pensarlo.',
        'Es una tuberculosis latente. No está enfermo de tuberculosis, pero la lleva. El consenso es claro en el orden: primero se descarta la forma activa, y el tratamiento de la latente se empieza antes que el inmunosupresor [7]. ¿Cuánto antes? Lo definen el gastroenterólogo y el infectólogo según el esquema y la urgencia. Tú no pones esa fecha. Tú evitas que la infusión se adelante a ella.',
        'Y ten en cuenta la otra trampa. Si la prueba hubiera salido indeterminada, eso no es un negativo. Pasa mucho con la prednisona encima, y se repite [7].',
      ],
    },
    {
      titulo: 'El hígado, las vacunas y el mosquito',
      parrafos: [
        'La hepatitis B se busca con tres marcadores [9]. A Yesid le salieron los tres negativos. No tiene el virus, nunca lo tuvo y tampoco está protegido. La vacuna no es viva. Se empieza hoy mismo, sin esperar nada. Con ella van la influenza y el neumococo.',
        'Falta una pregunta que en otra ciudad quizá no harías. Entre 2024 y septiembre de 2025 se confirmaron en Colombia 132 casos de fiebre amarilla, y 112 fueron en el Tolima [10]. Para enero de 2026 los casos notificados, entre probables y confirmados, ya eran 164. Setenta personas murieron [11]. Yesid trabaja en el monte de ese departamento. Y no está vacunado.',
        'La vacuna funciona. También está viva. Él lleva nueve semanas con prednisona y va para dos inmunosupresores. Ponérsela podría ser peligroso; el consenso la contraindica en esa situación [7]. Es una lástima que duele, porque hace un año habría sido fácil.',
        '¿Qué queda? Bastante. Infectología valora su caso. Los demás de la casa se vacunan si pueden. Repelente, manga larga y toldillo dejan de ser un consejo de afiche. Y se habla con el patrón: durante la cosecha, Yesid va a trabajar en la secadora del pueblo y no en el cafetal del monte.',
        'La triple viral y la varicela también son vivas y siguen la misma regla [12]. Se anota lo que tiene y lo que no, para que nadie se las ponga por entusiasmo.',
      ],
    },
    {
      titulo: 'Dos médicos, una enzima',
      parrafos: [
        'Vuelve a la tercera página. Alopurinol, trescientos miligramos, desde hace dos años, por gota. Lo formuló un médico del pueblo que no sabía del Crohn. La azatioprina la formuló un especialista que no preguntó por la rodilla.',
        'La dosis escrita es de ciento cincuenta miligramos al día. Con alopurinol, esa cantidad puede apagarle la médula. El alopurinol bloquea una enzima que inactiva la azatioprina, y el metabolito activo se acumula [13].',
        'Hay dos salidas, y las dos son legítimas. Una es revisar si todavía necesita el alopurinol. La otra es conservarlo y bajar la azatioprina a una cuarta o una tercera parte de la dosis por peso [13]. Haces la cuenta con el médico al teléfono. A dos miligramos por kilo le tocarían 144. La cuarta parte son 36. La tercera, 48. Acuerdan una tableta de cincuenta.',
        'Eso solo funciona con vigilancia. Hemograma y pruebas hepáticas cada dos semanas en las primeras ocho [13]. También piden la TPMT, y la NUDT15 si el laboratorio la hace, antes de la primera tableta. Si una de las dos casi no funciona, no hay dosis pequeña que valga: se busca otro medicamento [14].',
        'El médico del alopurinol recibe una nota de tres líneas. Es la primera vez que los dos saben que comparten paciente.',
      ],
    },
    {
      titulo: 'El tratamiento también es un trámite',
      parrafos: [
        'En Colombia el aseguramiento en salud es obligatorio y existe una lista explícita de lo que cubre. Lo que no está en ella puede pedirse caso por caso, y quien formula lo hace en una plataforma que se llama MIPRES. También hay una lista de exclusiones [16]. En cuál lugar queda cada medicamento cambia con el tiempo. Se consulta el día que se formula, con la indicación exacta. No se supone.',
        'Lo demás es oficio, y es tuyo. Mira el calendario del infliximab: semanas cero, dos, seis, y después cada ocho. Las tres primeras caben en mes y medio. Si se autoriza una sola dosis, la segunda se vence mientras alguien busca una firma.',
        'Por eso la solicitud se hace completa desde el comienzo. Peso, dosis, número de viales, fechas y sitio de infusión. Con setenta y dos kilos y cinco miligramos por kilo son 360 miligramos: cuatro viales de cien. El peso se vuelve a tomar en cada visita. Ojalá suba, y con él la dosis.',
        'Después está el camino. Del Líbano a Ibagué hay horas de bus. Agrupas en una sola visita la infusión, el examen y la entrega de la azatioprina. Escribes un teléfono y un nombre, no «llame a la farmacia». Y le das una regla que se aprende fácil: si faltan diez días para la dosis y no hay autorización, me llama. Diez días todavía se arreglan. El mismo día, no.',
      ],
    },
    {
      titulo: 'Otro martes, a las nueve',
      parrafos: [
        'Pasaron cinco semanas. El infectólogo dio el visto bueno por escrito. La TPMT y la NUDT15 salieron normales. El hemograma de base está bien. Hay una dosis de hepatitis B puesta y otra con fecha.',
        'Antes de abrir el primer vial le haces tres preguntas: fiebre, tos, heridas. No, no y no. La infusión dura lo que tiene que durar. Yesid se duerme.',
        'Queda una duda, y la suelta cuando ya le están quitando el catéter. Su pareja quiere un hijo. ¿Tiene que dejar todo esto? No. Los hombres pueden seguir con infliximab y con azatioprina mientras buscan un embarazo [15]. Se le nota el alivio en los hombros. Llevaba un mes pensando en no volver.',
        'En la semana dos el hemograma sigue bien. En la catorce pesa 77 kilos, dejó la prednisona y su calprotectina bajó a 190. Todavía no es la meta, pero va hacia allá.',
        'La carpeta ahora tiene una hoja pegada en la tapa. Tuberculosis latente, en tratamiento. Alopurinol: azatioprina reducida. Sin vacunas vivas. Próxima dosis, próximo examen, un teléfono. Cualquiera que la abra entiende en diez segundos lo que a ti te tomó una mañana. La mancha de café sigue ahí.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Tuberculosis antes del infliximab',
      alt: 'Con síntomas o radiografía anormal se busca enfermedad activa; con prueba positiva sin enfermedad se trata la forma latente antes; una prueba indeterminada se repite.',
      preguntas: [
        {
          pregunta: '¿Hay tos, fiebre, sudores, pérdida de peso sin explicación o radiografía anormal?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Buscar tuberculosis activa. No se inicia el infliximab.', tono: 'alto' },
            { cuando: 'No', hacer: 'Mirar el resultado de la prueba.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué dio la prueba?',
          respuestas: [
            { cuando: 'Positiva', hacer: 'Tratar la latente antes del inmunosupresor. El equipo fija la fecha.', tono: 'alerta' },
            { cuando: 'Indeterminada', hacer: 'Repetirla o usar la otra prueba. No es un negativo.', tono: 'alerta' },
            { cuando: 'Negativa', hacer: 'Seguir con el plan y vigilar síntomas. Repetir cada año si hay exposición.', tono: 'bien' },
          ],
        },
      ],
      fuente: 'Elaboración propia con el consenso australiano, 2025 [7].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La carpeta de Yesid, resuelta',
      alt: 'La tuberculosis latente se trata antes; hepatitis B, influenza y neumococo se vacunan; la fiebre amarilla no se pone; el alopurinol obliga a reducir la azatioprina.',
      columnas: ['Hallazgo', 'Qué significa', 'Qué se hizo'],
      filas: [
        ['IGRA positiva, radiografía limpia, sin síntomas', 'Tuberculosis latente', 'Tratamiento antes del infliximab [7]'],
        ['Hepatitis B: tres marcadores negativos', 'Sin virus y sin protección', 'Vacuna no viva, desde el primer día'],
        ['Sin vacuna de fiebre amarilla, con prednisona', 'Expuesto, y la vacuna está contraindicada [7]', 'Infectología, evitar picaduras y cambio de puesto'],
        ['Alopurinol de 300 mg', 'La azatioprina se acumula [13]', 'De 150 a 50 mg, con hemograma cada dos semanas'],
        ['TPMT y NUDT15 sin hacer', 'Riesgo desconocido para la médula', 'Pedidas antes de la primera tableta [14]'],
        ['Su pareja planea un embarazo', 'Los dos medicamentos pueden seguir [15]', 'Se lo explicaron a él, y quedó escrito'],
      ],
      nota: 'Caso inventado con fines docentes.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'El calendario que se autoriza desde el comienzo',
      alt: 'Infliximab en las semanas 0, 2, 6 y 14, con hemograma cada dos semanas en las primeras ocho y revisión de la respuesta en la semana 14.',
      hitos: [
        { cuando: 'Antes', titulo: 'Tamizaje completo', texto: 'Tuberculosis resuelta, hepatitis B, vacunas, enzimas, hemograma e hígado.', tono: 'alerta' },
        { cuando: 'Semana 0', titulo: 'Primera infusión', texto: '360 mg, cuatro viales. Empieza la azatioprina de 50 mg.', tono: 'normal' },
        { cuando: 'Semana 2', titulo: 'Segunda infusión', texto: 'Hemograma y pruebas hepáticas. Preguntar por fiebre y tos.', tono: 'normal' },
        { cuando: 'Semana 6', titulo: 'Tercera infusión', texto: 'Con controles también en las semanas 4, 6 y 8. Volver a pesar.', tono: 'normal' },
        { cuando: 'Semana 14', titulo: 'Primer balance', texto: 'Síntomas, peso, calprotectina y retiro de la prednisona.', tono: 'bien' },
        { cuando: 'Cada 8 semanas', titulo: 'Sostener', texto: 'Autorización renovada antes de que falten diez días.', tono: 'bien' },
      ],
      nota: 'Esquema del ensayo SONIC [3]. Los controles de sangre siguen la recomendación para azatioprina con alopurinol [13].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Detener también es dispensar',
      texto: 'Ese primer día no se entregó nada, y fue el trabajo más valioso del caso. Una pausa con razones, fecha y responsable no es un obstáculo. Una pausa sin explicación sí lo es: la persona no vuelve.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'La prueba en sangre de una mujer con prednisona sale «indeterminada». Su infliximab está listo para mañana. ¿Qué corresponde?',
      opciones: [
        { texto: 'Aplicarlo, porque indeterminada quiere decir que no hay infección.', correcta: false, retro: 'Quiere decir que la prueba no pudo responder. El corticoide puede apagar la señal.' },
        { texto: 'Repetirla o usar otra prueba, y avisar que la dosis se aplaza.', correcta: true, retro: 'Sí. Se busca un resultado que se pueda interpretar y se completa con historia y radiografía.' },
        { texto: 'Tratarla como tuberculosis activa desde esta misma tarde.', correcta: false, retro: 'No hay síntomas ni imagen que lo apoyen. Sería tratar un resultado, no a una persona.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'La esposa de Yesid está sana, no toma medicamentos y no está embarazada. Viven en zona de fiebre amarilla. ¿Se vacuna ella?',
      opciones: [
        { texto: 'Sí, si puede: así se protege, y él no debe recibirla.', correcta: true, retro: 'Correcto. La restricción es de él. Si buscan un embarazo, ella debe consultar primero cuánto esperar.' },
        { texto: 'No, porque la vacuna puede pasarle a él el virus vivo.', correcta: false, retro: 'Lo que está contraindicado es ponérsela a él. Dejarla sin protección en una zona con casos es un riesgo real.' },
        { texto: 'No, hasta que él termine todo el tratamiento con infliximab.', correcta: false, retro: 'Ese tratamiento puede durar años. Ella no tiene por qué esperar sin protección.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'El médico del pueblo suspende el alopurinol de Yesid a los tres meses. La azatioprina sigue en 50 mg. ¿Qué cambia?',
      opciones: [
        { texto: 'Nada, porque la dosis ya quedó ajustada para siempre.', correcta: false, retro: 'Se ajustó a una enzima bloqueada. Sin el alopurinol, la enzima vuelve a trabajar.' },
        { texto: 'Que ahora hay más riesgo de que le bajen los glóbulos.', correcta: false, retro: 'Es al contrario. Al quitar el bloqueo, el metabolito activo baja.' },
        { texto: 'Que la azatioprina puede quedar corta y hay que revisarla.', correcta: true, retro: 'Exacto. Una interacción también se acaba. Se avisa al gastroenterólogo para que recalcule con hemogramas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'La otra mitad de la historia', texto: 'Repasa cómo se separa una tuberculosis activa de una latente.', boton: 'Ver el caso de tuberculosis', ruta: '/casos-clinicos/tuberculosis' },
    { titulo: 'El caso de la rodilla', texto: 'El alopurinol tenía su propia razón. Mira la gota desde el otro consultorio.', boton: 'Ver el caso de gota', ruta: '/casos-clinicos/gota' },
  ],
  ejemploResuelto: {
    titulo: 'La solicitud que no se devuelve',
    enunciado: 'La primera solicitud de Yesid decía: «Infliximab, 4 ampollas. Dx: colitis». El asegurador la devolvió. Te piden que la rehagas. Tienes peso de 72 kilos, dosis de 5 mg/kg, Crohn de íleon y colon con úlceras, falla a prednisona, tamizaje completo y azatioprina ajustada.',
    pasos: [
      { titulo: 'Corrige el diagnóstico', accion: 'Enfermedad de Crohn de íleon y colon, moderada a grave, activa.', porque: '«Colitis» puede ser muchas cosas. La indicación debe coincidir con lo que se formula.' },
      { titulo: 'Muestra la cuenta', accion: '5 × 72 = 360 mg: 4 viales de 100 mg por dosis.', porque: 'Quien revisa entiende de dónde sale el cuatro, y qué cambia si cambia el peso.' },
      { titulo: 'Pide el esquema entero', accion: 'Semanas 0, 2, 6 y 14: 16 viales, con las cuatro fechas.', porque: 'Una dosis suelta deja las otras a la suerte. Las tres primeras ocurren en seis semanas.' },
      { titulo: 'Adjunta lo que responde preguntas', accion: 'Colonoscopia, calprotectina, tratamiento previo, tuberculosis y hepatitis B.', porque: 'Casi todas las devoluciones preguntan por algo que ya estaba en la carpeta.' },
    ],
    conclusion: 'La segunda solicitud cabe en una página y contesta antes de que pregunten. El requisito exacto lo define cada asegurador y la norma vigente; se verifica antes de enviar.',
  },
  practica: {
    titulo: 'Ahora, sin ayuda: Deisy',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Deisy tiene 35 años, 58 kilos y Crohn moderado que recae con cada reducción de prednisona. Le formulan infliximab de 5 mg/kg y azatioprina de 100 mg. Trae: IGRA negativa de esta semana, radiografía normal, antígeno de superficie negativo, anticuerpo contra el centro del virus B positivo, TPMT normal y hemograma normal. No toma alopurinol. Trabaja cuidando a su mamá, que tose desde hace un mes. La autorización cubre una dosis.',
    preguntas: [
      '¿La indicación y las dosis están bien?',
      '¿Qué dos hallazgos del tamizaje frenan el inicio?',
      '¿Qué haces con la autorización?',
    ],
    pistas: ['Un marcador positivo puede contar una historia vieja.', 'Mira a la persona con la que vive.'],
    solucion: [
      'La indicación tiene sentido: Crohn moderado que depende de corticoides. Infliximab: 5 × 58 = 290 mg, tres viales. Azatioprina: 2 × 58 = 116 mg; cien miligramos es razonable con TPMT normal y sin alopurinol. Faltaría la NUDT15, si está disponible.',
      'Primero, la hepatitis B: tuvo contacto con el virus y puede reactivarse. Hay que medir la carga viral y decidir entre antiviral o vigilancia.',
      'Segundo, la mamá que tose. Una IGRA negativa hoy no descarta un contagio reciente. La mamá necesita estudio de tuberculosis ya, y el inicio de Deisy depende de ese resultado.',
      'La autorización se amplía desde ahora al esquema completo. Mientras se resuelve lo clínico, se gana tiempo en lo administrativo.',
      'A Deisy se le explica que no le están negando nada. Se le da una fecha para volver y un nombre a quien llamar.',
    ],
  },
  caso: {
    titulo: 'La semana seis',
    objetivo: 4,
    contexto: 'Un paciente parecido a Yesid va por su tercera dosis de infliximab. Le avisan que la autorización venció y que «puede esperar un mes, porque se siente muy bien». Faltan cuatro días. Toma azatioprina y su último hemograma, de hace dos semanas, fue normal.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le confirmas que un mes no hace diferencia si no tiene síntomas.', correcta: false, retro: 'Está en plena inducción. Retrasarla baja el nivel y favorece los anticuerpos.' },
      { texto: 'Gestionas hoy la renovación como prioritaria y avisas al médico.', correcta: true, retro: 'Sí. Se explica que es la dosis de la semana seis, se adjunta el esquema y se deja un plan escrito por si no llega a tiempo.' },
      { texto: 'Le pides que duplique la azatioprina hasta que llegue la dosis.', correcta: false, retro: 'La azatioprina es lenta y no reemplaza al infliximab. Duplicarla puede dañar la médula.' },
      { texto: 'Le sugieres volver a la prednisona que le sobró en la casa.', correcta: false, retro: 'Sería regresar al problema del que venía saliendo, sin médico y sin plan de reducción.' },
    ],
  },
  errores: [
    { error: 'Revisar solo la dosis cuando llega la fórmula de un biológico.', correccion: 'La dosis era lo único que estaba bien en el infliximab de Yesid. Lo grave estaba en lo que faltaba y en lo que ya tomaba.' },
    { error: 'Tomar una prueba de tuberculosis negativa como garantía.', correccion: 'Puede fallar, sobre todo con corticoides. Se pregunta por contactos y síntomas en cada visita.' },
    { error: 'Poner «de una vez» todas las vacunas que faltan.', correccion: 'Las no vivas sí. Las vivas no, si ya hay inmunosupresión. Por eso el carné se revisa el día del diagnóstico.' },
    { error: 'Pedir la autorización de una dosis a la vez.', correccion: 'La inducción son tres dosis en seis semanas. Se solicita el esquema completo, con fechas y número de viales.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se suma azatioprina al infliximab?', respuesta: 'Porque reduce los anticuerpos contra el biológico, y la combinación logró más remisiones que cada uno solo.' },
    { objetivo: 2, pregunta: 'IGRA positiva, sin síntomas y con radiografía normal. ¿Qué es y qué va primero?', respuesta: 'Es una tuberculosis latente. Se trata antes de empezar el inmunosupresor.' },
    { objetivo: 2, pregunta: '¿Qué significan los tres marcadores de hepatitis B negativos?', respuesta: 'Que no hay infección ni protección. Se vacuna, y no hace falta esperar porque la vacuna no es viva.' },
    { objetivo: 3, pregunta: '¿A cuánto se reduce la azatioprina si la persona toma alopurinol?', respuesta: 'A una cuarta o una tercera parte de la dosis por peso, con hemograma y pruebas hepáticas cada dos semanas al comienzo.' },
    { objetivo: 4, pregunta: '¿Qué debe llevar la solicitud para que no se corte el tratamiento?', respuesta: 'La indicación precisa, el peso, la cuenta de la dosis, el número de viales y las fechas de todo el esquema inicial.' },
  ],
  resumen: [
    'Primero la indicación, después el tamizaje, luego las interacciones y al final la dosis. El orden evita daños.',
    'La tuberculosis latente se trata antes del infliximab. Un resultado indeterminado no es un negativo.',
    'Las vacunas no vivas empiezan el primer día. Las vivas llegaron tarde si ya hay corticoides, y hay que proteger de otra manera.',
    'Con alopurinol, la azatioprina baja a una cuarta o una tercera parte. Si el alopurinol se retira, se vuelve a calcular.',
    'La autorización, las fechas y un teléfono son parte del tratamiento. Una dosis que no llega también es una falla.',
  ],
  referencias: [AGACROHN, BSGCROHN, SONIC, PANTS, LINFOMA, HEPATOESPLENICO, LEONG, KEANE, VHBAGA, FIEBREAMARILLA, FALETALIDAD, CAG, TURBAYNE, CPIC, EMBARAZO, MIPRES],
  keywords: ['infliximab', 'azatioprina', 'alopurinol', 'tuberculosis latente', 'hepatitis B', 'fiebre amarilla', 'MIPRES'],
};
