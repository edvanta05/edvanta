/**
 * Floralba, Bertulfo y las demás personas de los ejercicios son ficticios. Los porcentajes de
 * riesgo que aparecen en los casos son datos de la historia, no el resultado de una calculadora.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: Zeniodi 2026 y ERBP 2026 (criterios ESC y AHA/ACC), Giacona 2026,
 *     KDIGO 2024 para farmacéuticos (Awdishu 2025).
 *   partes: retinopatía hipertensiva (Del Pinto 2022).
 *   solo resumen: PREVENT 2024, SCORE2 2021, OMS 2019, PURE-Colombia 2025, CKD-PC 2023,
 *     Pewsner 2007.
 *
 * Donde las fuentes no coinciden:
 *   - Alto riesgo: ESC, 10 % o más con SCORE2; AHA/ACC, 7,5 % o más con PREVENT. No son
 *     intercambiables: miden desenlaces distintos.
 *   - No hay calculadora con calibración colombiana de uso oficial que se haya podido comprobar.
 *     PURE-Colombia probó seis y todas sobrestiman antes de corregirlas. PREVENT no estaba.
 *
 * Cálculos propios (CKD-EPI 2021): hombre de 61 años con creatinina 1,46 mg/dL = 54.
 */
import { awdishu, ckdpc, delpinto, erbp, giacona, oms, pewsner, prevent, pure, score2, zeniodi } from './fuentes.mjs';

export default {
  titulo: 'Estratificación del riesgo cardiovascular y daño de órgano mediado por hipertensión',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy subimos una calle empinada de Salamina, en Caldas, en pleno aguacero. Dos casas reciben la misma lluvia y solo una está en problemas. Cuando sepas por qué, vas a entender cómo se decide a quién tratar primero.' },
  objetivo: 'El objetivo de esta clase es que mires más allá del número de la presión: que calcules o reconozcas el riesgo de una persona, que busques daño en sus órganos y que expliques por qué dos personas con la misma presión salen con planes distintos.',
  gancho: {
    titulo: 'El mismo 138 sobre 86',
    texto: 'Floralba, modista, tiene cuarenta y ocho años. Bertulfo, su vecino de enfrente, tiene sesenta y uno, fuma y fue carpintero de balcones. Los dos se midieron la presión en la casa y en consulta. Los dos quedaron en 138 sobre 86. A ella la mandaron a caminar. A él le pidieron exámenes, le hablaron de una pastilla y lo citaron en ocho días. Bertulfo llega molesto: «Tenemos lo mismo. ¿Por qué a mí me asustan y a ella la mandan a pasear?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le muestra un pastillero a un hombre mayor en una sala de consulta.',
      pie: 'Una revisión tranquila descubre lo que el tensiómetro no dice: si fuma, qué toma, qué le pasó a la familia y hace cuánto no se hace un examen de orina.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/rinon-con-nefroesclerosis.webp', ancho: 368, alto: 243,
      alt: 'Corte de riñón al microscopio con filtros de tamaños muy distintos, algunos convertidos en cicatriz.',
      pie: 'Riñón con nefroesclerosis, el desgaste que acompaña a la hipertensión y a los años. Los círculos son filtros. Deberían parecerse entre sí. Aquí unos se volvieron cicatriz y otros se agrandaron para reemplazarlos.',
      credito: { fuente: 'Kohagura K, Zamami R, Oshiro N, et al. Hypertens Res. 2024;47(12):3383–96, figura 1', url: 'https://doi.org/10.1038/s41440-024-01916-z', licencia: 'CC BY 4.0', cambios: 'Se recortó el panel a; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/corazon-de-paredes-gruesas-en-ecografia.webp', ancho: 375, alto: 268,
      alt: 'Ecografía del corazón con la pared del ventrículo izquierdo engrosada y medida en milímetros.',
      pie: 'Ecografía de un corazón que lleva mucho tiempo empujando contra una presión alta. La pared mide unos trece milímetros, más de lo normal. En esta paciente la presión alta venía de una enfermedad de las arterias del riñón. El músculo se engrosa igual, sin importar la causa.',
      credito: { fuente: 'Governa J, Marquês B, Agostinho P, et al. Cureus. 2025;17(12):e99860, figura 2', url: 'https://doi.org/10.7759/cureus.99860', licencia: 'CC BY 4.0', cambios: 'Se recortó el panel A; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Cae el mismo aguacero sobre una casa con el techo nuevo y sobre una con grietas en la base. ¿A cuál vas primero?',
      respuesta: 'A la que tiene grietas. La lluvia es igual, el peligro no. Con la presión se decide de la misma forma: importa el número y también sobre quién cae.',
    },
    {
      pregunta: '¿Qué examen barato de orina puede cambiar el tratamiento de alguien con hipertensión?',
      respuesta: 'La albúmina en orina, comparada con la creatinina. Si está alta, hay un daño que no se siente, y la persona pasa al grupo de riesgo alto.',
    },
  ],
  objetivos: [
    'Reconocer a quién se considera de alto riesgo sin usar una calculadora.',
    'Comparar SCORE2 y PREVENT, y decir por qué se usan con cuidado en Colombia.',
    'Identificar el daño de órgano y el examen que lo busca.',
    'Explicar por qué un examen normal no siempre descarta el daño.',
    'Relacionar el riesgo con la decisión de tratar.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Riesgo a diez años', definicion: 'De cada cien personas parecidas a esta, cuántas tendrán un evento cardiovascular en la próxima década. Es un cálculo para grupos: no dice a quién le va a tocar.' },
    { icono: 'AlertTriangle', termino: 'Daño de órgano mediado por hipertensión', definicion: 'Cambios en el corazón, el riñón, el cerebro, los ojos o las arterias causados por la presión alta, muchas veces sin síntomas. En las guías se abrevia HMOD [1].' },
    { icono: 'Calculator', termino: 'SCORE2 y PREVENT', definicion: 'Dos calculadoras de riesgo a diez años. La primera es europea [2]. La segunda, estadounidense, y también cuenta la insuficiencia cardíaca [3].' },
    { icono: 'Droplet', termino: 'RAC', definicion: 'Relación entre albúmina y creatinina en una muestra de orina. Desde 30 miligramos por gramo es anormal, y se confirma repitiéndola [4].' },
  ],
  mapa: {
    centro: '¿Sobre quién cae esta presión?',
    ramas: [
      { titulo: 'Alto riesgo directo', icono: 'Flag', nodos: ['Infarto o derrame previo', 'Diabetes', 'Enfermedad renal', 'Daño de órgano'] },
      { titulo: 'Con calculadora', icono: 'Calculator', nodos: ['SCORE2: 10 % o más', 'PREVENT: 7,5 % o más', 'Corrige con criterio'] },
      { titulo: 'Exámenes para todos', icono: 'TestTube', nodos: ['Creatinina y filtración', 'RAC en orina', 'Electrocardiograma'] },
      { titulo: 'Para ir más a fondo', icono: 'Search', nodos: ['Ecografía del corazón', 'Fondo de ojo', 'Arterias'] },
    ],
  },
  secciones: [
    {
      titulo: 'La misma lluvia',
      parrafos: [
        'Bertulfo hizo balcones toda la vida, así que le hablas de casas. «Usted y Floralba viven en la misma calle. Cuando llueve, ¿les cae lo mismo?». Lo mismo, dice. «¿Y a las dos casas les pasa lo mismo?». Se queda callado. La suya tiene una grieta en la base desde hace años.',
        'La presión es el aguacero. El riesgo depende de la casa.',
        'Por eso las guías ya no miran solo el número. La europea de cardiología y la de Estados Unidos hacen primero una pregunta corta: ¿hay algo que por sí solo ponga a esta persona en peligro? Un infarto o un derrame previo. Diabetes. Enfermedad del riñón [5]. La europea agrega el colesterol alto de familia y el **daño de órgano** que ya se nota en los exámenes [1].',
        'Si la respuesta es sí, no se calcula nada más. Es riesgo alto y punto. Mucha gente saca la calculadora para alguien que ya tuvo un infarto. Es como medir la humedad de una casa que ya se cayó.',
      ],
    },
    {
      titulo: 'Cien vecinos y diez años',
      parrafos: [
        'Si la respuesta es no, ahí sí se calcula. La pregunta suena rara al principio: de cien personas como esta, ¿cuántas tendrán un evento en diez años?',
        'Europa usa **SCORE2**. Pide edad, sexo, cigarrillo, presión y colesterol. Sirve entre los cuarenta y los sesenta y nueve años, y hay una versión para mayores. No se hizo para personas con diabetes [2]. Desde diez de cada cien, el riesgo se considera alto [5].',
        'Estados Unidos estrenó **PREVENT**. Suma a la cuenta la función del riñón y sirve desde los treinta hasta los setenta y nueve [3]. Su límite está en siete y medio de cada cien [6].',
        'No los cruces. Un ocho por ciento de una calculadora no equivale a un ocho de la otra. Una cuenta infartos y derrames. La otra cuenta también la insuficiencia cardíaca.',
        'Queda una zona gris, entre cinco y diez en la europea. Ahí se pregunta por lo que la fórmula no sabe: un infarto temprano en la familia, preeclampsia o diabetes en un embarazo, una enfermedad autoinmune, vivir con muy poco dinero. Con una de esas, la guía permite subir a la persona de grupo [1].',
        'A Floralba el cálculo le dio menos de tres. Tuvo preeclampsia en su segundo embarazo y se anota, porque cuenta. Pero no alcanza a moverla de casilla.',
      ],
    },
    {
      titulo: 'Una calculadora de otra calle',
      parrafos: [
        '¿Y sirven aquí? Es la pregunta que más vale la pena hacer.',
        'Mira este ejemplo de los propios autores europeos. Un hombre de cincuenta años que fuma, con la misma presión y el mismo colesterol. En un país de bajo riesgo le da casi **seis** por ciento. En uno de riesgo muy alto, **catorce** [2]. Es el mismo hombre. Cambió el barrio.',
        'La Organización Mundial de la Salud hizo tablas para veintiuna regiones por esa razón. Con el mismo perfil, el riesgo iba de once por ciento en la región andina a treinta en Asia central [7].',
        'Un equipo probó seis calculadoras con tres mil ochocientas personas de Colombia, seguidas durante trece años. Todas ordenaban más o menos bien: sabían quién estaba peor que quién. Pero anunciaban más eventos de los que ocurrieron. En los hombres, una de las más usadas se pasó en más de setenta por ciento [8]. PREVENT no estaba entre las seis.',
        'Entonces la usas como un pronóstico del tiempo. Orienta, no sentencia. **Escribe siempre qué calculadora usaste**, y no asustes a nadie con un decimal.',
      ],
    },
    {
      titulo: 'Grietas que no hacen ruido',
      parrafos: [
        'Vuelve a la casa de Bertulfo. Una grieta en la base no se oye desde la sala. Hay que bajar con una linterna. Con la presión, esa linterna son unos pocos exámenes.',
        'A toda persona con hipertensión se le miran el riñón y el corazón. Creatinina para calcular la filtración, **RAC** en una muestra de orina y electrocardiograma [1]. La guía estadounidense de 2025 pasó la albúmina en orina de opcional a obligatoria [5]. Si en tu servicio casi nadie la tiene, ya encontraste una tarea.',
        '¿Por qué tanto interés en el riñón? Porque habla por todo el cuerpo. En un análisis de millones de personas, filtrar menos o perder albúmina se asoció con más muertes, infartos, derrames e insuficiencia cardíaca. Pasó **hasta en los grados más leves** [9].',
        'A Bertulfo le salió una filtración de 54. Tres meses después, casi igual. La RAC dio 48 y luego 52. Con eso ya tiene enfermedad renal crónica, porque el daño duró tres meses o más [4]. No le duele nada. Orina como siempre. A Floralba le pidieron los mismos exámenes y salieron bien. Él ya no está en el grupo de ella.',
      ],
    },
    {
      titulo: 'Cuando el examen sale normal',
      parrafos: [
        '«Al menos el corazón está bien», dice Bertulfo, y te muestra el electrocardiograma. Dice «normal».',
        'Ojalá bastara. Cuando la presión empuja durante años, la pared del corazón se engruesa, como el brazo de quien carga bultos. El electrocardiograma casi no lo ve. En una revisión de veintiún estudios, un trazado normal apenas movió la sospecha: de treinta y tres a **treinta y uno** por ciento [10].',
        'Se sigue pidiendo, porque muestra arritmias e infartos viejos. Lo que no puedes decir es «el corazón está intacto». Para ver el grosor está la ecografía, que las guías dejan para quien la necesita y para cuando el resultado puede cambiar la decisión [1].',
        'Con el ojo pasa algo parecido. Las formas graves saltan a la vista. Las leves son difíciles, y dos observadores expertos pueden no estar de acuerdo [11].',
        'La orina también tiene sus días. Fiebre, ejercicio fuerte o una infección pueden subir la albúmina por un rato. Una RAC alta se repite, ojalá con la primera orina de la mañana [4]. **Un examen es una foto de un cuarto**, no de la casa entera.',
      ],
    },
    {
      titulo: 'Dos casas, dos planes',
      parrafos: [
        'Pones los dos nombres en una hoja, uno al lado del otro. La presión es la misma.',
        'Floralba no tiene diabetes ni daño del riñón, y su riesgo es bajo. En las dos guías empieza por los hábitos, y vuelve a medirse. La de Estados Unidos le pone plazo: si en tres a seis meses sigue en 130 sobre 80 o más, se conversa sobre un medicamento [6].',
        'Bertulfo tiene el riñón afectado. Eso lo pone en riesgo alto en las dos. La estadounidense propone medicamento de una vez [6]. La europea le da tres meses de hábitos y, si sigue en 130 sobre 80 o más, lo recomienda [1]. Los números de corte y las metas son el tema de la clase que sigue.',
        'Su médica le pidió además una ecografía del corazón. La pared salió gruesa. El electrocardiograma no lo había dicho.',
        'Tú le encuentras otra grieta en la bolsa de medicamentos: diclofenaco, casi todos los días, por la espalda. Sube la presión y le pega al riñón. Avisas y ayudas a buscarle un reemplazo. Y le preguntas por el cigarrillo sin regañarlo. Es, de lejos, lo que más puede cambiar.',
        'Al salir, Bertulfo mira la calle mojada. «O sea que a mí no me están asustando. Me están revisando la base». Floralba lo espera en la esquina, con paraguas. Van a caminar juntos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Quién es de alto riesgo en cada guía',
      alt: 'Tabla que compara los criterios de alto riesgo de la ESC 2024 y de la AHA/ACC 2025.',
      columnas: ['Situación', 'ESC 2024', 'AHA/ACC 2025'],
      filas: [
        ['Enfermedad cardiovascular', 'Sí', 'Sí'],
        ['Diabetes', 'Sí', 'Sí'],
        ['Enfermedad renal crónica', 'Sí', 'Sí'],
        ['Daño de órgano', 'Sí', 'No está en la lista'],
        ['Colesterol alto familiar', 'Sí', 'No está en la lista'],
        ['Calculadora', 'SCORE2: 10 % o más', 'PREVENT: 7,5 % o más'],
      ],
      nota: 'Busca primero las situaciones que no necesitan calculadora. La ESC tiene además una zona gris, de 5 a 9 %, donde suma otros factores. Enfermedad renal: filtración menor de 60 o RAC de 30 o más, por tres meses o más.',
      fuente: 'ERBP, 2026 [5]; Zeniodi et al., 2026 [1]; Giacona y Vongpatanasin, 2026 [6].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'La misma persona, distinto país',
      alt: 'Barras del riesgo a diez años con SCORE2: hombre en país de bajo riesgo 5,9 %, mujer 4,2 %; en país de riesgo muy alto, hombre 14,0 % y mujer 13,7 %.',
      eje: 'Riesgo a diez años según SCORE2',
      barras: [
        { etiqueta: 'Mujer, país de bajo riesgo', valor: 4.2, rotulo: '4,2 %', tono: 'bien' },
        { etiqueta: 'Hombre, país de bajo riesgo', valor: 5.9, rotulo: '5,9 %', tono: 'bien' },
        { etiqueta: 'Mujer, país de riesgo muy alto', valor: 13.7, rotulo: '13,7 %', tono: 'alto' },
        { etiqueta: 'Hombre, país de riesgo muy alto', valor: 14.0, rotulo: '14,0 %', tono: 'alto' },
      ],
      nota: 'Todas las barras son de una persona de 50 años que fuma, con sistólica de 140 y el mismo colesterol. Son países europeos: Colombia no está en esta clasificación.',
      fuente: 'SCORE2, 2021 [2].',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Dónde buscar las grietas',
      alt: 'La presión alta sostenida daña corazón, riñón, cerebro, arterias y ojos, y cada órgano tiene un examen que lo revela.',
      origen: 'Años de presión alta',
      nodos: [
        { dibujo: 'corazon', titulo: 'Corazón', efecto: 'La pared se engruesa', texto: 'Electrocardiograma para todos. Ecografía si hace falta ver el grosor.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Filtra menos y deja pasar albúmina', texto: 'Creatinina con filtración calculada y RAC. Para todos.', tono: 'alto' },
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Derrames, a veces mínimos', texto: 'Se pregunta por episodios de debilidad, habla enredada o pérdida de memoria.', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'Arterias', efecto: 'Rígidas y con placa', texto: 'Ecografía de carótidas o velocidad de la onda de pulso, en casos escogidos.', tono: 'normal' },
        { icono: 'Eye', titulo: 'Ojo', efecto: 'Arterias angostas, sangrados', texto: 'Fondo de ojo con presión muy alta, diabetes o visión borrosa.', tono: 'normal' },
      ],
      resultado: 'Encontrar daño cambia el grupo de riesgo, aunque la presión sea la misma.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '33 a 31 %',
      titulo: 'Lo poco que tranquiliza un electrocardiograma normal',
      texto: 'De cien personas con hipertensión en atención primaria, unas 33 tenían la pared del corazón gruesa. Con el trazado normal, la probabilidad apenas bajaba a 31. Sirve para otras cosas, pero no descarta este daño [10].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿A qué grupo pertenece?',
      alt: 'Primero se pregunta por enfermedad cardiovascular, diabetes, riñón o daño de órgano; si no hay, se calcula el riesgo; y en la zona gris se suman otros factores.',
      preguntas: [
        {
          pregunta: '¿Infarto, derrame, diabetes, enfermedad renal o daño de órgano?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Riesgo alto. No necesitas calculadora.', tono: 'alto' },
            { cuando: 'No', hacer: 'Verifica que tenga creatinina, RAC y electrocardiograma. Luego calcula.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué dio el cálculo?',
          respuestas: [
            { cuando: 'SCORE2 de 10 % o más, o PREVENT de 7,5 % o más', hacer: 'Riesgo alto según esa guía.', tono: 'alto' },
            { cuando: 'SCORE2 entre 5 y 9 %', hacer: 'Pregunta por familia, embarazos y enfermedades autoinmunes. Puede subir de grupo.', tono: 'alerta' },
            { cuando: 'Menos que eso', hacer: 'Riesgo bajo por ahora. Hábitos y nueva medición.', tono: 'bien' },
          ],
        },
      ],
      nota: 'En menores de 40 años SCORE2 no aplica. Ahí buscar daño de órgano pesa más, y también una causa secundaria.',
      fuente: 'ERBP, 2026 [5]; Zeniodi et al., 2026 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una mujer de 52 años tiene diabetes tipo 2 y presión de 134 sobre 82. Alguien propone calcularle el SCORE2. ¿Qué opinas?',
      opciones: [
        { texto: 'Que sí, porque sin un porcentaje no se puede decidir.', correcta: false, retro: 'La diabetes ya la pone en riesgo alto. Además, SCORE2 se hizo con personas sin diabetes.' },
        { texto: 'Que no hace falta, porque con diabetes ya es riesgo alto.', correcta: true, retro: 'Primero se busca lo que decide solo. La calculadora es para quien no tiene ninguna de esas condiciones.' },
        { texto: 'Que mejor se espera a que pase de 140 sobre 90.', correcta: false, retro: 'Con riesgo alto, las guías actúan desde 130 sobre 80. Esperar deja pasar años.' },
      ],
    },
    {
      despuesDe: 5, objetivo: [3, 4],
      pregunta: 'A un hombre con hipertensión le salió una RAC de 41 después de un fin de semana con fiebre. ¿Qué sigue?',
      opciones: [
        { texto: 'Diagnosticarle enfermedad renal y avisarle a la familia.', correcta: false, retro: 'Falta tiempo y falta repetir. La fiebre puede subir la albúmina por unos días.' },
        { texto: 'Olvidarla, porque la fiebre la explica por completo.', correcta: false, retro: 'Puede explicarla o puede tapar un daño real. Se sabe repitiéndola.' },
        { texto: 'Repetirla ya recuperado, con la primera orina del día.', correcta: true, retro: 'Se confirma antes de poner la etiqueta. Si sigue alta por tres meses o más, ya habla de enfermedad renal.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Sigue la pista del riñón', texto: 'Un caso donde la filtración y la albúmina cambian lo que se puede formular.', boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Sube el nivel', texto: 'Preguntas avanzadas de cardiovascular para practicar con personas que tienen más de un problema.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Lucrecia y la zona gris',
    enunciado: 'Lucrecia tiene 55 años. Su promedio en consulta es 136/84 y en la casa, 132/82. No fuma ni tiene diabetes. Filtración de 88, RAC de 9, electrocardiograma normal. Su SCORE2 da 7 %. Su mamá tuvo un infarto a los 52 años. ¿En qué grupo queda?',
    pasos: [
      { titulo: 'Busca lo que decide solo', accion: 'Sin infarto, sin diabetes, riñón normal, sin daño visible.', porque: 'Si algo de esto estuviera presente, el resto sobraría.' },
      { titulo: 'Lee el cálculo con su guía', accion: '7 % en SCORE2: ni bajo ni alto.', porque: 'La guía europea pone el riesgo alto en 10 %. Entre 5 y 9 hay que mirar más. No se compara con el 7,5 % de PREVENT, que es otra cuenta.' },
      { titulo: 'Pregunta lo que la fórmula no sabe', accion: 'Infarto de la mamá a los 52 años.', porque: 'Un evento temprano en un familiar cercano sube el riesgo real, y ninguna casilla de SCORE2 lo pregunta.' },
      { titulo: 'Decide y escríbelo', accion: 'Se clasifica como de riesgo suficientemente alto, según la ESC.', porque: 'La guía permite subir de grupo a quien está en la zona gris y tiene uno de esos factores [1].' },
    ],
    conclusion: 'Con la guía europea, Lucrecia pasa a riesgo alto: tres meses de hábitos y, si sigue en 130 sobre 80 o más, medicamento. Con la estadounidense habría que calcularle PREVENT. Anotas cuál usaste y por qué subió de grupo.',
  },
  practica: {
    titulo: 'La carpeta de Olimpo',
    objetivo: [1, 3, 4],
    enunciado: 'Olimpo, de 38 años, tiene un promedio de 148/96 en consulta y de 144/92 en la casa. No fuma. Trae una creatinina de 0,9 y un electrocardiograma normal. Su carpeta dice: «riesgo bajo por SCORE2». Ronca mucho. Nunca le han pedido RAC.',
    preguntas: [
      '¿Qué está mal en «riesgo bajo por SCORE2»?',
      '¿Qué examen falta y por qué importa?',
      '¿Qué significa el electrocardiograma normal?',
      '¿Qué otra pregunta abre su edad?',
    ],
    pistas: [
      'Revisa desde qué edad sirve esa calculadora.',
      'Hipertensión clara antes de los cuarenta: piensa en causas.',
    ],
    solucion: [
      'SCORE2 empieza a los cuarenta años. A los 38 no aplica, así que esa frase no tiene sustento. En personas jóvenes se busca más el daño de órgano.',
      'La RAC. Es barata, la piden las dos guías y puede mostrar daño del riñón con creatinina normal.',
      'Que no hay arritmia ni infarto viejo evidente. No descarta que la pared del corazón esté gruesa. Si el resultado fuera a cambiar la conducta, se considera una ecografía.',
      'Una causa secundaria. Entre 10 y 35 de cada cien adultos con hipertensión la tienen, y los ronquidos apuntan a apnea del sueño. También se pregunta por antiinflamatorios, descongestionantes, anabólicos y bebidas energizantes.',
      'De todas formas necesita tratamiento: pasa de 140 sobre 90 en consulta. El riesgo bajo no lo saca de ahí.',
    ],
  },
  caso: {
    titulo: 'Una sola cita para dos personas',
    objetivo: [1, 5],
    contexto: 'Queda un solo cupo de control esta semana. Nicolasa, de 47 años, tiene 138/88, sin diabetes, RAC de 8 y riesgo calculado bajo. Eleázar, de 64 años, tiene 132/82, tuvo un derrame hace dos años y hace tres meses no recoge sus medicamentos.',
    pregunta: '¿A quién le das el cupo?',
    opciones: [
      { texto: 'A Nicolasa, porque su presión es la más alta de las dos.', correcta: false, retro: 'Seis milímetros más sobre una casa firme. Ella puede esperar unas semanas con recomendaciones claras.' },
      { texto: 'A Eleázar, porque ya tuvo un derrame y dejó el tratamiento.', correcta: true, retro: 'Menos lluvia, pero sobre una casa con la base dañada. Es quien más gana con cada milímetro, y sin medicamento está desprotegido.' },
      { texto: 'A quien llegó primero, para no tener que explicarle nada a nadie.', correcta: false, retro: 'Es sencillo, y deja por fuera a quien más riesgo tiene. Ordenar por riesgo también es justo.' },
      { texto: 'A ninguno, porque los dos están por debajo de 140 sobre 90.', correcta: false, retro: 'Con un derrame previo, las guías actúan desde 130 sobre 80. Y sin medicamento esa presión puede subir.' },
    ],
  },
  errores: [
    { error: 'Calcular el riesgo de alguien que ya tuvo un infarto.', correccion: 'Ya es riesgo alto. La calculadora es para quien todavía no ha tenido un evento.' },
    { error: 'Comparar un porcentaje de SCORE2 con el límite de PREVENT.', correccion: 'Son cuentas distintas. Cada una se lee con su propia guía: 10 % para la europea y 7,5 % para la estadounidense.' },
    { error: 'Creer que creatinina normal es riñón sano.', correccion: 'Se calcula la filtración y se pide RAC. La albúmina puede aparecer años antes de que suba la creatinina.' },
    { error: 'Decir «el corazón está perfecto» por un electrocardiograma normal.', correccion: 'Descarta algunas cosas. El engrosamiento de la pared se le escapa con frecuencia [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra cuatro condiciones que ponen a alguien en riesgo alto sin calcular nada.', respuesta: 'Enfermedad cardiovascular previa, diabetes, enfermedad renal crónica y, para la guía europea, daño de órgano o colesterol alto familiar.' },
    { objetivo: 2, pregunta: '¿Por qué una calculadora europea puede exagerar el riesgo en Colombia?', respuesta: 'Porque se ajustó con los eventos de otros países. En el estudio colombiano, las seis que se probaron ordenaban bien a las personas, pero anunciaban más eventos de los que ocurrieron.' },
    { objetivo: 3, pregunta: '¿Qué tres exámenes necesita toda persona con hipertensión para buscar daño?', respuesta: 'Creatinina con filtración calculada, RAC en orina y electrocardiograma.' },
    { objetivo: 4, pregunta: '¿Por qué se repite una RAC alta?', respuesta: 'Porque cambia de un día a otro y puede subir por fiebre, ejercicio o infección. El diagnóstico pide que el daño dure tres meses o más.' },
    { objetivo: 5, pregunta: 'Floralba y Bertulfo tienen 138 sobre 86. ¿Qué cambia entre los dos?', respuesta: 'Él tiene enfermedad renal, así que su riesgo es alto y el medicamento se plantea pronto. Ella tiene riesgo bajo y empieza por los hábitos, con una fecha para volver a medir.' },
  ],
  resumen: [
    'La presión dice cuánto llueve. El riesgo dice sobre qué casa cae.',
    'Infarto, derrame, diabetes o enfermedad renal son riesgo alto sin calculadora.',
    'SCORE2 usa 10 % y PREVENT 7,5 %. No se cruzan, y en Colombia varias calculadoras exageran.',
    'A toda persona con hipertensión: creatinina con filtración, RAC y electrocardiograma.',
    'Un examen normal no siempre descarta el daño. Una RAC alta se confirma.',
  ],
  referencias: [zeniodi, score2, prevent, awdishu, erbp, giacona, oms, pure, ckdpc, pewsner, delpinto],
  keywords: ['riesgo cardiovascular', 'daño de órgano mediado por hipertensión', 'SCORE2', 'PREVENT', 'relación albúmina creatinina', 'hipertrofia ventricular izquierda', 'enfermedad renal crónica'],
};
