/**
 * Caso ficticio, construido para estudiar. No es una persona real.
 *
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 * Texto completo: consenso ADA-KDIGO 2022, criterios de Beers 2023, CKD-EPI
 * 2021 (Inker), ruta 4S, revisión de las 5M geriátricas (reproduce la tabla de
 * metas de la ADA 2026) y cohorte de desintensificación (Christiaens).
 * Solo resumen: Rydberg, Jönsson, Harrower, Krepinsky, Gangji, Lee (ARIC),
 * De Buck (Cochrane), Graefe-Mody, McGill, CARMELINA, DAPA-CKD y FLOW.
 * No se pudieron abrir: la sección 13 de la ADA 2026, la guía KDIGO completa
 * ni las fichas técnicas. Por eso no se citan.
 *
 * Cálculos con node, CKD-EPI 2021: 142 × (Cr/κ)^-1,2 × 0,9938^edad (× 1,012 en
 * mujeres), con κ 0,7 en mujeres y 0,9 en hombres.
 *   Mujer, 78 años: Cr 1,6 → 32,81; 1,8 → 28,48; 2,0 → 25,10.
 *   Hombre, 81 años: Cr 1,9 → 35,00; 2,0 → 32,91.
 */
export default {
  titulo: 'Caso: adulto mayor con ERC en tratamiento con metformina y glibenclamida',
  estiloCitas: 'vancouver',
  duracion: 25,
  gancho: {
    titulo: 'Una caída a las once y media',
    texto: 'Liliana llega a la farmacia con una bolsa de medicamentos y un cuaderno. Hace tres días encontró a su mamá, doña Carmenza, sentada en el piso de la cocina: sudaba, estaba confundida y no había almorzado. Le dio jugo y en unos minutos volvió a ser ella. Nadie le midió el azúcar. «Los exámenes de la diabetes salieron buenísimos», dice, y te muestra una HbA1c de 6,4 %. En esta clase vas a trabajar ese caso completo. Es un caso de estudio construido: doña Carmenza no es una persona real.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'En la sala de una casa, una mujer anota en un cuaderno mientras un hombre mayor se toma la presión con un tensiómetro de brazo.',
      pie: 'Un cuaderno casero con glucosa, presión, comidas y caídas puede mostrar lo que un examen de laboratorio no ve.',
    },
    {
      tipo: 'lamina', despuesDe: 3, src: '/img/clases/caso-erc-glibenclamida.svg', ancho: 600, alto: 640,
      alt: 'Con un riñón sano, los metabolitos activos de la glibenclamida salen por la orina; con enfermedad renal salen menos y siguen circulando en la sangre.',
      pie: 'El hígado transforma la glibenclamida en metabolitos que también bajan la glucosa [2]. Con función renal reducida sale una parte menor por la orina [5]. Los puntos son ilustrativos, no cantidades medidas.',
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué sospechas primero al oír «sudaba, estaba confundida y no había almorzado»?',
      respuesta: 'Una hipoglucemia. Como nadie midió la glucosa, es una sospecha y no un hecho. Alcanza para actuar hoy mismo, y también para no descartar otras causas de la caída.',
    },
    {
      pregunta: '¿Una HbA1c de 6,4 % te tranquiliza en una mujer de 78 años que toma glibenclamida?',
      respuesta: 'No debería. La HbA1c es un promedio: puede verse excelente en alguien que pasa de 58 a 204 mg/dL el mismo día. En esta clase verás por qué aquí es una señal de alerta.',
    },
  ],
  objetivos: [
    'Calcular la TFG con la ecuación CKD-EPI 2021 y leerla junto con la albuminuria.',
    'Explicar por qué la glibenclamida es mala opción con TFG baja y edad avanzada.',
    'Ordenar por urgencia los problemas de la medicación y proponer cambios al médico tratante.',
    'Sustentar una meta de HbA1c y las alternativas de tratamiento con función renal baja.',
    'Planear el seguimiento a 1-2 semanas y a 3 meses, y la educación de la familia.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Enfermedad renal crónica (ERC)', definicion: 'TFG menor de 60 ml/min/1,73 m², o albuminuria de 30 mg/g o más, que persiste al menos tres meses [1].' },
    { icono: 'Droplets', termino: 'Albuminuria (RAC)', definicion: 'Relación entre albúmina y creatinina en una muestra de orina. Se informa en mg/g y muestra daño del riñón aunque la TFG todavía sea normal.' },
    { icono: 'Pill', termino: 'Metabolito activo', definicion: 'Sustancia que el cuerpo fabrica a partir de un medicamento y que conserva efecto. La glibenclamida tiene dos que bajan la glucosa [2].' },
    { icono: 'Scale', termino: 'Desintensificar', definicion: 'Reducir, cambiar o retirar un tratamiento cuyo riesgo ya supera su beneficio. Es una decisión clínica con seguimiento, no un abandono.' },
  ],
  mapa: {
    centro: 'El caso de doña Carmenza',
    ramas: [
      { titulo: 'Qué pasó', icono: 'AlertTriangle', nodos: ['Caída con sudor y confusión', 'Glucosas de 58 y 64', 'Almuerzos escasos'] },
      { titulo: 'Qué dice el riñón', icono: 'Filter', nodos: ['TFG 28', 'Albuminuria 340 mg/g', 'Hace 4 meses: TFG 33'] },
      { titulo: 'Qué sobra', icono: 'Pill', nodos: ['Glibenclamida', 'Metformina', 'Ibuprofeno'] },
      { titulo: 'Qué falta', icono: 'Target', nodos: ['Meta individual', 'Protección renal', 'Seguimiento con fecha'] },
    ],
  },
  secciones: [
    {
      titulo: 'La bolsa y el cuaderno',
      parrafos: [
        'Doña Carmenza tiene 78 años, pesa 52 kg y vive con su hija. Le diagnosticaron diabetes tipo 2 hace 19 años y también tiene hipertensión y artrosis de rodilla. Su peso es estable. Desayuna bien, pero al almuerzo a veces solo toma una sopa.',
        'Pides ver todo lo que toma, también lo que compró sin fórmula. Así aparece el ibuprofeno, que nadie había mencionado. Después lees el cuaderno por franjas del día y no por promedio. Dos de las tres medidas antes del almuerzo están bajas: 58 y 64 mg/dL. Las noches están altas: entre 186 y 204 mg/dL dos horas después de la cena.',
        'Una caída no siempre es un tropiezo. En las personas mayores, caerse o confundirse más de lo habitual puede ser la única señal de una hipoglucemia que nadie reconoció [3]. Pregunta tres cosas: **a qué hora fue, qué había comido y qué medicamento tomó antes**. Aquí las tres respuestas apuntan al mismo lado.',
      ],
    },
    {
      titulo: 'Una creatinina de 1,8 que significa 28',
      parrafos: [
        'En el papel, 1,8 mg/dL parece «un poquito alta». Con la ecuación CKD-EPI 2021, que usa creatinina, edad y sexo [4], equivale a una **TFG de 28 ml/min/1,73 m²**. Hace cuatro meses, con 1,6 mg/dL, era de 33. El laboratorio repitió la creatinina a las dos semanas y dio lo mismo: no parece un cambio de un solo día.',
        'La TFG cuenta cuánto filtra el riñón; la albuminuria, cuánto daño hay. Doña Carmenza tuvo 310 mg/g hace cuatro meses y ahora tiene 340. Ambos datos cumplen la definición de ERC [1]. Juntos cambian la conversación: hay medicamentos que ya no convienen y otro que protege el riñón y no está en la bolsa.',
        'Queda una pregunta abierta. El ibuprofeno puede estar bajando parte de esa TFG. Por eso el número de hoy sirve para decidir **hoy**, y se repite después de retirarlo.',
      ],
    },
    {
      titulo: 'Por qué la glibenclamida sale primero',
      parrafos: [
        'La glibenclamida obliga al páncreas a liberar insulina, aunque la persona no haya comido. Además, sus dos metabolitos principales también bajan la glucosa [2]. En un estudio pequeño, las personas con función renal reducida eliminaron por la orina el 7,2 % en 24 horas, frente al 26,4 % de quienes la tenían normal, y sus metabolitos llegaron a picos más altos [5].',
        'Ese estudio usó una sola dosis y no observó acumulación clara. La preocupación viene del uso diario: una revisión farmacológica considera que, con insuficiencia renal, la glibenclamida puede acumularse y causar hipoglucemias importantes, más que la gliclazida o la glipizida [6].',
        'La clínica apunta en la misma dirección. Comparada con otras sulfonilureas, la glibenclamida tuvo un **83 % más de riesgo** de hipoglucemia en un metanálisis [7]. En siete personas con enfermedad renal terminal y una hipoglucemia prolongada, todas la tomaban, y necesitaron tratamiento intravenoso entre 28 y 256 horas [8]. Haber comido menos en los días previos fue el factor más llamativo. Recuerda los almuerzos de doña Carmenza.',
        'La edad suma. Los criterios de Beers 2023 recomiendan evitar las sulfonilureas en personas mayores y, si no queda otra salida, no escoger las de acción larga, como la glibenclamida [9]. Una hipoglucemia grave tampoco termina cuando sube el azúcar: en una cohorte, quienes la habían tenido presentaron **más del doble de riesgo** de caerse [10].',
      ],
    },
    {
      titulo: 'Cinco problemas en orden de urgencia',
      parrafos: [
        'Una lista larga paraliza a quien la recibe. Tu aporte es ordenarla: primero lo que puede hacer daño esta semana, después lo que está contraindicado y por último lo que falta.',
        '**Primero, la glibenclamida:** hay hipoglucemias medidas y una caída. Se habla con el médico el mismo día. **Segundo, la metformina:** se elimina por el riñón y, con TFG menor de 30, está contraindicada [1]. No hay dosis baja que la rescate. Con la TFG de 33 ya debía estar en 1.000 mg al día como máximo [1], y ella tomaba 1.700.',
        '**Tercero, el ibuprofeno:** Beers pide evitar los AINE cuando la depuración de creatinina es menor de 30 ml/min [9]. El dolor de rodilla sigue ahí, así que se propone reemplazo: acetaminofén y terapia física [11]. **Cuarto, lo que falta:** tiene albuminuria alta y ningún fármaco antidiabético que proteja el riñón. El losartán también tiene margen, porque se sube hasta la dosis máxima tolerada [1], pero no el mismo día que todo lo demás. **Quinto, la meta:** alguien celebró un 6,4 % que en ella es una señal de tratamiento excesivo.',
      ],
    },
    {
      titulo: 'La meta y el reemplazo',
      parrafos: [
        'Con varias enfermedades crónicas, doña Carmenza está en el grupo que la ADA llama de salud compleja o intermedia. Para ese grupo, la tabla de 2026 propone una **HbA1c menor de 8,0 %** [11]. Subir la meta en el papel no basta: mientras siga con glibenclamida, el riesgo sigue [3]. Hay que cambiar el medicamento.',
        'La HbA1c no muestra las bajadas y pierde exactitud con enfermedad renal o anemia [3]. Ella tiene las dos: su hemoglobina es de 11,2 g/dL. Por eso la meta se acompaña de glucometrías: ayunas entre 90 y 150 mg/dL [3] y ninguna menor de 70.',
        '¿Qué propones? Para la glucosa, **linagliptina 5 mg al día**: no necesita ajuste renal [12]. En personas con TFG menor de 30 bajó la HbA1c 0,6 puntos más que el placebo [13]. Es segura, pero no protege el riñón [14]. Para el riñón, **dapagliflozina 10 mg al día**: el consenso acepta iniciar un iSGLT2 con TFG de 20 o más, sin importar la HbA1c [1].',
        'Un agonista de GLP-1 es la otra opción fuerte. La semaglutida redujo un 24 % los eventos renales mayores en personas con diabetes tipo 2 y ERC [15]. En ella conviene esperar: come poco, pesa 52 kg y estos fármacos pueden reducir el apetito [3]. Escribe el motivo. Así, si su situación cambia, el médico puede retomarlo.',
      ],
    },
    {
      titulo: 'Retirar bien también es tratar',
      parrafos: [
        'Quitar sin vigilar tiene su propio riesgo. En una cohorte francesa de personas de 75 años o más, hubo más muertes u hospitalizaciones a los tres meses entre quienes redujeron o dejaron este tipo de fármacos: 3,96 % frente a 2,99 % [16]. No demuestra que retirar cause daño: los autores advierten que a los más enfermos se les suele retirar más. Sí recuerda que **se reemplaza y se vigila**.',
        'El plan va por pasos. Primero salen los tres medicamentos y entra la linagliptina. Entre la primera y la segunda semana se repiten creatinina y potasio. Si todo está estable, entra la dapagliflozina. Empezar de forma escalonada es un criterio práctico: si algo cambia, sabrás a qué atribuirlo.',
        'A Liliana le explicas sin tecnicismos. El efecto de la glibenclamida puede durar más que el susto: después de una bajada hay que seguir midiendo ese día y el siguiente. Si su mamá está despierta y puede tragar, le da jugo o azúcar por la boca. Tragarla funciona mejor que untarla dentro de la mejilla, aunque la evidencia es débil [18]. Si está muy dormida o no puede tragar, nada por la boca y a urgencias.',
        'Pídele también que separe las cajas retiradas. Una caja vieja en el cajón basta para reiniciar un medicamento sin querer. Y cuando empiece la dapagliflozina, dos reglas nuevas: pausarla y llamar si hay vómito, diarrea o no puede comer [1], y avisar si aparece picazón o ardor genital.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Lo que había en la bolsa',
      alt: 'De los cinco medicamentos, tres son un problema hoy: glibenclamida, metformina e ibuprofeno. El losartán y la atorvastatina continúan.',
      columnas: ['Medicamento', 'Cómo lo toma', 'Qué anotas'],
      filas: [
        ['Glibenclamida 5 mg', '1 cada 12 horas (10 mg al día)', 'A veces toma la de la mañana y no almuerza'],
        ['Metformina 850 mg', '1 cada 12 horas (1.700 mg al día)', 'La misma dosis desde hace años'],
        ['Ibuprofeno 400 mg, sin fórmula', '1 o 2 al día por la rodilla', 'El médico no lo sabía'],
        ['Losartán 50 mg', '1 al día', 'Presión de hoy: 134/76, sin mareo al ponerse de pie'],
        ['Atorvastatina 20 mg', '1 en la noche', 'Sin molestias'],
      ],
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los exámenes, antes y ahora',
      alt: 'En cuatro meses la TFG bajó de 33 a 28 y la albuminuria siguió alta, mientras la HbA1c se mantuvo cerca de 6,4 %.',
      columnas: ['Examen', 'Hace 4 meses', 'Ahora', 'Qué significa'],
      filas: [
        ['Creatinina', '1,6 mg/dL', '1,8 mg/dL, repetida', 'Parece un cambio pequeño'],
        ['TFG (CKD-EPI 2021)', '33', '28', 'Cruzó el límite de 30'],
        ['Albuminuria (RAC)', '310 mg/g', '340 mg/g', 'Daño renal persistente'],
        ['HbA1c', '6,5 %', '6,4 %', 'Muy baja para su situación'],
        ['Hemoglobina', '11,4 g/dL', '11,2 g/dL', 'La HbA1c pierde exactitud'],
        ['Potasio', '4,5 mmol/L', '4,6 mmol/L', 'Se vigila si cambia el losartán'],
      ],
      nota: 'Datos ficticios, coherentes entre sí. La TFG está en ml/min/1,73 m².',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Tres días del cuaderno, por franja',
      alt: 'Dos de las tres glucosas antes del almuerzo están por debajo de 70, aunque las de después de la cena rondan 200: el promedio esconde las bajadas.',
      eje: 'Glucosa capilar en mg/dL.',
      barras: [
        { etiqueta: 'Día 1, ayunas', valor: 78, rotulo: '78', tono: 'normal' },
        { etiqueta: 'Día 1, antes de almuerzo', valor: 58, rotulo: '58', tono: 'alto' },
        { etiqueta: 'Día 1, después de cena', valor: 186, rotulo: '186', tono: 'normal' },
        { etiqueta: 'Día 2, ayunas', valor: 96, rotulo: '96', tono: 'normal' },
        { etiqueta: 'Día 2, antes de almuerzo', valor: 64, rotulo: '64', tono: 'alto' },
        { etiqueta: 'Día 2, después de cena', valor: 204, rotulo: '204', tono: 'normal' },
        { etiqueta: 'Día 3, ayunas', valor: 118, rotulo: '118', tono: 'normal' },
        { etiqueta: 'Día 3, antes de almuerzo', valor: 122, rotulo: '122', tono: 'normal' },
        { etiqueta: 'Día 3, después de cena', valor: 198, rotulo: '198', tono: 'normal' },
      ],
      referencia: { valor: 70, texto: 'Hipoglucemia: menos de 70' },
      nota: 'El promedio de las nueve medidas es 125 mg/dL. Con ese dato solo, nadie habría sospechado.',
      fuente: 'datos ficticios, construidos para este caso.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Qué se resuelve hoy y qué puede esperar',
      alt: 'El orden es glibenclamida el mismo día, metformina e ibuprofeno en la misma llamada, protección renal en una o dos semanas y ajuste de losartán después.',
      nodos: [
        { icono: 'AlertTriangle', titulo: 'Glibenclamida', efecto: 'Hoy', texto: 'Hipoglucemias medidas y una caída. Llamada al médico el mismo día.', tono: 'alto' },
        { icono: 'Pill', titulo: 'Metformina e ibuprofeno', efecto: 'En la misma llamada', texto: 'Una está contraindicada con TFG menor de 30; el otro puede empeorar el riñón.', tono: 'alerta' },
        { icono: 'ShieldCheck', titulo: 'Protección renal', efecto: '1 a 2 semanas', texto: 'Dapagliflozina, con creatinina y potasio repetidos sin ibuprofeno.', tono: 'bien' },
        { icono: 'CalendarClock', titulo: 'Losartán', efecto: 'Después', texto: 'El médico valora subir la dosis cuando el resto esté estable.', tono: 'normal' },
      ],
      resultado: 'Retirar primero lo que hace daño; agregar después lo que protege.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Alternativas para una TFG de 28',
      alt: 'La linagliptina reemplaza a la glibenclamida sin ajuste renal, la dapagliflozina protege el riñón y la semaglutida queda como opción si mejora el apetito.',
      columnas: ['Opción', 'Qué aporta', 'Qué vigilar', 'En doña Carmenza'],
      filas: [
        ['Linagliptina', 'Baja la glucosa; por sí sola tiene bajo riesgo de hipoglucemia [16]', 'Efecto moderado; sin beneficio renal [14]', 'Sí, en lugar de la glibenclamida'],
        ['Dapagliflozina', 'Menos eventos renales: 9,2 % frente a 14,5 % con placebo [17]', 'Infección genital, cetoacidosis, volumen [1,9]', 'Sí, por el riñón; baja poco la glucosa con TFG 28'],
        ['Semaglutida', 'Menos eventos renales mayores [15]', 'Apetito y peso [3]', 'Por ahora no'],
        ['Gliclazida o glipizida', 'Menor riesgo que la glibenclamida [6]', 'Siguen causando hipoglucemia', 'No, si hay otra opción'],
      ],
      nota: 'El ensayo de dapagliflozina incluyó TFG de 25 a 75 y albuminuria de 200 a 5.000 mg/g [17]. Doña Carmenza habría cabido en él por ambos valores.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'El seguimiento con fechas',
      alt: 'El mismo día se retiran tres medicamentos, entre 1 y 2 semanas se repiten los exámenes y se agrega la dapagliflozina, y a los 3 meses se evalúa el resultado.',
      hitos: [
        { cuando: 'Hoy', titulo: 'Llamada y retiro', texto: 'El médico suspende tres medicamentos e inicia linagliptina. Glucosa en ayunas y antes de cada comida.', tono: 'alto' },
        { cuando: 'A las 48 horas', titulo: 'Llamada a Liliana', texto: '¿Otra bajada? ¿Quedó alguna caja vieja en uso?', tono: 'alerta' },
        { cuando: '1 a 2 semanas', titulo: 'Control corto', texto: 'Cuaderno, presión, caídas, creatinina y potasio. Si todo está estable, el médico inicia dapagliflozina.', tono: 'normal' },
        { cuando: '3 meses', titulo: 'Control completo', texto: 'HbA1c, TFG, albuminuria, peso, apetito y síntomas genitales. Se revisa la meta y el losartán.', tono: 'bien' },
      ],
      nota: 'Con TFG menor de 60 se repite cada 3 a 6 meses [1]. La llamada a las 48 horas es una propuesta práctica de esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Hipoglucemia con sulfonilurea: vigilar más de un día',
      texto: 'Mejorar con jugo no cierra el episodio. Puede repetirse horas después. Una persona mayor con enfermedad renal que tuvo confusión o caída debe ser valorada ese mismo día, y no volver a tomar la glibenclamida hasta hablar con el médico.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un compañero dice: «Con una creatinina de 1,8 el riñón va regular, nada más». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón, porque el valor apenas supera el límite del laboratorio.', correcta: false, retro: 'El límite del laboratorio no conoce la edad ni el sexo. En ella, 1,8 equivale a una TFG de 28.' },
        { texto: 'Que hay que esperar tres meses más antes de tomar cualquier decisión.', correcta: false, retro: 'La cronicidad ya está documentada: hace cuatro meses tenía TFG de 33 y albuminuria. La metformina no puede esperar.' },
        { texto: 'Que con su edad equivale a una TFG de 28, y falta mirar la albuminuria.', correcta: true, retro: 'La TFG decide qué medicamentos salen; la albuminuria señala el daño y quién necesita protección renal.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Liliana propone partir la glibenclamida por la mitad mientras consigue la cita del próximo mes. ¿Qué haces?',
      opciones: [
        { texto: 'Llamo hoy al médico, porque media dosis conserva el mismo riesgo.', correcta: true, retro: 'Ya hubo dos glucosas menores de 70 y una caída. La decisión es del médico tratante, pero la llamada es tuya y es hoy.' },
        { texto: 'Le sugiero media tableta y que anote la glucosa hasta la cita.', correcta: false, retro: 'Un mes es mucho tiempo con una sulfonilurea de acción larga, TFG de 28 y almuerzos escasos.' },
        { texto: 'Le pido que su mamá coma más para que la dosis completa no la baje.', correcta: false, retro: 'Se adapta el tratamiento a la persona, no el apetito de la persona al medicamento.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La nota de la consulta anterior dice: «HbA1c 6,4 %, excelente control, seguir igual». ¿Cómo la lees ahora?',
      opciones: [
        { texto: 'Como un logro que conviene mantener con el mismo tratamiento.', correcta: false, retro: 'Se logró a costa de hipoglucemias. Un número bonito no compensa una caída.' },
        { texto: 'Como un aviso de exceso de tratamiento, dado el fármaco que usa.', correcta: true, retro: 'Una HbA1c menor de 7 % con sulfonilurea o insulina en una persona mayor hace pensar en sobretratamiento [3].' },
        { texto: 'Como un resultado inútil que no aporta nada a la decisión.', correcta: false, retro: 'Pierde exactitud, pero sí aporta. Leída con el cuaderno y con el fármaco que toma, señala el problema.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el medicamento que propones', texto: 'Antes de escribirle al médico, revisa indicaciones, precauciones y consejos de la dapagliflozina.', boton: 'Ver la monografía', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Lleva este razonamiento a otros casos', texto: 'Preguntas de diabetes con enfermedad renal y otras comorbilidades, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'La TFG de doña Carmenza, paso a paso',
    enunciado: 'Mujer de 78 años con creatinina de 1,8 mg/dL. Fórmula CKD-EPI 2021 cuando la creatinina supera la constante κ: 142 × (creatinina ÷ κ) elevado a −1,200 × 0,9938 elevado a la edad, y × 1,012 si es mujer [4]. Puedes usar una calculadora en línea; aquí la hacemos una vez a mano para que sepas qué revisar.',
    pasos: [
      { titulo: 'Escoge la constante', accion: 'En mujeres κ vale 0,7; en hombres, 0,9 [4]. Usas 0,7.', porque: 'La misma creatinina significa menos filtración en una mujer, que en promedio tiene menos masa muscular.' },
      { titulo: 'Divide la creatinina', accion: '1,8 ÷ 0,7 = 2,571. Elevado a −1,200 da 0,322.', porque: 'Como el resultado de la división es mayor de 1, se usa el exponente −1,200.' },
      { titulo: 'Agrega la edad', accion: '0,9938 elevado a 78 da 0,616.', porque: 'Por eso una creatinina que parece aceptable a los 40 años no lo es a los 78.' },
      { titulo: 'Multiplica todo', accion: '142 × 0,322 × 0,616 × 1,012 = 28,5. Sin redondear los pasos da 28,48: se informa 28.', porque: 'Un redondeo a favor no cambia la decisión: está por debajo de 30 en dos muestras.' },
      { titulo: 'Compara con los umbrales', accion: 'Menor de 30: la metformina se suspende. Mayor de 20: todavía se puede iniciar un iSGLT2 [1].', porque: 'El número sirve cuando lo conviertes en una acción para cada medicamento.' },
    ],
    conclusion: 'La TFG es de 28 ml/min/1,73 m². Lo que escribes al médico no es solo el valor: «TFG 28, antes 33; metformina contraindicada; candidata a iSGLT2 por albuminuria de 340 mg/g».',
  },
  practica: {
    titulo: 'La fórmula de don Aurelio', objetivo: [1, 3],
    enunciado: 'Don Aurelio tiene 81 años y vive solo. Toma glibenclamida 5 mg al desayuno, metformina 850 mg cada 12 horas y amlodipino. Su creatinina es de 2,0 mg/dL; hace cuatro meses era de 1,9. Tiene albuminuria de 45 mg/g en una sola muestra y HbA1c de 6,7 %. Dice que nunca se le ha bajado el azúcar, pero dos veces por semana amanece con la pijama empapada en sudor.',
    preguntas: [
      '¿Cuál es su TFG con CKD-EPI 2021?',
      '¿Qué haces con cada medicamento para la diabetes, y en qué orden?',
      '¿Qué dato falta para hablar de albuminuria persistente?',
    ],
    pistas: [
      'Es hombre: la constante es 0,9 y no se multiplica por 1,012. Los demás pasos son los del ejemplo.',
      'Su TFG no cae en el mismo rango que la de doña Carmenza. Para la metformina, eso cambia la respuesta.',
      'El sudor de madrugada también se mide. ¿Con qué y a qué hora?',
    ],
    solucion: [
      '**TFG.** 2,0 ÷ 0,9 = 2,222; elevado a −1,200 da 0,384. Por 142 y por 0,9938 elevado a 81 (0,604) da **33 ml/min/1,73 m²**. Hace cuatro meses era de 35.',
      '**Primero, la glibenclamida.** Sudor nocturno, 81 años, TFG de 33 y nadie en casa que lo ayude. Pide una glucosa en la madrugada o al despertar sudado, pero no esperes el resultado para llamar al médico y proponer el cambio.',
      '**Después, la metformina.** Con TFG de 30 a 44 no se suspende: se reduce a 1.000 mg al día como máximo [1]. Por ejemplo, 500 mg cada 12 horas. Hoy toma 1.700 mg.',
      '**Albuminuria.** Falta confirmarla con otra muestra en 3 a 6 meses [1]. Si persiste, el argumento para un iSGLT2 es más fuerte.',
      'Si suspendiste la metformina, revisa el rango: 33 y 28 parecen cercanos, pero la conducta es distinta.',
    ],
  },
  caso: {
    titulo: 'Tres semanas con dapagliflozina', objetivo: [5],
    contexto: 'Pasaron cinco semanas. Doña Carmenza no toma glibenclamida, metformina ni ibuprofeno. Usa linagliptina y, desde hace tres semanas, dapagliflozina. Come bien, no se ha caído y su glucosa va de 104 a 171 mg/dL. Su presión es 126/72, sin mareo. La creatinina pasó de 1,8 a 2,0 mg/dL (TFG de 28 a 25) y el potasio es de 4,7. Liliana quiere suspender la dapagliflozina: «Le está dañando el riñón».',
    pregunta: '¿Qué le propones al médico tratante?',
    opciones: [
      { texto: 'Suspender la dapagliflozina y volver a una dosis baja de glibenclamida.', correcta: false, retro: 'Se pierde la protección renal y regresa el fármaco que causó el problema.' },
      { texto: 'Suspender la dapagliflozina y también el losartán hasta el próximo control.', correcta: false, retro: 'Con presión estable, sin mareo y potasio normal no hay motivo para retirar los dos fármacos que cuidan el riñón.' },
      { texto: 'Continuar igual y no volver a pedir creatinina hasta los tres meses.', correcta: false, retro: 'Continuar es razonable, pero una TFG de 25 merece un control más cercano y que el médico lo sepa hoy.' },
      { texto: 'Continuar la dapagliflozina y repetir pronto la creatinina y el potasio.', correcta: true, retro: 'Al iniciar un iSGLT2 se espera una bajada reversible de la TFG, que por lo general no obliga a suspenderlo [1]. Descarta vómito, diarrea o AINE, avisa al médico y confirma que la cifra se estabiliza.' },
    ],
  },
  errores: [
    { error: 'Felicitar por una HbA1c de 6,4 % sin mirar con qué medicamento se logró.', correccion: 'Con sulfonilurea o insulina, pregunta por sudor, confusión y caídas antes de opinar sobre el número.' },
    { error: 'Bajar la metformina a 500 mg al día con TFG de 28.', correccion: 'Con TFG menor de 30 no se reduce: está contraindicada [1].' },
    { error: 'Agregar linagliptina y dejar la glibenclamida «por si acaso».', correccion: 'Se reemplaza, no se suma. El riesgo de hipoglucemia lo trae la sulfonilurea.' },
    { error: 'Descartar la dapagliflozina porque «ya no baja el azúcar» con TFG de 28.', correccion: 'Aquí se indica para el riñón. En DAPA-CKD bastó tratar a 19 personas, durante una mediana de 2,4 años, para evitar un evento [17].' },
    { error: 'Entregar el plan sin decir qué hacer un día de vómito o diarrea.', correccion: 'El iSGLT2 se pausa durante la enfermedad aguda [1]. Déjalo escrito, con el teléfono al que deben llamar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos exámenes necesitas para leer el riñón en diabetes?', respuesta: 'Creatinina, para calcular la TFG, y la relación albúmina-creatinina en orina. Uno mide la filtración; el otro, el daño.' },
    { objetivo: 2, pregunta: 'Da dos razones para evitar la glibenclamida con TFG baja.', respuesta: 'Sus metabolitos también bajan la glucosa y salen menos por la orina. Además, causa más hipoglucemias que otras sulfonilureas.' },
    { objetivo: 2, pregunta: 'Una mujer de 80 años con glibenclamida se cae antes del almuerzo. ¿Qué preguntas?', respuesta: 'A qué hora fue, qué había comido, qué tomó antes y si alguien midió la glucosa.' },
    { objetivo: 3, pregunta: 'TFG 28: ¿qué pasa con la metformina?', respuesta: 'Está contraindicada. Se propone al médico suspenderla y revisar el reemplazo; no se busca una dosis menor.' },
    { objetivo: 4, pregunta: '¿Qué meta de HbA1c se propone para una persona mayor de salud compleja?', respuesta: 'Menor de 8,0 %, sin hipoglucemias. La decide el médico con la persona y su familia.' },
    { objetivo: 4, pregunta: '¿Para qué sirve cada una: linagliptina y dapagliflozina con TFG 28?', respuesta: 'La linagliptina, para la glucosa. La dapagliflozina, para proteger el riñón.' },
    { objetivo: 5, pregunta: '¿Qué revisas entre la primera y la segunda semana?', respuesta: 'Cuaderno de glucosa, nuevas bajadas o caídas, presión, creatinina y potasio, y que nadie use las cajas retiradas.' },
  ],
  resumen: [
    'Una caída con sudor y confusión en quien toma una sulfonilurea es **hipoglucemia hasta que se demuestre lo contrario**.',
    'Con TFG de 28, la **glibenclamida** y la **metformina** salen: una por hipoglucemia, la otra porque está contraindicada.',
    'La HbA1c se lee con el cuaderno de glucosa. En este caso, la meta es **menor de 8,0 %** y sin bajadas.',
    'La linagliptina cubre la glucosa; el **iSGLT2** cuida el riñón. Son dos indicaciones distintas.',
    'Tú detectas, calculas, ordenas y haces seguimiento. **El médico tratante decide** los cambios.',
  ],
  referencias: [
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
    { cita: 'Rydberg T, Jönsson A, Røder M, Melander A. Hypoglycemic activity of glyburide (glibenclamide) metabolites in humans. Diabetes Care. 1994;17(9):1026-30.', url: 'https://doi.org/10.2337/diacare.17.9.1026' },
    { cita: 'Munshi M, Kahkoska AR, Neumiller JJ, Alexopoulos AS, Allen NA, Cukierman-Yaffe T, et al. Realigning diabetes regimens in older adults: a 4S Pathway to guide simplification and deprescribing strategies. Lancet Diabetes Endocrinol. 2025;13(5):427-37.', url: 'https://doi.org/10.1016/S2213-8587(24)00372-3' },
    { cita: 'Inker LA, Eneanya ND, Coresh J, Tighiouart H, Wang D, Sang Y, et al. New creatinine- and cystatin C-based equations to estimate GFR without race. N Engl J Med. 2021;385(19):1737-49.', url: 'https://doi.org/10.1056/NEJMoa2102953' },
    { cita: 'Jönsson A, Rydberg T, Sterner G, Melander A. Pharmacokinetics of glibenclamide and its metabolites in diabetic patients with impaired renal function. Eur J Clin Pharmacol. 1998;53(6):429-35.', url: 'https://doi.org/10.1007/s002280050403' },
    { cita: 'Harrower AD. Pharmacokinetics of oral antihyperglycaemic agents in patients with renal insufficiency. Clin Pharmacokinet. 1996;31(2):111-9.', url: 'https://doi.org/10.2165/00003088-199631020-00003' },
    { cita: 'Gangji AS, Cukierman T, Gerstein HC, Goldsmith CH, Clase CM. A systematic review and meta-analysis of hypoglycemia and cardiovascular events: a comparison of glyburide with other secretagogues and with insulin. Diabetes Care. 2007;30(2):389-94.', url: 'https://doi.org/10.2337/dc06-1789' },
    { cita: 'Krepinsky J, Ingram AJ, Clase CM. Prolonged sulfonylurea-induced hypoglycemia in diabetic patients with end-stage renal disease. Am J Kidney Dis. 2000;35(3):500-5.', url: 'https://doi.org/10.1016/s0272-6386(00)70204-6' },
    { cita: '2023 American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-81.', url: 'https://doi.org/10.1111/jgs.18372' },
    { cita: 'Lee AK, Juraschek SP, Windham BG, Lee CJ, Sharrett AR, Coresh J, et al. Severe hypoglycemia and risk of falls in type 2 diabetes: the Atherosclerosis Risk in Communities (ARIC) Study. Diabetes Care. 2020;43(9):2060-5.', url: 'https://doi.org/10.2337/dc20-0316' },
    { cita: 'Gong Y, Yan K, Su L, Xiao H. Prioritizing the Geriatric 5Ms in the care of older adults with diabetes. J Diabetes. 2026;18(12):e70295.', url: 'https://doi.org/10.1111/1753-0407.70295' },
    { cita: 'Graefe-Mody U, Friedrich C, Port A, Ring A, Retlich S, Heise T, et al. Effect of renal impairment on the pharmacokinetics of the dipeptidyl peptidase-4 inhibitor linagliptin. Diabetes Obes Metab. 2011;13(10):939-46.', url: 'https://doi.org/10.1111/j.1463-1326.2011.01458.x' },
    { cita: 'McGill JB, Sloan L, Newman J, Patel S, Sauce C, von Eynatten M, et al. Long-term efficacy and safety of linagliptin in patients with type 2 diabetes and severe renal impairment: a 1-year, randomized, double-blind, placebo-controlled study. Diabetes Care. 2013;36(2):237-44.', url: 'https://doi.org/10.2337/dc12-0706' },
    { cita: 'Rosenstock J, Perkovic V, Johansen OE, Cooper ME, Kahn SE, Marx N, et al. Effect of linagliptin vs placebo on major cardiovascular events in adults with type 2 diabetes and high cardiovascular and renal risk: the CARMELINA randomized clinical trial. JAMA. 2019;321(1):69-79.', url: 'https://doi.org/10.1001/jama.2018.18269' },
    { cita: 'Perkovic V, Tuttle KR, Rossing P, Mahaffey KW, Mann JFE, Bakris G, et al. Effects of semaglutide on chronic kidney disease in patients with type 2 diabetes. N Engl J Med. 2024;391(2):109-21.', url: 'https://doi.org/10.1056/NEJMoa2403347' },
    { cita: 'Christiaens A, Cochard A, Tubach F, Thompson W, Sinclair AJ, Henrard S, et al. Association between hypoglycaemic drug de-intensification, mortality and hospital admission in older adults with type 2 diabetes: a cohort study emulating a target trial. Age Ageing. 2025;54(6):afaf160.', url: 'https://doi.org/10.1093/ageing/afaf160' },
    { cita: 'Heerspink HJL, Stefánsson BV, Correa-Rotter R, Chertow GM, Greene T, Hou FF, et al. Dapagliflozin in patients with chronic kidney disease. N Engl J Med. 2020;383(15):1436-46.', url: 'https://doi.org/10.1056/NEJMoa2024816' },
    { cita: 'De Buck E, Borra V, Carlson JN, Zideman DA, Singletary EM, Djärv T. First aid glucose administration routes for symptomatic hypoglycaemia. Cochrane Database Syst Rev. 2019;4(4):CD013283.', url: 'https://doi.org/10.1002/14651858.CD013283.pub2' },
  ],
  keywords: [
    'metformina TFG 28', 'glibenclamida hipoglucemia', 'diabetes adulto mayor ERC', 'desintensificación diabetes',
    'caso clínico diabetes', 'metformina contraindicada', 'sulfonilurea insuficiencia renal',
  ],
};
