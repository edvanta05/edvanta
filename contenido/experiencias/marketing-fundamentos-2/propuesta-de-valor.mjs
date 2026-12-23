/**
 * Unidad 2, clase 3. Posicionamiento y propuesta de valor sostenida en
 * evidencia.
 *
 * Leídos en el texto completo de PMC: Osipenko y otros, 2024, con su figura 1
 * y su tabla de escalas; Kranz y otros, 2024, con su figura 4; Haag y otros,
 * 2021, con sus figuras 1 y 2; Vokinger y otros, 2022; Hakariya y otros, 2025.
 * Criterios éticos de la OMS de 1988, párrafo 7, en el documento de IRIS.
 * Resolución 1896 de 2023, artículo 3, numeral 3.3, en el texto oficial.
 *
 * Camacho, su producto y la agencia son ficticios.
 */
import { OSIPENKO, KRANZ, HAAG, OMS1988, HAKARIYA, VOKINGER, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Posicionamiento y propuesta de valor sostenida en evidencia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de esta unidad del Curso de Fundamentos del Marketing Farmacéutico. Ya sabes investigar y segmentar. Ahora vas a decidir qué lugar quieres ocupar y qué vas a prometer. Vas a ver cuánto aportan de verdad los medicamentos nuevos y cómo escribir una propuesta que los datos puedan sostener.',
  },
  objetivo: 'Al terminar vas a poder redactar una propuesta de valor que se pueda respaldar con datos y que no prometa de más.',
  gancho: {
    titulo: 'El más eficaz y seguro de su clase',
    texto: 'Camacho es gerente de producto en un laboratorio de Bogotá. Prepara el lanzamiento de un antihipertensivo nuevo. La agencia le entrega el concepto de campaña: «El más eficaz y seguro de su clase». Suena bien. Pero el estudio principal comparó el producto contra placebo, no contra los antihipertensivos que ya se usan. ¿Puede Camacho aprobar esa frase?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/beneficio-clinico-anadido-de-632-medicamentos-en-francia.webp', ancho: 798, alto: 482,
      credito: { fuente: 'Osipenko L, Potey P, Perez B, et al. JAMA Intern Med. 2023;184(1):46–52, figura 1', url: 'https://doi.org/10.1001/jamainternmed.2023.6249', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras en inglés con el número de medicamentos según su beneficio clínico añadido. Para los dos evaluadores, Prescrire y HAS, la barra más alta es la de sin beneficio añadido, tanto en los medicamentos de la industria como en los de la academia.',
      pie: 'Cada grupo de barras cuenta medicamentos que entraron al mercado francés entre 2008 y 2018. La barra oscura es «sin beneficio añadido»; la intermedia, «algún beneficio añadido»; la clara, «beneficio añadido sustancial». Prescrire es una revista independiente y HAS es la autoridad sanitaria francesa. Para los dos, la mayoría de medicamentos nuevos no superó a lo que ya existía [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/desenlaces-reportados-por-pacientes-en-fichas-tecnicas.webp', ancho: 783, alto: 652,
      credito: { fuente: 'Haag S, Junge L, Lotz F, et al. J Patient Rep Outcomes. 2021;5:127, figura 1', url: 'https://doi.org/10.1186/s41687-021-00402-1', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés que parte de 201 evaluaciones de medicamentos nuevos en Alemania y llega a 89 ensayos clínicos con datos de pacientes incluidos en la ficha técnica.',
      pie: 'El flujo va de 201 evaluaciones alemanas a 143 ensayos aleatorizados. En 109 había desenlaces reportados por los pacientes, como síntomas o calidad de vida; la sigla PRO viene de patient-reported outcome. De esos, 89 ensayos aparecían en la ficha técnica europea, que en inglés se abrevia SmPC. Lo que sigue es cuántos de esos resultados llegaron de verdad a la ficha [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un medicamento nuevo suele ser mejor que los que ya existen?', respuesta: 'Es lo que muchos suponen. Las evaluaciones independientes muestran que la mayoría no supera lo que ya había.' },
    { pregunta: '¿Qué le pedirías a una frase como «el más eficaz de su clase» antes de creerla?', respuesta: 'Un estudio que lo compare directamente con los demás de la clase. Sin esa comparación, la frase no se sostiene.' },
  ],
  objetivos: [
    'Explicar por qué en salud el posicionamiento se mide frente a las alternativas que ya existen.',
    'Interpretar la evidencia de valor terapéutico añadido de los medicamentos nuevos.',
    'Reconocer qué evidencia exige cada tipo de afirmación según la OMS y la Resolución 1896 de 2023.',
    'Redactar una propuesta de valor con población, comparador, beneficio y límites.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Valor terapéutico añadido', definicion: 'Mejora que aporta un medicamento en desenlaces que importan al paciente, comparado con el tratamiento estándar disponible [2].' },
    { icono: 'Scale', termino: 'Comparador', definicion: 'Tratamiento contra el que se mide el medicamento nuevo en un estudio. Puede ser otro medicamento activo o el mejor cuidado de soporte [2].' },
    { icono: 'Users', termino: 'Desenlace reportado por el paciente', definicion: 'Resultado que la propia persona informa, como sus síntomas o su calidad de vida relacionada con la salud [3].' },
    { icono: 'FileCheck', termino: 'Afirmación sustentable', definicion: 'Frase promocional que se puede respaldar con datos. La OMS pide que toda afirmación sea confiable, exacta, veraz, equilibrada y actualizada [4].' },
  ],
  mapa: {
    centro: 'Propuesta de valor',
    ramas: [
      { titulo: 'Frente a qué', icono: 'Scale', nodos: ['Tratamiento estándar', 'Comparador activo', 'No contra placebo'] },
      { titulo: 'Cuánto aporta', icono: 'BarChart3', nodos: ['Mayoría sin beneficio añadido', 'Evaluaciones independientes', 'Ventas no son valor'] },
      { titulo: 'Para el paciente', icono: 'Users', nodos: ['Síntomas', 'Calidad de vida', 'Datos completos'] },
      { titulo: 'La norma', icono: 'Gavel', nodos: ['Sustentable', '«Seguro» con matices', 'Sin exclusividades falsas'] },
      { titulo: 'Redacción', icono: 'FileText', nodos: ['Población', 'Beneficio y magnitud', 'Límites'] },
    ],
  },
  secciones: [
    {
      titulo: 'Posicionar en salud: siempre frente a algo',
      parrafos: [
        'Posicionar es decidir qué lugar quieres que ocupe tu producto en la cabeza de quien decide. En casi cualquier mercado ese lugar se elige con creatividad. En salud se elige con una pregunta anterior: ¿mejor que qué?',
        'Los sistemas de salud hacen esa pregunta de manera formal. Canadá, Francia y Alemania tienen agencias independientes que evalúan la eficacia y la seguridad de cada medicamento comparado con los tratamientos existentes [5]. Esas calificaciones se usan en la negociación del precio de los medicamentos nuevos [5].',
        'Las calificaciones también pueden orientar a médicos y pacientes cuando eligen un tratamiento [6]. Es decir, el lugar de un producto no lo define solo la campaña. Lo define también lo que los evaluadores concluyen al compararlo.',
        'Por eso una propuesta de valor seria empieza por el comparador. Antes de escribir una frase, Camacho necesita saber contra qué se midió su producto y qué demostró.',
      ],
    },
    {
      titulo: 'Cuánto aportan de verdad los medicamentos nuevos',
      parrafos: [
        'Un estudio revisó 632 medicamentos que entraron al mercado francés entre 2008 y 2018. Tomó las calificaciones de dos evaluadores: Prescrire, una organización independiente, y la Alta Autoridad de Salud de Francia [1].',
        'Prescrire calificó sin beneficio clínico añadido al 77,6 % de los medicamentos originados en la industria y al 64,3 % de los originados en la academia [1]. Solo seis medicamentos de la industria y tres de la academia recibieron la calificación de beneficio añadido sustancial [1].',
        'Los dos evaluadores no siempre coincidieron. Su acuerdo fue pobre, con un índice kappa de 0,22 [1]. Eso no cambia el cuadro general: para ambos, la mayoría de los medicamentos nuevos no superó lo que ya existía [1].',
        'Las diferencias entre áreas terapéuticas son grandes. Según Prescrire, los grupos con más medicamentos sin beneficio añadido fueron los psicoterapéuticos, con el 92,9 %, los respiratorios, con el 92 %, y las hormonas, con el 89,5 % [1]. En cambio, la autoridad francesa calificó a los antineoplásicos como el grupo con más beneficio: el 42 % tenía algún beneficio añadido y el 9 %, uno sustancial [1].',
        'Vender mucho tampoco prueba valor. De los medicamentos más vendidos en Japón en 2021 que tenían calificación, el 47 % recibió una calificación baja de beneficio añadido, aun en el escenario más favorable [5]. Los autores recuerdan que el 55 % de los 50 más vendidos en Estados Unidos también tenía una calificación baja [5].',
      ],
    },
    {
      titulo: 'El comparador decide lo que puedes decir',
      parrafos: [
        'Un análisis de las evaluaciones alemanas de medicamentos huérfanos muestra cuánto pesa el comparador. En las evaluaciones completas no se demostró beneficio añadido en el 54 % de las 78 preguntas analizadas [2]. La razón principal fue la falta de datos comparativos con el tratamiento estándar [2].',
        'Cuando ya existía un tratamiento activo, el 67 % de las preguntas no mostró beneficio añadido [2]. Cuando la alternativa era solo el mejor cuidado de soporte o la espera vigilada, la proporción bajó al 36 % [2]. Superar a un tratamiento que ya funciona es mucho más difícil que superar a no hacer nada.',
        'Los atajos de aprobación muestran algo parecido. Solo el 38,9 % de las aprobaciones aceleradas en Estados Unidos y el 37,5 % de las autorizaciones condicionales en Europa recibieron una calificación de valor terapéutico añadido alto [6]. En cáncer, la proporción fue todavía menor [6].',
        'Tampoco conviene esperar que el tiempo arregle una evidencia débil. Al revisar las calificaciones con datos posteriores a la aprobación, solo una indicación pasó de valor bajo a valor alto [6]. Y según el análisis alemán, los vacíos de evidencia al salir al mercado por lo general no se llenan después; rara vez se hacen nuevos ensayos comparativos [2].',
        'Para Camacho, la conclusión es directa. Un estudio contra placebo demuestra que su producto funciona. No demuestra que sea mejor que los otros antihipertensivos.',
      ],
    },
    {
      titulo: 'Desenlaces que le importan al paciente',
      parrafos: [
        'El valor se mide en desenlaces que le importan al paciente: vivir más, sentirse mejor, tener menos síntomas. Un estudio revisó si los resultados reportados por los pacientes llegaban a las fichas técnicas de los medicamentos nuevos en Europa [3].',
        'De 143 ensayos aleatorizados, 109 tenían datos evaluables de síntomas o de calidad de vida informados por los pacientes [3]. De los 89 ensayos que aparecían en la ficha técnica, solo en 41 se informaban esos resultados, el 46,1 % [3]. En enfermedades infecciosas la proporción fue la más baja [3].',
        'En cáncer, los resultados de síntomas se informaron en el 33,3 % de los ensayos y los de calidad de vida en el 36,7 % [3]. Es una ausencia notable. Las autoridades regulatorias recomiendan considerar estos datos para elegir entre tratamientos con eficacia parecida [3]. Justo ahí es donde una propuesta de valor necesita diferenciarse.',
        'Un dato invita a la cautela. En los ensayos sobre síntomas, los resultados se reportaron en el 50 % de los que mostraban efecto positivo y solo en el 18 % de los que no mostraban efecto o lo mostraban negativo [3]. Los autores advierten que la evidencia sobre esta selección fue inconclusa [3].',
        'Para quien escribe una propuesta de valor, la lección es doble. Busca los desenlaces del paciente en el estudio completo, no solo en el resumen. Y no destaques solo los resultados favorables.',
      ],
    },
    {
      titulo: 'Lo que la norma exige a cada afirmación',
      parrafos: [
        'Los criterios éticos de la OMS piden que toda afirmación promocional sea confiable, exacta, veraz, informativa, equilibrada, actualizada y sustentable [4]. La palabra «seguro» solo debe usarse con las precisiones debidas [4]. Las comparaciones deben ser objetivas, justas y sustentables [4].',
        'En Colombia, la Resolución 1896 de 2023 pide que la promoción y la publicidad sean precisas, equilibradas, honestas, objetivas y completas [7]. Deben corresponder con lo aprobado en el registro sanitario [7]. Si la publicidad compara con la competencia, debe sujetarse a la verdad [7].',
        'La misma resolución prohíbe varias trampas frecuentes. No se pueden presentar como exclusivas características que cumplen o deben cumplir todos los medicamentos [7]. Tampoco se puede hacer un uso incorrecto de datos técnicos o de citas de investigaciones, ni usar mal las estadísticas para exagerar [7].',
        'Con esas reglas, la frase de la agencia cae por partes. «El más eficaz» exige una comparación que no existe. «Seguro» sin precisiones contradice a la OMS. «De su clase» insinúa una superioridad que el estudio no midió.',
      ],
    },
    {
      titulo: 'Cómo redactar una propuesta de valor que se sostenga',
      parrafos: [
        'Una propuesta de valor sostenible responde a cinco preguntas en pocas líneas. ¿Para quién? ¿Frente a qué alternativa? ¿Qué beneficio demostró? ¿De qué tamaño? ¿Con qué límites?',
        'La población sale de la indicación aprobada en el registro sanitario, porque lo que se comunica debe corresponder con lo aprobado [7]. El comparador sale del estudio. Si fue placebo, la propuesta habla de eficacia frente a no tratar, no de superioridad sobre otros [2].',
        'El beneficio se expresa en desenlaces que importan al paciente, con su magnitud. Si hay datos de síntomas o de calidad de vida, se incluyen completos [3]. Los límites también se dicen: con qué población se estudió y qué falta por saber.',
        'El resultado suele ser menos brillante que un eslogan. Pero se puede defender ante el médico, ante el evaluador y ante la autoridad. Y protege lo más valioso que tiene una marca: que le crean.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'El comparador cambia el resultado',
      alt: 'Dos barras con el porcentaje de preguntas sin beneficio añadido demostrado. Con comparador activo, 67 %; con mejor cuidado de soporte o espera vigilada, 36 %.',
      eje: 'Porcentaje de preguntas de evaluación sin beneficio añadido demostrado',
      barras: [
        { etiqueta: 'Contra tratamiento activo', valor: 67, rotulo: '67 % de 45', tono: 'alerta' },
        { etiqueta: 'Contra soporte o espera', valor: 36, rotulo: '36 % de 33', tono: 'normal' },
      ],
      nota: 'Evaluaciones completas de medicamentos huérfanos en Alemania.',
      fuente: 'Kranz y otros, 2024, figura 4 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Funcionar no es ser mejor',
      texto: 'Un estudio contra placebo demuestra eficacia frente a no tratar. Para decir que un producto es mejor que otro hace falta compararlos directamente.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'De la frase a la evidencia que exige',
      alt: 'Tabla con cuatro tipos de frase promocional y la evidencia o la regla que aplica a cada una.',
      columnas: ['Si la frase dice', 'Necesitas', 'Regla'],
      filas: [
        ['Más eficaz que otro producto', 'Una comparación directa, objetiva y justa', 'OMS 1988; Resolución 1896'],
        ['Seguro', 'Precisar en qué condiciones y con qué límites', 'OMS 1988'],
        ['Único o exclusivo', 'Que no sea una característica que todos cumplen', 'Resolución 1896'],
        ['Mejora la calidad de vida', 'Datos reportados por los pacientes, completos', 'OMS 1988, veraz y equilibrada'],
      ],
      fuente: 'Criterios éticos de la OMS [4] y Resolución 1896 de 2023 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Puedo usar esta frase?',
      alt: 'Flujo de tres preguntas para revisar una frase: si corresponde al registro sanitario, si compara con otro producto y si usa palabras absolutas.',
      preguntas: [
        {
          pregunta: '¿La frase corresponde con lo aprobado en el registro sanitario?',
          respuestas: [
            { cuando: 'No', hacer: 'Descártala: la promoción debe corresponder con lo aprobado [7].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿La frase dice o insinúa que es mejor que otro producto?',
          respuestas: [
            { cuando: 'Sí, pero no hay comparación directa', hacer: 'Reescríbela sin superioridad [4].', tono: 'alerta' },
            { cuando: 'No, o hay un estudio comparativo', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Usa palabras como seguro, único o el mejor?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Agrega las precisiones o quita la palabra [4].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Verifica que la cifra citada sea exacta y equilibrada.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué encontró el estudio de los 632 medicamentos que entraron a Francia?',
      opciones: [
        { texto: 'Que casi todos superaban a los tratamientos que ya existían.', correcta: false, retro: 'Fue al revés: la mayoría no tenía beneficio añadido.' },
        { texto: 'Que la mayoría no tenía beneficio clínico añadido.', correcta: true, retro: 'Correcto. Para Prescrire, el 77,6 % de los de la industria no lo tenía [1].' },
        { texto: 'Que los dos evaluadores coincidían en todos los casos.', correcta: false, retro: 'Su acuerdo fue pobre, con un kappa de 0,22.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: '¿Por qué un estudio contra placebo no permite decir «el mejor de su clase»?',
      opciones: [
        { texto: 'Porque no compara con los otros de la clase.', correcta: true, retro: 'Exacto. Superioridad exige comparación directa [2].' },
        { texto: 'Porque los estudios contra placebo están prohibidos.', correcta: false, retro: 'No están prohibidos; solo no responden esa pregunta.' },
        { texto: 'Porque el placebo siempre gana en los estudios.', correcta: false, retro: 'No. El estudio puede mostrar eficacia, pero no superioridad.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Según la OMS, ¿cómo debe usarse la palabra «seguro»?',
      opciones: [
        { texto: 'Libremente, si el producto está aprobado.', correcta: false, retro: 'La aprobación no basta para usarla sin matices.' },
        { texto: 'Solo con las precisiones debidas.', correcta: true, retro: 'Correcto. Así lo dicen los criterios éticos de 1988 [4].' },
        { texto: 'Nunca, en ninguna pieza promocional.', correcta: false, retro: 'No está prohibida; debe ir con precisiones.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Compara dos analgésicos conocidos', texto: 'Revisa las fichas de ibuprofeno y naproxeno y anota qué los diferencia de verdad. Pregúntate qué podrías afirmar de uno frente al otro.', boton: 'Ver la ficha', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Repasa la norma de publicidad', texto: 'Ponte a prueba con el examen de asuntos regulatorios para afianzar las reglas sobre lo que se puede comunicar.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Camacho reescribe la propuesta',
    enunciado: 'Camacho rechaza «El más eficaz y seguro de su clase» y redacta una propuesta que pueda defender.',
    pasos: [
      { titulo: 'Revisar el registro', accion: 'Confirma la indicación aprobada: hipertensión arterial en adultos.', porque: 'Lo que se comunica debe corresponder con lo aprobado [7].' },
      { titulo: 'Identificar el comparador', accion: 'Anota que el estudio principal comparó contra placebo.', porque: 'El comparador define qué se puede afirmar [2].' },
      { titulo: 'Quitar la superioridad', accion: 'Elimina «el más eficaz de su clase».', porque: 'Una comparación debe ser objetiva, justa y sustentable [4].' },
      { titulo: 'Precisar la seguridad', accion: 'Cambia «seguro» por los eventos adversos más frecuentes del estudio y su proporción.', porque: 'La palabra «seguro» solo se usa con precisiones [4].' },
      { titulo: 'Añadir límites', accion: 'Indica que no hay estudios directos frente a otros antihipertensivos.', porque: 'La promoción debe ser equilibrada y completa [7].' },
    ],
    conclusion: 'La nueva propuesta dice para quién es, qué demostró frente a placebo y qué falta por saber. Es menos llamativa y mucho más defendible.',
  },
  practica: {
    titulo: 'Tres frases para un antiinflamatorio',
    objetivo: [3, 4],
    enunciado: 'Un equipo propone tres frases para un antiinflamatorio de venta libre: «Único con acción prolongada», «Seguro para toda la familia» y «Alivia el dolor de cabeza en adultos según su registro sanitario».',
    preguntas: [
      '¿Qué problema tiene la primera si otros productos también tienen acción prolongada?',
      '¿Qué problema tiene la segunda?',
      '¿Cuál de las tres se puede sostener y por qué?',
    ],
    pistas: [
      'Piensa en las características que todos cumplen.',
      'Recuerda qué dice la OMS sobre la palabra «seguro».',
      'Busca la que corresponde con lo aprobado.',
    ],
    solucion: [
      'Presenta como exclusiva una característica que no lo es, lo que la Resolución 1896 prohíbe [7].',
      'Usa «seguro» sin precisiones y lo extiende a toda la familia sin respaldo [4].',
      'La tercera, porque corresponde con lo aprobado en el registro sanitario y no exagera [7].',
    ],
  },
  caso: {
    titulo: 'La calidad de vida que no aparece',
    objetivo: [2],
    contexto: 'Una agencia quiere destacar que un medicamento oncológico mejora los síntomas. En el estudio completo se midieron síntomas y calidad de vida. Los síntomas mejoraron; la calidad de vida no cambió.',
    pregunta: '¿Qué debe incluir la pieza?',
    opciones: [
      { texto: 'Solo la mejora de los síntomas, que es lo favorable.', correcta: false, retro: 'Destacar solo lo favorable no es equilibrado.' },
      { texto: 'Ningún dato reportado por los pacientes, para evitar problemas.', correcta: false, retro: 'Callar los datos del paciente también empobrece la información.' },
      { texto: 'Los dos resultados, el que mejoró y el que no.', correcta: true, retro: 'Correcto. La información debe ser completa y equilibrada [3].' },
    ],
  },
  errores: [
    { error: 'Decir que un producto es el mejor con un estudio contra placebo.', correccion: 'Superioridad exige comparación directa; contra un tratamiento activo, el beneficio añadido es más difícil de demostrar [2].' },
    { error: 'Suponer que nuevo significa mejor.', correccion: 'La mayoría de los medicamentos que entraron a Francia entre 2008 y 2018 no tenía beneficio añadido [1].' },
    { error: 'Usar las ventas como prueba de valor.', correccion: 'Casi la mitad de los más vendidos en Japón tenía un beneficio añadido bajo [5].' },
    { error: 'Escribir «seguro» sin más.', correccion: 'La OMS pide usarlo solo con las precisiones debidas [4].' },
    { error: 'Presentar como exclusivo lo que todos cumplen.', correccion: 'La Resolución 1896 de 2023 lo prohíbe [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Para qué usan Canadá, Francia y Alemania las calificaciones de beneficio añadido?', respuesta: 'Para negociar el precio de los medicamentos nuevos frente a los tratamientos existentes.' },
    { objetivo: 2, pregunta: '¿Qué proporción de las aprobaciones aceleradas en Estados Unidos tuvo valor añadido alto?', respuesta: 'El 38,9 %.' },
    { objetivo: 2, pregunta: '¿En cuántos de los 89 ensayos de las fichas técnicas se informaban los desenlaces del paciente?', respuesta: 'En 41, el 46,1 %.' },
    { objetivo: 3, pregunta: '¿Qué siete cualidades pide la OMS a una afirmación promocional?', respuesta: 'Confiable, exacta, veraz, informativa, equilibrada, actualizada y sustentable.' },
    { objetivo: 3, pregunta: '¿Qué uso de las estadísticas prohíbe la Resolución 1896 de 2023?', respuesta: 'Usarlas mal para exagerar las afirmaciones sobre un producto.' },
    { objetivo: 4, pregunta: '¿Qué cinco preguntas responde una propuesta de valor sostenible?', respuesta: 'Para quién, frente a qué alternativa, qué beneficio demostró, de qué tamaño y con qué límites.' },
  ],
  resumen: [
    'En salud, el posicionamiento se mide frente a las alternativas; las agencias de evaluación comparan cada medicamento con los existentes [5,6].',
    'La mayoría de los medicamentos nuevos no supera lo que ya existe, y vender mucho no prueba valor [1,5].',
    'El comparador decide qué se puede afirmar, y los desenlaces del paciente deben comunicarse completos [2,3].',
    'La OMS y la Resolución 1896 de 2023 piden afirmaciones veraces, equilibradas y sustentables, sin exclusividades falsas ni estadísticas exageradas [4,7].',
  ],
  referencias: [OSIPENKO, KRANZ, HAAG, OMS1988, HAKARIYA, VOKINGER, RES1896],
  keywords: ['posicionamiento farmacéutico', 'propuesta de valor', 'valor terapéutico añadido', 'comparador', 'desenlaces reportados por el paciente', 'Resolución 1896 de 2023'],
};
