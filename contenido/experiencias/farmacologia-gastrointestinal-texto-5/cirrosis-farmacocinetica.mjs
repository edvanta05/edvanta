/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Weersink 2018 (con sus anexos), Imani 2014, Deng 2026, Ghallab 2019.
 * Solo el resumen: Verbeeck 2008, Pentikäinen 1989, Chalasani 2001, Franz 2013,
 * Delcò 2005 y Somogyi 1981.
 *
 * Desacuerdos: la biodisponibilidad oral del midazolam se duplica en Pentikäinen (76
 * frente a 38 %, siete personas por grupo) y no cambia en Chalasani, salvo con TIPS
 * (76 frente a 27 y 30 %). Weersink admite tramadol y morfina con dosis baja; Deng
 * aconseja evitarlos. En acetaminofén, Deng y la AASLD dicen 2 g al día; Imani, 2 a 3 g.
 *
 * Cálculos propios: exposición oral relativa = (F enfermo / F sano) × (CL sana / CL
 * enferma) = (76/38) × (5,63/3,34) = 2 × 1,69 = 3,37. Es una estimación con promedios de
 * dos grupos de siete personas, no un dato publicado. Práctica: 0,9/0,3 = 3; × 1 = 3.
 *
 * Leonidas y las demás personas son ficticias.
 */
import { VERBEECK, IMANI, GHALLAB, PENTIKAINEN, CHALASANI, WEERSINK, DENG, FRANZ, DELCO, SOMOGYI } from './fuentes.mjs';

export default {
  titulo: 'Cambios farmacocinéticos y farmacodinámicos en la cirrosis',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En la clase anterior recorriste un hígado sano, con sus calles y sus talleres. Hoy vuelves a la misma ciudad después de años de incendios. Hay calles cerradas, atajos nuevos y menos gente trabajando. Vas a ver qué le pasa a un medicamento cuando llega a un hígado con cirrosis, y también qué le pasa al cuerpo que lo recibe.' },
  objetivo: 'El objetivo de esta clase es que puedas anticipar qué fármacos se acumulan en la cirrosis, cuáles golpean más fuerte aunque su nivel sea normal, y qué revisar antes de entregar una fórmula.',
  gancho: {
    titulo: 'Dos camillas y la misma cucharada',
    texto: 'Leonidas tiene una imprenta en Honda y las yemas de los dedos siempre negras. También tiene cirrosis, aunque se siente bien y camina derecho. Hoy le harán una endoscopia. En la camilla de al lado está Régulo, de su misma edad y su mismo peso, con el hígado sano. A los dos les dan un sedante por la boca: midazolam, la misma dosis. Al mediodía, Régulo ya está pidiendo tinto. Leonidas sigue dormido a las cuatro de la tarde. Su hija pregunta si le dieron el doble por error. Nadie se equivocó en la dosis. Entonces, ¿de dónde salió ese sueño tan largo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y su hija miran juntas una tableta en la mesa de la casa, junto a un organizador de medicamentos.',
      pie: 'La familia suele ser la primera en notar que un medicamento de siempre está haciendo más efecto que antes.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/higado-que-se-vuelve-nodular.webp', ancho: 690, alto: 286,
      alt: 'Cuatro hígados de ratón, de sano a cirrótico. La superficie pasa de lisa a llena de nódulos y el tejido al microscopio se llena de cicatriz roja.',
      pie: 'El mismo órgano en cuatro momentos, en ratones que recibieron un tóxico durante 0, 2, 6 y 12 meses. En la fila superior, el hígado pasa de liso a nodular. En la inferior, al microscopio, la cicatriz aparece en rojo y termina partiendo el tejido en islas. Es un modelo animal: enseña cómo avanza el daño, pero los tiempos no son los de una persona.',
      credito: { fuente: 'Ghallab A, Myllys M, H. Holland C, et al. Cells. 2019;8(12):1556, figura 1', url: 'https://doi.org/10.3390/cells8121556', licencia: 'CC BY 4.0', cambios: 'Recorte sin rótulos.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/atajo-de-sangre-junto-al-bazo.webp', ancho: 752, alto: 362,
      alt: 'Tomografía del abdomen. Unas flechas rojas señalan venas gruesas y retorcidas entre el bazo y el riñón izquierdo.',
      pie: 'Tomografía de una mujer de 62 años con cirrosis. Las flechas rojas siguen un vaso grueso que conecta la vena del bazo con la del riñón izquierdo. Por ahí la sangre vuelve al corazón sin pasar por el hígado. No todas las personas con cirrosis tienen un atajo así de grande, y a simple vista no se nota.',
      credito: { fuente: 'Yi F, Guo X, Zeng QL, et al. Can J Gastroenterol Hepatol. 2022;2022:3231144, figura 9', url: 'https://doi.org/10.1155/2022/3231144', licencia: 'CC BY 4.0', cambios: 'Recorte sin letras de panel.' },
    },
  ],
  activacion: [
    {
      pregunta: 'De la clase anterior: si la sangre del intestino evita el hígado, ¿qué pasa con un fármaco de alta extracción que se toma por la boca?',
      respuesta: 'Llega más fármaco a la sangre general, porque se pierde el primer paso. Hoy verás cuánto más, con números.',
    },
    {
      pregunta: 'Si el nivel de un fármaco en la sangre es normal, ¿puede hacer más efecto en una persona con cirrosis?',
      respuesta: 'Sí. El cerebro y el riñón de esa persona pueden ser más sensibles. Eso es un cambio farmacodinámico, y lo verás en la sección 5.',
    },
  ],
  objetivos: [
    'Explicar cómo los atajos de sangre y la pérdida de enzimas aumentan la exposición a un fármaco.',
    'Decidir si conviene bajar la primera dosis o solo las siguientes, según la extracción.',
    'Reconocer los fármacos cuyo efecto aumenta aunque su nivel no cambie.',
    'Revisar la fórmula de una persona con cirrosis y proponer cambios al médico.',
  ],
  conceptos: [
    { icono: 'GitBranch', termino: 'Atajo portosistémico', definicion: 'Vena que se abre o se agranda y lleva la sangre del intestino al corazón sin pasar por el hígado. Reduce el primer paso [1].' },
    { icono: 'Filter', termino: 'Extracción hepática', definicion: 'Qué tanto fármaco retira el hígado cada vez que la sangre lo cruza. Si es alta, manda el flujo de sangre. Si es baja, mandan las enzimas y la unión a proteínas [2].' },
    { icono: 'Gauge', termino: 'Biodisponibilidad oral', definicion: 'La parte de la dosis tragada que llega a la sangre general. Se expresa en porcentaje.' },
    { icono: 'Droplet', termino: 'Fracción libre', definicion: 'El fármaco que no va pegado a las proteínas de la sangre. Es el que actúa. Aumenta cuando baja la albúmina [2].' },
    { icono: 'Zap', termino: 'Cambio farmacodinámico', definicion: 'El cuerpo responde más o menos a la misma cantidad de fármaco. No se ve midiendo niveles.' },
  ],
  mapa: {
    centro: 'Fármacos en la cirrosis',
    ramas: [
      { titulo: 'Entra más', icono: 'GitBranch', nodos: ['Atajos', 'Menos primer paso', 'Sube la dosis oral efectiva'] },
      { titulo: 'Sale menos', icono: 'Timer', nodos: ['Menos enzimas', 'Vida media más larga', 'Riñón también afectado'] },
      { titulo: 'Va más libre', icono: 'Droplet', nodos: ['Albúmina baja', 'Total normal, libre alto'] },
      { titulo: 'Pega distinto', icono: 'Zap', nodos: ['Opioides y sedantes: más', 'AINE: daño renal', 'Betabloqueadores: menos efecto'] },
    ],
  },
  secciones: [
    {
      titulo: 'La ciudad después de los incendios',
      parrafos: [
        'Un incendio pequeño deja una mancha. Muchos, durante años, cambian el plano de la ciudad. Eso es la **cirrosis**: el hígado se lesiona, cicatriza y se vuelve a lesionar, hasta que la cicatriz separa el tejido en islas. A Leonidas le pasó en silencio, con décadas de aguardiente que dejó hace tres años.',
        'La cicatriz trae tres problemas para un medicamento. Hay **menos hepatocitos** trabajando. Los que quedan reciben la sangre peor. Y como la sangre encuentra resistencia para entrar, se devuelve y busca otras venas. Ese es el origen de los atajos.',
        'Las enzimas también se van perdiendo. En ratones con un tóxico durante un año, las CYP que rodeaban la vena central casi desaparecieron [3]. En personas ocurre algo parecido, pero desigual: unas CYP caen antes que otras. En cambio, la unión con ácido glucurónico, el segundo taller, aguanta mejor. Solo se resiente cuando la enfermedad está avanzada [1].',
        'Esa diferencia ya es una pista para tu trabajo. Entre dos fármacos parecidos, suele ser más predecible el que va directo a la etiqueta que el que depende de una CYP.',
      ],
    },
    {
      titulo: 'Por qué Leonidas durmió cuatro horas más',
      parrafos: [
        'Volvamos a las dos camillas. El midazolam depende del CYP3A y tiene un primer paso grande. Un estudio lo midió en siete personas con enfermedad crónica del hígado y siete sanas. En las sanas, llegó a la sangre el 38 % de la dosis oral. En las enfermas, el 76 %: **el doble** [4].',
        'Eso explica un sueño más profundo, pero no uno más largo. Falta la segunda mitad. En las personas enfermas el cuerpo también lo eliminaba más despacio. La depuración bajó de 5,63 a 3,34 mililitros por minuto por kilo, y la vida media pasó de 3,8 a 7,4 horas [4].',
        'Entra el doble y sale más lento. Si juntas los dos efectos, la exposición total a la misma cucharada resulta unas **3,4 veces** mayor. Es un cálculo nuestro con los promedios de ese estudio, así que tómalo como una idea del tamaño y no como una cifra exacta.',
        'Porque no siempre ocurre así. Otro grupo midió el midazolam en personas con cirrosis y encontró que llegaba a la sangre el 27 %, casi igual que en las sanas. El salto apareció solo en quienes tenían un **TIPS**, un tubo que los médicos ponen a propósito para que la sangre cruce de largo. En ellas subió al 76 % [5].',
        '¿Se contradicen? No del todo. Lo que manda no es la palabra cirrosis en la historia clínica, sino cuánta sangre se está saltando el hígado de esa persona. Por eso dos pacientes con el mismo diagnóstico pueden despertar a horas distintas.',
      ],
    },
    {
      titulo: 'Una pregunta que decide la dosis',
      parrafos: [
        'Ante un fármaco oral en cirrosis, pregúntate primero cómo es su extracción. De ahí sale qué parte del tratamiento tocar.',
        'Si es de **extracción alta**, el hígado sano retiraba mucho en la primera vuelta. Al abrirse los atajos, el exceso aparece desde la primera toma. Entonces se bajan **la dosis inicial y también las de mantenimiento** [6]. El verapamilo, que se usa para el corazón, es de este grupo. En siete personas con cirrosis llegó a la sangre el 52 % de la dosis oral, frente al 22 % en las sanas. Como además se eliminaba más despacio, los autores aconsejaron dividir la dosis oral por cinco [7].',
        'Si es de **extracción baja**, el primer paso ya era pequeño y los atajos cambian poco la primera toma. Lo que falla es la eliminación: cada dosis encuentra restos de la anterior y el nivel sube con los días. En ese caso la primera dosis puede ser la normal, y se reducen **solo las siguientes** [6].',
        'Es la diferencia entre una inundación y una gotera. La primera se ve de inmediato. La segunda se descubre el viernes, cuando nadie recuerda qué empezó el lunes. Si a Leonidas le formulan mañana un ansiolítico de extracción baja y larga duración, la noche tranquila de hoy no te dice nada sobre la quinta noche.',
      ],
    },
    {
      titulo: 'Lo que el examen de sangre no te muestra',
      parrafos: [
        'El hígado fabrica la **albúmina**, la proteína que lleva a cuestas muchos fármacos. En la cirrosis baja. Con menos cargadores, más fármaco viaja suelto, y el suelto es el que actúa [2]. Aquí hay una trampa: el laboratorio suele informar el total. Un nivel total normal puede esconder una fracción libre alta.',
        'El agua también cambia. Con ascitis, el líquido que se acumula en el abdomen, los fármacos solubles en agua se reparten en más espacio. Y esa barriga llena engaña a la balanza, así que una dosis calculada por kilos puede quedar mal.',
        'El tercer engaño es el **riñón**. Muchos profesionales piensan que, si el hígado falla, basta elegir algo que salga por la orina. Pero en la cirrosis avanzada el riñón suele fallar también [1]. Y la creatinina puede verse normal, porque la persona tiene poco músculo y produce poca [2]. Leonidas ha adelgazado: su creatinina bonita no garantiza un riñón sano.',
        'Tampoco te salva del todo calcular la depuración de creatinina, porque en la cirrosis suele dar un valor más alto que el real [6]. Se usa, pero con desconfianza.',
        'Con el riñón tenemos la tasa de filtración para guiarnos. Con el hígado no existe un marcador equivalente, un número que diga cuánto fármaco puede depurar [1,2]. Las transaminasas tampoco sirven para eso: miden células que se están rompiendo, no trabajo que se está haciendo.',
      ],
    },
    {
      titulo: 'El mismo nivel, otro golpe',
      parrafos: [
        'Hasta aquí hablamos de cuánto fármaco hay. Falta hablar de lo que hace. En la cirrosis el cuerpo mismo cambia, y a veces responde más a la misma cantidad.',
        'El cerebro es el ejemplo más claro. Es más sensible a los **opioides** [1], y las benzodiacepinas, como el midazolam, también actúan distinto [6]. Una dosis moderada puede desencadenar una **encefalopatía hepática**, un cuadro de confusión y somnolencia [2]. En Leonidas se sumaron las dos cosas: más midazolam en la sangre y un cerebro más vulnerable. El estreñimiento que dejan los opioides empeora el riesgo, y por eso se vigila [2].',
        'El riñón es el segundo. En la cirrosis depende de unas sustancias llamadas prostaglandinas para mantener su riego. Un **AINE**, como el ibuprofeno, las bloquea. El riñón puede fallar de forma aguda [2], los diuréticos dejan de funcionar y se triplica la probabilidad de sangrado por la presión alta en las venas del abdomen [8]. Por eso, en una evaluación holandesa de 209 fármacos, todos los AINE quedaron como **no seguros** en cirrosis [9].',
        'Y hay fármacos que pierden fuerza. Los betabloqueadores y algunos diuréticos hacen menos efecto [1]. Es fácil caer en la tentación de subirlos. Pero su exposición puede estar aumentada al mismo tiempo, así que se empieza bajo y se sube despacio, mirando el pulso y la presión.',
      ],
    },
    {
      titulo: 'La hija de Leonidas pregunta por la rodilla',
      parrafos: [
        'A las cinco, Leonidas abre los ojos y pide su periódico. Su hija respira y te cuenta algo más: él tiene la rodilla mala y se toma un ibuprofeno «de vez en cuando». También guarda un tramadol que le regaló un compadre.',
        'Ya tienes cómo responder. El **ibuprofeno** se va hoy. Le explicas que en su caso puede apagarle el riñón o hacerlo sangrar, y que da lo mismo si es genérico o de marca. Para el dolor, el **acetaminofén** sigue siendo la primera opción, algo que sorprende a muchas familias. Se usa con tope: hasta 2 gramos al día según la revisión más reciente [8]. Otra admite de 2 a 3 gramos [2]. Quédate con la cifra baja mientras el médico no indique otra.',
        'Con el tramadol las fuentes no se ponen de acuerdo. El grupo holandés lo admite con dosis pequeñas y más separadas [9]. Una revisión de 2026 prefiere evitarlo [8]. Lo que sí es claro es que no debe tomar uno regalado, sin que nadie lo ajuste ni lo vigile. Lo dejas por fuera y le escribes al médico.',
        'No es exceso de cuidado. En un hospital suizo, uno de cada cinco medicamentos que tomaban 400 personas con cirrosis estaba mal dosificado para su hígado. Y de las reacciones adversas que tuvieron, el 78 % se podía prevenir [10].',
        'Antes de irse, anotas una pregunta para el médico: ¿qué tan avanzada está la cirrosis? Sin ese dato no puedes ajustar casi nada. En la próxima clase vas a aprender a responderla con cinco datos y una suma.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuánto midazolam oral llega a la sangre',
      alt: 'La biodisponibilidad ronda el 30 por ciento en personas sanas y sube al 76 por ciento cuando la sangre se salta el hígado.',
      eje: 'Biodisponibilidad oral, en %',
      barras: [
        { etiqueta: 'Sanas, estudio de 1989', valor: 38, rotulo: '38 %', tono: 'bien' },
        { etiqueta: 'Enfermedad crónica, 1989', valor: 76, rotulo: '76 %', tono: 'alto' },
        { etiqueta: 'Sanas, estudio de 2001', valor: 30, rotulo: '30 %', tono: 'bien' },
        { etiqueta: 'Cirrosis sin TIPS, 2001', valor: 27, rotulo: '27 %', tono: 'normal' },
        { etiqueta: 'Cirrosis con TIPS, 2001', valor: 76, rotulo: '76 %', tono: 'alto' },
      ],
      nota: 'Son grupos pequeños y dos estudios distintos. Compara cada enfermo con el sano de su mismo estudio.',
      fuente: 'Pentikäinen y colaboradores 1989 [4]; Chalasani y colaboradores 2001 [5].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Extracción alta o baja: qué dosis tocar',
      alt: 'Con extracción alta se reducen la primera dosis y las siguientes; con extracción baja se reducen solo las de mantenimiento.',
      columnas: ['Pregunta', 'Extracción alta', 'Extracción baja'],
      filas: [
        ['¿Qué la gobierna?', 'El flujo de sangre por el hígado [2]', 'Las enzimas y la unión a proteínas [2]'],
        ['¿Qué falla primero?', 'El primer paso', 'La eliminación'],
        ['¿Cuándo se nota?', 'Desde la primera toma', 'Al acumularse, en días'],
        ['Dosis inicial oral', 'Reducirla [6]', 'Puede ser la habitual [6]'],
        ['Dosis de mantenimiento', 'Reducirla [6]', 'Reducirla [6]'],
      ],
      nota: 'La tabla orienta la pregunta. El ajuste concreto se busca para cada fármaco.',
      fuente: 'Imani y colaboradores 2014 [2]; Delcò y colaboradores 2005 [6].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Tres órganos que responden distinto',
      alt: 'En la cirrosis el cerebro se seda más, el riñón se daña con los AINE y el corazón responde menos a los betabloqueadores.',
      origen: 'La misma dosis en cirrosis',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Responde más', texto: 'Opioides y sedantes: sueño, confusión y encefalopatía [1,2].', tono: 'alto' },
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Se daña', texto: 'Los AINE le quitan el riego que lo sostiene [2,8].', tono: 'alto' },
        { dibujo: 'corazon', titulo: 'Corazón', efecto: 'Responde menos', texto: 'Los betabloqueadores pierden parte de su efecto [1].', tono: 'alerta' },
      ],
      resultado: 'Un nivel normal en la sangre no garantiza un efecto normal.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Somnolencia nueva en alguien con cirrosis',
      texto: 'Pregunta qué empezó en los últimos días: un opioide, un ansiolítico, una pastilla para dormir, un antialérgico. Si además está confusa, habla enredado o le tiemblan las manos al extenderlas, se remite a urgencias el mismo día. No es momento de esperar al control.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Dos personas tienen cirrosis. A una le pusieron un TIPS. Las dos toman el mismo fármaco oral de alta extracción. ¿Quién preocupa más?',
      opciones: [
        { texto: 'La del TIPS, porque más sangre evita el hígado.', correcta: true, retro: 'El tubo abre un paso directo. Con midazolam, la biodisponibilidad fue del 76 % con TIPS y del 27 % sin él [5].' },
        { texto: 'La que no tiene TIPS, porque su hígado está más tapado.', correcta: false, retro: 'La resistencia existe, pero sin un paso amplio buena parte de la sangre todavía cruza el hígado.' },
        { texto: 'Las dos igual, porque comparten el mismo diagnóstico.', correcta: false, retro: 'El diagnóstico es el mismo, pero cuánta sangre se desvía es distinto, y eso cambia la exposición.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Vas a sugerir el inicio de un fármaco oral de baja extracción en cirrosis. ¿Qué propones?',
      opciones: [
        { texto: 'Bajar la primera dosis y luego dejar la habitual.', correcta: false, retro: 'Quedaría al revés. La primera casi no cambia; las siguientes son las que se acumulan.' },
        { texto: 'Usar la dosis habitual y revisarla en tres meses.', correcta: false, retro: 'La acumulación aparece en días o semanas. Tres meses es tarde.' },
        { texto: 'Dejar la primera dosis y reducir las siguientes.', correcta: true, retro: 'El primer paso pesa poco en estos fármacos, así que el problema está en la eliminación [6].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué un ibuprofeno ocasional es riesgoso para Leonidas aunque el nivel en su sangre sea normal?',
      opciones: [
        { texto: 'Porque el ibuprofeno se vuelve NAPQI en un hígado enfermo.', correcta: false, retro: 'El NAPQI viene del acetaminofén, no del ibuprofeno.' },
        { texto: 'Porque su riñón depende de lo que el AINE bloquea.', correcta: true, retro: 'Las prostaglandinas mantienen el riego del riñón en la cirrosis. Es un cambio en la respuesta del cuerpo, no en la cantidad de fármaco [2].' },
        { texto: 'Porque el ibuprofeno le dará sueño y mucha confusión.', correcta: false, retro: 'Eso lo hacen los opioides y los sedantes. El riesgo del AINE está en el riñón y en el sangrado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Compara dos analgésicos', texto: 'Abre la monografía del tramadol y busca el apartado de enfermedad hepática. Contrástalo con lo que leíste aquí.', boton: 'Ver tramadol', ruta: '/vademecum/tramadol' },
    { titulo: 'Un caso para seguir practicando', texto: 'Una persona con cirrosis y varios medicamentos. Decide qué se queda y qué se va.', boton: 'Resolver el caso', ruta: '/casos-clinicos/cirrosis' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de Sinforosa',
    enunciado: 'Sinforosa cultiva orquídeas y tiene cirrosis con ascitis. Le formularon verapamilo oral para una arritmia, a la dosis habitual, tres veces al día. Toma espironolactona. Su creatinina es de 0,8 mg/dL y ha perdido mucho músculo. ¿Qué piensas antes de entregar?',
    pasos: [
      { titulo: '¿Cómo es su extracción?', accion: 'Alta: el exceso puede aparecer **desde la primera toma**.', porque: 'En personas sanas llega a la sangre el 22 %; en la cirrosis, el 52 % [7].' },
      { titulo: '¿Qué dosis toco?', accion: 'La inicial **y** las de mantenimiento.', porque: 'Es la regla para la extracción alta [6]. El grupo holandés propone empezar con 40 mg dos veces al día en la cirrosis leve o moderada, y lo considera no seguro en la grave [9].' },
      { titulo: '¿Puedo confiar en su riñón?', accion: 'No solo con la creatinina.', porque: 'Con poco músculo se produce poca creatinina, y puede verse normal con un riñón enfermo [2].' },
      { titulo: '¿Qué dato me falta?', accion: 'Qué tan **avanzada** está la cirrosis.', porque: 'De eso depende si se ajusta o si se busca otro fármaco. La ascitis ya sugiere que no es leve.' },
    ],
    conclusion: 'No entregas la dosis habitual sin hablar antes. Llamas al médico y le cuentas tres cosas: el verapamilo se acumula desde la primera toma, la recomendación cambia según la gravedad y Sinforosa tiene ascitis. Él decide si ajusta o cambia. Tú le sugieres vigilar el pulso y la presión desde el primer día.',
  },
  practica: {
    titulo: 'El insomnio de Baudilio', objetivo: [1, 2, 4],
    enunciado: 'Baudilio restaura muebles y tiene cirrosis. Duerme mal y le formularon un hipnótico oral. En la ficha que te comparte un colega lees dos datos de un estudio pequeño. En personas sanas llega a la sangre el 30 % de la dosis; en personas con cirrosis, el 90 %. La depuración es igual en los dos grupos. Hoy tomará la primera pastilla.',
    preguntas: [
      '¿Cuántas veces mayor sería su exposición frente a la de una persona sana?',
      '¿Es un fármaco de alta o de baja extracción? ¿Cómo lo sabes?',
      '¿Qué le propones al médico y qué le dices a la familia?',
    ],
    pistas: [
      'Divide la biodisponibilidad de la persona enferma entre la de la sana. La depuración no cambia nada en este caso.',
      'Si en una persona sana se pierde el 70 % antes de llegar a la sangre, ¿dónde se quedó?',
      'Recuerda que además de la cantidad está la sensibilidad del cerebro.',
    ],
    solucion: [
      '**La cuenta.** 90 entre 30 es **3**. Como la depuración es igual, la exposición total sería unas tres veces mayor.',
      '**Extracción alta.** Una biodisponibilidad baja en personas sanas, con un salto grande en la cirrosis, apunta a un primer paso importante. No es la única explicación posible, porque también podría absorberse mal, pero entonces la cirrosis no la triplicaría.',
      '**Al médico.** Bajar la dosis desde la primera noche, o mejor, buscar la causa del insomnio. En la cirrosis, dormir de día y desvelarse de noche puede ser el comienzo de una encefalopatía, y un hipnótico la empeoraría.',
      '**A la familia.** Que no tome alcohol ni otros sedantes, y que lo lleven a urgencias si está confuso, desorientado o difícil de despertar.',
    ],
  },
  caso: {
    titulo: 'Cuatro medicamentos y una rodilla', objetivo: [3, 4],
    contexto: 'Hermelinda teje sombreros y tiene cirrosis. Toma furosemida, espironolactona y lactulosa. Desde hace cinco días se unta un gel para la rodilla y toma naproxeno que compró sin fórmula. Orina menos y se le hincharon las piernas. Está despierta y conversa normal.',
    pregunta: '¿Cuál es tu primera acción?',
    opciones: [
      { texto: 'Pedirle que tome doble furosemida hasta que deshinche.', correcta: false, retro: 'El diurético no falló solo: el naproxeno lo está bloqueando. Subirlo por tu cuenta puede terminar de dañar el riñón.' },
      { texto: 'Suspender el naproxeno y remitirla hoy para mirar el riñón.', correcta: true, retro: 'Los AINE frenan los diuréticos y pueden causar daño renal agudo en la cirrosis [8]. Orinar menos es una señal que se estudia hoy, con creatinina y electrolitos.' },
      { texto: 'Cambiar el naproxeno por ibuprofeno, que es más suave.', correcta: false, retro: 'Es otro AINE. En la evaluación holandesa todos quedaron como no seguros en cirrosis [9].' },
      { texto: 'Suspender la lactulosa, que le hace perder líquidos.', correcta: false, retro: 'La lactulosa la protege de la encefalopatía. Quitarla agrega un problema y deja el que ya tiene.' },
    ],
  },
  errores: [
    { error: 'Pensar que con transaminasas normales el hígado depura bien.', correccion: 'Las transaminasas hablan de daño reciente. En una cirrosis avanzada pueden estar casi normales porque quedan pocas células.' },
    { error: 'Prohibir el acetaminofén y dejar el ibuprofeno.', correccion: 'Es al revés. El acetaminofén se usa con tope de 2 g al día; el AINE se evita [8,9].' },
    { error: 'Bajar la dosis de todo por igual a quien tenga cirrosis.', correccion: 'Unos fármacos no cambian, otros se reducen y otros se evitan. Hay que buscar cada uno.' },
    { error: 'Creer que un fármaco que sale por el riñón es siempre seguro.', correccion: 'El riñón también falla en la cirrosis avanzada, y la creatinina puede esconderlo [1,2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra los dos mecanismos que suben la exposición al midazolam oral en la cirrosis.', respuesta: 'Se pierde primer paso, por los atajos, y la eliminación se vuelve más lenta, por menos enzimas y peor riego.' },
    { objetivo: 1, pregunta: '¿Qué taller del hígado resiste más, las CYP o la unión con glucurónico?', respuesta: 'La unión con glucurónico. Se afecta poco en la enfermedad leve o moderada y se resiente en la avanzada.' },
    { objetivo: 2, pregunta: '¿Cuándo se reduce también la primera dosis?', respuesta: 'Cuando el fármaco es de alta extracción y se toma por la boca.' },
    { objetivo: 3, pregunta: 'Da un ejemplo de fármaco que haga más efecto y otro que haga menos en la cirrosis.', respuesta: 'Los opioides sedan más. Los betabloqueadores y algunos diuréticos hacen menos efecto.' },
    { objetivo: 4, pregunta: '¿Por qué una creatinina normal no basta en Leonidas?', respuesta: 'Porque ha perdido músculo y produce menos creatinina. Su riñón puede estar peor de lo que muestra el examen.' },
  ],
  resumen: [
    'La cirrosis abre **atajos** y apaga **enzimas**: entra más fármaco y sale más despacio.',
    'Extracción **alta**: baja la primera dosis y las siguientes. Extracción **baja**: baja solo las siguientes [2].',
    'La **albúmina baja** deja más fármaco libre, y una **creatinina normal** puede esconder un riñón enfermo.',
    'El cerebro es más sensible a **opioides y sedantes**. Los **AINE** se evitan: dañan el riñón y aumentan el sangrado [2,8].',
    'Para el dolor, **acetaminofén con tope de 2 g al día**, salvo otra indicación médica [8].',
  ],
  referencias: [VERBEECK, IMANI, GHALLAB, PENTIKAINEN, CHALASANI, DELCO, SOMOGYI, DENG, WEERSINK, FRANZ],
  keywords: [
    'farmacocinética en cirrosis', 'farmacodinamia en cirrosis', 'ajuste de dosis en cirrosis', 'shunt portosistémico', 'TIPS y medicamentos',
    'extracción hepática', 'midazolam cirrosis', 'AINE en cirrosis', 'acetaminofén en cirrosis', 'opioides encefalopatía hepática',
    'albúmina baja fármacos', 'químico farmacéutico hígado', 'farmacología gastrointestinal',
  ],
};
