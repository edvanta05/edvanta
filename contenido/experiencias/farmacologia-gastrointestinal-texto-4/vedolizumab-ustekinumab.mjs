/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guías AGA de colitis (2024) y de Crohn (2025), resúmenes de
 *     la guía BSG 2025, revisión de ustekinumab (Mocci 2024), caso de Harte 2024,
 *     Tsilimpotis 2026 (piel), Faye 2026 (personas mayores) y Leong 2025;
 *   resumen: GEMINI 1 (2013), VARSITY (2019), UNIFI (2019), UNITI (2016) y
 *     SEAVUE (2022).
 *
 * Divergencias que se muestran: vedolizumab en Crohn (la AGA lo sugiere y lo
 * pone entre los más eficaces sin biológico previo; la BSG no lo sugiere);
 * VARSITY favorece a vedolizumab en remisión y no en remisión sin corticoides.
 *
 * Los porcentajes de riesgo relativo de infección (32 y 51 %) vienen de
 * comparaciones observacionales citadas por la AGA.
 *
 * Cálculos propios: 390 mg ÷ 130 mg por vial = 3 viales; 390 ÷ 62 = 6,3 mg/kg.
 */
import { HARTE, GEMINI, AGACU, AGACROHN, BSGCROHN, MOCCI, PIEL, UNITI, SEAVUE, UNIFI, VARSITY, MAYORES, LEONG } from './fuentes.mjs';

export default {
  titulo: 'Vedolizumab y ustekinumab: selectividad intestinal y vía IL-12/23',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En esta clase hay dos medicamentos con dos maneras distintas de poner orden. Uno se para en la puerta del intestino. El otro intercepta un mensaje que viaja por todo el cuerpo. Saber cuál es cuál te va a decir a quién le sirve cada uno.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué el vedolizumab actúa sobre todo en el intestino, qué bloquea el ustekinumab y cómo influyen la edad, las infecciones, la piel y la prisa al escoger entre los dos.',
  gancho: {
    titulo: 'El relojero que no quería enfermarse más',
    texto: 'Ismael arregla relojes frente al parque de los Novios, en Santa Marta. Tiene setenta y un años, pulso de cirujano y colitis ulcerosa. El año pasado una neumonía lo tuvo doce días en el hospital, y lo que más recuerda es que no podía sostener una pinza. Ahora la colitis volvió. Hizo dos ciclos de prednisona y en ambos recayó. Le propusieron un biológico. Él oyó «bajar las defensas» y dejó de escuchar. Viene a la farmacia con la fórmula doblada en el bolsillo de la camisa. Dice vedolizumab. Quiere saber si existe alguno que no lo devuelva a esa cama.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija revisan juntas una tableta, con un pastillero sobre la mesa.',
      pie: 'La decisión de empezar un biológico a los setenta años casi nunca la toma una persona sola.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/vedolizumab-intestino-y-boca.webp', ancho: 767, alto: 539,
      alt: 'Esquema en dos mitades. En la del intestino, el vedolizumab impide que las células de defensa salgan del vaso; en la de la boca, las células salen sin obstáculo.',
      pie: 'A la izquierda, el intestino: el vaso tiene la cerradura, en azul, y el anticuerpo amarillo evita que la célula verde se enganche. A la derecha, la boca: ahí no hay cerradura azul y las células salen igual. Los rótulos están en inglés. El dibujo viene del caso de un hombre a quien el medicamento le calmó el intestino, pero no las llagas de la boca.',
      credito: { fuente: 'Harte M, Macken J, Zou L, et al. Front Med (Lausanne). 2024;11:1485394, figura 2', url: 'https://doi.org/10.3389/fmed.2024.1485394', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/colitis-antes-de-vedolizumab.webp', ancho: 600, alto: 551,
      alt: 'Cuatro imágenes: estómago rojo y con sangre, yeyuno hinchado, colon enrojecido y una biopsia teñida de morado.',
      pie: 'Antes del tratamiento, en un hombre de veintinueve años con colitis ulcerosa. El estómago sangra al roce (1a), el yeyuno está hinchado (1b) y el colon, inflamado (1c). La última es una biopsia. Que la colitis llegue tan alto es muy poco común; lo usual es que solo afecte el colon.',
      credito: { fuente: 'Nakatani S, Yamazaki Y, Higuchi K, et al. DEN Open. 2025;6(1):e70205, figura 1', url: 'https://doi.org/10.1002/deo2.70205', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/colitis-tres-meses-de-vedolizumab.webp', ancho: 600, alto: 539,
      alt: 'Cuatro imágenes de mucosa rosada, lisa y sin sangre en estómago, duodeno, yeyuno y colon.',
      pie: 'El mismo hombre, tres meses después de empezar vedolizumab. Estómago (2a), duodeno (2b), yeyuno (2c) y colon (2d) recuperaron su aspecto. Es una sola persona y no hubo con quién compararla. Fíjate en el plazo: meses, no días.',
      credito: { fuente: 'Nakatani S, Yamazaki Y, Higuchi K, et al. DEN Open. 2025;6(1):e70205, figura 2', url: 'https://doi.org/10.1002/deo2.70205', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué ventaja y qué límite tendría un antiinflamatorio que solo trabaja en el intestino?',
      respuesta: 'La ventaja es dejar casi intactas las defensas del resto del cuerpo. El límite es el mismo: no ayuda a la piel ni a las articulaciones.',
    },
    {
      pregunta: 'Alguien tiene Crohn y psoriasis. ¿Cambia eso el medicamento que escogerías?',
      respuesta: 'Puede cambiarlo. Si una sola señal participa en las dos enfermedades, bloquearla podría aliviar ambas.',
    },
  ],
  objetivos: [
    'Explicar por qué la acción del vedolizumab se concentra en el intestino.',
    'Describir qué bloquea el ustekinumab y cómo se aplican sus dosis.',
    'Comparar ambos según eficacia, velocidad, infecciones y enfermedades que acompañan.',
    'Orientar a la persona sobre plazos, aplicación y señales para consultar.',
  ],
  conceptos: [
    { icono: 'Lock', termino: 'Integrina α4β7', definicion: 'Una pieza en la superficie de ciertos linfocitos. Funciona como la llave que los deja entrar al intestino.' },
    { icono: 'DoorOpen', termino: 'MAdCAM-1', definicion: 'La cerradura de esa llave. Está en los vasos del intestino y casi no aparece en otras partes.' },
    { icono: 'Network', termino: 'Interleucinas 12 y 23', definicion: 'Dos mensajes que ordenan a los linfocitos volverse agresivos. Comparten una pieza llamada p40.' },
    { icono: 'Timer', termino: 'Inducción', definicion: 'Las primeras dosis, más altas o más seguidas. Buscan apagar la inflamación antes de pasar a las de sostén.' },
    { icono: 'Shirt', termino: 'Manifestación extraintestinal', definicion: 'La inflamación que aparece en piel, articulaciones u ojos de alguien con esta enfermedad.' },
  ],
  mapa: {
    centro: 'La puerta o el mensaje',
    ramas: [
      { titulo: 'Vedolizumab', icono: 'Lock', nodos: ['Cierra la puerta del intestino', '300 mg por vena, luego vena o subcutáneo', 'Lento, con pocas infecciones'] },
      { titulo: 'Ustekinumab', icono: 'Network', nodos: ['Intercepta las interleucinas 12 y 23', 'Una dosis por vena, luego 90 mg subcutáneos', 'También actúa en la piel'] },
      { titulo: 'Para escoger', icono: 'Scale', nodos: ['¿Colitis o Crohn?', '¿Ya usó otro biológico?', '¿Piel, articulaciones, infecciones?'] },
      { titulo: 'Para acompañar', icono: 'CalendarClock', nodos: ['Fecha de la próxima dosis', 'Plazo para juzgar', 'Cadena de frío'] },
    ],
  },
  secciones: [
    {
      titulo: 'El portero del intestino',
      parrafos: [
        'Para que haya inflamación en un tejido, los linfocitos tienen que llegar. Viajan por la sangre y no se bajan en cualquier parte. Los que van para el intestino llevan una llave propia. Los vasos del intestino tienen la cerradura que le corresponde.',
        'El vedolizumab es un anticuerpo que se queda pegado a la llave. El linfocito pasa de largo, porque ya no puede abrir [1]. No muere ni pierde fuerza. Simplemente no entra a ese edificio.',
        'Ahora piensa en Ismael. Sus pulmones no usan esa cerradura. Las defensas que cuidan su respiración siguen entrando por sus propias puertas. **Eso es lo que quiere decir selectividad intestinal.** No es un medicamento más débil. Trabaja en un solo barrio.',
        'Todo barrio tiene un límite. En Londres trataron a un joven con Crohn que tenía inflamado el íleon y también la boca. En dos meses de vedolizumab, el intestino se calmó. La boca empeoró. Sus médicos lo explican así: la mucosa de la boca no tiene esa cerradura [1]. El portero cuidaba muy bien una puerta que allí no existía.',
      ],
    },
    {
      titulo: 'Un medicamento que pide calendario',
      parrafos: [
        'En colitis ulcerosa se estudió con trescientos miligramos por la vena al comienzo y a las dos semanas. A la sexta semana habían mejorado 47 de cada cien personas, frente a 25 con placebo [2]. Mejorar no es estar en remisión. La remisión se midió al año, entre quienes ya habían respondido: 42 de cada cien si seguían con una dosis cada ocho semanas, y 16 si pasaban a placebo [2].',
        'Es un buen resultado para quien tiene paciencia. Pero si alguien sangra mucho hoy, seis semanas son una vida. Por eso a veces lo acompaña un corticoide al principio, con fecha de salida.',
        'La guía estadounidense lo recomienda en colitis y lo pone entre los más eficaces para quien no ha usado otro biológico. En quien ya falló a uno, baja al grupo de menor eficacia [3]. El orden importa.',
        'En Crohn las guías se separan. La estadounidense lo sugiere, con menos fuerza que a otros [4]. La británica no lo sugiere [5]. No es que una esté equivocada. Miraron un efecto modesto y le dieron distinto valor.',
        'Después de las primeras dosis puede seguirse por la vena o con una jeringa debajo de la piel. En un ensayo de colitis los resultados al año fueron parecidos por las dos vías [3]. Para quien vive a cuatro horas del centro de infusión, eso puede decidirlo todo.',
      ],
    },
    {
      titulo: 'El mensaje interceptado',
      parrafos: [
        'Valentina tiene veintiséis años y da clases de natación en la misma ciudad. Tiene Crohn. También tiene placas de psoriasis en las rodillas, y sus alumnos preguntan. El infliximab le sirvió dos años y dejó de servirle.',
        'Para ella no basta con cuidar una puerta. Su piel también está en guerra. Conviene ir más atrás, hasta la orden.',
        'Las células de defensa se mandan mensajes. Dos de ellos, las interleucinas 12 y 23, les dicen a los linfocitos jóvenes que se vuelvan agresivos. Los dos llevan una pieza idéntica, como dos cartas escritas en el mismo papel. El ustekinumab atrapa ese papel. Las dos cartas dejan de llegar [6].',
        'Ese correo no es solo del intestino. También circula en la psoriasis y en su artritis, y el ustekinumab se usó en ellas antes que en Crohn [6]. Existen otros anticuerpos más nuevos que atrapan una pieza exclusiva de la interleucina 23. Risankizumab, guselkumab y mirikizumab son de ese grupo, y las guías recientes ya los incluyen [3,4].',
        'Hay una excepción que conviene conocer. Rara vez, el propio ustekinumab provoca lesiones parecidas a la psoriasis [7]. La mayoría de los reportes son de anti-TNF. Si a Valentina le sale una placa nueva, se mira.',
      ],
    },
    {
      titulo: 'Una dosis grande y luego una pequeña',
      parrafos: [
        'El ustekinumab empieza con una sola infusión, según el peso. Son 260 miligramos hasta 55 kilos, 390 si pesa más de 55 y hasta 85, y 520 por encima de 85 [6]. Después vienen noventa miligramos debajo de la piel, cada ocho o doce semanas.',
        'Aquí ocurre un error que parece pequeño. La primera dosis va por la vena y las demás no. Son frascos distintos. Si alguien aplica por la vena la jeringa de noventa, o debajo de la piel los tres viales de la inducción, el tratamiento empieza mal. **Lee la vía antes que el nombre.**',
        '¿Qué se puede esperar? En Crohn, a las seis semanas respondieron 34 de cada cien personas que ya habían fallado a un anti-TNF, y 21 con placebo. En quienes solo habían fallado al tratamiento convencional respondieron 55 de cada cien, frente a 29 [8]. Al año, entre quienes respondieron, la mitad estaba en remisión.',
        'Frente al adalimumab, en personas con Crohn que nunca habían usado un biológico, empataron: 65 y 61 de cada cien en remisión al año, una diferencia que puede ser azar [9]. En colitis también funciona. A las ocho semanas la remisión fue de quince de cada cien, contra cinco [10]. Y a diferencia del vedolizumab, la guía estadounidense lo mantiene entre los más eficaces en colitis cuando ya falló otro biológico [3].',
      ],
    },
    {
      titulo: 'La pregunta de la neumonía',
      parrafos: [
        'Volvamos al bolsillo de la camisa. Ismael quiere saber si se va a infectar.',
        'Ningún biológico promete cero infecciones. Pero no son iguales. En el ensayo que enfrentó vedolizumab y adalimumab en colitis, hubo 23 infecciones por cada cien personas al año con el primero y 35 con el segundo. Las graves fueron pocas en los dos grupos [11]. En estudios de la vida real, el vedolizumab se asoció con un tercio menos de infecciones graves que los anti-TNF en colitis [3]. En Crohn esa ventaja no se vio. Allí el que salió mejor fue el ustekinumab, con la mitad del riesgo [4].',
        'Ese mismo ensayo trae un resultado que muchos resúmenes olvidan. Más personas llegaron a la remisión con vedolizumab: 31 contra 22 de cada cien. En cambio, al contar solo la remisión sin corticoides, los números se voltearon, 13 contra 22, sin que la diferencia fuera segura [11]. Quien te cite la primera cifra debería contarte la segunda.',
        'Y falta el riesgo que Ismael no ve. Lo que más lo expuso el año pasado fueron los meses de prednisona y una colitis sin control. Una revisión sobre personas mayores lo dice claro: la inflamación activa también causa daño, y temerles demasiado a los biológicos puede dejar a la persona con corticoides, que es peor [12].',
        'Se lo explicas con su propio oficio. La prednisona le quita la cuerda a todo el reloj. Esto frena una sola rueda.',
      ],
    },
    {
      titulo: 'La hora exacta',
      parrafos: [
        'Ismael aceptó. Antes le hicieron pruebas de tuberculosis y hepatitis B, y le pusieron las vacunas de influenza y neumococo que nadie le había ofrecido después de la neumonía. Aunque el medicamento se quede en el intestino, esa lista se hace igual [13].',
        'La semana siguiente te llamó: «No siento nada». Habías anotado el plazo con él, y lo leyeron juntos por teléfono. A la sexta semana iba al baño cuatro veces, y no once. A la catorce terminó de bajar la prednisona. Todavía está pendiente su endoscopia. Eso dirá si la mucosa sanó o si solo se calló.',
        'Valentina empezó ustekinumab. Con sus 62 kilos le correspondieron tres viales. Aprendió a aplicarse la jeringa en el muslo, a sacarla de la nevera un rato antes y a no agitarla. Viaja a torneos, así que marcó la fecha de cada dosis en el mismo calendario de las competencias, con el teléfono de la farmacia al lado.',
        'Los dos se llevaron la misma instrucción: si hay fiebre, se llama antes de la siguiente dosis. Y una cosa más, que suena obvia hasta que falla. Si la caja no llega a tiempo, avisen el primer día, no el último.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Dos sitios para frenar la misma inflamación',
      alt: 'El ustekinumab bloquea el mensaje que vuelve agresivo al linfocito; el vedolizumab impide que ese linfocito entre al intestino.',
      nodos: [
        { icono: 'Network', titulo: 'Mensaje', efecto: 'Interleucinas 12 y 23', texto: 'Ordena al linfocito volverse agresivo. Aquí actúa el ustekinumab.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Linfocito activado', efecto: 'Viaja por la sangre', texto: 'Puede ir al intestino, a la piel o a las articulaciones.', tono: 'normal' },
        { icono: 'Lock', titulo: 'Puerta del intestino', efecto: 'Llave y cerradura', texto: 'El linfocito se engancha y sale del vaso. Aquí actúa el vedolizumab.', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Mucosa', efecto: 'Inflamación', texto: 'Sin linfocitos nuevos, el tejido tiene tiempo de sanar.', tono: 'bien' },
      ],
      resultado: 'Frenar el mensaje ayuda en más de un órgano. Cerrar la puerta protege sobre todo uno.',
      fuente: 'Mocci y colaboradores, 2024 [6], y Harte y colaboradores, 2024 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Vedolizumab y ustekinumab, lado a lado',
      alt: 'El vedolizumab actúa en el intestino y destaca en colitis sin biológico previo; el ustekinumab sirve en Crohn, en colitis y en la piel.',
      columnas: ['Pregunta', 'Vedolizumab', 'Ustekinumab'],
      filas: [
        ['¿Qué bloquea?', 'La llave del linfocito que entra al intestino [1]', 'La pieza común de las interleucinas 12 y 23 [6]'],
        ['¿Cómo empieza?', '300 mg por vena, semanas 0, 2 y 6 [11]', 'Una dosis por vena según el peso [6]'],
        ['¿Cómo sigue?', 'Cada 8 semanas por vena, o subcutáneo [3]', '90 mg subcutáneos cada 8 o 12 semanas [10]'],
        ['Colitis sin biológico previo', 'Eficacia alta [3]', 'Eficacia intermedia [3]'],
        ['Colitis tras fallar otro biológico', 'Eficacia menor [3]', 'Eficacia alta [3]'],
        ['Crohn', 'La AGA lo sugiere; la BSG no [4,5]', 'La AGA lo recomienda [4]'],
        ['Psoriasis o su artritis', 'No se espera ayuda', 'También actúa allí [6]'],
      ],
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'El mismo ensayo, dos maneras de contar la remisión',
      alt: 'En remisión total, vedolizumab 31,3 % y adalimumab 22,5 %; en remisión sin corticoides, 12,6 % y 21,8 %.',
      eje: 'Personas con colitis en remisión al año, en porcentaje',
      barras: [
        { etiqueta: 'Remisión: vedolizumab', valor: 31.3, rotulo: '31,3 %', tono: 'bien' },
        { etiqueta: 'Remisión: adalimumab', valor: 22.5, rotulo: '22,5 %', tono: 'normal' },
        { etiqueta: 'Sin corticoides: vedolizumab', valor: 12.6, rotulo: '12,6 %', tono: 'alerta' },
        { etiqueta: 'Sin corticoides: adalimumab', valor: 21.8, rotulo: '21,8 %', tono: 'normal' },
      ],
      nota: 'La diferencia en remisión sin corticoides no fue concluyente. La primera comparación sí lo fue.',
      fuente: 'Ensayo VARSITY, 2019 [11].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'Acuerda el plazo antes de la primera dosis',
      texto: 'Quien no sabe cuánto esperar abandona a los diez días. Escribe con la persona la fecha en que se va a juzgar si funcionó. Con los biológicos, la guía estadounidense espera una respuesta dentro de los tres primeros meses [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por qué se espera que el vedolizumab afecte poco las defensas del pulmón?',
      opciones: [
        { texto: 'Porque la dosis que se usa es más baja que la de otros biológicos.', correcta: false, retro: 'No es asunto de cantidad. Llega a toda la sangre, pero su blanco solo importa en el intestino.' },
        { texto: 'Porque los vasos del pulmón no usan la cerradura que él bloquea.', correcta: true, retro: 'Exacto. Los linfocitos entran al pulmón por otras puertas, y esas siguen abiertas.' },
        { texto: 'Porque se elimina antes de que alcance a llegar al pulmón.', correcta: false, retro: 'Circula durante semanas por todo el cuerpo. Lo selectivo es el blanco, no el recorrido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Una mujer de 90 kilos con Crohn recibe hoy su primera dosis de ustekinumab. ¿Qué debe decir la orden?',
      opciones: [
        { texto: 'Noventa miligramos subcutáneos, y repetir a las ocho semanas.', correcta: false, retro: 'Esa es la dosis de sostén. Empezar por ahí la dejaría sin inducción.' },
        { texto: 'Trescientos noventa miligramos por la vena, en una sola dosis.', correcta: false, retro: 'Es la dosis para más de 55 y hasta 85 kilos. Con 90 le corresponde la siguiente.' },
        { texto: 'Quinientos veinte miligramos por la vena, en una sola dosis.', correcta: true, retro: 'Sí. Por encima de 85 kilos son 520 miligramos. Después vienen los noventa subcutáneos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Alguien resume así un ensayo: «el vedolizumab es superior al adalimumab en colitis». ¿Qué le falta decir?',
      opciones: [
        { texto: 'Que en remisión sin corticoides no mostró esa ventaja.', correcta: true, retro: 'Así es. Ganó en remisión total. En la remisión sin corticoides el número favoreció al otro, sin certeza.' },
        { texto: 'Que solo se estudió en personas con enfermedad de Crohn.', correcta: false, retro: 'Fue al revés: el ensayo incluyó personas con colitis ulcerosa.' },
        { texto: 'Que tuvo más infecciones que el adalimumab en ese año.', correcta: false, retro: 'Tuvo menos: 23 contra 35 por cada cien personas al año.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Atender a quien duda', texto: 'Ismael necesitaba un plazo y una comparación honesta. Practica cómo se construye esa entrevista.', boton: 'Hacer el examen de atención farmacéutica', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'El medicamento que Ismael quería dejar', texto: 'Los corticoides acompañan muchas inducciones. Repasa qué vigilar mientras se retiran.', boton: 'Abrir la ficha de prednisolona', ruta: '/vademecum/prednisolona' },
  ],
  ejemploResuelto: {
    titulo: 'La primera dosis de Valentina',
    enunciado: 'Valentina pesa 62 kilos. La orden dice: «Ustekinumab 390 mg intravenoso, dosis única; luego 90 mg subcutáneo a las 8 semanas». En la nevera hay viales de 130 mg para uso intravenoso y jeringas de 90 mg. Una auxiliar pregunta si puede completar la dosis con cuatro jeringas y un poco más.',
    pasos: [
      { titulo: 'Verifica la dosis por peso', accion: '62 kilos está entre 55 y 85: 390 mg.', porque: 'La inducción va por rangos de peso. 390 ÷ 62 da 6,3 mg/kg, cerca de los 6 mg/kg que se estudiaron.' },
      { titulo: 'Cuenta los viales', accion: '390 ÷ 130 = 3 viales intravenosos.', porque: 'Da exacto. No hay que partir ni guardar nada.' },
      { titulo: 'Responde lo de las jeringas', accion: 'No. Las jeringas de 90 mg son para aplicar debajo de la piel.', porque: 'Son otra presentación, hecha para otra vía. No se reemplazan entre sí aunque la suma se parezca.' },
      { titulo: 'Deja lista la segunda', accion: 'Fecha a las 8 semanas, jeringa autorizada y entrenamiento agendado.', porque: 'El paso del hospital a la casa es donde más dosis se pierden.' },
    ],
    conclusion: 'Tres viales por la vena hoy y una jeringa a las ocho semanas. La auxiliar hizo la pregunta correcta en el momento correcto; vale la pena decírselo.',
  },
  practica: {
    titulo: 'Tres personas, dos medicamentos',
    objetivo: [1, 3],
    enunciado: 'El equipo discute tres casos. Édgar, 68 años, tiene colitis moderada, dos neumonías y ningún biológico previo. Sandra, 33, tiene Crohn, artritis psoriásica y falló a adalimumab. Fredy, 40, tiene colitis grave, con doce deposiciones con sangre y fiebre desde hace tres días.',
    preguntas: [
      '¿Hacia cuál se inclina la conversación en Édgar y por qué?',
      '¿Y en Sandra?',
      '¿Alguno de los dos resuelve lo de Fredy esta semana?',
    ],
    pistas: ['Pregúntate dónde está la inflamación, además del intestino.', 'Los dos medicamentos necesitan semanas.'],
    solucion: [
      'Édgar: vedolizumab es una buena opción para discutir. Actúa en el intestino, está entre los más eficaces en colitis sin biológico previo y se asocia con menos infecciones graves que los anti-TNF.',
      'Sandra: ustekinumab encaja mejor. Tiene Crohn, falló a un anti-TNF y hay inflamación en las articulaciones, donde el vedolizumab no ayudaría.',
      'Fredy: ninguno. Tiene signos de colitis aguda grave y debe ir al hospital hoy. Allí se busca infección y se trata por la vena. Una inducción de semanas llega tarde.',
      'En los tres, la decisión es del médico con la persona. Tu aporte es poner estos datos sobre la mesa.',
    ],
  },
  caso: {
    titulo: 'Diez días sin cambios',
    objetivo: 4,
    contexto: 'Una pastelera con colitis moderada recibió su primera dosis de vedolizumab hace diez días. Sigue con seis deposiciones, sin fiebre, sin más sangre que antes, y está bajando la prednisona según el plan. Te dice que el medicamento no sirve y que no irá a la segunda dosis.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que tiene razón y que pida el cambio a otro biológico esta semana.', correcta: false, retro: 'Todavía no se puede juzgar. En los ensayos la respuesta se midió a las seis semanas.' },
      { texto: 'Que suba la prednisona hasta que el nuevo medicamento haga efecto.', correcta: false, retro: 'Subir el corticoide por su cuenta la expone más. El plan de reducción lo ajusta el médico.' },
      { texto: 'Que aún es temprano, que no falte a la segunda dosis y qué síntomas vigilar.', correcta: true, retro: 'Sí. Necesita un plazo, y saber que fiebre, más sangre o dolor fuerte cambian el plan.' },
      { texto: 'Que espere tranquila tres meses y no llame antes de esa fecha.', correcta: false, retro: 'El plazo no es silencio. Si empeora, debe consultar de inmediato.' },
    ],
  },
  errores: [
    { error: 'Creer que «selectivo» significa «suave» o «sin riesgo».', correccion: 'Actúa en un solo tejido, pero allí es eficaz. También se revisan tuberculosis, hepatitis B y vacunas antes de empezar.' },
    { error: 'Usar la jeringa de 90 mg para la primera dosis de ustekinumab.', correccion: 'La inducción va por la vena, con viales y según el peso. La jeringa es para después.' },
    { error: 'Esperar que el vedolizumab mejore la psoriasis o la artritis.', correccion: 'Su cerradura está en el intestino. Para esas manifestaciones hace falta otro mecanismo.' },
    { error: 'Juzgar cualquiera de los dos en la primera semana.', correccion: 'La respuesta se midió a las seis u ocho semanas. El plazo se acuerda antes de empezar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué le hace el vedolizumab al linfocito?', respuesta: 'Bloquea la llave que usa para salir del vaso y entrar al intestino. No lo destruye.' },
    { objetivo: 2, pregunta: '¿Qué tienen en común las interleucinas 12 y 23?', respuesta: 'Una pieza llamada p40. Al atraparla, el ustekinumab bloquea los dos mensajes.' },
    { objetivo: 2, pregunta: '¿Por qué vía va la primera dosis de ustekinumab y por cuál las demás?', respuesta: 'La primera va por la vena, según el peso. Las siguientes son de noventa miligramos debajo de la piel.' },
    { objetivo: 3, pregunta: '¿Cuál encaja mejor si hay Crohn y psoriasis?', respuesta: 'El ustekinumab, porque el mensaje que bloquea también participa en la piel.' },
    { objetivo: 4, pregunta: '¿Qué le anotas a alguien que empieza cualquiera de los dos?', respuesta: 'La fecha de la próxima dosis, el plazo para juzgar el efecto y los síntomas que obligan a llamar.' },
  ],
  resumen: [
    'El vedolizumab cierra la entrada de linfocitos al intestino. Protege poco lo que está fuera de él.',
    'El ustekinumab intercepta dos mensajes que comparten una pieza. Sirve en Crohn, en colitis y también en la piel.',
    'En colitis, el vedolizumab rinde más si es el primer biológico; el ustekinumab conserva su lugar después de una falla.',
    'Los dos se juzgan en semanas. La fecha se acuerda al empezar, no cuando llega la impaciencia.',
  ],
  referencias: [HARTE, GEMINI, AGACU, AGACROHN, BSGCROHN, MOCCI, PIEL, UNITI, SEAVUE, UNIFI, VARSITY, MAYORES, LEONG],
  keywords: ['vedolizumab', 'ustekinumab', 'integrina', 'interleucina 23', 'colitis ulcerosa', 'enfermedad de Crohn', 'biológicos'],
};
