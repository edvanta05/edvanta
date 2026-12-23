/**
 * Clase 19. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2 y Wong 2020 (Hong Kong).
 * Leído en lo que se cita: Resolución 1160 de 2016, Anexo 1, numerales 16.18 y 16.23. En su
 * texto no aparece el nombre HACCP. Solo resumen: van der Galiën 2023 y Ziegler 2017.
 * No se abrió el Anexo 7 del Informe 37 de la OMS, al que remite ICH Q9: se dice y no se cita.
 *
 * CÁLCULOS (comprobados con script):
 *   Hong Kong: 103 muestras con bacterias de 104 compradas en la calle (99 con Burkholderia); 0 de 77 del hospital.
 *   Sanitización: 80 °C desde las 5:00; baja a 78 a las 5:22 y vuelve a 80 a las 5:24.
 *     Tramo válido: 5:24 + 30 min = 5:54. Sumar los pedazos daría 5:32, y no vale.
 *   Espera: de 6:10 a 2:40 del día siguiente = 20 h 30 min. Pasa la alerta (20), no el límite (24).
 *   Práctica: de 7:15 a 6:45 del día siguiente = 23 h 30 min; 82 °C de 4:40 a 5:05 = 25 min.
 *
 * La planta de Chinchiná, sus personas y sus límites son inventados.
 */
import { Q9, WONG, TRS981, GALIEN, R1160, ZIEGLER } from './fuentes.mjs';

export default {
  titulo: 'HACCP/APPCC aplicado a la industria farmacéutica',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy trabajas con una herramienta que no se queda en la reunión. Baja a la planta, se pone al lado de la máquina y dice: hasta aquí sí, de aquí en adelante no. Vamos a usarla con un líquido que debía matar bacterias y las llevaba adentro.' },
  objetivo: 'El objetivo de esta clase es que armes un plan HACCP con sus siete pasos y sepas qué hacer, minuto a minuto, cuando un límite no se cumple.',
  gancho: {
    titulo: 'El desinfectante que crecía',
    texto: 'Martes, nueve y diez de la mañana, en una planta de Chinchiná. Nicanor, el microbiólogo, tiene dos platos con agar sobre la mesa. El primero es del tanque donde prepararon un antiséptico con agua. Está limpio. El segundo es del mismo líquido, ya empacado en sobres. Tiene cuatro puntos redondos y brillantes. Colonias. Amparo, jefa de producción, mira uno y otro. «No puede ser. Es un antiséptico. Está hecho para matar eso». Nicanor señala el pasillo. «Entre este plato y este otro hay una sola cosa: la empacadora».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/investigacion.webp', ancho: 960, alto: 768,
      alt: 'Una profesional con bata consulta una tableta en una biblioteca.',
      pie: 'Un plan HACCP comienza por saber qué bacterias, qué químicos y qué objetos pueden entrar en el producto.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/maquina-empacadora-de-clorhexidina.webp', ancho: 600, alto: 443,
      alt: 'Dos fotos de una máquina empacadora de sobres. Unas etiquetas señalan la tolva de mezcla, el tubo, los empaques sin usar y la bandeja.',
      pie: 'La empacadora real del caso de Hong Kong. En la tolva, marcada con el uno romano, se mezclaba el antiséptico con agua. Después bajaba por el tubo a los sobres. Sigue el recorrido del líquido con los ojos: así se buscan los peligros.',
      credito: { fuente: 'Wong SCY, Wong SC, Chen JHK, et al. Emerg Infect Dis. 2020;26(9):1987–97, figura 2', url: 'https://doi.org/10.3201/eid2609.191746', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/colonias-de-burkholderia-en-agar.webp', ancho: 697, alto: 465,
      alt: 'Varias fotos de colonias de bacterias sobre agar, con distintos colores y bordes.',
      pie: 'Bacterias del género Burkholderia en agar. Son parientes de las del caso, no las mismas. Mira cuántos aspectos distintos toman. Un cultivo tarda días en mostrar esto. Por eso no sirve para vigilar un paso que ocurre hoy.',
      credito: { fuente: 'Price EP, Sarovich DS, Webb JR, et al. PLoS One. 2013;8(8):e71647, figura 1', url: 'https://doi.org/10.1371/journal.pone.0071647', licencia: 'CC BY 4.0', cambios: 'Recorte: se dejaron las tres primeras filas de la figura.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Un antiséptico puede contaminarse con bacterias?',
      respuesta: 'Sí. Hay bacterias que aguantan algunos antisépticos, sobre todo cuando están muy diluidos en agua. En esta clase vas a ver un caso real.',
    },
    {
      pregunta: 'Si analizas el producto terminado y sale bien, ¿ya no necesitas vigilar el proceso?',
      respuesta: 'Sí lo necesitas. Analizas unos pocos sobres de miles. Y cuando llega el resultado, el lote ya está hecho.',
    },
  ],
  objetivos: [
    'Nombrar los siete pasos de HACCP en orden.',
    'Decidir si un paso es un punto crítico de control.',
    'Poner un límite que se pueda medir mientras el proceso ocurre.',
    'Actuar cuando el límite no se cumple y dejar el registro.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'HACCP', definicion: 'Análisis de peligros y puntos críticos de control. Es un método para prevenir: busca los peligros y pone límites en los pasos donde se pueden controlar [1]. En español también se escribe APPCC.' },
    { icono: 'Flag', termino: 'Punto crítico de control', definicion: 'Un paso donde se puede aplicar un control que es esencial para evitar un peligro o bajarlo a un nivel aceptable. Se abrevia PCC.' },
    { icono: 'Ruler', termino: 'Límite crítico', definicion: 'El valor que separa lo aceptable de lo que no lo es. Se tiene que poder medir.' },
    { icono: 'Gauge', termino: 'Límite de alerta', definicion: 'Un valor más exigente, puesto por la empresa. Avisa antes de llegar al límite crítico.' },
    { icono: 'Layers', termino: 'Programa previo', definicion: 'La base que ya debe existir: limpieza, agua, capacitación, mantenimiento. El HACCP se apoya en ella.' },
  ],
  mapa: {
    centro: 'HACCP en una planta',
    ramas: [
      { titulo: 'La base', icono: 'Layers', nodos: ['BPM', 'Limpieza', 'Agua'] },
      { titulo: 'Buscar', icono: 'Search', nodos: ['Peligros', 'Puntos críticos'] },
      { titulo: 'Poner límites', icono: 'Ruler', nodos: ['Límite crítico', 'Límite de alerta'] },
      { titulo: 'Vigilar', icono: 'Timer', nodos: ['Qué, cuándo y quién', 'Acción inmediata'] },
      { titulo: 'Demostrar', icono: 'FileText', nodos: ['Verificación', 'Registros'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que pasó en Hong Kong',
      parrafos: [
        'Nicanor recordaba un artículo. Entre dos mil dieciocho y dos mil diecinueve, en Hong Kong, una bacteria llamada Burkholderia apareció en **cincuenta y tres personas** en diálisis. Casi todas tenían un catéter en el abdomen. En casa se limpiaban la piel con clorhexidina en agua, comprada en tiendas [2].',
        'Los investigadores compraron el producto en tiendas de la ciudad. De ciento cuatro muestras, en **ciento tres crecieron bacterias**. Las del hospital, setenta y siete, estaban limpias. Eran de otras marcas [2].',
        'Entonces fueron a una de las fábricas y siguieron el recorrido del líquido. El antiséptico concentrado estaba limpio. El agua destilada, también. El aire y el vaso de medir, también. Pero tomaron dieciséis sobres recién salidos de la empacadora y los dieciséis tenían la bacteria [2].',
        'La mezcla con agua se hacía dentro de la misma máquina que llenaba los sobres. Todos los ingredientes entraban limpios y **el producto salía contaminado**. Mirar las materias primas no bastaba. Había que mirar el paso.',
        'Los sobres se retiraron del mercado. Los médicos no atribuyeron a esa bacteria ninguna de las muertes del grupo [2]. Nicanor cerró el artículo. Tenía en la mesa sus propios dos platos, y contaban casi la misma historia.',
      ],
    },
    {
      titulo: 'Siete pasos que caben en una mano y dos dedos',
      parrafos: [
        'El HACCP viene de los alimentos y después pasó a otras industrias [3]. La guía ICH Q9 lo recoge entre sus herramientas y lo resume en **siete pasos** [1]. Uno: buscar los peligros de cada etapa y cómo prevenirlos. Dos: decidir cuáles etapas son puntos críticos. Tres: ponerles límites.',
        'Cuatro: vigilar esos límites. Cinco: decidir qué se hace cuando no se cumplen. Seis: comprobar que todo el sistema funciona. Siete: guardar los registros.',
        'La OMS señala lo que lo hace distinto. El HACCP pone el peso en **prevenir**, más que en detectar al final [3]. El AMEF te deja una lista de fallas con números. El HACCP te deja una instrucción para el turno de la noche.',
        'Sirve para peligros de tres clases: físicos, químicos y biológicos [1]. Hay ejemplos recientes en medicamentos. Una fábrica de productos estériles de los Países Bajos lo usó para armar su plan contra la contaminación. Marca cada fuente con un color de semáforo, según el riesgo que le queda [4].',
        'En Colombia, la Resolución 1160 no nombra el HACCP. Usarlo es decisión de la empresa. Pero sí obliga a cosas que el plan necesita. Por ejemplo, el tiempo que un equipo limpio puede esperar antes de usarse tiene que estar definido **con datos** [5]. Y los instrumentos de medida deben estar calibrados [5].',
      ],
    },
    {
      titulo: 'No todo es un punto crítico',
      parrafos: [
        'El equipo dibujó el recorrido: agua, mezcla en el tanque, tubería, tolva de la empacadora, sobre, caja. En cada paso Amparo escribió qué podía entrar o crecer. Salieron once peligros. El primer impulso fue marcar los once como puntos críticos.',
        'Nicanor levantó la mano. «Si todo es crítico, nadie va a vigilar nada de verdad». Tenía razón. Hicieron dos preguntas por cada paso. ¿Aquí se puede **evitar o bajar** el peligro? Y si aquí falla, ¿hay **un paso después** que lo corrija? La guía dice que conviene conocer bien el proceso para usar este método [1]. Esas dos preguntas muestran enseguida si lo conoces.',
        'Lavarse las manos es importante. Pero ya hace parte de la base, igual que el uniforme y la limpieza del piso. Eso lo sostienen las buenas prácticas. Una caja golpeada tampoco es un punto crítico, porque se separa al final sin daño para nadie.',
        'Quedaron dos. El primero, la **limpieza con agua caliente de la empacadora**. Ahí mueren las bacterias que se quedaron en la tubería. Después no hay ningún paso que las elimine. El segundo, el **tiempo de espera** del líquido, desde que se mezcla hasta que se sella el último sobre. Entre más espera, más pueden crecer.',
        'El resultado del laboratorio no quedó como punto crítico. Llega varios días después. Sirve para comprobar que el plan funciona, y ese es otro paso.',
      ],
    },
    {
      titulo: 'Un límite que se pueda mirar en un reloj',
      parrafos: [
        '«Limpiar bien» no es un límite. «Sin bacterias» tampoco, porque nadie las ve en el momento. Un límite crítico sirve si la persona que está en la máquina puede decir **sí o no** en ese instante.',
        'Para el agua caliente pusieron ochenta grados o más, durante treinta minutos **seguidos**. Se mide en el punto más frío del recorrido, que es la salida. Si la temperatura baja, el reloj vuelve a cero.',
        'Para la espera pusieron veinticuatro horas como límite crítico. Y una alerta a las veinte. La alerta no obliga a botar nada. Obliga a llamar.',
        'Esos valores no salieron de una guía. Los probó esa planta, con su líquido y su máquina, contaminando a propósito en un ensayo y midiendo. Otra planta tendrá otros. **No copies el número. Copia la manera de encontrarlo**.',
        'Después escribieron la vigilancia. Qué se mide, con qué instrumento, cada cuánto y quién. Y la acción, decidida antes de que pase algo. A las tres de la mañana nadie debería inventar qué hacer con un tanque lleno.',
        'También se puede usar este método para decidir dónde tomar muestras. En Hungría, una planta piloto lo usó para revisar sus puntos de vigilancia de microbios en el ambiente [6].',
      ],
    },
    {
      titulo: 'La primera madrugada del plan',
      parrafos: [
        'El miércoles siguiente estrenaron el plan. A las cinco en punto la salida llegó a ochenta grados. Amparo miraba la gráfica con un café en la mano. A las cinco y veintidós la línea bajó a setenta y ocho. Una válvula. A las cinco y veinticuatro volvió a ochenta.',
        'El operario hizo la suma. «Llevábamos veintidós minutos. Con ocho más completamos treinta. A las cinco y treinta y dos arrancamos». Era una suma correcta y una conclusión equivocada. Los treinta minutos tenían que ser seguidos. El reloj comenzaba otra vez a las cinco y veinticuatro. La limpieza terminó a las **cinco y cincuenta y cuatro**.',
        'Mezclaron a las seis y diez. El empaque iba lento, por un rollo que se atascaba. A las dos y diez de la madrugada se cumplieron veinte horas. Sonó la alerta y llamaron a Nicanor. No había que botar el lote. Había que decidir si alcanzaban.',
        'Alcanzaron. El último sobre se selló a las dos y cuarenta. **Veinte horas y media**. Pasó la alerta y no llegó al límite. En el registro quedó la hora, el nombre de quien llamó y la causa: el rollo.',
        'Nueve días después, Nicanor puso otra vez dos platos sobre la mesa. El del tanque y el del sobre. Los dos limpios. Amparo los miró un buen rato. «¿Y si mañana la válvula vuelve a fallar?». Nicanor le mostró la hoja. «Entonces volvemos a cero. Y lo vamos a saber a las cinco y veintidós, no en nueve días».',
        'La OMS insiste en que la acción importa tanto como el puntaje [3]. Aquí la acción fue pequeña y tenía fecha. La válvula se cambió el viernes.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Los siete pasos, con el ejemplo de los sobres',
      alt: 'Los siete pasos de HACCP en orden: peligros, puntos críticos, límites, vigilancia, acción, verificación y registros.',
      hitos: [
        { cuando: 'Paso 1', titulo: 'Buscar los peligros', texto: 'Bacterias que se quedan en la tubería y crecen en el líquido.' },
        { cuando: 'Paso 2', titulo: 'Decidir los puntos críticos', texto: 'La limpieza con agua caliente y el tiempo de espera.' },
        { cuando: 'Paso 3', titulo: 'Poner el límite', texto: '80 °C o más por 30 minutos seguidos. Máximo 24 horas de espera.' },
        { cuando: 'Paso 4', titulo: 'Vigilar', texto: 'Sensor en la salida y hora escrita al mezclar y al sellar.' },
        { cuando: 'Paso 5', titulo: 'Actuar', texto: 'Si la temperatura baja, el reloj vuelve a cero.' },
        { cuando: 'Paso 6', titulo: 'Verificar', texto: 'Cultivos, calibración del sensor y revisión de las hojas.' },
        { cuando: 'Paso 7', titulo: 'Guardar los registros', texto: 'La gráfica, las horas, los nombres y lo que se decidió.' },
      ],
      nota: 'Los límites son del ejemplo. Cada planta demuestra los suyos.',
      fuente: 'elaboración propia a partir de ICH Q9, Anexo I [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dos preguntas para cada paso',
      alt: 'Tabla de ejemplo con cinco pasos del proceso. Dos son puntos críticos: la limpieza con agua caliente y el tiempo de espera.',
      columnas: ['Paso', '¿Aquí se controla?', '¿Se corrige después?', 'Decisión'],
      filas: [
        ['Lavado de manos', 'En parte', 'Es de la base', 'Buenas prácticas'],
        ['Agua para la mezcla', 'Sí', 'Ya se vigila aparte', 'Programa del agua'],
        ['Limpieza con agua caliente', 'Sí', '**No**', '**Punto crítico 1**'],
        ['Espera del líquido', 'Sí', '**No**', '**Punto crítico 2**'],
        ['Caja golpeada', 'Sí', 'Se separa al final', 'Revisión normal'],
      ],
      nota: 'Es la decisión de este ejemplo. En otro producto, el agua podría ser un punto crítico.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'El plan, listo para pegar junto a la máquina',
      alt: 'Plan HACCP de ejemplo con dos puntos críticos: su límite, cómo se vigila, qué se hace si falla y cómo se verifica.',
      columnas: ['Qué dice el plan', 'Punto 1: agua caliente', 'Punto 2: espera'],
      filas: [
        ['Límite crítico', '80 °C o más, 30 minutos seguidos', 'Máximo 24 horas'],
        ['Alerta', 'No tiene. Si baja, se reinicia', '20 horas'],
        ['Cómo se vigila', 'Sensor en la salida, todo el tiempo', 'Hora de mezcla y hora del último sobre'],
        ['Quién', 'Operario de la empacadora', 'Líder del turno'],
        ['Si no se cumple', 'El reloj vuelve a cero. No se arranca', 'Se detiene, se separa y calidad decide'],
        ['Verificación', 'Calibrar el sensor y cultivar muestras', 'Comparar las horas con la hoja del lote'],
      ],
      nota: 'Todos los valores son de ejemplo.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'La madrugada, hora por hora',
      alt: 'Línea de tiempo de ejemplo: 5:00 llega a 80 grados, 5:22 baja a 78, 5:24 vuelve a 80, 5:54 termina la limpieza, 6:10 se mezcla, 2:10 alerta de 20 horas y 2:40 último sobre.',
      hitos: [
        { cuando: '5:00', titulo: 'Empieza el reloj', texto: 'La salida llega a 80 °C.', tono: 'normal' },
        { cuando: '5:22', titulo: 'La temperatura cae', texto: 'Baja a 78 °C. Los 22 minutos ya no cuentan.', tono: 'alto' },
        { cuando: '5:24', titulo: 'Otra vez desde cero', texto: 'Vuelve a 80 °C.', tono: 'alerta' },
        { cuando: '5:54', titulo: 'Máquina lista', texto: 'Treinta minutos seguidos.', tono: 'bien' },
        { cuando: '6:10', titulo: 'Se mezcla el líquido', texto: 'Empieza la espera.', tono: 'normal' },
        { cuando: '2:10 del día siguiente', titulo: 'Alerta', texto: 'Van 20 horas. Se llama a calidad.', tono: 'alerta' },
        { cuando: '2:40', titulo: 'Último sobre', texto: 'Total: 20 horas y 30 minutos.', tono: 'bien' },
      ],
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'dato', dato: '16 de 16',
      titulo: 'Sobres con bacterias al salir de la máquina',
      texto: 'En la fábrica de Hong Kong, el concentrado, el agua, el aire y el vaso de medir estaban limpios. Los 16 sobres recién empacados, no [2]. El peligro estaba en el paso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Ya decidiste cuáles son tus puntos críticos. ¿Qué sigue?',
      opciones: [
        { texto: 'Ponerles un límite crítico.', correcta: true, retro: 'Es el tercer paso. Sin límite no hay qué vigilar.' },
        { texto: 'Guardar los registros.', correcta: false, retro: 'Ese es el séptimo. Todavía no hay mediciones que guardar.' },
        { texto: 'Verificar que el plan funciona.', correcta: false, retro: 'Es el sexto. Primero hacen falta límites, vigilancia y acciones.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una crema pasa por una malla que atrapa pedacitos de metal. Después se envasa y no hay otro control de metales. ¿Qué es la malla?',
      opciones: [
        { texto: 'Un programa previo, igual que la limpieza del área.', correcta: false, retro: 'La limpieza sostiene todo el proceso. La malla controla un peligro concreto en un paso concreto.' },
        { texto: 'Nada especial, porque el metal casi nunca aparece.', correcta: false, retro: 'Que pase poco no lo vuelve aceptable. Si la malla se rompe, nadie lo nota después.' },
        { texto: 'Un buen candidato a punto crítico de control.', correcta: true, retro: 'Ahí se controla el peligro y no hay un paso posterior que lo corrija. El límite podría ser «malla entera, revisada antes y después».' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estos sirve como límite crítico para la limpieza con agua caliente?',
      opciones: [
        { texto: 'Cultivo negativo del último enjuague.', correcta: false, retro: 'El resultado llega días después. Sirve para verificar, no para decidir si se arranca hoy.' },
        { texto: 'Ochenta grados por treinta minutos seguidos.', correcta: true, retro: 'Se mide en el momento y se puede responder sí o no. El valor lo demuestra cada planta.' },
        { texto: 'Agua bien caliente y equipo limpio a la vista.', correcta: false, retro: '«Bien caliente» cambia con cada persona. Y las bacterias no se ven.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'La base tiene que estar firme', texto: 'Limpieza, agua, personal y equipos sostienen el plan. En el curso de BPM los ves uno por uno.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Ponte a prueba', texto: 'Límites, registros, desviaciones y riesgos se cruzan en el examen de calidad. Mira cómo vas.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un plan HACCP para los sobres de antiséptico',
    enunciado: 'El producto es un antiséptico con agua, en sobres. No es estéril. El tanque sale limpio y los sobres salen con bacterias. El equipo tiene una semana para armar el plan. Los valores son inventados.',
    pasos: [
      { titulo: 'Peligros', accion: 'Siguen el líquido paso a paso. Encuentran once peligros. El más serio: bacterias que viven en la tubería de la empacadora.', porque: 'El diagrama se camina en la planta. En el papel esa tubería no aparecía.' },
      { titulo: 'Puntos críticos', accion: 'Hacen las dos preguntas a los once. Quedan dos: agua caliente y espera.', porque: 'Los otros nueve se controlan con las buenas prácticas o se corrigen después.' },
      { titulo: 'Límites', accion: '80 °C o más por 30 minutos seguidos. Espera máxima de 24 horas, con alerta a las 20.', porque: 'Son valores que se leen en un sensor y en un reloj, mientras el proceso ocurre.' },
      { titulo: 'Vigilancia', accion: 'El sensor graba la salida todo el tiempo. El líder escribe la hora de mezcla y la del último sobre.', porque: 'Se mide en la salida porque es el punto más frío. Si ahí hay 80, en el resto también.' },
      { titulo: 'Acción', accion: 'Si baja de 80, el reloj vuelve a cero. Si pasan 24 horas, se detiene, se separa el producto y calidad decide.', porque: 'La decisión se escribe con calma, no a las tres de la mañana.' },
      { titulo: 'Verificación', accion: 'Cultivos de sobres, calibración del sensor y una revisión mensual de las hojas.', porque: 'Se comprueba que el plan mata bacterias y que la gente lo sigue. Son dos cosas distintas.' },
      { titulo: 'Registro', accion: 'Limpieza: de 5:24 a 5:54, 30 minutos. Espera: de 6:10 a 2:40, 20 horas y 30 minutos. Alerta atendida.', porque: 'Con esas horas, cualquiera puede repetir la cuenta.' },
    ],
    conclusion: 'El tanque nunca fue el problema. El plan puso dos límites donde antes había una costumbre, y ahora una falla se conoce en minutos.',
  },
  practica: {
    titulo: 'Un jarabe sin conservante', objetivo: 4,
    enunciado: 'Una planta hace un jarabe sin conservante. Usa los mismos límites del ejemplo: 80 °C o más por 30 minutos seguidos, y máximo 24 horas de espera con alerta a las 20. Hoy la hoja dice: 82 °C de 4:40 a 5:05, 79 °C a las 5:06, 81 °C de 5:08 a 5:40. Mezcla a las 7:15. Último frasco a las 6:45 del día siguiente.',
    preguntas: [
      '¿Cuánto duró el primer tramo? ¿Sirve?',
      '¿Cuánto duró el segundo? ¿Se cumplió el límite?',
      'Calcula el tiempo de espera. ¿Pasó la alerta? ¿Pasó el límite?',
      'En la hoja no aparece ninguna llamada a calidad. ¿Qué haces?',
    ],
    pistas: [
      'Los minutos de dos tramos separados no se suman.',
      'Cuenta primero hasta las 7:15 del día siguiente, que son 24 horas.',
      'Un límite cumplido y una regla incumplida pueden aparecer en la misma hoja.',
    ],
    solucion: [
      'De 4:40 a 5:05 van **25 minutos**. No alcanza, y la bajada a 79 °C pone el reloj en cero.',
      'De 5:08 a 5:40 van **32 minutos** seguidos, a 81 °C. El límite se cumplió.',
      'Hasta las 7:15 serían 24 horas. Terminó 30 minutos antes: **23 horas y 30 minutos**. Pasó la alerta y no pasó el límite.',
      'El producto está dentro del límite crítico, pero no se siguió el plan. Se registra como desviación y se averigua por qué nadie llamó. No se escribe la llamada después, como si hubiera ocurrido.',
      'Faltaron 30 minutos para perder el lote. Sin esa llamada, nadie supo lo cerca que estuvo.',
    ],
  },
  caso: {
    titulo: 'Veinticinco horas y un camión en la puerta', objetivo: 4,
    contexto: 'Un lote del antiséptico terminó de empacarse a las 25 horas. El límite crítico es 24. El camión ya llegó y el cliente espera. El líder del turno dice: «Es una hora. Los cultivos siempre salen bien. Lo mandamos y anotamos 24».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo despachas y anotas 25 horas, para que al menos el registro sea verdadero.', correcta: false, retro: 'El registro sería honesto, pero el producto salió sin que nadie evaluara el riesgo.' },
      { texto: 'Separas el lote, anotas 25 horas y calidad lo evalúa antes de decidir.', correcta: true, retro: 'Es la acción que ya estaba escrita. Un límite crítico no se negocia con el camión en la puerta.' },
      { texto: 'Cambias el límite a 26 horas en el plan, porque los cultivos salen bien.', correcta: false, retro: 'Un límite se puede cambiar con un estudio, antes de fabricar. No para salvar el lote de hoy.' },
      { texto: 'Lo botas de una vez, porque pasó el límite y ya no hay nada que mirar.', correcta: false, retro: 'Puede ser el final. Pero primero se separa y se evalúa, y también se averigua por qué tardó.' },
    ],
  },
  errores: [
    { error: 'Marcar todos los pasos como puntos críticos.', correccion: 'Pregunta si ahí se controla el peligro y si algo lo corrige después. Casi siempre quedan pocos.' },
    { error: 'Usar el análisis del producto terminado como límite crítico.', correccion: 'Llega tarde. Úsalo para verificar. El límite se mide mientras el proceso ocurre.' },
    { error: 'Sumar minutos de tramos separados.', correccion: 'Si el límite dice «seguidos», una bajada pone el reloj en cero.' },
    { error: 'Copiar los límites de otra empresa.', correccion: 'Cada producto y cada máquina son distintos. Demuestra tus valores con un ensayo.' },
    { error: 'Hacer un HACCP sobre una planta desordenada.', correccion: 'Primero la base: limpieza, agua, equipos calibrados y gente capacitada. El plan no la reemplaza.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Di los siete pasos de HACCP.', respuesta: 'Buscar peligros, decidir puntos críticos, poner límites, vigilar, actuar, verificar y registrar.' },
    { objetivo: 2, pregunta: '¿Qué dos preguntas ayudan a decidir un punto crítico?', respuesta: '¿Aquí se puede evitar o bajar el peligro? ¿Hay un paso después que lo corrija?' },
    { objetivo: 3, pregunta: '¿Para qué sirve una alerta antes del límite crítico?', respuesta: 'Para actuar cuando todavía hay tiempo. Avisa y no obliga a rechazar el producto.' },
    { objetivo: 4, pregunta: 'La temperatura baja en el minuto 28 de 30. ¿Cuántos minutos faltan?', respuesta: 'Treinta. El reloj vuelve a cero cuando recupera la temperatura.' },
    { objetivo: 1, pregunta: '¿En qué se diferencia vigilar de verificar?', respuesta: 'Vigilar es medir el límite mientras se trabaja. Verificar es comprobar después que el plan completo funciona.' },
  ],
  resumen: [
    'El **HACCP** previene: pone límites en los pasos donde se puede controlar un peligro.',
    'Son **siete pasos**: peligros, puntos críticos, límites, vigilancia, acción, verificación y registros [1].',
    'Un **punto crítico** es donde el control es esencial y nada lo corrige después. Suelen ser pocos.',
    'El **límite crítico** se mide en el momento y se demuestra con datos propios.',
    'En Hong Kong los ingredientes estaban limpios y los sobres no [2]. **Hay que mirar el paso**.',
  ],
  referencias: [
    Q9('Anexo I, I.5'),
    WONG,
    TRS981('Sección 6, tabla 3'),
    GALIEN,
    R1160('Anexo 1, numerales 16.18 y 16.23'),
    ZIEGLER,
  ],
  keywords: [
    'HACCP farmacéutico', 'APPCC industria farmacéutica', 'siete pasos HACCP', 'punto crítico de control', 'límite crítico',
    'HACCP ejemplo resuelto', 'contaminación de antisépticos', 'Burkholderia clorhexidina', 'tiempo de espera del granel',
  ],
};
