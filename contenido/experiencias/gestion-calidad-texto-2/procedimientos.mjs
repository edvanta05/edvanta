/**
 * Lo que vuelve operativa cada clase de la unidad: el procedimiento con la
 * evidencia de cada paso, la matriz diligenciada con el caso de la clase y la
 * misma matriz en Excel (scripts/matrices/gestion-calidad-2.py).
 *
 * Las exigencias legales son las que ya cita la lectura. Los plazos, puntajes
 * y reglas de parada son de esta clase y la nota de cada tabla lo dice.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/calidad/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: armar y cuidar el inventario normativo',
      intro: 'Sirve para una fábrica, un depósito o un servicio farmacéutico. Lo mantiene calidad y lo revisa dos veces al año.',
      pasos: [
        p('Escribe qué hace la empresa', 'Building2', 'Una línea con verbos: recibe, almacena, distribuye. Anota también lo que no hace. Esa frase es el filtro de todo lo demás.', 'Alcance escrito en la primera hoja'),
        p('Separa por clase de documento', 'Layers', 'Ley, decreto y resolución van juntos. Las guías van en otra carpeta. Los proyectos sin firma, en «En consulta».', 'Columna «Tipo» llena en cada fila'),
        p('Compara con el texto oficial', 'FileSearch', 'Busca la norma en la página de la entidad que la expidió. No trabajes con copias reenviadas ni con resúmenes.', 'Enlace oficial y fecha de consulta'),
        p('Busca qué la modificó', 'GitBranch', 'Puede estar derogada completa o solo en unos artículos. Guarda junta la norma que la cambió.', 'Artículos que cambiaron y con qué norma'),
        p('Decide si te aplica', 'Filter', 'Compara la norma con la frase del primer paso. Si no regula lo que haces, sale del inventario.', 'Destino de cada archivo'),
        p('Asigna y vuelve a mirar', 'CalendarClock', 'Cada fila tiene responsable y fecha de la próxima comprobación. Una norma nueva se evalúa cuando sale, sin esperar la revisión.', 'Responsable y fecha en cada fila'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Inventario normativo: seis de las nueve filas de Arelis',
      alt: 'Cada fila dice qué hacer en la distribuidora, a quién se le responde y qué la modificó.',
      columnas: ['Norma', 'Qué hacer aquí', 'A quién se responde', 'Qué revisar'],
      filas: [
        ['Decreto 780 de 2016 [3]', 'Tener un sistema de gestión de la calidad', 'Secretaría de salud', 'Vigente. Recogió el Decreto 2200'],
        ['Resolución 1403 de 2007 [10]', 'Inspeccionar lo que llega y dejar acta', 'Secretaría de salud', 'Vigente. Se lee con la 2955'],
        ['Resolución 2955 de 2007 [12]', 'Aplicar los numerales que cambió del manual', 'Secretaría de salud', 'Va junto a la 1403'],
        ['Decreto 677 de 1995 [2]', 'No tener ni vender productos alterados o fraudulentos, e informar', 'Secretaría de salud e INVIMA', '**Cambió en parte**: no citar los artículos derogados'],
        ['Decreto 1474 de 2023 [13]', 'Actualizar la lista de registros: ya no vencen a los diez años', 'El INVIMA lleva los registros', 'Comprobar que el registro siga activo'],
        ['Ley 9 de 1979 [5]', 'Conocer las medidas de seguridad que puede tomar la autoridad', 'Secretaría de salud e INVIMA', 'Vigente, con cambios'],
      ],
      nota: 'La empresa es inventada. Tu inventario depende de lo que haces y del territorio donde estás.',
    },
    recursos: excel('inventario-normativo', 'Inventario normativo', 'Escribe la norma, su tipo y responde dos preguntas. La hoja te dice a qué carpeta va y avisa cuando toca volver a comprobarla.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: comprobar un registro antes de comprar',
      intro: 'Se hace antes de la primera compra a un proveedor y cada vez que entra un producto nuevo. Toma unos minutos.',
      pasos: [
        p('Comprueba quién vende', 'UserCheck', 'Pide la autorización del depósito o la carta del titular que lo nombra distribuidor. Un catálogo no es una autorización.', 'Copia de la autorización, con fecha'),
        p('Lee el registro completo', 'FileSearch', 'Búscalo en la consulta de registros del INVIMA. No te quedes en el número: llega hasta la última línea.', 'Consulta impresa o guardada, con fecha'),
        p('Mira la modalidad y el estado', 'ScanLine', 'La modalidad tiene que permitir la venta en Colombia. El estado tiene que mostrar que el registro sigue activo.', 'Modalidad y estado anotados'),
        p('Compara dato por dato con la muestra', 'Scale', 'Titular, fabricante, composición, forma, presentación y vida útil. Revisa que la caja y el blíster cuenten la misma historia.', 'Matriz diligenciada, con foto de la caja'),
        p('Decide y firma', 'Signature', 'Con una sola diferencia sin explicar, no se compra. La explicación la da el titular, y por escrito.', 'Dictamen con nombre y fecha'),
        p('Si hay sospecha, separa e informa', 'AlertTriangle', 'Guarda la muestra identificada. Avisa a la secretaría de salud y al INVIMA. No la devuelvas al vendedor sin consultar.', 'Radicado o correo del aviso'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Matriz de verificación: la oferta que recibió Lácides',
      alt: 'Cinco criterios cumplen y tres no. El vendedor no demuestra su autorización y la modalidad no permite vender en Colombia. El dictamen es no comprar e informar.',
      columnas: ['Qué se comprueba', 'Dónde', 'Lo que encontró', 'Resultado'],
      filas: [
        ['Quién vende', 'Carta del titular', 'No la tiene', '**No cumple**'],
        ['El registro existe', 'Consulta del INVIMA', 'Existe', 'Cumple'],
        ['Titular y fabricante', 'Registro y caja', 'Coinciden', 'Cumple'],
        ['Composición y forma', 'Registro y caja', 'Coinciden', 'Cumple'],
        ['Presentación y vida útil', 'Registro y caja', 'Coinciden', 'Cumple'],
        ['Lote y vencimiento', 'Caja y blíster', 'Iguales en los dos', 'Cumple'],
        ['**Modalidad**', 'Registro', 'Fabricar y exportar [1]', '**No cumple**'],
        ['Precio', 'Compras anteriores', 'La mitad de lo habitual', '**Alerta**'],
        ['**Dictamen**', 'Un solo «No cumple» basta', '2 no cumplen y 1 alerta', '**No comprar e informar**'],
      ],
      nota: 'El caso y sus datos son inventados. Un precio muy bajo no prueba un fraude: es una razón para mirar mejor.',
    },
    recursos: excel('matriz-de-verificacion-de-registro-sanitario', 'Verificación de registro sanitario', 'Compara el registro con la caja y da el dictamen. Trae otra hoja para anotar productos alterados o sospechosos y a quién se le avisó.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: clasificar y tramitar un cambio',
      intro: 'Lo abre el área que propone el cambio y lo conduce asuntos regulatorios. Nadie aplica nada hasta el paso cinco.',
      pasos: [
        p('Nombra el cambio completo', 'FileText', 'Escribe lo que cambia y lo que ese cambio arrastra. «Otro proveedor de celulosa, con otro tamaño de partícula», no «cambio de proveedor».', 'Solicitud interna con las dos partes'),
        p('Ubica la familia', 'Split', '¿Habla de la empresa, de la calidad o del uso clínico? Si no toca el registro ni el producto, se maneja con el control interno.', 'Familia anotada y su razón'),
        p('Busca el peldaño en la guía del INVIMA', 'BookOpen', 'Usa la versión vigente para ese tipo de medicamento. Revisa condición por condición: si falla una, sube de peldaño.', 'Numeral de la guía y lista de condiciones'),
        p('Reúne las pruebas', 'TestTube', 'Validación, disolución comparada y estabilidad, según lo que pida la guía. Los lotes de estudio se retienen.', 'Informes y lotes retenidos'),
        p('Haz la cuenta del inventario', 'Calculator', 'Compara lo que tienes con el plazo más largo. Si no alcanza, cierra la brecha antes de radicar.', 'Meses cubiertos y meses que faltan'),
        p('Aplica solo cuando se pueda', 'Stamp', 'Con notificación, se aplica y se avisa. Con aprobación previa, se espera el acto. Después se actualizan etiquetas y expediente.', 'Acto o notificación archivados'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Hoja de decisión: las cuatro respuestas de Zulma',
      alt: 'La advertencia de seguridad va primero. El granulador se puede probar el miércoles, pero no para vender. Las estibas no requieren trámite sanitario.',
      columnas: ['Tarjeta', 'Trámite', '¿Desde cuándo?', 'Con qué se sostiene'],
      filas: [
        ['**1.** Advertencia nueva', 'Acuerdo previo con el INVIMA y solicitud en el mes siguiente [1]', 'Desde el acuerdo', 'La alerta y el texto del inserto'],
        ['**2.** Granulador nuevo', 'El que indique la guía para ese cambio [2]', '**El miércoles, solo para estudio**', 'Validación, disolución comparada y estabilidad'],
        ['**3.** Oficina nueva', 'Administrativo-legal. Confirmar en la guía si basta notificar', 'Cuando lo diga la guía', 'Documento de la nueva dirección'],
        ['**4.** Estibas de otro color', 'Ninguno', 'Ya', 'Control interno de la bodega'],
      ],
      nota: 'El orden es el de la urgencia, no el de llegada. El caso es inventado.',
    },
    recursos: excel('hoja-de-decision-de-cambios', 'Hoja de decisión y calculadora de inventario', 'Clasifica cada cambio y dice si se puede aplicar ya. La calculadora compara tu inventario con el plazo y muestra cuántos meses faltan.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: hacer una autoinspección que sirva',
      intro: 'Al menos una vez al año, y también después de un retiro, de rechazos repetidos o cuando la autoridad anuncia visita [1].',
      pasos: [
        p('Escoge al equipo', 'Users', 'Personas que conozcan el proceso y no dependan de quien lo dirige. Pueden ser de la casa o de fuera.', 'Designación firmada'),
        p('Arma la lista con la guía', 'ClipboardList', 'Copia las preguntas del anexo que corresponda, con su número y su letra. Los estériles usan los cuatro anexos.', 'Lista de verificación del área'),
        p('Mira el trabajo, no solo la carpeta', 'Eye', 'Quédate en el sitio. Di «muéstrame cómo lo haces» y anota lo que ves, con hora y lugar.', 'Notas con hora, lugar y registro consultado'),
        p('Protege el producto', 'ShieldCheck', 'Si algún lote pudo afectarse, se retiene antes de seguir la visita y se avisa a la persona que libera.', 'Rótulo de retenido y aviso'),
        p('Escribe el informe', 'FileText', 'Hallazgo, numeral, letra, corrección, causa, responsable y fecha. Di también qué no se alcanzó a revisar.', 'Informe revisado por la dirección'),
        p('Comprueba antes de cerrar', 'CheckCircle2', 'Llegada la fecha, mira si el problema dejó de ocurrir. Un papel firmado no lo demuestra; un dato, sí.', 'Dato que muestra que funcionó'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Plan de acción de Danis, listo para el gerente',
      alt: 'Los dos hallazgos críticos se empiezan a corregir hoy. Cada hallazgo tiene la causa y el dato con el que se va a cerrar.',
      columnas: ['Hallazgo', 'Letra', 'Qué se hace ya', 'Causa', 'Con qué dato se cierra'],
      filas: [
        ['Revisión de viales sin descansos registrados', '**Crítico**', 'Turnos con descanso y nueva revisión de dos lotes', 'El turno no tenía relevo', 'Descansos anotados en todos los turnos del mes'],
        ['Parada de nueve minutos sin registrar', '**Crítico**', 'Lote retenido y desviación abierta', 'El formato no tenía dónde anotar paradas cortas', 'Paradas registradas frente a las del contador de la máquina'],
        ['Examen de la vista vencido', '**Mayor**', 'Otra persona revisa mientras tanto', 'Nadie recibía aviso del vencimiento', 'Ningún examen vencido en el listado'],
        ['Perfil de cargo sin suplente', '**Menor**', 'Se completa el perfil', 'El perfil se copió de otro cargo', 'Perfil aprobado'],
      ],
      nota: 'Las letras salen de los anexos 3 y 4 de la Resolución 1160 [1]. Las causas y los datos son del caso, que es inventado.',
    },
    recursos: excel('informe-de-autoinspeccion', 'Informe de autoinspección y plan de acción', 'Escribe la letra y la fecha del hallazgo. La hoja calcula el plazo, marca lo vencido y no deja cerrar sin el dato que lo demuestra.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: vigilar un proceso mientras ocurre',
      intro: 'Para peso, volumen, temperatura, torque o cualquier dato que se mida varias veces en un lote.',
      pasos: [
        p('Fija el objetivo y los límites', 'Target', 'Salen del proceso validado. En el caso: 350 miligramos, con límites de 332,5 y 367,5.', 'Límites en el registro del lote'),
        p('Escribe la regla antes de empezar', 'Flag', 'Cuántos puntos seguidos hacia el mismo lado obligan a avisar y cuántos a parar. No se decide a las dos de la mañana.', 'Regla aprobada por calidad'),
        p('Mide y dibuja el punto', 'LineChart', 'Anota el dato con la hora y ponlo en la gráfica en el mismo momento. Una marca de «cumple» no deja ver la subida.', 'Gráfica al día, con hora e iniciales'),
        p('Lee la serie', 'Activity', 'Mira el último dato y también los anteriores. Pregunta qué está cambiando, no solo si está dentro.', 'Lectura anotada en cada punto'),
        p('Avisa o para', 'Hand', 'Si se cumple la regla, avisa. Si se acerca al límite, para y separa lo producido desde el último dato bueno.', 'Hora de la parada y unidades separadas'),
        p('Busca la causa y comprueba', 'Wrench', 'Corrige con autorización, pesa de nuevo y reanuda. Si la causa no aparece, deciden calidad y producción.', 'Causa, ajuste y datos después del ajuste'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Hoja de control en proceso: la noche de Eider, con una regla escrita',
      alt: 'Los seis promedios cumplen el límite. Con una regla de cuatro subidas seguidas, el aviso habría salido a la una y media, media hora antes.',
      columnas: ['Hora', 'Promedio de 20', '¿Dentro del límite?', 'Subidas seguidas', 'Qué pide la regla'],
      filas: [
        ['11:30 p. m.', '351 mg', 'Sí', '0', 'Seguir'],
        ['12:00 a. m.', '352 mg', 'Sí', '1', 'Seguir'],
        ['12:30 a. m.', '354 mg', 'Sí', '2', 'Seguir'],
        ['1:00 a. m.', '357 mg', 'Sí', '3', 'Seguir'],
        ['**1:30 a. m.**', '361 mg', 'Sí', '**4**', '**Avisar**'],
        ['**2:00 a. m.**', '364 mg', 'Sí', '**5**', '**Parar**'],
      ],
      nota: 'La regla de este ejemplo es avisar con cuatro subidas seguidas y parar con cinco. Es nuestra: la de tu planta la define y la aprueba tu equipo. Datos inventados.',
    },
    recursos: excel('hoja-de-control-en-proceso', 'Hoja de control en proceso con gráfica', 'Escribe cada promedio y la hoja lo dibuja, cuenta las subidas o bajadas seguidas y dice si toca seguir, avisar o parar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: revisar una fórmula antes de dispensar',
      intro: 'En el mostrador o en la ventanilla del hospital. Se hace leyendo la fórmula, antes de caminar hacia el estante.',
      pasos: [
        p('Comprueba quién formula y para quién', 'UserCheck', 'Nombre y registro de quien firma, nombre del paciente y fecha. Si no se puede saber quién la firmó, no se dispensa.', 'Datos legibles en la fórmula'),
        p('Lee el medicamento dato por dato', 'ScanLine', 'Nombre genérico, concentración, forma, vía, dosis, frecuencia, duración y cantidad. Un dato que supones es un dato que falta.', 'Matriz o lista de verificación'),
        p('Haz la cuenta', 'Calculator', 'Dosis por tomas al día por días. Compárala con la cantidad formulada y con lo que trae el envase.', 'Cantidad calculada'),
        p('Si algo falta, para y consulta', 'Hand', 'Llama a quien formuló. No escojas tú, aunque creas saber la respuesta.', 'Hora, con quién hablaste y qué respondió'),
        p('Espera la corrección', 'FileCheck', 'La corrige quien formuló, por el canal que use la institución. Tú no escribes encima.', 'Fórmula corregida, archivada'),
        p('Entrega y pide que repitan', 'Users', 'Compara el envase con la fórmula. Muestra la medida en la jeringa y pide que te expliquen cómo la van a dar.', 'Registro de la dispensación'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Matriz de revisión: la fórmula que cruzó la calle',
      alt: 'Todos los datos están, menos la concentración. Con un frasco cada toma lleva 250 miligramos y con el otro, 500. El dictamen es no dispensar y consultar.',
      columnas: ['Dato [1]', 'Lo que dice la fórmula', 'Resultado', 'Qué hace Wílder'],
      filas: [
        ['Nombre genérico', 'Amoxicilina', 'Está', 'Sigue'],
        ['Forma farmacéutica', 'Suspensión', 'Está', 'Sigue'],
        ['**Concentración**', '—', '**Falta**', '**Para y llama**'],
        ['Dosis y frecuencia', '5 ml cada 8 horas', 'Está', 'Calcula: con 250 mg por 5 ml son 250 mg; con el otro frasco, 500 mg'],
        ['Duración', '7 días', 'Está', 'Sigue'],
        ['Cantidad', '105 ml', 'Está', 'Comprueba: 5 × 3 × 7 = 105'],
        ['**Dictamen**', 'Un dato que falta basta', '1 falta', '**No dispensar todavía: consultar**'],
      ],
      nota: 'La fórmula es inventada y la tabla no muestra todos los datos que pide el decreto. La lista completa está en el Excel.',
    },
    recursos: excel('revision-de-la-formula-medica', 'Revisión de la fórmula y registro de llamadas', 'La lista completa de datos, con dictamen. Calcula la cantidad del tratamiento y lleva el registro de consultas para llevarlo al comité.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: poner bajo control un proceso crítico',
      intro: 'El ejemplo es la nevera, pero sirve igual para la recepción o la dispensación. Cabe en una reunión y un mes de prueba.',
      pasos: [
        p('Escoge lo que falla sin avisar', 'AlertTriangle', 'Lista qué puede salir mal en cada proceso. Puntúa de 1 a 3 la probabilidad y el daño, y multiplica.', 'Matriz de riesgos del servicio'),
        p('Escribe el criterio con números', 'Ruler', 'De 2 a 8 °C, con mínima y máxima. «Temperatura adecuada» no se puede comprobar.', 'Criterio en el procedimiento'),
        p('Ubica el punto de control', 'MapPin', 'Con quienes hacen el trabajo. En la droguería de Emilse: al recibir, al abrir y al cerrar.', 'Responsable por turno, con nombre'),
        p('Diseña el registro', 'ClipboardList', 'Que pida el dato y qué se hizo si se salió. Si no hay dónde escribirlo, nadie lo va a escribir.', 'Formato nuevo, probado una semana'),
        p('Define qué pasa si se sale', 'ShieldCheck', 'Separar, avisar y preguntar al fabricante. El plan para un corte de luz se escribe antes del corte.', 'Plan de emergencia con teléfonos'),
        p('Mide y revisa cada mes', 'BarChart3', 'Días en rango sobre días medidos, y qué pasó en los otros. Cambia lo que no sirva.', 'Indicador del mes y acta breve'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Matriz de riesgos y puntos de control de la droguería',
      alt: 'El corte de luz y la insulina que llega tibia tienen el puntaje más alto. Una caja en el estante equivocado tiene el más bajo.',
      columnas: ['Qué puede salir mal', 'Prob.', 'Daño', 'Puntaje', 'Punto de control', 'Registro'],
      filas: [
        ['**Se va la luz y la insulina se calienta**', '3', '3', '**9**', 'Mínima y máxima al abrir y al cerrar', 'Hoja de temperatura'],
        ['La insulina llega tibia', '2', '3', '**6**', 'Abrir la caja antes de firmar', 'Acta de recepción'],
        ['Se entrega otra concentración', '2', '3', '**6**', 'Comparar con la fórmula antes de entregar', 'Registro de dispensación'],
        ['Se entrega un producto vencido', '1', '3', '3', 'Revisión mensual por fecha', 'Lista de próximos a vencer'],
        ['Una caja queda en otro estante', '2', '1', '2', 'Orden al cierre', 'No necesita'],
      ],
      nota: 'Puntaje: probabilidad por daño, de 1 a 3. Es una escala de esta clase, con un caso inventado. La norma pide puntos de control donde el riesgo es más probable o de mayor impacto [1].',
    },
    recursos: excel('riesgos-y-control-de-temperatura', 'Matriz de riesgos y registro de temperatura', 'Ordena tus riesgos y lleva la mínima y la máxima de la nevera. La hoja marca los días fuera de rango y calcula el indicador del mes.'),
  },
];

/** Une cada clase con su procedimiento, su matriz y su Excel. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura] };
};
