/**
 * Unidad 4, clase 12. Proyecto final: plan de visita basado en evidencia
 * para la liraglutida.
 *
 * Leídos completos: la sección 5.1 de las fichas técnicas europeas de la
 * liraglutida, con LEADER y el primer ensayo SCALE; la Resolución 1896 de
 * 2023 y el capítulo V del Decreto 334 de 2022; el artículo 8 de la Resolución
 * 2024015321 de 2024 del INVIMA; el apartado 9.4 de las guías de la OMS para
 * evaluar biosimilares. En PMC: Ghosh y otros, 2025, completo, con su figura 3
 * y su corrección; Rome y otros, 2025, con su figura 2; R B y Mangalasserri,
 * 2026. Resumen completo de Krishnan y otros, 2024, en PubMed.
 *
 * El análisis post hoc se usa como ejercicio de lectura crítica. Las cifras
 * que se le discuten salen del propio artículo; el eje de su figura 3 se
 * describe tal como se publicó.
 *
 * Paola, su gerente y el internista de esta clase son ficticios.
 */
import {
  GHOSH, ROME, OMS_BIOSIMILARES, RES1896, RB_DETAILING, EMA_DIABETES, EMA_PESO,
  KRISHNAN, GHOSH_CORRECCION, DEC334, INVIMA_RES_2024015321, INVIMA_DIABETES_2026, INVIMA_PESO_2025,
} from './fuentes.mjs';
import { PROYECTO } from './presentaciones.mjs';

export default {
  titulo: 'Proyecto final: plan de visita basado en evidencia para la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: {
    texto: 'Te damos la bienvenida a la duodécima y última clase del Curso de liraglutida para visitadores médicos. Hoy no aprendes un tema nuevo: juntas todo lo anterior en un proyecto. Vas a preparar una visita completa, desde el médico que vas a ver hasta lo que haces al salir. Cada mensaje tendrá su fuente, y todo pasará por una revisión regulatoria.',
  },
  objetivo: 'Al terminar vas a poder preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.',
  gancho: {
    titulo: 'La diapositiva lista',
    texto: 'Paola visita internistas en Cali. Para su evaluación final, debe preparar la visita a un internista que atiende muchos pacientes con diabetes tipo 2 y obesidad. Su gerente le entrega una diapositiva ya hecha. Muestra un gráfico de barras con dos liraglutidas y una frase: la biosimilar baja de peso igual que la de referencia, con p menor de 0,001. Paola tiene que decidir si la usa. Y tiene que armar el resto de la visita.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/peso-con-liraglutida-biosimilar-y-de-referencia-post-hoc.webp', ancho: 732, alto: 431,
      credito: { fuente: 'Ghosh S, Sethi B, Kalra S, et al. Cardiovasc Diabetol Endocrinol Rep. 2025;11:6, figura 3', url: 'https://doi.org/10.1186/s40842-025-00219-7', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de barras con dos pares de barras. Liraglutida biosimilar: 76,48 kilos al inicio y 70,89 en la semana 24. Liraglutida de referencia: 79,17 y 72,08. Cada par lleva un recuadro con p menor de 0,001. El eje vertical empieza en 66 kilos.',
      pie: 'Peso al inicio y a las 24 semanas en un análisis post hoc de un ensayo de biosimilar de liraglutida. Cada valor de p compara un grupo consigo mismo, no un grupo con el otro [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/riesgo-de-sesgo-en-estudios-de-visita-academica.webp', ancho: 1400, alto: 1154,
      credito: { fuente: 'Rome BN, Dancel E, Chaitoff A, et al. JAMA Netw Open. 2025;8(1):e2453684, figura 2', url: 'https://doi.org/10.1001/jamanetworkopen.2024.53684', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos paneles de barras horizontales. A la izquierda, 38 ensayos aleatorizados calificados por dominio en riesgo bajo, algunas dudas o alto. A la derecha, 80 estudios no aleatorizados calificados en riesgo bajo, moderado, serio o crítico. En la calificación global de los no aleatorizados predominan el riesgo moderado y el serio.',
      pie: 'Riesgo de sesgo de 118 estudios de visita académica, es decir, de educación sobre medicamentos basada en evidencia y dirigida a quien prescribe [2].',
    },
  ],
  activacion: [
    { pregunta: 'Si un gráfico dice p menor de 0,001, ¿eso prueba que dos tratamientos son iguales?', respuesta: 'No. Depende de qué se comparó. En ese gráfico, cada p compara un grupo consigo mismo. La comparación entre grupos tuvo una p de 0,71 [1].' },
    { pregunta: '¿Por dónde empieza una buena visita: por el producto o por el médico?', respuesta: 'Por el médico: sus pacientes, sus preguntas y lo que ya sabe. El producto entra dentro de su indicación aprobada [2,4].' },
  ],
  objetivos: [
    'Elegir el objetivo de la visita según el médico y la indicación aprobada.',
    'Construir mensajes clave con su fuente, su población y su límite.',
    'Evaluar de forma crítica un estudio antes de usarlo en la visita.',
    'Aplicar una revisión regulatoria completa al material y al discurso.',
    'Planear la respuesta a preguntas y a eventos adversos, y el seguimiento.',
  ],
  conceptos: [
    { icono: 'GraduationCap', termino: 'Visita académica', definicion: 'Educación sobre medicamentos basada en evidencia, interactiva y dirigida a quien prescribe, sola o en grupos pequeños [2].' },
    { icono: 'Search', termino: 'Análisis post hoc', definicion: 'Análisis hecho después de un ensayo, con una pregunta que no era su objetivo principal, por ejemplo el peso en un subgrupo [1].' },
    { icono: 'Ruler', termino: 'Margen preespecificado', definicion: 'Diferencia máxima aceptable entre dos tratamientos, fijada antes del estudio y justificada por su relevancia clínica [3].' },
    { icono: 'ClipboardCheck', termino: 'Revisión regulatoria', definicion: 'Verificación de que el material y el discurso corresponden con el registro sanitario y son equilibrados y completos [4].' },
  ],
  mapa: {
    centro: 'Plan de visita de la liraglutida',
    ramas: [
      { titulo: 'El médico', icono: 'Users', nodos: ['Sus pacientes', 'Su pregunta', 'Objetivo de la visita'] },
      { titulo: 'Los mensajes', icono: 'Target', nodos: ['Corazón en diabetes', 'Peso con 3,0 mg', 'Seguridad y titulación'] },
      { titulo: 'La evidencia', icono: 'Search', nodos: ['Diseño y población', 'Margen y valor de p', 'Conflictos de interés'] },
      { titulo: 'La revisión', icono: 'ClipboardCheck', nodos: ['Registro sanitario', 'Seguridad completa', 'Canal permitido'] },
      { titulo: 'El cierre', icono: 'Flag', nodos: ['Preguntas frecuentes', 'Eventos adversos', 'Seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que se sabe de la visita al médico',
      parrafos: [
        'La visita puede mejorar la prescripción cuando se basa en evidencia. Una revisión sistemática de 2025 reunió 118 estudios de visita académica [2]. Es la educación sobre medicamentos basada en evidencia, interactiva y dirigida a quien prescribe.',
        'Entre los 36 estudios con menor riesgo de sesgo, la mitad logró mejorar todos los resultados de prescripción que midió. Otro 19 % mejoró al menos uno. La mediana de mejora en la proporción de pacientes con el medicamento buscado fue de 4,0 puntos [2]. En 26 de esos 36 estudios, la visita se combinó con otras intervenciones, como mostrarle al médico datos de su propia prescripción [2].',
        'La visita comercial también influye. Una revisión de alcance de 2026 reunió 23 estudios sobre visitadores de la industria. La visita aumentó la probabilidad de iniciar una prescripción de marca, sobre todo con exposición repetida [5].',
        'Esa misma revisión encontró que el efecto cambia según el médico. Varía con la especialidad, la experiencia y el volumen de prescripción. Y el enfoque científico genera una respuesta más fuerte en la atención especializada [5].',
        'De ahí sale el criterio de este proyecto. El visitador influye, y por eso su información debe ser tan rigurosa como la de una visita académica. Un plan basado en evidencia empieza por el médico y termina en lo que se puede comprobar.',
      ],
    },
    {
      titulo: 'Paso 1. Conocer al médico y elegir el objetivo',
      parrafos: [
        'En una visita individual, quien educa puede conocer las necesidades, el conocimiento y las actitudes del médico, y adaptar su presentación [2]. Por eso, antes de preparar mensajes, Paola define a quién va a ver. Es un internista con muchos pacientes con diabetes tipo 2, varios con enfermedad cardiovascular y obesidad. Su pregunta más probable es qué agrega la liraglutida al tratamiento que ya usa.',
        'El objetivo de la visita debe caber en una indicación aprobada. Para la diabetes, la ficha europea indica la liraglutida junto con dieta y ejercicio, sola o sumada a otros antidiabéticos, hasta 1,8 mg al día [6]. Para el peso, hasta 3,0 mg en adultos con los criterios de índice de masa corporal [7]. En Colombia, el INVIMA también la indica para reducir el riesgo de muerte cardiovascular en adultos con diabetes tipo 2 y alto riesgo cardiovascular, junto con otras medidas [8]. Y limita la dosis de 3,0 mg a mayores de 18 años [9].',
        'Paola escribe su objetivo en una frase. Que el internista conozca la evidencia cardiovascular de la liraglutida en diabetes tipo 2 y sepa en qué pacientes aplica. Es un objetivo verificable, dentro de la indicación, y útil para sus pacientes.',
        'También define lo que no hará. No presentará la dosis de diabetes como tratamiento para el peso. Y no prometerá un beneficio que su fuente no sostenga, porque la información debe corresponder con el registro y ser equilibrada [4].',
      ],
    },
    {
      titulo: 'Paso 2. Tres mensajes, cada uno con su fuente',
      parrafos: [
        'Un plan sólido tiene pocos mensajes, cada uno con su fuente, su población y su límite. El primero es cardiovascular. En LEADER, 9 340 personas con diabetes tipo 2 recibieron liraglutida o placebo, además de su tratamiento habitual, durante 3,5 a 5 años [6].',
        'La liraglutida redujo los eventos cardiovasculares mayores, con un cociente de riesgo de 0,87 e intervalo de 0,78 a 0,97 [6,7]. La muerte cardiovascular bajó de 6,0 % a 4,7 % [6]. El primer límite va en la misma frase: el infarto y el ataque cerebrovascular no fatales, por separado, no mostraron una diferencia significativa. El INVIMA aclara en la indicación que esa eficacia no se ha demostrado [6,8]. El otro límite está en el diseño. LEADER usó hasta 1,8 mg, en personas con diabetes y en su mayoría con enfermedad cardiovascular establecida [7]. No probó 3,0 mg ni a personas sin diabetes.',
        'El segundo mensaje es para el peso. En el primer ensayo SCALE, a las 56 semanas, el peso bajó 8,0 % con liraglutida de 3,0 mg y 2,6 % con placebo. Perdió al menos el 5 % del peso el 63,5 % de quienes la usaron, frente al 26,6 % con placebo [7].',
        'Su límite también va en el mensaje. Se usa con dieta baja en calorías y más actividad física. Si a las 12 semanas con 3,0 mg no se perdió al menos el 5 %, se suspende [7].',
        'El tercer mensaje es de seguridad y uso. La dosis empieza en 0,6 mg para mejorar la tolerancia digestiva, y sube con al menos una semana entre cada paso [6,7]. Si se sospecha una pancreatitis se suspende, y si se confirma no se reinicia [6]. Un mensaje de seguridad no es un relleno: la norma exige que la información sea completa [4].',
      ],
    },
    {
      titulo: 'Paso 3. Leer el estudio antes de usarlo',
      parrafos: [
        'Ahora Paola revisa la diapositiva del gerente. El gráfico sale de un análisis post hoc de 2025. Tomó 179 de los 256 pacientes de un ensayo de fase 3 en India: los que tenían un índice de masa corporal mayor de 25 [1].',
        'Ese ensayo se diseñó para otra cosa. Su objetivo principal era la HbA1c, con un margen de no inferioridad de 0,4 puntos [10]. El análisis del peso no tenía margen. Usó pruebas t y llamó significativa cualquier p menor de 0,05 [1].',
        'El peso bajó 5,5 kilos con el biosimilar y 7,1 con el de referencia. Cada p menor de 0,001 compara un grupo con su propio inicio. La comparación entre grupos dio una p de 0,71 [1]. Aun así, los autores concluyeron que el biosimilar era no inferior [1].',
        'Para la OMS, un ensayo de no inferioridad muestra que un producto no es clínicamente inferior dentro de un margen fijado antes. Ese margen se justifica por su relevancia clínica: es la mayor diferencia que no importaría en la práctica [3]. Sin margen, una p alta solo dice que no se halló diferencia.',
        'Hay más detalles que importan. Los pacientes usaron 1,2 o 1,8 mg, no 3,0 mg. Los grupos no eran iguales al inicio: 30 hombres frente a 50, y 34 frente a 48 pacientes con 1,8 mg. Además, el eje del gráfico empieza en 66 kilos, lo que agranda la caída [1].',
        'Una corrección publicada después cambió la declaración de conflictos. Seis autores eran empleados de una farmacéutica que participó en la redacción y en la interpretación de los datos [11]. La Resolución 1896 prohíbe el uso incorrecto de citas científicas y de estadísticas [4]. Paola decide no usar la diapositiva.',
      ],
    },
    {
      titulo: 'Paso 4. La revisión regulatoria',
      parrafos: [
        'Con los mensajes elegidos, Paola revisa su material punto por punto. Primero, que todo corresponda con el registro sanitario y su inserto, y que sea preciso, equilibrado y completo [4].',
        'Segundo, el contenido mínimo. Para un medicamento con fórmula, la información debe incluir indicaciones, contraindicaciones, efectos colaterales, riesgos, precauciones y advertencias. Debe citar la bibliografía y nombrar el principio activo por su nombre genérico [12].',
        'Tercero, las prohibiciones. No puede haber información que no esté aprobada, frases que creen falsas expectativas ni comparaciones peyorativas con otros productos [12]. Tampoco datos o estadísticas usados para exagerar [4].',
        'Cuarto, el canal. La publicidad solo va a profesionales que prescriben, por medios restringidos a ellos. Nunca por redes sociales ni por mensajería instantánea [12]. Y los medios que usa la empresa se informan antes al INVIMA [4].',
        'Por último, el vínculo con los pacientes. Si el internista pregunta por el programa de apoyo a pacientes, Paola sabe una regla: en esos programas no se puede hacer publicidad ni promoción. Se basan en educación y seguimiento [4].',
      ],
    },
    {
      titulo: 'Paso 5. Preguntas, eventos adversos y cierre',
      parrafos: [
        'Un buen plan anticipa las preguntas. Paola lleva resueltas las de la clase anterior: la dosis olvidada, las combinaciones con sulfonilurea o insulina, el riñón y la conservación [6,7]. Para lo que no esté en la ficha, tiene listo el canal no publicitario de su empresa.',
        'También anticipa un evento adverso. Si el internista le cuenta uno, Paola no opina sobre la causa. Anota el producto, el lote y lo que pasó, y lo entrega ese mismo día al responsable de farmacovigilancia de su empresa. Si es serio, la empresa tiene 15 días calendario desde el día siguiente a su conocimiento para reportarlo al INVIMA [13].',
        'El cierre es corto. Paola resume el mensaje acordado, deja solo material aprobado y entregado por un canal permitido, y acuerda qué revisarán en la próxima visita [12]. Después de salir, registra lo que pasó.',
        'Vuelve a Cali. El gerente pregunta por qué Paola no usó su diapositiva. Ella le muestra el valor de p entre grupos, la falta de margen y la corrección de los conflictos. Y le presenta su plan: un objetivo, tres mensajes con fuente, una revisión regulatoria y un cierre. Ese plan es su proyecto final.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Resultados de los 36 estudios de visita académica con menor riesgo de sesgo',
      alt: 'Barras horizontales: mejoraron todos los resultados de prescripción, 18 estudios; mejoraron al menos uno, 7; sin mejora significativa, 11.',
      eje: 'Número de estudios',
      barras: [
        { etiqueta: 'Mejoraron todos los resultados', valor: 18, rotulo: '18 estudios, 50 %', tono: 'bien' },
        { etiqueta: 'Mejoraron al menos uno', valor: 7, rotulo: '7 estudios, 19 %', tono: 'normal' },
        { etiqueta: 'Sin mejora significativa', valor: 11, rotulo: '11 estudios, 31 %', tono: 'alerta' },
      ],
      nota: 'Son los ensayos aleatorizados con riesgo de sesgo bajo o moderado y los estudios no aleatorizados con riesgo bajo, de una revisión de 118.',
      fuente: 'Rome y otros, 2025 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Tres mensajes con su fuente y su límite',
      alt: 'Tabla de tres filas, una por mensaje, con la evidencia que lo sostiene y el límite que debe decirse.',
      columnas: ['Mensaje', 'Evidencia', 'Límite que se dice'],
      filas: [
        ['Menos muerte cardiovascular en diabetes tipo 2 de alto riesgo', 'LEADER, 9 340 personas: 4,7 % frente a 6,0 % con placebo. Eventos mayores: cociente de 0,87, de 0,78 a 0,97 [6,7]', 'Infarto y ataque cerebrovascular no fatales, por separado, sin diferencia significativa [6,8]. Hasta 1,8 mg; no probó 3,0 mg ni personas sin diabetes [7]'],
        ['Más pérdida de peso que placebo con 3,0 mg', 'SCALE: 8,0 % frente a 2,6 % a las 56 semanas [7]', 'Con dieta y actividad física; suspender si no baja 5 % en 12 semanas [7]'],
        ['Titulación y seguridad', 'Inicio con 0,6 mg y aumentos semanales [6,7]', 'Suspender si se sospecha pancreatitis y no reiniciar si se confirma [6]'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida, secciones 4.1, 4.2, 4.4 y 5.1, y concepto del INVIMA de 2026 [6,7,8].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Lo que el gráfico de la diapositiva no dice',
      alt: 'Tabla de dos columnas con seis preguntas de lectura crítica y lo que responde el análisis post hoc.',
      columnas: ['Pregunta', 'Lo que responde el análisis'],
      filas: [
        ['¿Qué diseño tiene?', 'Post hoc de un ensayo diseñado para la HbA1c [1,10]'],
        ['¿Qué compara cada valor de p?', 'Cada grupo con su inicio; entre grupos, p de 0,71 [1]'],
        ['¿Tenía un margen fijado antes?', 'No para el peso; solo pruebas t con p menor de 0,05 [1]'],
        ['¿Qué dosis usaron?', '1,2 o 1,8 mg, no la dosis para el peso [1]'],
        ['¿Eran comparables los grupos?', 'No del todo: 30 frente a 50 hombres y distinta proporción con 1,8 mg [1]'],
        ['¿Quién lo financió y escribió?', 'Seis autores eran empleados de una farmacéutica que participó en la redacción [11]'],
      ],
      fuente: 'Ghosh y otros, 2025, y su corrección [1,11].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Sin margen no hay no inferioridad',
      texto: 'Una p alta entre grupos no prueba que dos tratamientos sean iguales. La no inferioridad se demuestra con un margen fijado antes y justificado [3].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Revisión regulatoria de un mensaje',
      alt: 'Flujo de cuatro preguntas: si el mensaje corresponde con el registro sanitario, si incluye la seguridad, si cita la fuente con el nombre genérico y si va por un canal permitido.',
      preguntas: [
        {
          pregunta: '¿Corresponde con el registro sanitario y su inserto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta [4].', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Se descarta: no se divulga información no aprobada [12].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Incluye contraindicaciones, efectos y advertencias?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta [12].', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Complétalo: la información debe ser equilibrada y completa [4].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Cita su bibliografía y usa el nombre genérico?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta [12].', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Agrégalos antes de usarlo [12].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Va solo a quien prescribe, por un canal permitido?',
          respuestas: [
            { cuando: 'Sí', hacer: 'El mensaje está listo para la visita [4,12].', tono: 'bien' },
            { cuando: 'No', hacer: 'Cambia el canal: nada por redes sociales ni mensajería [12].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'La visita de Paola, de principio a fin',
      alt: 'Línea de tiempo con seis momentos: antes, apertura, mensajes, preguntas, cierre y después de la visita.',
      hitos: [
        { cuando: 'Antes', titulo: 'Preparar', texto: 'El médico, su pregunta, el objetivo y tres mensajes revisados [4].' },
        { cuando: 'Apertura', titulo: 'Preguntar', texto: 'Qué pacientes atiende y qué quiere saber.' },
        { cuando: 'Mensajes', titulo: 'Mostrar la evidencia', texto: 'Cada dato con su fuente, su población y su límite [6,7].' },
        { cuando: 'Preguntas', titulo: 'Responder con la ficha', texto: 'Lo que no esté en la ficha va al canal no publicitario [4].' },
        { cuando: 'Cierre', titulo: 'Acordar', texto: 'Resumen, material aprobado y tema de la próxima visita [12].', tono: 'bien' },
        { cuando: 'Después', titulo: 'Registrar y reportar', texto: 'Un evento adverso va a farmacovigilancia; si es serio, la empresa tiene 15 días [13].', tono: 'alerta' },
      ],
      nota: 'El orden puede cambiar según el médico; lo que no cambia es que cada mensaje tenga fuente y revisión.',
      fuente: 'Resolución 1896 de 2023, Decreto 334 de 2022, Resolución 2024015321 de 2024 y fichas técnicas [4,6,7,12,13].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál es un objetivo válido para la visita de Paola al internista?',
      opciones: [
        { texto: 'Que conozca la evidencia cardiovascular en diabetes tipo 2 y en qué pacientes aplica.', correcta: true, retro: 'Correcto. Es verificable y está dentro de la indicación aprobada [6].' },
        { texto: 'Que formule la dosis de 1,8 mg a sus pacientes con obesidad aunque no tengan diabetes.', correcta: false, retro: 'Ese uso no está en la indicación de la dosis de diabetes; promoverlo está prohibido [12].' },
        { texto: 'Que cambie a todos sus pacientes con diabetes a la liraglutida en esta misma semana.', correcta: false, retro: 'No es un objetivo verificable ni respeta la decisión clínica del médico [4].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En el análisis post hoc, la comparación del peso entre grupos dio una p de 0,71. ¿Qué significa?',
      opciones: [
        { texto: 'Que el biosimilar es no inferior en peso, porque la p no fue significativa.', correcta: false, retro: 'La no inferioridad exige un margen fijado antes. Una p alta no la demuestra [3].' },
        { texto: 'Que no se halló diferencia, pero eso solo no prueba que sean equivalentes.', correcta: true, retro: 'Correcto. Sin margen preespecificado no hay prueba de equivalencia ni de no inferioridad [1,3].' },
        { texto: 'Que el producto de referencia es mejor, porque bajó 1,6 kilos más que el biosimilar.', correcta: false, retro: 'La diferencia no fue significativa. Tampoco permite afirmar que uno sea mejor [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una pieza muestra solo la pérdida de peso con liraglutida y una foto. ¿Qué le falta?',
      opciones: [
        { texto: 'Un testimonio de un paciente que haya bajado de peso con ella.', correcta: false, retro: 'Un testimonio no completa la información y puede inducir a error [4].' },
        { texto: 'Las contraindicaciones, los efectos, las advertencias y la bibliografía.', correcta: true, retro: 'Correcto. El decreto exige ese contenido mínimo y la cita de la fuente [12].' },
        { texto: 'El precio y los puntos de venta donde se consigue más barata.', correcta: false, retro: 'Eso no completa la información clínica que exige la norma [12].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Ensaya con un caso', texto: 'Abre el caso clínico de diabetes tipo 2 y decide cuál de tus tres mensajes le serviría a ese paciente.', boton: 'Ver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
    { titulo: 'Cierra el curso con un examen', texto: 'Resuelve el examen avanzado de diabetes y comorbilidades y mide cuánto dominas la evidencia.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'Paola revisa la diapositiva del gerente',
    enunciado: 'El gerente quiere que Paola diga que la biosimilar baja de peso igual que la de referencia, con el gráfico del análisis post hoc [1].',
    pasos: [
      { titulo: 'Ubicar la fuente', accion: 'Busca el artículo y ve que es un análisis post hoc de un ensayo diseñado para la HbA1c.', porque: 'El ensayo original tenía un margen solo para la HbA1c [10].' },
      { titulo: 'Leer los valores de p', accion: 'Nota que cada p menor de 0,001 compara un grupo con su inicio y que entre grupos la p fue 0,71.', porque: 'Así lo reportan los autores [1].' },
      { titulo: 'Buscar el margen', accion: 'Comprueba que el análisis del peso no fijó un margen antes.', porque: 'Sin margen no se demuestra no inferioridad [3].' },
      { titulo: 'Revisar dosis y conflictos', accion: 'Ve que usaron 1,2 o 1,8 mg y que la corrección declaró autores empleados de una farmacéutica.', porque: 'La dosis y los conflictos cambian lo que el estudio puede sostener [1,11].' },
      { titulo: 'Decidir', accion: 'No usa la diapositiva y explica por qué.', porque: 'La norma prohíbe el uso incorrecto de citas científicas y estadísticas [4].' },
    ],
    conclusion: 'Paola no descalifica al biosimilar ni al gerente. Muestra que esa frase no la sostiene ese estudio, y la reemplaza por mensajes que sí tienen fuente.',
  },
  practica: {
    titulo: 'Tu plan de visita',
    objetivo: [1, 2, 5],
    enunciado: 'Prepara tu propio plan para visitar a un médico que atiende pacientes con diabetes tipo 2 y obesidad. Usa las fichas, los estudios y las normas de este curso [4,6,7].',
    preguntas: [
      'Escribe el objetivo de tu visita en una frase.',
      'Escribe tres mensajes, cada uno con su fuente, su población y su límite.',
      'Anota dos preguntas que esperas y cómo las responderías.',
      'Describe qué harías si el médico te cuenta un evento adverso.',
    ],
    pistas: [
      'El objetivo debe ser verificable y caber en una indicación aprobada.',
      'Usa LEADER para el corazón en diabetes y SCALE para el peso con 3,0 mg.',
      'La dosis olvidada y el riñón tienen respuesta en la ficha.',
      'Piensa en el lote y en el plazo de un evento serio.',
    ],
    solucion: [
      'Por ejemplo: que el médico conozca la evidencia cardiovascular en diabetes tipo 2 y en qué pacientes aplica [6].',
      'LEADER con su cociente de 0,87, su límite de dosis y que el infarto y el ataque cerebrovascular solos no fueron significativos; SCALE con 8,0 % frente a 2,6 % y la regla de las 12 semanas; titulación y pancreatitis [6,7,8].',
      'Dosis olvidada: regla de las 12 horas. Riñón: sin ajuste en diabetes hasta insuficiencia grave; no en enfermedad terminal [6,7].',
      'Anotar producto, lote y relato, y entregarlo el mismo día; si es serio, la empresa tiene 15 días calendario [13].',
    ],
  },
  caso: {
    titulo: 'Los folletos de la sala de espera',
    objetivo: [4],
    contexto: 'Al final de la visita, el internista le pide a Paola folletos de la liraglutida para dejarlos en la sala de espera, para que los pacientes los lean [4,12].',
    pregunta: '¿Qué responde Paola?',
    opciones: [
      { texto: 'Que con gusto le deja varios folletos esta semana, porque son material aprobado.', correcta: false, retro: 'La publicidad de un medicamento con fórmula solo se dirige a quien prescribe, no a los pacientes [4,12].' },
      { texto: 'Que el material promocional es solo para él y que los pacientes reciben información sin promoción.', correcta: true, retro: 'Correcto. La información para pacientes es no publicitaria y no puede hacer promoción [4].' },
      { texto: 'Que se los envía en una imagen por WhatsApp para que él la reenvíe.', correcta: false, retro: 'La mensajería instantánea está prohibida para la publicidad de estos medicamentos [12].' },
    ],
  },
  errores: [
    { error: 'Usar un valor de p que compara un grupo con su inicio como prueba de que dos productos son iguales.', correccion: 'Hay que mirar la comparación entre grupos y si había un margen fijado antes [1,3].' },
    { error: 'Llevar un mensaje cardiovascular de LEADER a la indicación de peso con 3,0 mg.', correccion: 'LEADER usó hasta 1,8 mg en personas con diabetes; no probó la dosis ni la población de peso [7].' },
    { error: 'Dar los resultados de eficacia sin la seguridad.', correccion: 'La información debe ser equilibrada y completa, con contraindicaciones, efectos y advertencias [4,12].' },
    { error: 'Usar un estudio sin revisar quién lo financió ni sus conflictos de interés.', correccion: 'Una corrección puede cambiar la lectura de un estudio, como en el análisis post hoc de esta clase [11].' },
    { error: 'Preparar la visita alrededor del producto y no del médico.', correccion: 'La evidencia muestra que el efecto de la visita cambia con la especialidad y la experiencia del médico [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué condiciones debe cumplir el objetivo de una visita?', respuesta: 'Ser verificable, útil para los pacientes del médico y caber en una indicación aprobada.' },
    { objetivo: 2, pregunta: '¿Qué cociente de riesgo mostró LEADER para los eventos cardiovasculares mayores?', respuesta: '0,87, con intervalo de 0,78 a 0,97. El infarto y el ataque cerebrovascular no fatales, por separado, no fueron significativos.' },
    { objetivo: 2, pregunta: '¿Cuánto peso se perdió en el primer ensayo SCALE a las 56 semanas?', respuesta: '8,0 % con liraglutida de 3,0 mg frente a 2,6 % con placebo.' },
    { objetivo: 3, pregunta: '¿Qué valor de p tuvo la comparación del peso entre grupos en el análisis post hoc?', respuesta: '0,71: no se halló diferencia, sin que eso pruebe equivalencia.' },
    { objetivo: 3, pregunta: '¿Qué cambió la corrección del análisis post hoc?', respuesta: 'La declaración de conflictos: seis autores eran empleados de una farmacéutica que participó en el manuscrito.' },
    { objetivo: 4, pregunta: '¿Qué dice la norma sobre la publicidad en los programas de apoyo a pacientes?', respuesta: 'Que en esos programas no se puede hacer publicidad ni promoción.' },
    { objetivo: 5, pregunta: '¿Qué datos anota el visitador si le cuentan un evento adverso?', respuesta: 'El producto, el lote y lo que pasó, y lo entrega ese mismo día a farmacovigilancia.' },
    { objetivo: 5, pregunta: '¿Qué hace el visitador después de salir de la visita?', respuesta: 'Registra lo que pasó y lo que acordó revisar en la próxima visita.' },
  ],
  resumen: [
    'Una visita basada en evidencia empieza por el médico y su pregunta, y su objetivo cabe en una indicación aprobada [2,5].',
    'Cada mensaje lleva su fuente, su población y su límite: LEADER en diabetes con hasta 1,8 mg, sin efecto demostrado en infarto ni ataque cerebrovascular no fatales, y SCALE en peso con 3,0 mg [6,7,8].',
    'Antes de usar un estudio se revisan su diseño, qué compara cada valor de p, el margen, la dosis y los conflictos de interés [1,3,11].',
    'Todo pasa por la revisión regulatoria: registro sanitario, seguridad completa, bibliografía, nombre genérico y canal permitido [4,12].',
    'El plan cierra con las preguntas frecuentes, la entrega inmediata de eventos adversos y el registro de la visita [6,13].',
  ],
  presentaciones: PROYECTO,
  referencias: [GHOSH, ROME, OMS_BIOSIMILARES, RES1896, RB_DETAILING, EMA_DIABETES, EMA_PESO, INVIMA_DIABETES_2026, INVIMA_PESO_2025, KRISHNAN, GHOSH_CORRECCION, DEC334, INVIMA_RES_2024015321],
  keywords: ['plan de visita médica', 'visita médica basada en evidencia', 'liraglutida LEADER', 'liraglutida SCALE', 'lectura crítica de estudios', 'análisis post hoc', 'margen de no inferioridad', 'revisión regulatoria de material promocional', 'visita académica', 'mensajes clave de la liraglutida', 'proyecto final visitadores médicos', 'Resolución 1896 de 2023'],
};
