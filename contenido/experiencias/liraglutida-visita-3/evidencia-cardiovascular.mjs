/**
 * Unidad 3, clase 7. La evidencia cardiovascular de la liraglutida.
 *
 * Leídos completos en PMC: Nielsen y otros, 2021, con su figura 1; Tye y otros,
 * 2022, con su figura 1. Leídos en PMC los resúmenes, métodos y resultados de
 * Verma y otros, 2022, y Sørensen y otros, 2025. De las fichas técnicas
 * europeas, en CIMA: la sección 5.1 y la figura 2 de la de diabetes, y la
 * parte cardiovascular de la sección 5.1 de la de manejo del peso.
 *
 * No se abrió el artículo original del ensayo LEADER (N Engl J Med, 2016). Sus
 * cifras salen de la ficha técnica y de Nielsen, y se citan así.
 *
 * Las reducciones absolutas y los números necesarios a tratar son cálculos de
 * Edvanta con los porcentajes de la ficha. La clase lo dice.
 *
 * Nielsen y sus coautoras trabajaban para el fabricante; la clase lo dice.
 * Mauricio y la cardióloga son ficticios.
 */
import { NIELSEN, TYE, FICHA_DIABETES, VERMA, SORENSEN, FICHA_PESO } from './fuentes.mjs';

export default {
  titulo: 'La evidencia cardiovascular de la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la séptima clase del Curso de liraglutida para visitadores médicos, la primera de la unidad de evidencia. Ya conoces la molécula, sus dosis y su pluma. Ahora vas a leer el ensayo que más preguntan los cardiólogos. Al final vas a poder decir qué demostró, en quiénes y qué frases no se sostienen.',
  },
  objetivo: 'Al terminar vas a poder interpretar los resultados cardiovasculares de la liraglutida y decir con precisión lo que permiten afirmar sobre la muerte cardiovascular.',
  gancho: {
    titulo: 'Una frase de cinco palabras',
    texto: 'Mauricio es visitador en Pereira. En la sala de espera repasa su frase de apertura: la liraglutida protege el corazón. La cardióloga lo escucha y le hace tres preguntas. ¿En qué pacientes? ¿Contra qué comparador? ¿Cuántos infartos menos? Mauricio conoce el nombre del estudio, pero no puede responder ninguna. La frase era corta porque le faltaba todo lo importante.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/leader-resultado-por-region.webp', ancho: 708, alto: 463,
      credito: { fuente: 'Nielsen HK, DeChiaro S, Goldman B. Front Med (Lausanne). 2021;8:662775, figura 1', url: 'https://doi.org/10.3389/fmed.2021.662775', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Diagrama de bosque en inglés del ensayo LEADER. Análisis principal con 9340 participantes: cociente de riesgos 0,87. Europa 0,82; América del Norte 1,01; Asia 0,62; resto del mundo 0,83. Todos los intervalos, salvo el principal y el de Europa, cruzan la línea del 1.',
      pie: 'Cada cuadro es el cociente de riesgos y cada línea, su intervalo de confianza. A la izquierda del 1 el resultado favorece a la liraglutida. Mira cómo el intervalo se ensancha cuando el grupo es más pequeño [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/liraglutida-marcadores-riesgo-cardiovascular.webp', ancho: 708, alto: 311,
      credito: { fuente: 'Tye SC, de Vries ST, Mann JFE, et al. Front Pharmacol. 2022;13:786767, figura 1', url: 'https://doi.org/10.3389/fphar.2022.786767', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Ocho gráficos de barras en inglés que comparan placebo, en blanco, y liraglutida, en gris: HbA1c, presión sistólica, albúmina en orina, hemoglobina, peso, colesterol HDL, colesterol LDL y potasio. Las barras de liraglutida bajan más en HbA1c, presión, albúmina y peso.',
      pie: 'Cambio de ocho marcadores entre el inicio y los seis meses en el ensayo LEADER. En gris, la liraglutida. En blanco, el placebo. Los dos asteriscos indican las diferencias más firmes [3].',
    },
  ],
  activacion: [
    { pregunta: 'Un médico te dice que un medicamento reduce los infartos un 13 %. ¿Qué le preguntarías antes de creerlo?', respuesta: 'En quiénes se probó, contra qué se comparó, qué contaba como resultado y cuántas personas tuvieron el evento en cada grupo.' },
    { pregunta: 'Si un resultado conjunto baja, ¿bajó cada una de sus partes?', respuesta: 'No necesariamente. Hay que mirar cada componente por separado, con su intervalo de confianza.' },
  ],
  objetivos: [
    'Describir a quiénes incluyó el ensayo LEADER, con qué se comparó la liraglutida y qué se midió.',
    'Interpretar el resultado principal en términos relativos y absolutos.',
    'Separar los componentes del resultado y decir qué ocurrió con la muerte cardiovascular.',
    'Reconocer lo que el ensayo no permite afirmar sobre subgrupos, otras poblaciones y otras dosis.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'MACE', definicion: 'Sigla en inglés de eventos cardiovasculares mayores. En este ensayo reúne muerte cardiovascular, infarto no mortal y accidente cerebrovascular no mortal [1].' },
    { icono: 'Scale', termino: 'Cociente de riesgos', definicion: 'Compara el ritmo al que aparecen los eventos en dos grupos. Menos de 1 favorece al medicamento. Se abrevia HR, por su nombre en inglés.' },
    { icono: 'Ruler', termino: 'Reducción absoluta', definicion: 'La resta entre los porcentajes de los dos grupos. Dice cuántas personas menos tuvieron el evento.' },
    { icono: 'ShieldCheck', termino: 'No inferioridad', definicion: 'Prueba que el medicamento no es peor que el comparador más allá de un margen fijado de antemano. Es distinta de la superioridad.' },
  ],
  mapa: {
    centro: 'Liraglutida y corazón',
    ramas: [
      { titulo: 'El ensayo', icono: 'ClipboardCheck', nodos: ['9340 personas', 'Diabetes tipo 2', 'Riesgo cardiovascular alto', 'Placebo más cuidado habitual'] },
      { titulo: 'El resultado', icono: 'Target', nodos: ['MACE: 13,0 % y 14,9 %', 'HR 0,87', 'Superioridad demostrada'] },
      { titulo: 'Los componentes', icono: 'GitBranch', nodos: ['Muerte cardiovascular: baja', 'Infarto: no concluyente', 'Accidente cerebrovascular: no concluyente'] },
      { titulo: 'Los límites', icono: 'AlertTriangle', nodos: ['Subgrupos pequeños', 'Otra población', 'Otra dosis'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué pregunta respondió LEADER',
      parrafos: [
        'LEADER fue un ensayo aleatorizado y doble ciego. Reunió a 9340 personas con diabetes tipo 2 y riesgo cardiovascular alto, en 410 centros de 32 países [1]. Se hizo entre 2010 y 2016 [1].',
        'La mitad recibió liraglutida y la otra mitad placebo. Los dos grupos siguieron con su tratamiento habitual [1]. Ese detalle cambia la lectura. La comparación fue contra un placebo añadido al cuidado de cada día, no contra otro antidiabético.',
        'Al empezar, los participantes tenían en promedio 64 años y casi 13 años de diabetes. El índice de masa corporal medio era de 32,5 [2]. Eran pacientes con enfermedad de larga data, no personas recién diagnosticadas.',
        'El seguimiento fue muy completo. El 96,8 % terminó el ensayo, y se conoció si vivía o había muerto el 99,7 % de los participantes [1]. Un seguimiento así reduce el riesgo de que el resultado se deba a los datos perdidos.',
        'El resultado principal fue el tiempo hasta el primer evento cardiovascular mayor. La sigla es MACE. Incluye la muerte cardiovascular, el infarto no mortal y el accidente cerebrovascular no mortal [1].',
      ],
    },
    {
      titulo: 'El resultado principal, en dos idiomas',
      parrafos: [
        'Con liraglutida tuvieron un evento mayor 608 de 4668 personas, el 13,0 %. Con placebo fueron 694 de 4672, el 14,9 % [1]. El cociente de riesgos fue 0,87, con un intervalo de 0,78 a 0,97 [1].',
        'Primero se probó que la liraglutida no era inferior al placebo. Después se probó que era superior, con un valor de p de 0,01 [1]. El intervalo completo queda por debajo de 1, y por eso la diferencia es firme.',
        'Ahora dilo en dos idiomas. En términos relativos, el riesgo bajó un 13 %. En términos absolutos, la diferencia es de 1,9 puntos: 14,9 menos 13,0. Con esa resta, nuestro cálculo da cerca de 53 personas tratadas para evitar un primer evento.',
        'Ese número necesita su plazo. El seguimiento fue de unos 3,8 años [3]. Sin el tiempo, la cifra de 53 no significa nada. Y sin la cifra absoluta, el 13 % suena más grande de lo que es.',
        'Las dos formas son verdaderas. La más útil para decidir es la absoluta. Di siempre las dos, y di primero en quiénes se midió.',
      ],
    },
    {
      titulo: 'Qué pasó con la muerte cardiovascular',
      parrafos: [
        'Un resultado conjunto esconde sus partes. La ficha técnica las muestra por separado, y ahí está la respuesta para la cardióloga.',
        'La muerte cardiovascular ocurrió en el 4,7 % con liraglutida y en el 6,0 % con placebo. El cociente fue 0,78, con intervalo de 0,66 a 0,93 [2]. Es el componente con la reducción más clara.',
        'El infarto no mortal ocurrió en el 6,0 % y el 6,8 %. Su cociente fue 0,88, pero el intervalo llega hasta 1,03 [2]. El accidente cerebrovascular no mortal ocurrió en el 3,4 % y el 3,8 %. Su cociente fue 0,89, con un intervalo que llega a 1,11 [2].',
        'Cuando el intervalo cruza el 1, el dato es compatible con una reducción y también con ningún efecto. Los dos puntos van en la misma dirección. Pero solos no alcanzan para afirmar que la liraglutida reduce los infartos.',
        'La muerte por cualquier causa también fue menor: 8,2 % frente a 9,6 %, con cociente de 0,85 e intervalo de 0,74 a 0,97 [2]. En cambio, la hospitalización por insuficiencia cardiaca tuvo un intervalo de 0,73 a 1,05 [2]. No fue una diferencia concluyente.',
      ],
    },
    {
      titulo: 'Subgrupos: donde más se exagera',
      parrafos: [
        'La figura de apertura separa el resultado por región. En América del Norte el cociente fue 1,01, casi idéntico al placebo [1]. ¿La liraglutida no funciona allá?',
        'La prueba de interacción responde esa pregunta. Dio un valor de p de 0,20, así que no hubo evidencia clara de que el efecto dependiera de la región [1]. Al partir un ensayo en pedazos, algunos se alejan del promedio solo por azar.',
        'Los autores buscaron explicaciones. En Estados Unidos los participantes mantuvieron menos el tratamiento que en el resto [1]. Es una hipótesis razonable, planteada después de ver los datos. Las tres personas que firman ese análisis trabajaban para el fabricante, y eso también se dice [1].',
        'Otro análisis miró a 1184 participantes con enfermedad arterial periférica. El cociente fue 0,77 con la enfermedad y 0,89 sin ella, sin interacción demostrada [4]. No se puede decir que funcione mejor en un grupo que en otro.',
        'La regla es sencilla. Un subgrupo sirve para comprobar que el efecto es parecido en todos. No sirve para elegir el pedazo que más nos gusta.',
      ],
    },
    {
      titulo: 'Más allá del azúcar y del ensayo',
      parrafos: [
        '¿El beneficio se explica porque bajó la glucosa? Solo en parte. A los seis meses, el grupo de liraglutida había reducido la hemoglobina glicosilada, la presión, la albúmina en orina y el peso más que el placebo [3].',
        'Con esos cambios, un modelo predijo una reducción cardiovascular del 7,6 %. La observada fue del 13,2 % [3]. Los marcadores explican una parte y dejan otra sin explicar. El propio modelo no dice cuál es ese mecanismo.',
        '¿Y fuera de un ensayo? Un estudio danés usó los registros de todo el país. Comparó a 6681 personas que tomaban un agonista de GLP-1 con 19 072 que tomaban un inhibidor de DPP-4 [5]. Imitó los criterios de LEADER.',
        'A 3,5 años, el riesgo de eventos mayores fue 2,5 puntos menor, y el de muerte cardiovascular, 2,3 puntos menor [5]. No hubo diferencia significativa en infarto ni en accidente cerebrovascular [5]. El patrón se parece al del ensayo.',
        'Ese estudio tiene dos límites. Es observacional, así que otras diferencias entre los grupos pueden influir. Y evaluó la clase completa, no solo la liraglutida.',
      ],
    },
    {
      titulo: 'Lo que sí y lo que no se puede afirmar',
      parrafos: [
        'La afirmación correcta tiene cinco piezas. En adultos con diabetes tipo 2 y riesgo cardiovascular alto, añadir liraglutida al tratamiento habitual redujo los eventos mayores frente a placebo. La muerte cardiovascular pasó del 6,0 % al 4,7 % [2].',
        'No se puede trasladar ese resultado a personas sin diabetes. LEADER no las incluyó [1]. Tampoco se puede trasladar a la dosis de manejo del peso, que es de 3,0 mg al día. En los ensayos de peso hubo solo 6 eventos mayores con liraglutida y 10 con placebo [6]. Son demasiado pocos para concluir algo.',
        'No se puede decir que la liraglutida previene el primer infarto en cualquier persona con diabetes. Tampoco que es superior a otro agonista de GLP-1, porque LEADER no los comparó. Y no se puede hablar de resultados iguales para quien abandona pronto el tratamiento.',
        'Queda un dato de seguridad que un cardiólogo suele preguntar. La liraglutida aumenta la frecuencia cardiaca entre 2 y 3 latidos por minuto [2]. En LEADER no se vio un efecto de ese cambio en los resultados cardiovasculares a largo plazo [2]. Dilo aunque no te lo pregunten.',
        'Queda pendiente la pregunta regulatoria. Un estudio puede ser sólido y aun así no estar en la indicación aprobada de un producto en Colombia. Lo que se puede comunicar lo define el registro sanitario, y lo vemos en la unidad 4.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Personas con cada evento en LEADER',
      alt: 'Barras con el porcentaje de personas con cada evento. Evento mayor: liraglutida 13,0 %, placebo 14,9 %. Muerte cardiovascular: 4,7 % y 6,0 %. Muerte por cualquier causa: 8,2 % y 9,6 %.',
      eje: 'Porcentaje de los participantes de cada grupo',
      barras: [
        { etiqueta: 'Evento mayor, liraglutida', valor: 13, rotulo: '13,0 %', tono: 'bien' },
        { etiqueta: 'Evento mayor, placebo', valor: 14.9, rotulo: '14,9 %', tono: 'normal' },
        { etiqueta: 'Muerte cardiovascular, liraglutida', valor: 4.7, rotulo: '4,7 %', tono: 'bien' },
        { etiqueta: 'Muerte cardiovascular, placebo', valor: 6, rotulo: '6,0 %', tono: 'normal' },
        { etiqueta: 'Muerte por cualquier causa, liraglutida', valor: 8.2, rotulo: '8,2 %', tono: 'bien' },
        { etiqueta: 'Muerte por cualquier causa, placebo', valor: 9.6, rotulo: '9,6 %', tono: 'normal' },
      ],
      nota: 'Adultos con diabetes tipo 2 y riesgo cardiovascular alto. Las dos ramas mantuvieron su tratamiento habitual.',
      fuente: 'Nielsen y otros, 2021 [1], y ficha técnica, sección 5.1 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los componentes, uno por uno',
      alt: 'Tabla con cinco resultados de LEADER, su porcentaje con liraglutida y con placebo, el cociente de riesgos con su intervalo y la lectura.',
      columnas: ['Resultado', 'Liraglutida y placebo', 'HR (intervalo del 95 %)', 'Cómo leerlo'],
      filas: [
        ['Muerte cardiovascular', '4,7 % y 6,0 %', '0,78 (0,66 a 0,93)', 'Reducción clara'],
        ['Infarto no mortal', '6,0 % y 6,8 %', '0,88 (0,75 a 1,03)', 'No concluyente por sí solo'],
        ['Accidente cerebrovascular no mortal', '3,4 % y 3,8 %', '0,89 (0,72 a 1,11)', 'No concluyente por sí solo'],
        ['Hospitalización por insuficiencia cardiaca', '4,7 % y 5,3 %', '0,87 (0,73 a 1,05)', 'No concluyente'],
        ['Muerte por cualquier causa', '8,2 % y 9,6 %', '0,85 (0,74 a 0,97)', 'Reducción clara'],
      ],
      fuente: 'Ficha técnica de la liraglutida para diabetes, sección 5.1 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'La respuesta de la cardióloga',
      texto: 'La muerte cardiovascular fue el componente con la reducción más clara. Los intervalos del infarto y del accidente cerebrovascular cruzan el 1.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Antes de decir una frase cardiovascular',
      alt: 'Flujo de tres preguntas para revisar una afirmación cardiovascular sobre la liraglutida: población, resultado y dosis.',
      preguntas: [
        {
          pregunta: '¿Tu frase dice en quiénes se demostró?',
          respuestas: [
            { cuando: 'Sí: diabetes tipo 2 y riesgo cardiovascular alto', hacer: 'Sigue con el resultado.', tono: 'bien', sigue: true },
            { cuando: 'No, o habla de todos los pacientes', hacer: 'Corrígela. LEADER solo responde por su población [1].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Nombra el resultado correcto?',
          respuestas: [
            { cuando: 'Eventos mayores o muerte cardiovascular', hacer: 'Añade los dos porcentajes y el tiempo.', tono: 'bien', sigue: true },
            { cuando: 'Solo infarto o solo accidente cerebrovascular', hacer: 'No la digas así: esos intervalos cruzan el 1 [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Hablas de la dosis para manejo del peso?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No uses LEADER. En los ensayos de peso hubo muy pocos eventos [6].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Revisa que la frase esté dentro del registro sanitario.', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Con qué se comparó la liraglutida en LEADER?',
      opciones: [
        { texto: 'Con metformina sola, en personas recién diagnosticadas.', correcta: false, retro: 'Los participantes llevaban casi 13 años con diabetes y mantuvieron su tratamiento.' },
        { texto: 'Con placebo, sumado al tratamiento habitual de cada uno.', correcta: true, retro: 'Correcto. Los dos grupos siguieron con su cuidado habitual [1].' },
        { texto: 'Con otro agonista de GLP-1 de aplicación semanal.', correcta: false, retro: 'LEADER no comparó agonistas entre sí.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'El evento mayor ocurrió en el 13,0 % y el 14,9 %. ¿Cuál es la reducción absoluta?',
      opciones: [
        { texto: 'De 13 puntos porcentuales, como dice el cociente.', correcta: false, retro: 'El 13 % es la reducción relativa, no la absoluta.' },
        { texto: 'De 1,9 puntos porcentuales en el seguimiento.', correcta: true, retro: 'Exacto. Es la resta entre los dos porcentajes.' },
        { texto: 'De 0,87 puntos porcentuales en cada año.', correcta: false, retro: '0,87 es el cociente de riesgos y no tiene unidades.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En América del Norte el cociente fue 1,01. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que la liraglutida no sirve en esa región del mundo.', correcta: false, retro: 'La prueba de interacción no mostró evidencia clara de un efecto distinto.' },
        { texto: 'Que no hay prueba clara de que el efecto cambie por región.', correcta: true, retro: 'Correcto. El valor de p de la interacción fue 0,20 [1].' },
        { texto: 'Que el ensayo completo perdió validez por ese dato.', correcta: false, retro: 'El resultado principal se mantiene; los subgrupos varían también por azar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mide tus bases cardiovasculares', texto: 'Resuelve el examen de farmacología cardiovascular. Una conversación con un cardiólogo exige manejar primero el tratamiento de base.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
    { titulo: 'Vuelve a la ficha de la liraglutida', texto: 'Lee la ficha de la liraglutida en el Vademécum y ubica en ella la indicación, la dosis y las advertencias. Compárala con lo que acabas de ver.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
  ],
  ejemploResuelto: {
    titulo: 'Mauricio corrige su frase',
    enunciado: 'Mauricio toma la frase «la liraglutida protege el corazón» y la rehace para la próxima visita.',
    pasos: [
      { titulo: 'Poner la población', accion: 'Escribe: en adultos con diabetes tipo 2 y riesgo cardiovascular alto.', porque: 'Son las personas que incluyó el ensayo [1].' },
      { titulo: 'Poner el comparador', accion: 'Añade: frente a placebo, sumada al tratamiento habitual.', porque: 'Sin comparador, la cardióloga puede creer que se midió contra otro antidiabético [1].' },
      { titulo: 'Poner el resultado', accion: 'Escribe los dos porcentajes de eventos mayores: 13,0 % y 14,9 %.', porque: 'La diferencia absoluta es de 1,9 puntos y muestra el tamaño real [1].' },
      { titulo: 'Separar los componentes', accion: 'Aclara que la muerte cardiovascular bajó y que el infarto, por sí solo, no fue concluyente.', porque: 'El intervalo del infarto llega a 1,03 [2].' },
      { titulo: 'Poner el límite', accion: 'Cierra con lo que falta: no aplica a personas sin diabetes ni a la dosis para el peso.', porque: 'En los ensayos de peso hubo solo 16 eventos en total [6].' },
    ],
    conclusion: 'La frase pasó de cinco palabras a cuatro oraciones. Ahora responde las tres preguntas de la cardióloga antes de que las haga.',
  },
  practica: {
    titulo: 'El volante del congreso',
    objetivo: [2, 3, 4],
    enunciado: 'Un compañero te muestra un borrador de volante. Dice: «Liraglutida: 22 % menos muertes, 13 % menos infartos y máxima protección en pacientes asiáticos». Te pide tu opinión antes de enviarlo a revisión.',
    preguntas: [
      '¿Qué le falta a la cifra de 22 % menos muertes?',
      '¿Qué está mal en la frase de los infartos?',
      '¿Por qué no se puede usar el dato de Asia?',
    ],
    pistas: [
      'Busca qué tipo de muerte bajó y cuáles eran los porcentajes.',
      'Recuerda qué mide el 13 % y mira el intervalo del infarto.',
      'Fíjate en el tamaño del grupo y en su intervalo.',
    ],
    solucion: [
      'Falta decir que es muerte cardiovascular, con 4,7 % y 6,0 %, y en qué población. La reducción absoluta es de 1,3 puntos [2].',
      'El 13 % corresponde al conjunto de eventos mayores [1]. El infarto no mortal tuvo un intervalo que llega a 1,03 [2].',
      'Fueron 711 personas, con un intervalo de 0,37 a 1,04, y la interacción por región no fue significativa [1].',
    ],
  },
  caso: {
    titulo: 'La paciente sin diabetes',
    objetivo: [4],
    contexto: 'Un internista atiende a una mujer de 50 años con obesidad y un infarto previo. No tiene diabetes. Te pregunta si LEADER respalda la liraglutida de 3,0 mg para evitarle otro evento.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que sí, porque la molécula es la misma y el efecto se comparte.', correcta: false, retro: 'La población y la dosis son distintas de las de LEADER.' },
      { texto: 'Que no: LEADER incluyó diabetes tipo 2 y otra dosis de liraglutida.', correcta: true, retro: 'Correcto. En los ensayos de peso los eventos fueron muy pocos para concluir [6].' },
      { texto: 'Que sí, siempre que la dosis suba más despacio de lo habitual.', correcta: false, retro: 'La titulación no resuelve la falta de evidencia en esa población.' },
    ],
  },
  errores: [
    { error: 'Decir «reduce los infartos un 13 %».', correccion: 'El 13 % es del conjunto de eventos mayores. El infarto no mortal, solo, no fue concluyente [2].' },
    { error: 'Dar solo la reducción relativa.', correccion: 'Acompáñala con los porcentajes: 13,0 % y 14,9 % [1].' },
    { error: 'Escoger la región con mejor resultado.', correccion: 'No hubo evidencia clara de que el efecto cambie por región [1].' },
    { error: 'Usar LEADER para la dosis de manejo del peso.', correccion: 'Fue otra población y otra dosis. En los ensayos de peso hubo muy pocos eventos [6].' },
    { error: 'Presentar un estudio observacional como si fuera un ensayo.', correccion: 'El estudio danés evaluó la clase y no asignó el tratamiento al azar [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿A quiénes incluyó LEADER?', respuesta: 'A 9340 personas con diabetes tipo 2 y riesgo cardiovascular alto, con su tratamiento habitual.' },
    { objetivo: 2, pregunta: '¿Cuáles fueron los dos porcentajes del resultado principal?', respuesta: '13,0 % con liraglutida y 14,9 % con placebo.' },
    { objetivo: 3, pregunta: '¿Qué pasó con la muerte cardiovascular?', respuesta: 'Ocurrió en el 4,7 % con liraglutida y en el 6,0 % con placebo, con un cociente de 0,78.' },
    { objetivo: 3, pregunta: '¿Por qué el infarto no mortal no fue concluyente?', respuesta: 'Porque su intervalo de confianza cruza el 1: va de 0,75 a 1,03.' },
    { objetivo: 4, pregunta: '¿Se puede usar LEADER para una persona sin diabetes?', respuesta: 'No. El ensayo solo incluyó personas con diabetes tipo 2.' },
  ],
  resumen: [
    'LEADER comparó liraglutida con placebo, sumados al tratamiento habitual, en diabetes tipo 2 con riesgo cardiovascular alto [1].',
    'Los eventos mayores bajaron de 14,9 % a 13,0 %, una diferencia absoluta de 1,9 puntos [1].',
    'La muerte cardiovascular bajó de 6,0 % a 4,7 %. El infarto y el accidente cerebrovascular, solos, no fueron concluyentes [2].',
    'El resultado no se traslada a personas sin diabetes ni a la dosis para manejo del peso [6].',
  ],
  referencias: [NIELSEN, FICHA_DIABETES, TYE, VERMA, SORENSEN, FICHA_PESO],
  keywords: ['liraglutida', 'LEADER', 'muerte cardiovascular', 'MACE', 'diabetes tipo 2', 'evidencia clínica'],
};
