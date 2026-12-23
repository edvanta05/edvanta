/**
 * El caso de Palomino es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 (Reddel 2026), recomendaciones
 *     de GOLD 2026 para atención primaria (Agustí 2026) y Plaza 2016 (TAI).
 * Solo resumen: Miranda 2024, Mekov 2021, Peng 2022, Kendzerska 2019, Pu 2026 y
 *   Rachelefsky 2007.
 * De Hartley 2016 y Miret 2025 se usan las figuras, sus leyendas y el relato.
 *
 * Diferencias entre fuentes: Mekov habla de una superposición de asma y EPOC, con
 * cifras de 20 a 25 %, y reconoce que no hay acuerdo en la definición. GINA 2026
 * no la trata como una enfermedad aparte. La clase usa el lenguaje de GINA.
 * Neumonía: los ensayos la encuentran aumentada con corticoide inhalado (Pu, RR
 * 1,49); la cohorte de Ontario solo un poco, y en EPOC sin asma (Kendzerska, HR
 * 1,03). Se dicen las dos.
 *
 * Cálculos propios: 20 cigarrillos ÷ 20 × 25 años = 25 paquetes-año. VEF1 antes
 * 1,40 L y después 1,75 L: sube 350 mL, 25 %. Relación después: 1,75 ÷ 3,00 =
 * 0,58. TAI de Palomino: 24 + 19 = 43. Práctica: 1,20 a 1,50 L = 300 mL, 25 %;
 * 1,50 ÷ 2,55 = 0,59.
 */
import { GINA, PU, MIRANDA, MEKOV, PENG, KENDZERSKA, RACHELEFSKY, PLAZA_TAI, GOLD_AP } from './fuentes.mjs';

export default {
  titulo: 'Caso integrador: paciente con rasgos de asma y EPOC, sin corticoide inhalado y con reacción adversa',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Este es el último caso, y está enredado a propósito. Bienvenida, bienvenido al cierre del Curso de Farmacoterapia del Asma y la EPOC. Un solo hombre trae dos diagnósticos, una alergia dudosa, un inhalador que no le alcanza y las manos temblando. No necesitas nada nuevo. Necesitas decidir qué hilo se agarra primero.' },
  objetivo: 'El objetivo de esta clase es que ordenes un caso con asma y EPOC a la vez: que reconozcas primero lo urgente, que descubras por qué le falta el corticoide inhalado, que aclares una reacción mal anotada y que armes un plan con quienes lo tratan.',
  gancho: {
    titulo: 'El rey no deja de temblar',
    texto: 'Palomino mueve títeres en Buga desde los quince años. Tiene sesenta y dos. Llega a las once de la mañana con un rey de madera bajo el brazo, porque hoy hay función. Al rey le tiembla la corona. No es el muñeco: son las manos. Anoche estuvo en urgencias por ahogo. Le dieron salida de madrugada, con un frasco de salbutamol para nebulizar. Desde entonces lleva nueve nebulizaciones. «Entre más me pongo, más me ahogo», dice, y tiene que parar para tomar aire.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud revisan juntos una tableta alrededor de una mesa.',
      pie: 'Un caso con dos diagnósticos se resuelve entre varios. Tu parte es que todos trabajen con los mismos datos.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tomografias-de-epoc-asma-y-pulmon-sano.webp', ancho: 699, alto: 404,
      alt: 'Tres filas de imágenes. Cada fila tiene dos cortes de tomografía del tórax y tres dibujos del árbol de bronquios rodeado de bolitas de colores.',
      pie: 'La primera fila es una persona con EPOC, la segunda una con asma y la tercera una sana. Las bolitas de colores marcan pulmón dañado o aire atrapado: mientras más grandes, peor. En la EPOC son enormes, en el asma medianas y en la persona sana casi no hay. Son tres personas escogidas para mostrar la diferencia. En la vida real hay gente que queda en la mitad, como Palomino.',
      credito: { fuente: 'Hartley RA, Barker BL, Newby C, et al. J Allergy Clin Immunol. 2016;137(5):1413–1422.e12, figura E1', url: 'https://doi.org/10.1016/j.jaci.2016.02.001', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los rótulos de filas y columnas.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/infeccion-por-parasito-en-asma-con-epoc.webp', ancho: 503, alto: 356,
      alt: 'Corte de tomografía de frente. Los dos pulmones se ven oscuros, con manchas claras; la más grande está en la parte baja del pulmón izquierdo.',
      pie: 'Pulmones de una mujer de sesenta y tres años con asma y EPOC que tomaba prednisona todos los días. Las manchas claras son una infección por un parásito, el estrongiloides, que se desbordó con las defensas bajas. La trataron y sobrevivió. No fue por un corticoide inhalado. Recuerda que las tabletas repetidas tienen un costo, sobre todo en quien ha vivido donde hay ese parásito.',
      credito: { fuente: 'Miret R, Acosta-Rullan JM, Toll A, et al. Case Rep Pulmonol. 2025;2025:3204304, figura 1', url: 'https://doi.org/10.1155/crpu/3204304', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir, escribe qué harías en los primeros cinco minutos con Palomino.',
      respuesta: 'Si escribiste algo sobre su inhalador o su diagnóstico, vas bien, pero no todavía. Primero hay que mirar si está en peligro.',
    },
    {
      pregunta: 'En una historia clínica dice «alérgico a la cortisona». ¿Qué le preguntarías a la persona?',
      respuesta: 'Qué le pasó exactamente, con cuál medicamento, cómo lo usaba y cuánto tardó en aparecer. La palabra «alergia» guarda muchas cosas que no lo son.',
    },
  ],
  objetivos: [
    'Reconocer los signos de exceso de salbutamol y remitir a tiempo.',
    'Explicar por qué quien tiene asma y EPOC necesita corticoide inhalado.',
    'Distinguir una reacción adversa evitable de una alergia, y corregir el registro.',
    'Armar un plan con técnica, adherencia, prevención y seguimiento.',
  ],
  conceptos: [
    { icono: 'GitBranch', termino: 'Asma con EPOC', definicion: 'Una forma práctica de nombrar a quien tiene rasgos o diagnóstico de las dos. GINA no la considera una enfermedad aparte [1].' },
    { icono: 'Activity', termino: 'Exceso de salbutamol', definicion: 'Temblor, palpitaciones, potasio bajo y, a veces, ácido láctico acumulado [1].' },
    { icono: 'Wind', termino: 'Acidosis láctica', definicion: 'Ácido acumulado en la sangre. El cuerpo intenta sacarlo respirando más rápido, y eso se siente como ahogo.' },
    { icono: 'Bug', termino: 'Candidiasis oral', definicion: 'Placas blancas por un hongo que crece en la boca. Es un efecto conocido del corticoide inhalado [2]. No es una alergia.' },
  ],
  mapa: {
    centro: 'Desenredar sin cortar',
    ramas: [
      { titulo: 'Lo de hoy', icono: 'Activity', nodos: ['Temblor y pulso rápido', 'Potasio bajo', 'Urgencias con una nota'] },
      { titulo: 'Qué tiene', icono: 'GitBranch', nodos: ['Asma desde niño', 'Veinticinco años de cigarrillo', 'Obstrucción que cambia y no se va'] },
      { titulo: 'Qué le falta', icono: 'ShieldCheck', nodos: ['Corticoide inhalado', 'No bastan los broncodilatadores'] },
      { titulo: 'La falsa alergia', icono: 'FileSearch', nodos: ['Fueron hongos', 'Cámara y enjuague', 'Corregir la historia'] },
      { titulo: 'El plan', icono: 'ClipboardList', nodos: ['Técnica', 'Adherencia', 'Vacunas', 'Cita en días'] },
    ],
  },
  secciones: [
    {
      titulo: 'Si se enreda, no se jala',
      parrafos: [
        'Un títere tiene nueve hilos, a veces más. Cuando se cruzan, el principiante jala del que ve primero. «Y ahí se arma el nudo», dice Palomino. «Uno lo cuelga, lo mira y busca cuál está encima».',
        'Eso vas a hacer. Lo sientas. Traes una silla y no un formulario. Tiene cuatro hilos cruzados y te los va soltando sin orden.',
        'Que tiene asma desde niño. Que en la historia dice EPOC, porque fumó un paquete diario durante veinticinco años y lo dejó hace ocho. Que usa todos los días un inhalador con dos broncodilatadores de acción larga. Y que no le pueden dar corticoide inhalado porque es «alérgico a la cortisona».',
        'GINA describe a personas así, con rasgos de las dos enfermedades, y advierte que están entre las de mayor riesgo [1]. Vas a volver a cada frase. Pero **ninguna de las cuatro es la primera**. El hilo que está encima es el temblor.',
      ],
    },
    {
      titulo: 'El hilo de encima: las manos',
      parrafos: [
        'Cuentas el pulso: ciento veinticuatro. Respira rápido. En el papel de la salida dice que el potasio estaba en tres, por debajo de lo normal. Y después de eso vinieron las nueve nebulizaciones.',
        'El salbutamol abre el bronquio. En exceso también acelera el corazón, hace temblar y mete el potasio dentro de las células. GINA agrega algo menos conocido: puede acumularse ácido láctico, y el cuerpo responde respirando más. **La persona siente ahogo, se pone más salbutamol, y empeora** [1]. Hay un caso publicado así, en una mujer joven con una crisis grave. Mejoró rápido cuando se lo retiraron, en el hospital y con vigilancia [3].',
        '¿Es eso lo que tiene, o es una crisis que va creciendo? Desde un mostrador no se puede saber. Las dos necesitan hospital, y por eso la decisión es fácil. Va a urgencias ahora, acompañado.',
        'Tu aporte es una hoja: «Asma y EPOC. Nueve nebulizaciones de salbutamol desde las cuatro de la mañana. Potasio de tres antes de ellas. Pulso de ciento veinticuatro. No usa corticoide inhalado». Él mira al rey de madera. «¿Y la función?». Le dices la verdad. Hoy el que necesita público es él.',
      ],
    },
    {
      titulo: 'El segundo hilo: ¿cuál de las dos?',
      parrafos: [
        'Cuatro días después está en el consultorio de la neumóloga, y te llamaron. En el hospital corrigieron el potasio y espaciaron el salbutamol. El temblor se fue.',
        'La espirometría trae una respuesta incómoda. Después del broncodilatador mejora bastante, como en el asma. Y aun así queda obstruido, como en la EPOC. ¿Entonces? **Tiene rasgos de las dos.** No es raro. Una revisión calcula que pasa en una de cada cuatro personas con EPOC, y admite que nadie se ha puesto de acuerdo en la definición [4]. No hay un examen único que lo decida. Algunas pistas ayudan, como los eosinófilos en la sangre, que suelen estar más altos que en la EPOC sola [5].',
        'GINA propone no pelear por el nombre y mirar el peligro. Estas personas tienen más crisis y mueren más. Y cuando reciben **solo broncodilatadores de acción larga, sin corticoide inhalado**, tienen más riesgo de hospitalizarse o de morir. Por eso pide que siempre lleven los dos [1].',
        'Es justo lo que le faltaba a Palomino. En Canadá, al seguir a mayores de sesenta y seis años, el corticoide inhalado se acompañó de menos hospitalizaciones en quienes tenían asma, sola o con EPOC. En la EPOC sola, casi no hubo diferencia [6].',
      ],
    },
    {
      titulo: 'El tercer hilo: una alergia que nunca fue',
      parrafos: [
        '¿Y por qué no lo recibía? «Porque la cortisona me hace daño», contesta. Le pides que lo cuente como una escena. Fue hace cinco años. Le dieron un aerosol de fluticasona. Al mes tenía la lengua blanca y le ardía. En el puesto de salud le dieron un enjuague para los hongos, y se quitó. Alguien escribió «alergia a corticoides». Nadie volvió a leer esa línea con dudas.',
        'No hubo ronchas, ni hinchazón, ni ahogo. Hubo hongos. Al juntar ciento veintinueve ensayos, la candidiasis en la boca fue **el doble de frecuente** con corticoide inhalado [2]. Es un efecto conocido, molesto y casi siempre evitable. En otro análisis el aumento fue mayor con los aerosoles, y los autores creen que la cámara o el enjuague pueden reducirlo [7]. Le preguntas si usaba cámara. «¿Cuál cámara?».',
        'Hay otra pista. Este año le dieron tres veces prednisolona, que también es un corticoide. No le pasó nada. Eso no descarta por sí solo una alergia a la fluticasona. Sí muestra que «alérgico a la cortisona» no puede ser cierto así, en bloque.',
        '**Esa línea le costó cinco años de tratamiento.** Tú no la borras. Le escribes a la neumóloga lo que pasó y le pides que la corrija: candidiasis oral con fluticasona en aerosol, sin cámara ni enjuague, resuelta. Es una reacción adversa verdadera, y también se reporta.',
      ],
    },
    {
      titulo: 'El cuarto hilo: las manos otra vez',
      parrafos: [
        'La neumóloga decide. Un inhalador en aerosol con tres medicamentos, incluido el corticoide. Con cámara y con enjuague. El anterior se suspende, para que no repita los broncodilatadores. Deja el salbutamol para el ahogo, con un límite escrito y una regla de cuándo ir a urgencias.',
        'Aquí empieza tu función. Con esas manos aprende rápido: agita, dispara una vez, aspira despacio, sostiene. Lo repite tres veces. Después, enjuaga y escupe.',
        'Le haces el cuestionario de adherencia. No se le olvida casi nunca. Pero suma diecinueve en las preguntas de la decisión, y eso indica **un patrón deliberado** [8]. «En gira no lo llevo», confiesa. «Me da pena que me vean». Lo arreglan entre los dos: un bolsillo en la maleta del rey.',
        'Le hablas también de lo que puede salir mal. El corticoide inhalado aumenta algo el riesgo de neumonía en los ensayos [2]. En él, la balanza se inclina a favor. Aun así debe conocer las señales: fiebre, flema con otro color, más ahogo. Y quedan las vacunas. GOLD recomienda varias en la EPOC, empezando por influenza y neumococo [9]. No tiene ninguna. Averiguas ese mismo día cuáles hay para él.',
      ],
    },
    {
      titulo: 'Función de las cuatro',
      parrafos: [
        'La primera visita fue a los cuatro días, dentro de la semana que pide GINA después de una urgencia [1]. La siguiente queda para un mes. En la hoja anotas lo que vas a mirar: crisis, frascos de salbutamol, la boca, la técnica y cuántas dosis faltaron.',
        'Al mes ha usado el salbutamol dos veces. La lengua está limpia. En la historia ya no dice «alérgico a la cortisona». Dice lo que pasó.',
        'Vuelve a pensar en el orden. Si hubieras empezado por la alergia, habrías tenido razón, y él habría seguido temblando en la silla. **Lo correcto en el momento equivocado también enreda.** Primero el peligro. Después el diagnóstico, lo que falta, lo que estaba mal escrito y el plan.',
        'Te invita a la función del sábado. El rey de madera entra a escena, saluda, y a mitad del segundo acto saca de la capa una cámara de inhalar del tamaño de un dedo. Los niños se ríen. El rey respira hondo, cuenta hasta diez y sigue reinando. Desde la tercera fila miras los hilos. No tiembla ninguno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los datos de Palomino, uno al lado del otro',
      alt: 'Tabla con los datos del caso: rasgos que apuntan a asma, rasgos que apuntan a EPOC y lo que ninguno resuelve.',
      columnas: ['Dato', 'Apunta a', 'Qué significa'],
      filas: [
        ['Ahogo y pitos desde los 7 años', 'Asma', 'Empezó mucho antes del cigarrillo'],
        ['25 paquetes-año; lo dejó hace 8 años', 'EPOC', 'Exposición suficiente para dañar el pulmón'],
        ['VEF1 de 1,40 L; sube a 1,75 L con broncodilatador', 'Asma', '350 mL más, un 25 %: cambia mucho'],
        ['Relación de 0,58 después del broncodilatador', 'EPOC', 'Sigue obstruido: no se va del todo'],
        ['Eosinófilos de 420', 'Asma', 'Ayuda a pensar en corticoide; no decide solo'],
        ['3 cursos de prednisolona en el año', 'Riesgo', 'Otra crisis es probable'],
      ],
      nota: 'Con esta mezcla no hace falta escoger una sola. La consecuencia práctica es clara: necesita corticoide inhalado con los broncodilatadores.',
      fuente: 'Datos del caso, leídos con GINA 2026 [1] y Peng et al. [5].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Hongos en la boca, según el aparato',
      alt: 'Gráfico de barras: la posibilidad de candidiasis oral fue 5,4 veces la del placebo con aerosol y 3,24 veces con polvo seco.',
      eje: 'Cuántas veces la posibilidad que hay con placebo (OR)',
      barras: [
        { etiqueta: 'Placebo', valor: 1, rotulo: '1', tono: 'normal' },
        { etiqueta: 'Corticoide en polvo', valor: 3.24, rotulo: '3,24', tono: 'alerta' },
        { etiqueta: 'Corticoide en aerosol', valor: 5.4, rotulo: '5,40', tono: 'alto' },
      ],
      nota: 'Cada aparato se comparó con su propio placebo. No es una comparación directa entre los dos. Los autores dicen que la cámara o el enjuague pueden reducirlo.',
      fuente: 'Rachelefsky et al., 2007: 23 estudios [7].',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Se ahoga y ya usó mucho salbutamol',
      alt: 'Flujo de dos preguntas para alguien que sigue ahogado después de usar mucho salbutamol: cómo está y si mejora con las dosis.',
      preguntas: [
        { pregunta: '¿Habla cortado, está azul, confundido o muy agotado?', respuestas: [
          { cuando: 'Sí', hacer: 'Emergencia: línea de urgencias ya. No dejarlo solo.', tono: 'alto' },
          { cuando: 'No', hacer: 'Contar el pulso y las dosis de hoy.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Mejora con el salbutamol y el efecto le dura?', respuestas: [
          { cuando: 'No mejora, o le dura muy poco', hacer: 'Urgencias, con las dosis escritas. Avisar si hay temblor, pulso rápido o potasio bajo.', tono: 'alto' },
          { cuando: 'Mejora y le dura', hacer: 'Contactar hoy a quien lo trata. Revisar si tiene corticoide inhalado.', tono: 'alerta' },
        ] },
      ],
      nota: 'Nadie debe suspender el salbutamol por su cuenta en medio de una crisis. Eso lo decide el equipo de urgencias.',
      fuente: 'Elaborado con las advertencias de GINA 2026 [1]. Los pasos son de esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Si hay asma, hay corticoide inhalado',
      texto: 'Aunque la persona también tenga EPOC. Aunque haya fumado. Aunque la historia diga solo «EPOC» y ella te cuente que era asmática de niña [1]. Cuando veas dos broncodilatadores de acción larga y una historia de asma, pregunta y avisa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Palomino insiste en que con otra nebulización se le pasa. ¿Qué haces?',
      opciones: [
        { texto: 'Le ayudas a hacerse una más y miras cómo sigue en una hora', correcta: false, retro: 'Lleva nueve y va peor. Una hora puede ser mucho tiempo.' },
        { texto: 'Lo mandas acompañado a urgencias con las dosis anotadas', correcta: true, retro: 'Correcto. Allá pueden medir potasio, ácido láctico y corazón, y decidir si el problema es el bronquio, el salbutamol o los dos.' },
        { texto: 'Le dices que no se ponga más y que descanse en la casa', correcta: false, retro: 'Si fuera una crisis, quedaría solo y sin alivio. No se puede distinguir desde aquí.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un colega dice: «Tiene EPOC. Con dos broncodilatadores está bien tratado». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón, si no hay flema ni fiebre', correcta: false, retro: 'Eso ayuda a pensar en infección. Aquí el asunto es el asma que está en su historia.' },
        { texto: 'Que hay que escoger primero uno de los dos diagnósticos', correcta: false, retro: 'No hace falta. Puede tener rasgos de ambos, y el tratamiento debe cubrir el riesgo mayor.' },
        { texto: 'Que también tiene asma, y así le falta el corticoide', correcta: true, retro: 'Correcto. Con asma y EPOC, los broncodilatadores solos se asocian a más hospitalizaciones y muertes.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cómo debería quedar escrita la reacción de hace cinco años?',
      opciones: [
        { texto: 'Candidiasis oral con fluticasona en aerosol, sin cámara; resuelta', correcta: true, retro: 'Correcto. Dice qué pasó, con qué y en qué condiciones. Quien la lea sabrá cómo evitarla.' },
        { texto: 'Alergia leve a corticoides inhalados; usar con precaución', correcta: false, retro: 'Sigue diciendo «alergia». El próximo que la lea volverá a quitárselo.' },
        { texto: 'Nada: se borra, porque no fue una reacción de verdad', correcta: false, retro: 'Sí fue una reacción adversa. Borrarla haría que la repitieran sin cámara ni enjuague.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Mira el otro corticoide',
      texto: 'Palomino tomó prednisolona tres veces en un año. Abre su ficha y anota dos efectos que habría que preguntarle.',
      boton: 'Ver prednisolona', ruta: '/vademecum/prednisolona',
    },
    {
      titulo: 'Termina con un examen exigente',
      texto: 'Ya viste el curso completo. Resuelve el examen avanzado de asma y vuelve a la clase del tema donde dudes.',
      boton: 'Ir al examen avanzado', ruta: '/examenes/examen-avanzado-de-asma',
    },
  ],
  ejemploResuelto: {
    titulo: 'La nota para la neumóloga',
    enunciado: 'Palomino salió del hospital y tienes diez minutos antes de su cita. Debes resumir el caso en media hoja. La doctora no lo conoce y en el sistema solo aparece «EPOC» y «alérgico a la cortisona».',
    pasos: [
      { titulo: 'Abre con lo que pasó', accion: '«Urgencias hace cuatro días. Temblor, pulso de 124 y potasio de 3 tras 9 nebulizaciones de salbutamol».', porque: 'Es lo más reciente y lo más peligroso. Cambia cómo se usa el alivio desde hoy.' },
      { titulo: 'Agrega lo que falta en el sistema', accion: '«Asma desde los 7 años, además de EPOC. Tres cursos de prednisolona este año».', porque: 'Con asma y EPOC, GINA pide corticoide inhalado siempre [1]. Sin ese dato, el tratamiento parece correcto.' },
      { titulo: 'Aclara la alergia', accion: '«Lo registrado como alergia fue candidiasis oral con fluticasona en aerosol, sin cámara. Sin ronchas ni hinchazón».', porque: 'Es un efecto conocido del corticoide inhalado, que puede reducirse con cámara o enjuague [7].' },
      { titulo: 'Haz la pregunta', accion: '«¿Considera un corticoide inhalado junto con sus broncodilatadores? Yo me encargo de técnica, cámara y enjuague».', porque: 'Es una propuesta con responsable. La decisión sigue siendo de ella.' },
      { titulo: 'Cierra con fecha', accion: '«Lo veo en una semana para revisar boca, técnica y uso de salbutamol».', porque: 'Un cambio sin fecha de revisión se pierde.' },
    ],
    conclusion: 'Media hoja, cinco renglones. Ninguno dice «se educa al paciente» y todos sirven para decidir.',
  },
  practica: {
    titulo: 'La señora de las empanadas', objetivo: [1, 2, 3, 4],
    enunciado: 'Una mujer de 67 años cocina con leña hace cuarenta y tiene asma desde la adolescencia. Nunca fumó. Usa solo tiotropio, porque «el otro» la dejó ronca. VEF1 de 1,20 L, que sube a 1,50 L con broncodilatador; relación después, 0,59. Ha retirado siete frascos de salbutamol este año. Hoy está tranquila, con pulso de 78. El «otro» era budesonida con formoterol en polvo, y no se enjuagaba.',
    preguntas: [
      '¿Hay algo urgente hoy?',
      '¿Qué le falta a su tratamiento, y por qué?',
      '¿La ronquera es una alergia? ¿Qué propones?',
      'Escribe tres cosas para el plan.',
    ],
    pistas: [
      'Mira primero el pulso, la respiración y cómo habla.',
      'La EPOC no necesita cigarrillo. El humo de leña también cuenta.',
      'Compara la ronquera con lo que le pasó a Palomino.',
    ],
    solucion: [
      'Urgente en este momento, no. Pero siete frascos en un año son una señal de riesgo, así que la cita se busca para esta semana.',
      'Le falta el corticoide inhalado. Tiene asma y una obstrucción que cambia (sube 300 mL, un 25 %) y no desaparece (0,59). Con un broncodilatador de acción larga solo, corre más riesgo.',
      'No es una alergia. La ronquera es un efecto conocido del corticoide inhalado. Se escribe así en la historia, y se le plantea a su médico volver a intentarlo con enjuague y, si es aerosol, con cámara.',
      'Plan: revisar técnica y enjuague; buscar cómo sacar el humo de la cocina; verificar vacunas; y contar los frascos en la próxima visita, dentro de un mes.',
    ],
  },
  caso: {
    titulo: 'Seis meses después', objetivo: 4,
    contexto: 'Palomino vuelve de gira. Usó bien los tres medicamentos, no ha tenido crisis y casi no necesita salbutamol. Te dice: «Ya estoy curado. Voy a dejar el de la cortisona y sigo con los otros dos, que son los que abren».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que es buena idea probar unas semanas, mientras no se sienta ahogado', correcta: false, retro: 'Volvería justo al tratamiento que lo llevó a urgencias. Y sentirse bien no dice cuál es su riesgo.' },
      { texto: 'Que puede suspender los tres, porque ya lleva seis meses sin una crisis', correcta: false, retro: 'Sus dos enfermedades siguen ahí. Está bien porque el tratamiento funciona.' },
      { texto: 'Que justo ese lo protege, y que cualquier cambio se habla con la neumóloga', correcta: true, retro: 'Correcto. Se le pregunta también por qué quiere dejarlo: quizá volvió la molestia en la boca, o alguien le metió miedo.' },
    ],
  },
  errores: [
    { error: 'Empezar por el diagnóstico cuando la persona está temblando.', correccion: 'Primero se busca el peligro. El nombre de la enfermedad puede esperar unas horas.' },
    { error: 'Dejar solo broncodilatadores de acción larga en alguien con asma y EPOC.', correccion: 'Se asocia a más hospitalizaciones y muertes. Siempre va con corticoide inhalado [1].' },
    { error: 'Copiar «alergia» de una historia a otra sin preguntar.', correccion: 'Se pregunta qué pasó, con qué y cómo lo usaba. Aquí eran hongos en la boca.' },
    { error: 'Pensar que más ahogo siempre pide más salbutamol.', correccion: 'En exceso puede causar una respiración rápida que parece ahogo [1]. Si no mejora, urgencias.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué signos hacen pensar en exceso de salbutamol?', respuesta: 'Temblor, pulso rápido, potasio bajo y un ahogo que empeora con más dosis.' },
    { objetivo: 1, pregunta: '¿Qué se escribe en la nota para urgencias?', respuesta: 'Los diagnósticos, cuántas dosis usó y desde cuándo, el pulso, el potasio si se conoce y si le falta el corticoide inhalado.' },
    { objetivo: 2, pregunta: '¿Qué tratamiento no debe faltar en asma con EPOC?', respuesta: 'El corticoide inhalado, junto con los broncodilatadores de acción larga.' },
    { objetivo: 3, pregunta: '¿Por qué la candidiasis no era una alergia?', respuesta: 'Porque fue un hongo que creció por el corticoide que quedó en la boca. No hubo ronchas, hinchazón ni ahogo.' },
    { objetivo: 4, pregunta: 'Nombra cuatro piezas del plan de Palomino.', respuesta: 'Técnica con cámara y enjuague, llevar el inhalador en gira, vacunas, y citas con fecha para mirar crisis, frascos y boca.' },
  ],
  resumen: [
    'Primero el peligro: temblor, pulso rápido y un ahogo que empeora con salbutamol van a urgencias.',
    'Una persona puede tener rasgos de asma y de EPOC. No hace falta escoger uno para tratarla bien.',
    'Si hay asma, hay corticoide inhalado, aunque también haya EPOC.',
    'Una candidiasis no es una alergia. Se corrige el registro, se reporta y se previene.',
    'El plan se cierra con técnica, adherencia, vacunas y una fecha para volver a mirar.',
  ],
  referencias: [GINA, PU, MIRANDA, MEKOV, PENG, KENDZERSKA, RACHELEFSKY, PLAZA_TAI, GOLD_AP],
  keywords: ['asma y EPOC', 'superposición asma EPOC', 'caso clínico asma EPOC', 'toxicidad por salbutamol', 'acidosis láctica por salbutamol', 'candidiasis oral por corticoide inhalado', 'corticoide inhalado en EPOC', 'conciliación de alergias'],
};
