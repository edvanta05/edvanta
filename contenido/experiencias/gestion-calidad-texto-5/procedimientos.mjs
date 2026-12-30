/**
 * Lo que vuelve operativa cada clase de la unidad: el procedimiento con la
 * evidencia de cada paso, la matriz diligenciada con el caso de la clase y la
 * misma matriz en Excel (scripts/matrices/gestion-calidad-5.py).
 *
 * Las exigencias legales son las que ya cita la lectura. Los plazos, límites
 * y reglas de decisión son de esta clase y la nota de cada tabla lo dice.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/calidad/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: darle ruta a un papelito',
      intro: 'Sirve para notas pegadas, trucos y todo «siempre se ha hecho así». Diez minutos de pie, frente al sitio donde se trabaja.',
      pasos: [
        p('Camina y busca', 'Search', 'Mira máquinas, estantes, neveras y mostradores. Toma foto de cada nota sin despegarla.', 'Foto con lugar y fecha'),
        p('Pregunta quién lo puso', 'Users', 'Y qué pasaría sin él. Pregunta por curiosidad, no para buscar culpables.', 'Lo que contestó, en una frase'),
        p('Ponle nombre', 'GitBranch', 'Si tapa algo que funciona mal, es una falla. Si hace algo distinto de lo aprobado, es un cambio. Si lo sabe una sola persona, es conocimiento.', 'Clase escrita: falla, cambio o conocimiento'),
        p('Protege lo que está en marcha', 'ShieldCheck', 'Vuelve a lo aprobado y revisa hacia atrás: qué producto o paciente pudo verse afectado.', 'Lista de lotes o entregas revisadas'),
        p('Dale ruta, dueño y fecha', 'CalendarClock', 'La falla se registra hoy como desviación. El cambio va como solicitud. El conocimiento se prueba y se escribe con quien lo sabe.', 'Número de registro, nombre y fecha'),
        p('Contesta y vuelve', 'Repeat', 'Cuéntale a quien lo pegó en qué quedó, aunque sea «todavía no». Un mes después, mira si volvió la cinta.', 'Fecha de la respuesta y segunda visita'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Los tres papelitos de Envigado, con ruta',
      alt: 'La velocidad era un cambio sin aprobar y volvió a la aprobada. El goteo era una falla y se corrigió ese día. Lo de Adelmo era conocimiento y llegó al procedimiento.',
      columnas: ['Lo que decía', 'Qué era', 'Ese mismo día', 'En qué terminó'],
      filas: [
        ['«Jarabe de niños: velocidad 3»', '**Cambio sin aprobar**, y un registro que decía 5', 'Se volvió a la velocidad aprobada', 'Solicitud de cambio, con revisión de los lotes llenados así'],
        ['«La manguera corta gotea, ponerle trapo»', '**Falla** hecha costumbre', 'Desviación registrada y manguera nueva', 'Revisión del producto que pudo afectarse'],
        ['«Prender 20 minutos antes. Pregúntele a Adelmo»', '**Conocimiento** de una sola persona', 'Adelmo lo explicó', 'Prueba de ocho lunes: de 31 frascos descartados a 6. Quedó en el procedimiento'],
      ],
      nota: 'Caso inventado. La Resolución 1160 pide registrar e investigar las desviaciones importantes y tener un sistema para aprobar cambios [2]. Las tres rutas son de esta clase.',
    },
    recursos: excel('papelitos-con-ruta', 'Papelitos con ruta y prueba de antes y después', 'Contesta tres preguntas por papelito y la hoja te dice qué es y qué hacer hoy. En la otra parte comparas los datos de antes y después.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: un ciclo PHVA completo',
      intro: 'Cabe en una hoja y se llena en orden. Si la predicción aparece después del resultado, el ciclo no cuenta.',
      pasos: [
        p('Mide el punto de partida', 'Gauge', 'Cuenta sobre un total: 20 etiquetas torcidas de 500. Sin ese número nadie podrá decir después cuánto mejoró.', 'Dato inicial con su total y su fecha'),
        p('Escribe meta y predicción', 'Target', 'Un número, un plazo y un motivo: «creo que saldrán 5 o menos, porque el frasco dejará de moverse».', 'Frase con fecha anterior a la prueba'),
        p('Decide dónde probar', 'FlaskConical', 'Si puede afectar al producto o al paciente, consulta a calidad. Usa agua, frascos vacíos o un lote piloto con protocolo.', 'Sitio de prueba y visto de calidad'),
        p('Prueba en pequeño y anota', 'ClipboardList', 'Registra también lo raro, en el momento: a qué hora, con quién, en qué parte del rollo.', 'Resultado con su total y lo inesperado'),
        p('Compara y busca el porqué', 'Scale', 'Pon el resultado al lado de la predicción. Si no coincide, busca qué tienen en común los casos malos.', 'Diferencia escrita y causa probable'),
        p('Decide y encadena', 'RefreshCw', 'Adopta, ajusta o abandona. Si ajustas, cambia una sola cosa. En la planta, adoptar pasa por control de cambios.', 'Decisión y siguiente vuelta, o solicitud de cambio'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La hoja de las etiquetas torcidas',
      alt: 'El equipo partió de 20 etiquetas torcidas de 500 y predijo 5 o menos. Salieron 9. La diferencia mostró una segunda causa: la tensión cambia al final del rollo.',
      columnas: ['Etapa', 'Lo que quedó escrito', 'El dato', 'Lo que enseñó'],
      filas: [
        ['**Planear**', 'Con una guía nueva saldrán 5 o menos, porque el frasco dejará de moverse', '20 de 500 (4 %). Meta: 5 de 500 (1 %) en un mes', 'La frase une una causa con un número'],
        ['**Hacer**', 'Ensayo acordado con calidad: frascos con agua y etiquetas anuladas', '9 de 500 (1,8 %)', 'Casi todas, al final del rollo'],
        ['**Verificar**', 'La guía ayudó y no alcanzó', 'Predicho: 5. Salieron: 9', '**Hay una segunda causa: la tensión**'],
        ['**Actuar**', 'Ajustar: cambiar el rollo antes del final y repetir', 'Meta igual: 5 de 500', 'Si cumple, solicitud de cambio con los dos ensayos'],
      ],
      nota: 'Caso inventado. La Resolución 1160 pide un sistema para aprobar los cambios que puedan afectar la calidad [6]. El formato de cuatro renglones es de esta clase.',
    },
    recursos: excel('hoja-phva', 'Hoja PHVA con vueltas encadenadas', 'Escribe punto de partida, predicción y resultado. La hoja compara, avisa si falta la predicción y te muestra si vas llegando a la meta.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: ordenar un estante con las 5S y medirlo',
      intro: 'Sirve para un estante, un cajón o un cuarto de herramientas. Empieza por uno solo. En la planta, mover algo aprobado pasa antes por control de cambios.',
      pasos: [
        p('Mide antes', 'Route', 'Durante un turno, anota cada viaje: qué se buscó y cuántos metros se caminó. Dibuja el recorrido sobre el plano.', 'Plano con recorridos y suma de metros'),
        p('Separa', 'Filter', 'Saca lo vencido, lo dañado y lo que no pertenece ahí. Lo vencido sigue su procedimiento: no se bota a la basura.', 'Lista de lo que salió y a dónde fue'),
        p('Ordena y pregunta qué se confunde', 'Boxes', 'Lo que más sale, más cerca. Aleja los nombres, las cajas y las concentraciones que se parecen.', 'Plano nuevo con los parecidos separados'),
        p('Limpia y mira', 'Search', 'De paso, busca humedad, repisas flojas y etiquetas caídas.', 'Registro de limpieza y de lo que apareció'),
        p('Estandariza', 'ClipboardList', 'Acuerda cómo se repone y dónde va cada cosa. Que se entienda sin preguntar.', 'Instrucción de una página'),
        p('Mide otra vez y sostén', 'CalendarClock', 'Repite la misma cuenta. Una persona con nombre lo revisa en una fecha fija; si se desordena, pregunta por qué.', 'Metros de después y revisión mensual firmada'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La cuenta de Farid, antes y después',
      alt: 'Los mismos 80 viajes pasaron de 2.016 a 976 metros. La primera semana hubo cuatro sustos entre losartán de 50 y de 100, que se resolvieron separando las concentraciones.',
      columnas: ['Qué se miró', 'Antes', 'Después', 'Qué lo explica'],
      filas: [
        ['Viajes en un turno', '80', '80', 'La misma cantidad de trabajo'],
        ['**Metros caminados**', '2.016', '**976**', 'Diez medicamentos junto a la ventanilla'],
        ['Metros por viaje', '25,2', '12,2', 'Menos de la mitad'],
        ['**Losartán de 50 y de 100**', 'Lejos uno del otro', '**Juntos: cuatro sustos en una semana**', 'Los atrapó la segunda revisión'],
        ['El arreglo', '—', 'Otro producto en la mitad y marca en el de 100', 'Diez minutos y una regla nueva'],
      ],
      nota: 'Caso inventado. La Resolución 1403 pide evaluar el servicio por su eficiencia, eficacia y efectividad [1]. No obliga a usar las 5S.',
    },
    recursos: excel('recorridos-y-tendencia', 'Recorridos, pasos que sobran y tendencia', 'Suma los metros de antes y después, decide si un paso protege o sobra y mira si un proceso se está yendo hacia su límite.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: llevar un cambio de la idea al cierre',
      intro: 'Cada paso deja una prueba que otra persona podría leer. El esfuerzo va con el riesgo: cambiar los marcadores del tablero no necesita seis firmas.',
      pasos: [
        p('Propón con un objetivo', 'Lightbulb', 'Qué se quiere cambiar, para qué y desde cuándo. Con un número: «pasar el rechazo de 1,8 % a 1 % o menos».', 'Solicitud con objetivo medible'),
        p('Evalúa con las áreas que saben', 'Users', 'Producción, desarrollo, calidad, regulatorio y compras. También quien toca el material. Qué puede fallar y qué pasa si no se hace.', 'Riesgos escritos, cada uno con su prueba'),
        p('Escribe los criterios', 'Ruler', 'Límites de peso, uniformidad, dureza y disolución, fijados antes de fabricar nada. Después no se mueven.', 'Criterios firmados, con fecha anterior al ensayo'),
        p('Aprueba con condiciones', 'Stamp', 'Sí, no, o sí con condiciones. Di qué falta y qué no se puede hacer mientras tanto, como vender.', 'Decisión razonada y estado del registro sanitario'),
        p('Pon fecha de corte', 'CalendarClock', 'Desde qué lote. Documentos y códigos al día, los dos turnos capacitados y destino para el material viejo.', 'Lista de tareas cumplidas'),
        p('Verifica y cierra', 'CheckCircle2', 'Meses después: ¿se logró el objetivo?, ¿apareció algo nuevo? Anota lo aprendido.', 'Datos de antes y después, y la lección'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La ficha de la lactosa, casilla por casilla',
      alt: 'El cambio tenía objetivo, riesgos, criterios, condiciones y fecha de corte. En la verificación el rechazo bajó a 0,7 por ciento y apareció el problema del tamaño del bulto.',
      columnas: ['Casilla', 'Lo que se escribió', 'La prueba'],
      filas: [
        ['Objetivo', 'Rechazo por peso: de 1,8 % a 1 % o menos', 'Registro de rechazos de antes'],
        ['Riesgos', 'Que la mezcla se separe; que la tableta tarde más en disolverse; que el grado esté en el expediente', 'Muestras de la mezcla, perfil de disolución y revisión del expediente'],
        ['Criterios', 'Peso, uniformidad de la dosis, dureza y disolución', 'Firmados **antes** de fabricar'],
        ['Condiciones', 'Tres lotes de validación, estabilidad en marcha y ninguna venta sin el trámite', 'Informes y decisión de la autoridad'],
        ['Fecha de corte', 'Desde qué lote; documentos, dos turnos y once bultos viejos con destino', 'Lista de tareas'],
        ['Verificación', '**0,7 %**. Y algo no previsto: sobraban diez kilos por mezcla', 'Datos de tres meses'],
        ['Lección', '«En todo cambio de proveedor, preguntar por la presentación del empaque»', 'Casilla nueva en la cotización'],
      ],
      nota: 'Caso inventado. La Resolución 1160 obliga al fabricante a tener un sistema para aprobar cambios y a validar los significativos [2]. El formato es de esta clase.',
    },
    recursos: excel('control-de-cambios', 'Control de cambios: ficha, criterios y cierre', 'Llena la ficha, fija los límites antes de probar y registra tus lotes. La hoja dice si ya puedes aplicar el cambio y te recuerda volver a mirar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: llevar un cambio ante la autoridad',
      intro: 'Empieza cuando el cambio ya se aprobó adentro. Se repite por cada país donde se vende el producto.',
      pasos: [
        p('Comprueba qué guía rige', 'BadgeCheck', 'Firma, número, fecha, si algo posterior la cambió y desde cuándo aplica. Un borrador se lee y no se cita.', 'Nombre, versión y día de la consulta'),
        p('Compara la descripción', 'FileSearch', '¿Habla de tu cambio exacto o de uno parecido? Un colorante en la cubierta no es lo mismo que en el núcleo.', 'Frase de tu solicitud junto a la de la ficha'),
        p('Prueba cada condición', 'ClipboardCheck', 'Escribe al lado de cada una dónde está la prueba. Si falta una, esa ficha no es la tuya.', 'Número y fecha de cada informe'),
        p('Anota desde cuándo se aplica', 'CalendarClock', 'Aviso, espero o solo documento. Con aprobación previa se puede fabricar para estudiar, pero no vender.', 'Fecha desde la que se puede vender'),
        p('Planea por país', 'Globe', 'Quién aprueba primero, hasta cuándo recibe la versión anterior, cuántas cajas hacen falta y si alcanza la vida útil.', 'Calendario e inventario puente'),
        p('Avisa a quien la toma', 'Pill', 'Médicos, farmacias y pacientes. Qué cambia, qué no cambia y desde cuándo, en una frase.', 'Nota enviada, con fecha y destinatarios'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'El plan de Lucinda, país por país',
      alt: 'Colombia aprueba en el mes 3, el país A en el 9 y el país B en el 15. Como el colorante se acaba en el mes 6, los países A y B dependen de una reserva de tableta amarilla.',
      columnas: ['Destino', 'Aprueba', 'Qué recibe', 'Qué hay que tener listo'],
      filas: [
        ['Colombia', 'Mes 3', 'Amarilla y, desde la aprobación, blanca', 'Trámite aprobado y nota al paciente'],
        ['País A', 'Mes 9', 'Amarilla hasta que apruebe', '**Reserva hecha antes del mes 6**'],
        ['País B', 'Mes 15', 'Amarilla hasta que apruebe', '**Reserva y vida útil suficiente para el último envío**'],
        ['Toda la planta', 'Meses 3 a 15', 'Dos versiones a la vez', 'Códigos distintos y revisión del destino en cada despacho'],
      ],
      nota: 'Caso inventado, con tiempos inventados. En Colombia, el titular debe tramitar los cambios y mantener al día la información del producto [1]. La cuenta de cajas del país B la haces en la práctica.',
    },
    recursos: excel('plan-de-cambio-por-pais', 'Plan de un cambio por país e inventario puente', 'Escribe cuándo aprueba cada país y cuánto consume. La hoja calcula la reserva, revisa la vida útil y comprueba las condiciones de la ficha.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: recibir un aviso y contestarlo',
      intro: 'Para quien dirige un turno, un servicio o una planta. Los primeros diez minutos enseñan más que un año de charlas.',
      pasos: [
        p('Agradece algo concreto', 'Hand', '«Gracias por decirlo ahora y no a la salida». Los demás están mirando qué pasa cuando alguien habla.', 'El aviso queda registrado, con fecha'),
        p('Protege al paciente y al producto', 'ShieldCheck', 'Aparta lo dudoso y averigua si algo ya salió. Apartar no es botar.', 'Producto apartado y pacientes revisados'),
        p('Pregunta por el proceso', 'Search', '«¿Cómo se da uno cuenta?», «¿qué las hace parecerse tanto?». Una falta deliberada se trata aparte y con debido proceso.', 'Causa que se puede arreglar'),
        p('Di quién hace qué y cuándo', 'UserCheck', 'Un acuerdo sin nombre ni fecha es un deseo.', 'Responsable y fecha'),
        p('Vuelve con la respuesta', 'Repeat', 'En ocho días o menos, aunque sea «todavía no». Es el paso que casi siempre falta.', 'Fecha en que se le contestó'),
        p('Publica lo contado y lo arreglado', 'Flag', 'Cuántas cosas contaron, cuántas se arreglaron y cuáles van en camino. Sin nombres.', 'Cartel del mes'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Las seis cosas que contaron ese mes en Riohacha',
      alt: 'El equipo contó seis cosas. Cuatro ya se arreglaron y dos van en camino. Ninguna llegó a un paciente y todas tuvieron respuesta en ocho días o menos.',
      columnas: ['Qué contaron', 'Qué se hizo', 'Contestado en', 'Estado'],
      filas: [
        ['Dos ampollas casi iguales en la misma gaveta', 'Gavetas de color distinto', 'El mismo día', '**Arreglado**'],
        ['Frasco con el contenido hundido', 'Apartado, aviso al proveedor y revisión del lote', '8 días', '**Arreglado**'],
        ['Impresora con etiquetas borrosas', 'Cinta nueva y prueba al iniciar turno', '2 días', '**Arreglado**'],
        ['Una fórmula con la dosis confusa', 'Llamada al médico antes de alistarla y aviso al piso', '1 día', '**Arreglado**'],
        ['La nevera no cierra bien', 'Productos en otra nevera; reparación con fecha', '3 días', 'En camino'],
        ['Domingo en la noche con una sola persona', 'Propuesta de turno ante la gerencia', '6 días', 'En camino'],
      ],
      nota: 'Caso inventado. Ninguna llegó a un paciente. La Resolución 1403 pide mecanismos de motivación y comunicación efectiva con el personal [3]. El plazo de ocho días es de esta clase.',
    },
    recursos: excel('reportes-y-cultura', 'Reportes con respuesta y tres miradas', 'Registra cada aviso y la hoja escribe el cartel del mes. También resume la encuesta en personas y la compara con lo que ves y con los datos.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: la hoja de ruta, lista para copiar',
      intro: 'Seis pasos que puedes adaptar a una droguería, un servicio o una planta. Cada uno termina en algo que se pueda mostrar.',
      pasos: [
        p('Aclara para qué', 'Target', 'Obligación, contrato o mejora. Pregunta qué piden exactamente, quién lo expide y para qué.', 'Una frase firmada por quien dirige'),
        p('Camina el proceso', 'MapPin', 'Sigue una caja o un lote. Anota paradas, esperas y trucos.', 'Un dibujo de una hoja'),
        p('Compara con la norma', 'Scale', 'Marca lo que se cumple, lo que va a medias y lo que falta.', 'Lista con norma y artículo'),
        p('Arregla lo que lastima', 'ShieldCheck', 'Dos o tres cosas, este mes, sin esperar documentos.', 'Foto o dato de antes y después'),
        p('Decide poco y construye usando', 'Wrench', 'Una promesa, dueños con nombre, pocos procesos y pocas medidas. Un procedimiento a la vez, escrito por quien lo hace. Reportes con respuesta.', 'Una página de decisiones y registros llenos por la gente'),
        p('Revísate y vuelve a empezar', 'RefreshCw', 'Autoinspección, revisión de la dirección y plan del año siguiente.', 'Decisiones con dueño y fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Del hallazgo a la tarea: cuatro líneas del plan de Jaider',
      alt: 'Cuatro hallazgos convertidos en tareas con una forma de saber que quedaron resueltos, una acción pequeña y un registro. El punto 31, sobre medicamentos por vencer, quedó a cargo de Ciro.',
      columnas: ['Lo que pasa', 'Cómo se ve resuelto', 'La acción más pequeña', 'Lo que queda escrito'],
      filas: [
        ['**Urgente.** Nadie mira la nevera el fin de semana', 'Cuatro fines de semana con registro completo', 'Termómetro con memoria y un aviso probado', 'Registro de temperatura'],
        ['**Urgente.** Los vencidos, en caja abierta junto a los buenos', 'Ningún vencido por fuera de la caja', 'Caja con llave', 'Lista de lo que entra y sale'],
        ['**Urgente.** Tabletas partidas en bolsa sin nombre ni lote', 'Todas las bolsas rotuladas', 'Etiquetas y cortador de tabletas', 'Registro de lo que se parte'],
        ['Punto 31: algo se vence y nos enteramos tarde', 'Ninguna unidad vencida en el estante el último viernes', 'Cinta de color en lo que vence en tres meses. Ciro, droguería uno', 'Hoja mensual con fecha, unidades y firma'],
      ],
      nota: 'Caso inventado. Tener un sistema de calidad es obligatorio para el servicio farmacéutico [2] y la Resolución 1403 pide corregir lo que se aparte [7]. El plan y sus plazos son de esta clase.',
    },
    recursos: excel('hoja-de-ruta-del-sgc', 'Hoja de ruta: diagnóstico, plan y doce meses', 'Marca cada punto de la norma y la hoja te muestra por cuál empezar. Conviértelo en tarea, ponle fecha y sigue los doce meses.'),
  },
];

/** La clase con su procedimiento, su matriz y su Excel. Las figuras van al final para no mover las que ya existen. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura] };
};
