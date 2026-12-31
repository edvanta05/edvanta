/**
 * Unidad 4, clase 11. Preguntas frecuentes del oftalmólogo.
 *
 * Las respuestas reúnen datos ya presentados en las unidades 1 a 3, con las
 * mismas fuentes, más dos lecturas nuevas en el texto completo de PMC el
 * 27-dic-2026: Tananuvat y otros, 2022, resumen, resultados y figura 2;
 * Corgiolu y otros, 2025, sección sobre enfermedad invasora. Kozma y otros,
 * 2022, por la limitación de la tomografía para ver invasión.
 *
 * No hay precios colombianos: el curso no los inventa. Andrés y los
 * oftalmólogos son ficticios.
 */
import { SRIPAWADKUL, ALVARADO, YEOH, ALVAREZ, VILALTELLA, KOZMA, TANANUVAT, CORGIOLU, AKBARIAN, SHIELDS, GREENFIELD_2024, RES1896_MAG, SAN_ROMAN } from './fuentes.mjs';

export default {
  titulo: 'Preguntas frecuentes del oftalmólogo',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la undécima clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Hoy vas a practicar lo más difícil de la visita: responder. Repasarás las preguntas que más hacen los oftalmólogos y verás cómo contestarlas con datos publicados, con su contexto y sin prometer nada.',
  },
  objetivo: 'Al terminar vas a poder responder las preguntas frecuentes de un oftalmólogo con evidencia y sin promesas.',
  gancho: {
    titulo: 'La lista del jefe de servicio',
    texto: 'El jefe de oftalmología de una clínica de Medellín acepta recibir a Andrés en la reunión académica del viernes. Antes le envía una lista con las preguntas de sus residentes. ¿Cuánto tarda? ¿Sirve en un carcinoma? ¿Es igual que operar? ¿Cuánto cuesta? Andrés sabe que una respuesta exagerada le cerraría esa puerta. Y que un «no sé» bien manejado puede abrirla [2,3].',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/reduccion-de-la-lesion-semana-a-semana-con-mitomicina-e-interferon.webp', ancho: 744, alto: 577,
      credito: { fuente: 'Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, et al. BMC Ophthalmol. 2023;23:335, figura 1', url: 'https://doi.org/10.1186/s12886-023-03092-z', licencia: 'CC BY 4.0' },
      alt: 'Cuatro gráficas del tamaño de la lesión por semanas. A la izquierda, con mitomicina, la curva baja desde el inicio. A la derecha, con interferón, se mantiene casi plana tres meses y luego cae hasta cero.',
      pie: 'El tamaño de la lesión semana a semana en el ensayo mexicano. Arriba, el área en milímetros cuadrados; abajo, el mismo dato como porcentaje del tamaño inicial. A la izquierda, la mitomicina, que reduce la lesión desde las primeras semanas. A la derecha, el interferón: la curva casi no se mueve durante tres meses y luego cae hasta cero hacia la semana 26. Las marcas sobre los puntos señalan diferencias significativas frente al inicio. Las etiquetas están en inglés [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/recurrencia-de-la-neoplasia-intraepitelial-frente-al-carcinoma-invasor.webp', ancho: 712, alto: 538,
      credito: { fuente: 'Tananuvat N, Niparugs M, Wiwatwongwana D, et al. BMC Ophthalmol. 2022;22:121, figura 2', url: 'https://doi.org/10.1186/s12886-022-02340-y', licencia: 'CC BY 4.0' },
      alt: 'Dos curvas escalonadas del porcentaje de ojos sin recurrencia a lo largo de los meses. La negra, del carcinoma invasor, baja antes y queda más abajo que la gris.',
      pie: 'Cuántos ojos siguieron sin recurrencia con el paso de los meses en un hospital del norte de Tailandia. La línea gris es la neoplasia que no ha invadido y la negra, el carcinoma invasor; las siglas en inglés los nombran. El eje vertical es el porcentaje acumulado sin recurrencia y el horizontal, los meses de seguimiento. La línea negra cae antes y queda más abajo. Estos pacientes recibieron sobre todo cirugía con crioterapia o mitomicina, no interferón [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuánto crees que tarda en promedio en desaparecer una lesión con el colirio de interferón?', respuesta: 'Algo más de cuatro meses en la serie más grande publicada [2]. Es más lento que la mitomicina [1].' },
    { pregunta: '¿Se puede decir que el colirio reemplaza a la cirugía?', respuesta: 'No. Un metaanálisis no encontró diferencias, pero con pocos pacientes y evidencia de baja calidad [3].' },
  ],
  objetivos: [
    'Responder cuánto tarda el tratamiento y por qué sigue después de la resolución.',
    'Explicar en qué lesiones y en qué pacientes se ha estudiado el colirio.',
    'Comparar el colirio con la cirugía sin exagerar la evidencia.',
    'Describir las molestias, la conservación y el costo con datos publicados.',
    'Manejar con honestidad las preguntas que la literatura no responde.',
  ],
  conceptos: [
    { icono: 'CheckCircle2', termino: 'Resolución', definicion: 'Desaparición de la lesión; en casi todos los estudios la decide el oftalmólogo al examinar el ojo [4].' },
    { icono: 'RefreshCw', termino: 'Recurrencia', definicion: 'Reaparición de la lesión en el mismo ojo después de una resolución completa [5].' },
    { icono: 'Layers', termino: 'Carcinoma invasor', definicion: 'Tumor que atraviesa la membrana basal del epitelio; la tomografía no permite confirmarlo ni descartarlo [3].' },
    { icono: 'Repeat', termino: 'Tratamiento adyuvante', definicion: 'El que se da después de la cirugía para bajar el riesgo de que la lesión vuelva [6].' },
    { icono: 'BookOpen', termino: 'Respuesta con evidencia', definicion: 'Dato publicado, dicho con su fuente, su contexto y sus límites [7].' },
  ],
  mapa: {
    centro: 'Preguntas frecuentes del oftalmólogo',
    ramas: [
      { titulo: 'Tiempo', icono: 'Timer', nodos: ['Unos cuatro meses', 'Uno a tres meses más', 'Sin respuesta, reevaluar'] },
      { titulo: 'Indicación', icono: 'Target', nodos: ['Lesiones superficiales', 'Biopsia de referencia', 'Defensas bajas'] },
      { titulo: 'Frente a la cirugía', icono: 'Scale', nodos: ['Sin diferencias', 'Evidencia baja', 'Uso adyuvante'] },
      { titulo: 'Uso diario', icono: 'Snowflake', nodos: ['Ojo rojo leve', 'Nevera sin congelar', 'Costo alto'] },
      { titulo: 'Sin respuesta', icono: 'Search', nodos: ['Decir no sé', 'Enviar el artículo', 'Reportar efectos'] },
    ],
  },
  secciones: [
    {
      titulo: '¿Cuánto tarda en hacer efecto?',
      parrafos: [
        'Es casi siempre la primera pregunta. En la serie más grande, de Miami, la lesión desapareció en ocho de cada diez pacientes [2]. Tardó en promedio algo más de cuatro meses [2]. En el ensayo mexicano, el interferón tardó unos 144 días y la mitomicina, unos 59 [1].',
        'La imagen del inicio muestra por qué la espera inquieta. Con interferón, el tamaño de la lesión casi no cambia en los primeros tres meses [1]. La primera diferencia significativa frente al inicio apareció en la semana 16 [1]. Después, la caída es rápida. Pero una lesión que no responde es una alarma, no una espera. En ese mismo ensayo, un paciente que no respondía al interferón tenía un carcinoma invasor [1].',
        'Una forma útil de decirlo es esta: «Según la literatura, la lesión tarda en promedio algo más de cuatro meses, y si no hay respuesta puede tratarse de una lesión invasora». Reevaluarla y decidir es del oftalmólogo.',
        'Luego viene la pregunta de cuándo parar. Los esquemas publicados siguen entre uno y tres meses después de que la lesión desaparece [6,8]. La razón es que el examen puede no ver células anormales que quedan en la superficie del ojo [8].',
        'A veces el oftalmólogo pregunta si debe suspender porque la lesión creció al principio. En una serie española, dos lesiones crecieron a los quince días y luego desaparecieron por completo [9]. Ese dato no decide por él ni descarta una invasión. Le da un elemento más para reevaluar a su paciente.',
      ],
    },
    {
      titulo: '¿Sirve para cualquier lesión y cualquier paciente?',
      parrafos: [
        'Las gotas se han estudiado sobre todo en lesiones que no han invadido y en las mínimamente invasoras [4]. En los casos localmente avanzados o invasores, una revisión de 2025 dice que usarlas solas suele no bastar [4]. Para esos casos se han explorado combinaciones con cirugía y radioterapia [4].',
        'Saber si hay invasión no es sencillo. La tomografía de coherencia óptica no permite confirmar ni descartar que el tumor haya atravesado la membrana basal [3]. La biopsia con estudio de patología sigue siendo la prueba de referencia para el diagnóstico [6].',
        'Un hospital del norte de Tailandia revisó 16 años de casos [5]. El carcinoma invasor volvió antes que la neoplasia que no había invadido: el tiempo medio sin recurrencia fue de 33 meses frente a 81 [5]. Fue el único factor que aumentó el riesgo, casi seis veces [5]. Ten en cuenta que esos pacientes recibieron sobre todo cirugía y mitomicina, no interferón [5].',
        'Las defensas también pesan. En la serie de Miami, las alteraciones de la inmunidad y el antecedente de cáncer de piel redujeron la probabilidad de resolución [2]. La infección por el virus de la inmunodeficiencia humana se asoció con más recurrencias [2]. En Tailandia, 22 de cada 100 pacientes tenían esa infección, con una edad media de unos 40 años [5].',
      ],
    },
    {
      titulo: '¿Es tan bueno como la cirugía?',
      parrafos: [
        'Un metaanálisis de 2022 comparó las gotas con la cirugía [3]. No encontró diferencias significativas en la resolución ni en la recurrencia [3]. Pero reunió pocos pacientes, en estudios retrospectivos, y calificó la evidencia como de baja calidad [3].',
        'Por eso la respuesta honesta tiene dos partes. Según la literatura disponible, las gotas pueden ser tan eficaces como la cirugía [3]. Y faltan ensayos aleatorizados para confirmarlo [3]. Decir solo la primera mitad es exagerar.',
        'También cambian las molestias. En el metaanálisis hubo ojo seco en 59 de cada 100 pacientes después de la cirugía, dato de un solo estudio, y en 34 de cada 100 con interferón [3]. A cambio, el colirio exige meses de constancia y visitas de control.',
        'La otra pregunta es qué pasa después de operar. Cuando los bordes de la pieza tienen células tumorales, el riesgo de que la lesión vuelva es mayor [6]. En un estudio citado por una revisión, dos meses de gotas bajaron la recurrencia de 13 a 4 de cada 100 [6]. En Madrid, el interferón y el fluorouracilo fueron eficaces y bien tolerados como adyuvantes [10].',
        'En la práctica, muchos especialistas ya empiezan por las gotas. En una encuesta publicada en 2024, 73 de cada 100 especialistas en córnea usaban un medicamento tópico como primer tratamiento [11]. El interferón era el preferido por 55 de cada 100 [11].',
      ],
    },
    {
      titulo: '¿Qué molestias tiene?',
      parrafos: [
        'En la serie de Miami, los efectos más comunes fueron ojo rojo leve, en cerca de 19 de cada 100 pacientes, y dolor, en unos 11 [2]. En el ensayo mexicano, la mitad de los pacientes con interferón tuvo algún efecto adverso, frente a 77 de cada 100 con mitomicina [1]. Ninguno fue grave [1].',
        'Con interferón, los efectos fueron sobre todo conjuntivitis folicular y pequeños quistes en la córnea [1]. Una revisión de 2025 explica que el daño de la superficie es mínimo porque no actúa como un veneno celular [4]. Con la inyección es distinto: puede causar síntomas parecidos a una gripe pasajera [6].',
        'Si en la conversación aparece un efecto que no esperabas, no lo minimices. Como viste en la clase 9, se anota y se entrega al área de farmacovigilancia el mismo día. Cada reporte ayuda a conocer mejor un preparado con poca evidencia.',
        'Para el paciente, la molestia más grande puede ser la constancia. Son cuatro gotas al día durante meses [6,8]. Un tratamiento así depende de que el paciente entienda por qué debe seguir, aun cuando ya no vea la lesión.',
      ],
    },
    {
      titulo: '¿Cómo se guarda y cuánto cuesta?',
      parrafos: [
        'El colirio es una proteína. Se daña con el calor y también al congelarse [12]. Por eso va en la nevera, nunca en el congelador [12]. Un grupo de Estados Unidos pedía además a sus pacientes no sacudir el frasco [13].',
        'Si te preguntan cuánto dura el frasco, la respuesta está en la etiqueta. La fija la central de mezclas según sus procedimientos. Y conviene decir algo con honestidad: una revisión de 2022 no encontró estudios publicados sobre la estabilidad de este colirio [9].',
        'El costo es la pregunta más delicada. En Estados Unidos, un grupo de Miami estimó unos 800 dólares al mes [8]. En Madrid, como adyuvante, el interferón costó unos 1.025 euros y el fluorouracilo, unos 166 [10]. En una encuesta internacional, 86 de cada 100 especialistas consideraron caro el interferón [11].',
        'Esos son precios de otros países. En Colombia, el valor depende de quien prepara cada fórmula. Si no conoces el dato oficial de tu empresa, no lo inventes ni lo aproximes.',
      ],
    },
    {
      titulo: 'Cuando la respuesta es «no sé»',
      parrafos: [
        'Habrá preguntas sin respuesta en la literatura. No hay estudios de estabilidad de este colirio [9]. No hay ensayos aleatorizados grandes frente a la cirugía [3]. Decirlo no te debilita. Te hace creíble.',
        'La fórmula es simple: reconocer que no sabes, comprometerte a buscar y cumplir. Responder por escrito una inquietud técnica o científica no se considera publicidad [7]. Por eso puedes enviar el artículo completo días después, por un canal aprobado por tu empresa.',
        'Hay preguntas que no te corresponde responder, aunque conozcas el dato. ¿Qué dosis le doy a este paciente? ¿Lo suspendo? Ahí cuentas lo que dice la literatura y devuelves la decisión. El oftalmólogo examinó al paciente; tú no.',
        'Y hay respuestas que no puedes dar nunca: «le garantizo», «no tiene efectos adversos», «es mejor que la cirugía». La información debe ser precisa, equilibrada, honesta y completa [7].',
        'Un buen hábito es anotar cada pregunta que no pudiste responder. Al final del mes, esa lista te dice qué estudiar y qué materiales pedirle al área médica de tu empresa. Las preguntas de los oftalmólogos son la mejor guía de tu formación.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Las dos mitades de la respuesta',
      texto: 'Según la literatura, las gotas pueden ser tan eficaces como la cirugía. Y faltan ensayos aleatorizados para confirmarlo. Decir solo la primera mitad es exagerar [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Respuestas cortas a las preguntas frecuentes',
      alt: 'Tabla de siete preguntas frecuentes con la respuesta según la literatura y la frase que no se debe decir.',
      columnas: ['Pregunta', 'Respuesta según la literatura', 'Lo que no se dice'],
      filas: [
        ['¿Cuánto tarda?', 'Algo más de cuatro meses en promedio; más que la mitomicina [1,2]', '«En un mes está curado»'],
        ['¿Cuándo se suspende?', 'Los esquemas siguen uno a tres meses tras la resolución [6,8]', '«Suspéndalo cuando no la vea»'],
        ['¿Y si no responde?', 'La lesión puede ser invasora; el oftalmólogo la reevalúa [1]', '«Espere, eso es normal»'],
        ['¿Sirve en un carcinoma invasor?', 'Solas suelen no bastar; se combinan con otros tratamientos [4]', '«Sirve para cualquier tumor»'],
        ['¿Es igual que operar?', 'Sin diferencias en un metaanálisis de evidencia baja [3]', '«Reemplaza a la cirugía»'],
        ['¿Qué molestias tiene?', 'Ojo seco, ojo rojo leve y dolor; nada grave en el ensayo mexicano [1,2,3]', '«No tiene efectos adversos»'],
        ['¿Cuánto cuesta?', 'Solo hay datos de otros países [8,10]', 'Un precio inventado'],
      ],
      nota: 'La decisión para cada paciente es del oftalmólogo.',
      fuente: 'Series, ensayos y revisiones citados en esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Cómo respondo esta pregunta?',
      alt: 'Flujo de tres preguntas para decidir cómo responder lo que pregunta un oftalmólogo.',
      preguntas: [
        {
          pregunta: '¿La pregunta es sobre un paciente concreto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Cuenta lo que dice la literatura y devuelve la decisión al oftalmólogo.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Tienes el dato publicado, con su fuente?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No', hacer: 'Di que no lo sabes y comprométete a enviarlo por escrito [7].', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿La pregunta revela un posible efecto adverso?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anótalo y entrégalo hoy al área de farmacovigilancia.', tono: 'alto' },
            { cuando: 'No', hacer: 'Responde con el dato, su contexto y la cita.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué hacen los esquemas publicados cuando la lesión desaparece?',
      opciones: [
        { texto: 'Suspenden el colirio ese mismo día.', correcta: false, retro: 'No. Siguen un tiempo más porque pueden quedar células que no se ven [8].' },
        { texto: 'Siguen entre uno y tres meses más.', correcta: true, retro: 'Correcto. Así lo describen las revisiones [6,8].' },
        { texto: 'Doblan la dosis durante una semana.', correcta: false, retro: 'No se describe. Los esquemas mantienen la dosis uno a tres meses más [6,8].' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué dice una revisión de 2025 sobre las gotas solas en un carcinoma invasor?',
      opciones: [
        { texto: 'Que suelen no bastar.', correcta: true, retro: 'Correcto. En esos casos se exploran combinaciones con otros tratamientos [4].' },
        { texto: 'Que son el estándar.', correcta: false, retro: 'No. Se han estudiado sobre todo en lesiones superficiales [4].' },
        { texto: 'Que reemplazan la biopsia.', correcta: false, retro: 'No. La biopsia sigue siendo la prueba de referencia [6].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál fue el efecto adverso más común del colirio en la serie de Miami?',
      opciones: [
        { texto: 'Fiebre alta.', correcta: false, retro: 'No. Los síntomas parecidos a la gripe se asocian a la inyección [6].' },
        { texto: 'Pérdida de visión.', correcta: false, retro: 'No se reportó así. Lo más común fue leve [2].' },
        { texto: 'Ojo rojo leve.', correcta: true, retro: 'Correcto. Apareció en cerca de 19 de cada 100 pacientes [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la farmacovigilancia', texto: 'Un efecto adverso puede aparecer en cualquier conversación. Comprueba que sabes qué hacer.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Ponte a prueba en atención farmacéutica', texto: 'Responder con evidencia también es atención farmacéutica. Mide lo que sabes.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés responde la pregunta del tiempo',
    enunciado: 'Un residente pregunta: «¿Cuánto tarda y cuándo lo suspendo?». Andrés arma la respuesta en cuatro pasos [1,2,6].',
    pasos: [
      { titulo: 'Entender la pregunta', accion: 'Pregunta si le preocupa algún paciente o si quiere el dato general.', porque: 'Si es un paciente concreto, la decisión es del médico.' },
      { titulo: 'Dar el dato', accion: 'Cuenta que en la serie más grande la lesión tardó algo más de cuatro meses [2].', porque: 'Es el estudio más grande y con seguimiento más largo.' },
      { titulo: 'Dar el contexto', accion: 'Explica que el interferón es más lento que la mitomicina, y que una lesión que no responde puede ser invasora y hay que reevaluarla [1].', porque: 'Así el residente no confunde la falta de respuesta con lentitud.' },
      { titulo: 'Cerrar con la fuente', accion: 'Añade que los esquemas siguen uno a tres meses más y ofrece los artículos [6].', porque: 'El residente puede verificar todo lo que oyó.' },
    ],
    conclusion: 'Andrés no dijo «úselo cuatro meses». Dijo qué observaron los estudios y dejó la decisión donde corresponde.',
  },
  practica: {
    titulo: 'La pregunta del costo',
    objetivo: [4],
    enunciado: 'Una oftalmóloga le pregunta a Andrés cuánto le costará el colirio a su paciente. Andrés no tiene el dato oficial de su empresa [8,10].',
    preguntas: [
      '¿Qué datos de costo hay en la literatura?',
      '¿Puede Andrés dar un precio aproximado?',
      '¿Qué debería responder?',
    ],
    pistas: [
      'Piensa en Miami y en Madrid.',
      'Recuerda de quién depende el valor en Colombia.',
      'Un «no sé» con compromiso vale más que una cifra inventada.',
    ],
    solucion: [
      'En Estados Unidos, unos 800 dólares al mes; en Madrid, unos 1.025 euros como adyuvante [8,10].',
      'No. En Colombia el valor depende de quien prepara la fórmula, y un precio inventado le quita credibilidad.',
      'Que no tiene el dato y que lo consultará con su empresa para enviárselo por un canal aprobado.',
    ],
  },
  caso: {
    titulo: 'El paciente con VIH',
    objetivo: [2],
    contexto: 'Un oftalmólogo le cuenta a Andrés que tiene un paciente de 38 años con infección por el virus de la inmunodeficiencia humana y una lesión pequeña. Le pregunta si el colirio le servirá [2,5].',
    pregunta: '¿Qué debería responder Andrés?',
    opciones: [
      { texto: 'Que le servirá igual que a cualquier paciente.', correcta: false, retro: 'No es lo que muestra la literatura: esa infección se asoció con más recurrencias.' },
      { texto: 'Lo que muestra la literatura, y que decida él.', correcta: true, retro: 'Correcto. Cuenta lo que se ha publicado y devuelve la decisión al médico [2].' },
      { texto: 'Que mejor no lo use en ese paciente.', correcta: false, retro: 'Eso sería prescribir. La decisión es del oftalmólogo.' },
    ],
  },
  errores: [
    { error: 'Decir que el colirio reemplaza a la cirugía.', correccion: 'Un metaanálisis no encontró diferencias, con evidencia de baja calidad y sin ensayos aleatorizados [3].' },
    { error: 'Prometer un tiempo exacto de curación.', correccion: 'Los estudios dan promedios, como algo más de cuatro meses en Miami; cada paciente es distinto [2].' },
    { error: 'Presentar el colirio para cualquier carcinoma.', correccion: 'En los casos invasores, usarlo solo suele no bastar [4].' },
    { error: 'Dar un precio aproximado sin dato oficial.', correccion: 'En Colombia el valor depende de quien prepara la fórmula; los precios publicados son de otros países [8,10].' },
    { error: 'Responder qué dosis darle a un paciente concreto.', correccion: 'Cuentas lo que dice la literatura y la decisión vuelve al oftalmólogo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuánto tardó en promedio la resolución en la serie de Miami?', respuesta: 'Algo más de cuatro meses.' },
    { objetivo: 1, pregunta: '¿Por qué los esquemas siguen después de la resolución?', respuesta: 'Porque el examen puede no ver células anormales que quedan en la superficie.' },
    { objetivo: 2, pregunta: '¿Qué prueba sigue siendo la referencia para el diagnóstico?', respuesta: 'La biopsia con estudio de patología.' },
    { objetivo: 2, pregunta: '¿Qué se asoció con más recurrencias en la serie de Miami?', respuesta: 'La infección por el virus de la inmunodeficiencia humana.' },
    { objetivo: 3, pregunta: '¿Qué encontró el metaanálisis de 2022 al comparar las gotas con la cirugía?', respuesta: 'Ninguna diferencia significativa en resolución ni en recurrencia, con evidencia de baja calidad.' },
    { objetivo: 4, pregunta: '¿Dónde se guarda el colirio?', respuesta: 'En la nevera, nunca en el congelador, y sin sacudir el frasco.' },
    { objetivo: 5, pregunta: '¿Qué haces si no conoces la respuesta?', respuesta: 'Decir que no lo sabes, buscar el dato y enviarlo por escrito por un canal aprobado.' },
  ],
  resumen: [
    'Con el colirio, la lesión tarda en promedio algo más de cuatro meses, y los esquemas siguen uno a tres meses más [2,6].',
    'Las gotas se han estudiado sobre todo en lesiones superficiales; en los casos invasores, solas suelen no bastar, y una lesión que no responde se reevalúa [1,4].',
    'Frente a la cirugía no hubo diferencias en un metaanálisis, pero la evidencia es de baja calidad [3].',
    'Las molestias más comunes son leves, el colirio va en nevera y los costos publicados son de otros países [2,8,12].',
    'Ante lo que no sabes, lo reconoces, lo buscas y lo envías por escrito [7].',
  ],
  referencias: [ALVARADO, SRIPAWADKUL, KOZMA, CORGIOLU, TANANUVAT, YEOH, RES1896_MAG, ALVAREZ, VILALTELLA, SAN_ROMAN, GREENFIELD_2024, AKBARIAN, SHIELDS],
  keywords: ['preguntas frecuentes interferón en colirio', 'cuánto tarda el interferón en colirio', 'interferón alfa-2b frente a cirugía', 'interferón en carcinoma invasor de conjuntiva', 'efectos adversos del interferón tópico', 'conservación del colirio de interferón', 'visitador médico oftalmología', 'neoplasia escamosa de la superficie ocular'],
};
