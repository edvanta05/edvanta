/**
 * Lecturas de las 12 clases cortas de vitamina D3 para visitadores médicos, en
 * el orden de las clases. Explican lo que la clase corta solo enuncia: por qué
 * pasa, qué significa la cifra y qué límite tiene. Las claves son las de
 * fuentes/vitamina-d.mjs (d1 a d23) y norma.mjs (r1 a r7).
 */
export default [
  // 1. Introducción: la vitamina D y su deficiencia
  [
    {
      titulo: 'Qué es y para qué la necesita el cuerpo',
      parrafos: [
        'La vitamina D es una prohormona: una sustancia que el cuerpo transforma hasta volverla activa. Ayuda a mantener el calcio de la sangre en su punto y los huesos sanos [d13]. Imagina el calcio como los ladrillos de una casa. La vitamina D no es un ladrillo: es quien abre la puerta del intestino para que entren [d7].',
        'Cuando falta de verdad, el calcio puede bajar y el hueso se endurece mal [d13]. Eso explica por qué un médico se toma en serio una deficiencia. Pero ojo con el salto: que la vitamina participe en el hueso no significa que la cápsula esté aprobada para fracturas. Lo primero es biología. Lo segundo es una indicación, y esta no la tiene [d2].',
      ],
    },
    {
      titulo: 'Por qué es frecuente que falte',
      parrafos: [
        'Una parte llega con el sol y otra con la comida, y ninguna de las dos es pareja para todos. También cuenta el cuerpo de cada quien. Con obesidad se aprovecha menos lo que se toma [d7]. Si el intestino absorbe mal, como en la enfermedad de Crohn, hay que ir con más cuidado [d4].',
        'Por eso no es un problema raro. Al reunir 79 estudios de América Latina, algo más de una de cada tres personas tenía niveles bajos [d9]. Lee bien esa cifra: junta estudios muy distintos entre sí. Sirve para decir que el problema existe. No sirve para calcular cuántos pacientes con deficiencia verá un médico en su consultorio.',
      ],
    },
    {
      titulo: 'La palabra que manda es «tratar»',
      parrafos: [
        'La indicación colombiana dice «tratamiento» de la deficiencia [d1]. Tratar supone dos cosas: que la persona ya tiene el problema y que alguien lo confirmó. Prevenir es otra cosa: es darle algo a quien todavía no lo tiene. Una cápsula aprobada para lo primero no queda aprobada para lo segundo.',
        'Piensa en dos personas de la misma sala de espera. Una tiene un examen con la vitamina baja. La otra se siente cansada y oyó que «eso sube el ánimo». Para la primera hay una conversación posible con el médico. Para la segunda, el cansancio no prueba nada, y ofrecerle la cápsula sería salirse del registro [d1].',
        'Esta diferencia también te cuida a ti. La norma solo permite hablar de lo aprobado en el registro sanitario y prohíbe crear falsas expectativas [r3]. Cuando un médico te pregunte por otro uso, la respuesta honesta es corta: ese uso no está aprobado para este producto.',
      ],
    },
  ],
  // 2. Metabolismo: de la piel al riñón
  [
    {
      titulo: 'Dos talleres antes de trabajar',
      parrafos: [
        'La vitamina D que entra al cuerpo es como una llave sin tallar. El primer taller es el hígado, que le hace el corte inicial y produce la 25-hidroxivitamina D. El segundo es el riñón, que termina la llave y produce el calcitriol [d7]. Solo la llave terminada abre la puerta del intestino para que pase más calcio.',
        'Esto tiene una consecuencia práctica. Si el riñón está muy enfermo, el segundo taller no trabaja bien, y el colecalciferol no se procesa como debería [d7]. En Colombia, el registro es más firme: con insuficiencia renal no se debe administrar [d1]. No menciona grados, así que no los inventes en la visita.',
      ],
    },
    {
      titulo: 'Qué hace la forma activa en el hueso',
      parrafos: [
        'El calcitriol no es un «pegante» de huesos. Trabaja como un administrador del calcio: ayuda a que entre desde el intestino, a que se deposite en el hueso nuevo y también a que salga del hueso cuando la sangre lo necesita [d7]. Su prioridad es que el calcio de la sangre no se desordene.',
        'Por eso más vitamina no equivale a más hueso. Cuando la cantidad es excesiva, el equilibrio se rompe por el otro lado: sube el calcio de la sangre y puede depositarse donde no debe, como en el riñón [d1,d2]. La misma acción que ayuda a quien tiene deficiencia le hace daño a quien se pasa.',
        'Hay estudios sobre vitamina D en músculo, corazón o defensas. Que un tejido la use no prueba que tomarla lo mejore. Eso solo lo responde un ensayo, y los ensayos tienen su propia clase en este curso.',
      ],
    },
    {
      titulo: 'Por qué el laboratorio mide la forma intermedia',
      parrafos: [
        'Parece raro medir la 25-hidroxi si la activa es la otra. La razón está en cuánto duran. La vida media es el tiempo en que la cantidad baja a la mitad: 15 días para la 25-hidroxi y 15 horas para la activa [d13]. La primera cuenta cómo van las reservas. La segunda cambia de un día para otro.',
        'Los 15 días también explican la paciencia del médico. Un examen tomado a la semana de empezar todavía no muestra el resultado del tratamiento. Y como la vitamina se guarda en la grasa, el camino de vuelta también es lento si hubo exceso [d13]. Con esta idea clara entiendes media consulta sobre vitamina D.',
      ],
    },
  ],
  // 3. La deficiencia en Colombia: quién está en riesgo
  [
    {
      titulo: 'Qué contó la encuesta',
      parrafos: [
        'La cifra colombiana sale de la encuesta nacional de nutrición de 2015, que tomó muestras de sangre en todo el país. Su tamaño es una fortaleza: midió a decenas de miles de niños y adolescentes, y a miles de mujeres de 18 a 49 años, con embarazo o sin él [d12]. Cuando un médico te diga que «eso es de otros países», puedes responder que aquí se midió.',
        'La encuesta separa dos escalones. El 23,9 % estaba por debajo de 50 nmol/L, un nivel bajo. El 3,1 % estaba por debajo de 30 nmol/L, la falta más fuerte [d12]. Si mezclas los dos números, exageras. La mayoría de quienes salen bajos no está en el escalón más grave, y el médico lo sabe.',
      ],
    },
    {
      titulo: 'Quién tuvo más riesgo',
      parrafos: [
        'Entre los niños pequeños, el 42,5 % tenía niveles bajos: fue el grupo más afectado en ese escalón. En la falta más fuerte, el primer lugar fue de las gestantes, con el 6,7 % [d12]. Son dos preguntas distintas, por eso ganan grupos distintos.',
        'La altura también pesó: por cada 100 metros más sobre el nivel del mar, los niveles bajos fueron un 4 % más frecuentes [d12]. Es un aumento relativo: agranda un poco el porcentaje que ya había, no le suma cuatro puntos. El estudio encuentra la relación; no demuestra que la altura sea la causa.',
        'Hay riesgos que no se ven en un mapa. Con obesidad, la vitamina que se toma se aprovecha menos [d7]. Algunos medicamentos para las convulsiones se asocian con niveles más bajos [d2]. Un médico piensa en esas personas antes que en «todos sus pacientes».',
      ],
    },
    {
      titulo: 'Hasta dónde llega el dato',
      parrafos: [
        'La encuesta no incluyó hombres adultos ni personas mayores [d12]. No quiere decir que ellos estén bien: quiere decir que ese dato no los describe. También es una foto de 2015. Sirve para hablar del país, no para suponer el resultado de la persona que está sentada en la consulta.',
        'Tampoco conviertas la frecuencia en un argumento para darla a todos. El consenso colombiano no recomienda ni siquiera medirla de rutina en la población general [d8]. Que algo sea frecuente invita a pensar en quién tiene riesgo. La cápsula sigue siendo para quien tiene la deficiencia [d1].',
      ],
    },
  ],
  // 4. La 25-hidroxivitamina D y sus puntos de corte
  [
    {
      titulo: 'De dónde sale el 20',
      parrafos: [
        'Un punto de corte es una línea trazada por personas, no una frontera del cuerpo. El 20 viene de una pregunta sobre alimentación: con 20 ng/ml, o 50 nmol/L, quedan cubiertas las necesidades de al menos el 97,5 % de la población [d11]. Es decir, casi todo el mundo tiene suficiente con ese nivel, y muchos con menos.',
        'De ahí sale una consecuencia que pocos cuentan. Quien queda un punto por debajo no está enfermo de un día para otro, y quien queda un punto por encima no está blindado. El consenso colombiano usa el 20 para llamar deficiencia a lo que está por debajo, y reserva el 12 para la que ya considera relevante en la clínica [d8]. El médico cruza el número con la historia de la persona.',
      ],
    },
    {
      titulo: 'Por qué las guías no se ponen de acuerdo',
      parrafos: [
        'Las guías responden preguntas distintas. El consenso colombiano y la guía latinoamericana quieren saber cuándo hay deficiencia y qué hacer con ella; las dos trabajan con 20 [d8,d9]. La guía de Estados Unidos preguntó otra cosa: qué nivel hay que alcanzar para prevenir enfermedades. No encontró evidencia clara de un número [d10].',
        'Esa última frase se malinterpreta mucho. No dice que la deficiencia no exista ni que no se trate. La propia guía aclara que no se aplica a quienes ya tienen una razón establecida para el tratamiento o el examen [d10]. Si un médico te la cita, dale la razón en lo que dice y agrega ese límite.',
      ],
    },
    {
      titulo: 'Leer el papel sin tropezar',
      parrafos: [
        'El tropiezo más común es la unidad. Un resultado de 45 parece alto si piensas en ng/ml. En nmol/L está por debajo de 50, o sea, por debajo de 20 ng/ml [d11]. Antes de opinar sobre cualquier número, busca qué dice al lado.',
        'El otro tropiezo es creer que más alto siempre es mejor. Por encima de 50 ng/ml ya conviene pensar en posibles efectos adversos [d11]. La intoxicación se reconoce mucho más arriba, por encima de 150 ng/ml [d13]. Entre los dos números hay una zona que pide atención del médico, no celebración.',
        'Y recuerda tu lugar. Puedes explicar qué dice cada guía. No puedes decirle a un paciente qué significa su examen: eso es un diagnóstico, y lo hace quien lo atiende.',
      ],
    },
  ],
  // 5. El colecalciferol: farmacología, dosis y presentaciones
  [
    {
      titulo: 'Qué pasa después de tragar la cápsula',
      parrafos: [
        'El colecalciferol es la vitamina D3. Se disuelve en grasa, y por eso necesita la bilis para absorberse bien. De ahí el consejo de la ficha española de tomarla con la comida principal [d7]. Los aceites minerales hacen lo contrario: dificultan su absorción [d2]. Después llega al hígado y al riñón, que la activan.',
        'La grasa del cuerpo funciona como una bodega. Guarda parte de la vitamina y la suelta poco a poco [d13]. Eso explica dos cosas que verás en la práctica. Una: hay pautas de una vez al día y otras de una vez a la semana. Otra: en una persona con obesidad, una parte mayor se queda en la bodega y se aprovecha menos [d7].',
      ],
    },
    {
      titulo: 'Qué mide una unidad internacional',
      parrafos: [
        'La unidad internacional, o UI, mide el efecto de una vitamina, no su peso. Para la vitamina D3 hay una equivalencia fija: 1 UI son 0,025 microgramos [d3]. La cantidad real es diminuta. Por eso el peso en miligramos lleva tantos ceros después de la coma, y por eso es tan fácil equivocarse al escribirlo.',
        'El caso de esta cápsula lo muestra bien. La cuenta del INVIMA da 0,125 mg para 5.000 UI [d3]. La resolución del registro escribe 5 mg al lado de las 5.000 UI [d1]. Cinco miligramos de vitamina pura serían mucho más que eso. No sabemos si es un error o el peso de la materia prima con otros ingredientes. No te corresponde decidir en una visita cuál documento se corrige: hablas en UI y le avisas al área regulatoria.',
      ],
    },
    {
      titulo: 'Por qué dos cápsulas de la misma vitamina no son intercambiables',
      parrafos: [
        'La molécula es la misma en la de 5.000 y en la de 50.000 UI. Lo que cambia es para qué se aprobó y cada cuánto se toma. A la de 50.000 le evaluaron otra indicación y una pauta que empieza una vez por semana [d1,d4]. Un registro cubre el producto completo: su cantidad, su uso y su forma de tomarlo.',
        'Aquí el error de un cero tiene consecuencias. Quien toma cada día la que era semanal recibe siete veces lo previsto. Con 50.000 UI diarias o más se describen vómito, mucha sed, diarrea y deshidratación [d4]. Por eso la pregunta del farmacéutico, «¿cada cuánto dice la fórmula?», puede evitar una urgencia.',
        'Ninguno de los dos documentos de la cápsula de 5.000 UI dice cuánto dura el tratamiento [d1,d2]. Si te lo preguntan, no llenes el vacío con una costumbre. Di que no está escrito y que lo define quien formula.',
      ],
    },
  ],
  // 6. El tratamiento de la deficiencia según las guías
  [
    {
      titulo: 'A quién tratar y con cuánto',
      parrafos: [
        'El tratamiento empieza con una pregunta: qué tan baja está. La guía latinoamericana reserva la dosis de carga para la falta severa, por debajo de 12 ng/ml. La carga es un comienzo más fuerte y corto, para llenar la reserva; luego viene una dosis menor para mantenerla [d9]. Es como llenar un tanque y después cuidar que no se vacíe.',
        'El consenso colombiano prefiere otro ritmo. En el adulto recomienda el equivalente a 2.000 UI al día. Para la falta más fuerte describe 100.000 UI una vez al mes, por 3 a 6 meses. Pone el máximo de suplementación en 4.000 UI al día, aunque su propia tabla llega a 4.800 en mujeres posmenopáusicas [d8]. La cápsula diaria de 5.000 UI pasa las dos cifras.',
      ],
    },
    {
      titulo: 'Cómo contar una diferencia sin esconderla',
      parrafos: [
        'La comparación honesta tiene tres piezas. La cápsula de 5.000 UI diaria supera el máximo del consenso colombiano [d8]. Cabe en la carga de la guía latinoamericana, de 4.000 a 5.000 UI, pero solo por 2 a 3 meses [d9]. Y el concepto del INVIMA dice una al día, sin decir hasta cuándo [d2]. Si dejas por fuera una pieza, engañas.',
        'Tampoco presentes el máximo como un muro ni como un detalle. El informe norteamericano, que también usa 4.000, explica que no es una meta: por encima empieza a subir el riesgo de daño. Y aclara que está pensado para gente sana, no como pauta para tratar una deficiencia [d11]. Por eso la decisión es del médico, con una razón y un plazo.',
        'Las dos guías recibieron dinero de la industria y lo declaran [d8,d9]. Eso no las anula. Le permite al médico leerlas con los ojos abiertos, y a ti te da credibilidad decirlo antes de que él lo encuentre.',
      ],
    },
    {
      titulo: 'Cuándo medir y qué vigilar',
      parrafos: [
        'Medir a todo el mundo no es el plan: el consenso no lo recomienda de rutina en la población general. Sí dice que podría considerarse en pacientes con cáncer que tuvieron cirugía gastrointestinal [d8]. También tiene sentido cuando el médico sospecha una deficiencia o ya la está tratando. En ese caso, el control responde dos preguntas: si la vitamina subió y si el calcio sigue en su punto. Para la primera, la guía latinoamericana espera 3 meses si se empezó con carga, y 6 si la dosis es baja [d9].',
        'La segunda pregunta es la de seguridad. El registro colombiano pide medir calcio y fosfato con regularidad cuando la dosis es elevada [d1]. Una revisión sobre toxicidad pide lo mismo para los tratamientos que pasan del máximo [d13]. Una fórmula de 5.000 UI diarias sin fecha de control está incompleta.',
      ],
    },
  ],
  // 7. Lo que muestran los grandes ensayos
  [
    {
      titulo: 'Por qué la idea sonaba tan bien',
      parrafos: [
        'Durante años se vio que muchas personas enfermas tenían la vitamina D baja. De ahí a pensar «si la subo, evito la enfermedad» hay un paso, y es un paso en falso. Quien está enfermo suele salir menos, comer peor y recibir menos sol. La vitamina baja puede ser una señal de que alguien está mal, y no la causa.',
        'Un ensayo resuelve la duda porque reparte la vitamina y el placebo al azar. Así los dos grupos se parecen en todo, menos en la cápsula. VITAL hizo eso con 25.871 personas durante unos cinco años. Los infartos y otros eventos mayores tuvieron una razón de riesgo de 0,97, y los cánceres, de 0,96 [d15].',
      ],
    },
    {
      titulo: 'Cómo se lee una razón de riesgo',
      parrafos: [
        'El 1 quiere decir «igual que el placebo». Un 0,97 parece una ventaja pequeña, pero hay que mirar su intervalo, el rango donde podría estar el valor real [d15]. Como el 1 queda dentro de ese rango, el resultado es compatible con ayudar un poco, con no hacer nada y con empeorar un poco. Eso significa «no se demostró».',
        'En fracturas, la revisión de 2026 dio 1,00, con certeza alta [d19]. Su intervalo es angosto: deja poco espacio para un beneficio escondido en la gente que se estudió. Muchos de esos ensayos usaron dosis bajas o personas con la vitamina normal [d19]. Es un límite real, y se dice junto al resultado.',
      ],
    },
    {
      titulo: 'Lo que los ensayos no contestan',
      parrafos: [
        'VITAL no buscó personas con deficiencia, masa ósea baja ni osteoporosis [d16]. Por eso no responde si conviene tratar a quien sí la tiene. Alguien dirá: «entonces en los deficientes sí previene». Tampoco se puede afirmar. En VITAL el efecto sobre las fracturas no cambió según el nivel inicial [d16], y ViDA vio algo parecido con el corazón [d18].',
        'Con las caídas pasa algo que obliga a hablar con cuidado. En hogares de cuidado, con residentes que tenían la vitamina baja, hubo menos caídas [d22]. En ensayos con 3.200 a 4.000 UI diarias hubo más [d14]. No es una contradicción: son personas y dosis distintas. Quien toma una sola de esas cifras cuenta media historia.',
        'El consenso colombiano agrega un caso que un médico te puede citar. Dice que la vitamina D junto con calcio puede reducir fracturas en mayores de 70 años que viven en instituciones de cuidado y tienen menos de 12 ng/ml [d8]. Son dos productos y un grupo muy frágil. No lo escondas, y no lo conviertas en promesa: ese uso no está en la indicación de esta cápsula [d1].',
        'La frase que resiste cualquier pregunta es esta: la cápsula trata una deficiencia confirmada [d1]. Los ensayos no permiten prometerle a nadie menos infartos, menos cáncer ni menos fracturas por tomarla.',
      ],
    },
  ],
  // 8. Toxicidad, hipercalcemia y contraindicaciones
  [
    {
      titulo: 'Por qué el daño viene del calcio',
      parrafos: [
        'El daño principal del exceso viene del calcio que entra de más. Con el calcio alto, el riñón retiene peor el agua. Por eso aparecen la orina abundante y la sed, junto con las náuseas y el estreñimiento [d2]. Si no se repone el líquido, llega la deshidratación. Cuando avanza, se suman la confusión y el vómito repetido [d13].',
        'Fíjate en lo comunes que son las primeras señales. Cualquiera ha tenido náuseas o estreñimiento. Por eso se pasan por alto, y por eso importa la pregunta «¿cuántas toma y desde cuándo?». Si el calcio sigue alto por mucho tiempo, puede dañar el riñón y el corazón [d1].',
      ],
    },
    {
      titulo: 'Qué tan frecuente es',
      parrafos: [
        'La intoxicación franca es rara [d13]. El calcio alto sin intoxicación es menos raro cuando la dosis sube. Con 3.200 a 4.000 UI diarias por seis meses o más, el riesgo fue 2,21 veces el del grupo control. Suena enorme, pero en cifras absolutas fueron unos 4 casos más por cada 1.000 personas [d14].',
        'Los dos números son ciertos y se dicen juntos. El primero solo asusta; el segundo solo tranquiliza. Además, ese análisis no llegó a 5.000 UI, y muchos de sus ensayos informaron mal la seguridad [d14]. No puedes decir que con 5.000 el riesgo sea igual. Puedes decir que hay razones para medir el calcio.',
      ],
    },
    {
      titulo: 'Por qué esas personas no deben recibirla',
      parrafos: [
        'Las contraindicaciones siguen la misma lógica. Quien ya tiene el calcio alto en la sangre o en la orina no necesita otra puerta abierta [d1]. Con el riñón enfermo, la vitamina se procesa mal [d7]. Con enfermedad del músculo del corazón, llamada miocardiopatía, el INVIMA también dice que no se administre [d1].',
        'La ficha española es más suave con el riñón: solo la prohíbe cuando la falla es severa [d7]. En Colombia manda el registro colombiano, que no hace esa distinción [d1]. Si un médico te muestra el texto europeo, reconoce la diferencia y vuelve al documento de aquí.',
        'Cuando te cuenten un caso, no tienes que averiguar si fue la vitamina. Un evento adverso se reporta sin probar la causa [r1]. Primero preguntas si la persona ya está siendo atendida. Después recoges los datos y los entregas ese mismo día.',
      ],
    },
  ],
  // 9. Interacciones y poblaciones especiales
  [
    {
      titulo: 'Tres maneras de cruzarse',
      parrafos: [
        'La lista de interacciones se olvida si la memorizas, y se queda si la entiendes. El primer grupo suma calcio. Las tiazidas, unas pastillas para la presión, hacen que la orina saque menos calcio [d7]. Un suplemento de calcio en dosis altas agrega más por el otro lado [d2]. Con la vitamina D, los tres empujan hacia arriba.',
        'El segundo grupo le quita fuerza a la vitamina. Algunos medicamentos para las convulsiones y los corticoides hacen que el cuerpo la gaste más rápido o la aproveche menos [d2,d7]. En el tratamiento de la tuberculosis, la rifampicina y la isoniazida también pueden restarle eficacia [d7]. El tercero no la deja entrar: con orlistat o colestiramina el intestino absorbe menos grasa, y la vitamina D viaja con ella [d7].',
        'La digoxina es un caso aparte. No cambia la vitamina: sufre las consecuencias. Si el calcio sube, el corazón se vuelve más sensible a la digoxina y pueden aparecer arritmias [d4,d7]. Por eso una señora con tiazida, calcio y digoxina reúne tres alertas en una sola bolsa de medicamentos.',
      ],
    },
    {
      titulo: 'Personas que piden otro cuidado',
      parrafos: [
        'En la sarcoidosis y la tuberculosis el tejido enfermo puede fabricar vitamina D activa por su cuenta, fuera del control del riñón [d13]. En esas personas, una dosis normal puede ser demasiada. Quien ha tenido cálculos renales necesita que le controlen el calcio [d4].',
        'En el embarazo hay que mirar la cantidad. Las fuentes hablan de hasta 2.000 UI al día para gestantes con deficiencia [d7,d8]. Una cápsula de 5.000 UI es más del doble. Eso no se resuelve partiendo una cápsula blanda ni espaciándola por cuenta propia: se resuelve llamando a quien formuló.',
        'Con los niños pasa algo parecido. De 1 a 10 años, el consenso colombiano pone el máximo en 2.000 UI al día [d8]. El registro de esta cápsula no dice en qué edad se usa [d1]. Que un documento calle no es un permiso.',
      ],
    },
    {
      titulo: 'La pregunta que más sirve',
      parrafos: [
        'Muchas personas no cuentan las gotas, el multivitamínico ni el calcio, porque no los consideran medicamentos. Pregúntalo así: «¿Qué más toma, aunque no se lo haya formulado nadie?». Es una pregunta para que la haga el médico o el farmacéutico. Tu tarea es explicar por qué cambia la decisión.',
      ],
    },
  ],
  // 10. Medicamento o suplemento
  [
    {
      titulo: 'Dos caminos para llegar al estante',
      parrafos: [
        'La misma vitamina puede entrar al mercado por dos puertas. Por la primera entra como medicamento: el INVIMA evalúa para qué sirve, a quién no se le da y cómo se vende. Por eso esta cápsula tiene una indicación, unas contraindicaciones y una condición de venta con fórmula [d1].',
        'Por la segunda puerta entra como suplemento dietario. Su propósito legal es adicionar la dieta normal [d6]. No lo evalúan para tratar una enfermedad, y por eso no puede decir que previene, rehabilita o trata [d6]. No es que un suplemento sea «malo». Es que responde otra pregunta.',
      ],
    },
    {
      titulo: 'Qué significa el tope de 2.000',
      parrafos: [
        'Los suplementos tienen un máximo por día. Para la vitamina D en adultos son 2.000 UI, y el valor de referencia diario es de 400 UI [d5]. Con esas dos cifras puedes ubicar cualquier etiqueta. También ves por qué una cápsula de 5.000 UI no cabe en esa categoría.',
        'No confundas ese tope con los demás. Los 2.000 son el límite legal de un suplemento en Colombia [d5]. Los 4.000 son el máximo que recomienda el consenso colombiano para adultos [d8]. Uno regula un producto; el otro orienta a un médico. Si los mezclas, un químico farmacéutico te va a corregir.',
      ],
    },
    {
      titulo: 'Qué cambia en el mostrador',
      parrafos: [
        'El riesgo más común no es comprar el producto equivocado, sino tomar los dos. El cuerpo no distingue de dónde vino la vitamina: suma. A eso agrégale un multivitamínico y el calcio, que también puede subir el calcio de la sangre [d2]. La persona cree que se cuida, y nadie sabe cuánto toma en total.',
        'Tú tienes un límite más. La cápsula de 5.000 UI es de venta con fórmula [d1], y no se le puede hacer publicidad en redes ni por mensajería [r3]. Tampoco puedes hablar mal del suplemento del estante: las comparaciones peyorativas están prohibidas [r3]. Lo que sí puedes es explicar la diferencia con el registro en la mano.',
        'Cuando una etiqueta prometa «curar la osteoporosis», no discutas con el tendero. Anota el nombre y el registro, y díselo al farmacéutico. Una indicación terapéutica en un suplemento va contra el decreto [d6], y quien la revisa es el INVIMA.',
      ],
    },
  ],
  // 11. Preguntas frecuentes del médico y límites
  [
    {
      titulo: 'La forma de una buena respuesta',
      parrafos: [
        'Una respuesta útil tiene tres partes: lo que se sabe, quién lo dice y hasta dónde llega. «El consenso colombiano no aconseja darla de rutina en diabetes tipo 2» es corta y completa [d8]. Si agregas «pero a muchos les va bien», la arruinas: cambiaste una fuente por una impresión.',
        'Responder no es promocionar. La norma separa las dos cosas: contestar una inquietud científica no se considera publicidad [r2]. Pero la información debe ser equilibrada y completa [r2]. Si respondes solo la parte que te conviene, deja de ser una respuesta.',
      ],
    },
    {
      titulo: 'Cuando dos guías dicen cosas distintas',
      parrafos: [
        'La prediabetes es el mejor ejemplo. El consenso colombiano no aconseja la vitamina D de rutina en esas personas [d8]. La guía de Estados Unidos sí la sugiere cuando el riesgo es alto [d10]. El ensayo D2d ayuda a entender el desacuerdo: con 4.000 UI diarias hubo menos diabetes, pero la diferencia no fue significativa, con una razón de 0,88 [d21].',
        'Con ese resultado, un grupo de expertos ve una posible ayuda y otro ve una duda. Ninguno miente. Tu trabajo es mostrar las dos posturas, no escoger la que más vende. Y hay un dato que cierra la discusión sobre tu producto: prevenir la diabetes no es su indicación [d1].',
        'El consenso colombiano tampoco dice un «no» parejo. Nombra grupos que podrían beneficiarse, como las gestantes con riesgo de preeclampsia o las personas con alto riesgo cardiovascular [d8]. Si el médico los menciona, los leyó bien. Pero «podrían» no es «se recomienda», y no cambia lo que dice el registro [d1].',
      ],
    },
    {
      titulo: 'Por qué la dosis gigante salió mal',
      parrafos: [
        'La idea era cómoda: 500.000 UI una sola vez al año, para que nadie olvidara nada. Las mujeres que la recibieron tuvieron un 15 % más de caídas [d20]. No se sabe con certeza por qué. Lo que quedó claro es que juntar la dosis de meses en un solo día no equivale a tomarla poco a poco.',
        'Este hallazgo no describe la cápsula diaria de 5.000 UI [d2], y así hay que decirlo. Sirve para otra cosa: quitarle peso a la frase «es una vitamina, más no hace daño». Una dosis más grande puede dar un resultado peor.',
      ],
    },
    {
      titulo: 'Decir «no lo sé» también es responder',
      parrafos: [
        'Hay preguntas sin respuesta en los documentos. El concepto del INVIMA no dice cuánto dura el tratamiento [d2], y el registro no dice en qué edad se usa [d1]. Ahí la frase correcta es «no está escrito; le averiguo y le respondo el jueves». Anota la pregunta como te la hicieron. Llega el jueves, aunque la respuesta sea que no se sabe.',
      ],
    },
  ],
  // 12. Plan de visita para la vitamina D3
  [
    {
      titulo: 'Por qué se empieza por el paciente',
      parrafos: [
        'Una visita que empieza por la cápsula obliga al médico a buscarle un paciente. Una que empieza por el paciente ahorra ese trabajo. Con esta vitamina, además, es lo correcto: sin deficiencia no hay indicación [d1]. Si el médico no ve esos casos, la visita termina pronto, y terminarla pronto también es respeto.',
        'La pregunta de apertura debe servir para decidir. «¿Usa vitamina D?» se responde con un sí que no dice nada. «¿Qué hace cuando un paciente le sale por debajo de 12?» abre una conversación, porque ese es el nivel que el consenso colombiano llama clínicamente relevante [d8].',
      ],
    },
    {
      titulo: 'Decir primero lo incómodo',
      parrafos: [
        'El punto débil de tu producto es la dosis. El médico lo encontrará: 5.000 UI al día pasan el máximo de 4.000 del consenso colombiano [d8]. Si lo dices tú, eres una fuente. Si lo descubre él, eres un vendedor. Cuéntalo con la otra mitad: la guía latinoamericana admite esa cantidad en la falta severa y por un plazo corto [d9].',
        'Haz lo mismo con los riesgos. No son la letra pequeña del final: ayudan a escoger al paciente. Falla renal, calcio alto y miocardiopatía sacan a la persona de la lista [d1]. Una tiazida o la digoxina piden una llamada o un control más cercano [d2,d4].',
      ],
    },
    {
      titulo: 'Qué puede lograr una visita',
      parrafos: [
        'La evidencia sobre las visitas invita a la modestia. En las visitas académicas, que no hace la industria, la mejora mediana fue de 4 puntos porcentuales [r6]. Es poco, pero es real. Con la información de la industria pasa algo menos amable: se asocia probablemente con más fórmulas, y quizá con fórmulas menos adecuadas [r7].',
        'Úsalo como una regla para ti. Una buena visita no se mide por cuántas cápsulas se formularon. Se mide por si el médico quedó mejor preparado para decidir, incluso cuando decide no formularla.',
        'Antes de salir, revisa cuatro cosas: el inserto y el registro vigentes, el material aprobado por tu área regulatoria, las dos guías a la mano y el canal autorizado para enviarlas. La norma exige que la información lleve indicaciones, contraindicaciones, efectos adversos y advertencias [r2]. Si algo falta, no se entrega ese día.',
      ],
    },
  ],
];
