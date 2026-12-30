/**
 * Lo que vuelve operativa cada clase de la unidad: el procedimiento con la
 * evidencia de cada paso, la matriz diligenciada con el caso de la clase y la
 * misma matriz en Excel (scripts/matrices/gestion-calidad-3.py).
 *
 * Las exigencias legales son las que ya cita la lectura. Los plazos, puntajes
 * y reglas de parada son de esta clase y la nota de cada tabla lo dice.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/calidad/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: decidir qué modelo le toca a cada empresa',
      intro: 'Sirve para una empresa o para un grupo con varias sedes. Lo prepara calidad y lo aprueba la dirección.',
      pasos: [
        p('Escribe qué hace cada sede', 'Building2', 'Con verbos: fabrica, almacena, distribuye, dispensa. Una misma empresa puede tener dos.', 'Una fila por sede, con su actividad'),
        p('Anota lo que la obliga', 'Scale', 'Si fabrica, la Resolución 1160. Si almacena, distribuye o dispensa, el Decreto 780 y la Resolución 1403.', 'Norma escrita en cada fila'),
        p('Mide el punto de partida', 'ClipboardList', 'Recorre las partes del sistema y pide evidencia de cada una. «Lo hacemos, pero no queda escrito» cuenta como en parte.', 'Lista con Sí, En parte o No, y su evidencia'),
        p('Mira si los problemas se repiten', 'Search', 'Si cumples y aun así se repiten, usa ICH Q10 como plano para lo que falta, a tu tamaño.', 'Desviaciones o reclamos repetidos del último año'),
        p('Pregunta quién pide algo más', 'Users', 'Un cliente o una licitación. Averigua para qué lo quiere antes de prometer un certificado.', 'Correo o pliego donde lo piden'),
        p('Responde y lleva el plan a la dirección', 'Signature', 'Di qué tienes, con qué evidencia y qué estás completando. Nada más.', 'Respuesta firmada y plan con fechas'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Matriz de Duván: una respuesta para cada correo',
      alt: 'El laboratorio tiene que cumplir la Resolución 1160; la bodega y la droguería, el Decreto 780 y la Resolución 1403. Solo a la bodega le piden un certificado ISO 9001.',
      columnas: ['Empresa', 'Lo que la obliga', '¿Le piden algo más?', 'La respuesta'],
      filas: [
        ['Laboratorio', '**Resolución 1160** [1]', 'Un certificado de Q10', 'Ese certificado no existe [6]. Se adjunta el de BPM'],
        ['Bodega', '**Decreto 780 y Resolución 1403** [4,5]', 'Un certificado ISO 9001', 'Es voluntario. La dirección decide si lo busca'],
        ['Droguería', '**Decreto 780 y Resolución 1403** [4,5]', 'No', 'Sí necesitan un sistema. A su tamaño'],
      ],
      nota: 'El grupo de empresas es inventado. La actividad de cada sede es lo que decide la norma.',
    },
    recursos: excel('modelos-que-te-aplican', 'Modelos que te aplican', 'Escribe qué hace cada sede y la hoja te dice qué la obliga. En la segunda parte mides el punto de partida, con evidencia.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: llevar un problema de calidad a la dirección',
      intro: 'Úsalo cuando la solución necesita personas, equipo, dinero o un cambio de fechas. Lo técnico lo resuelven las áreas.',
      pasos: [
        p('Escribe la regla antes de necesitarla', 'FileText', 'Qué situación sube, a quién y en cuánto tiempo. La aprueba la dirección y la conoce cada turno.', 'Regla de escalamiento vigente'),
        p('Lleva la cuenta', 'ClipboardList', 'Registra cada ajuste, aunque el lote haya cumplido. Un ajuste es todo lo que se hizo distinto al procedimiento.', 'Registro de ajustes por lote'),
        p('Nombra la meta que falla', 'Target', 'No digas «un lote malo». Di «el proceso no está bajo control: cumplió porque lo ajustamos».', 'Frase con cifras: cuántos lotes de cuántos'),
        p('Ubica la etapa donde nació', 'Search', 'Desarrollo, transferencia, fabricación o cierre. La solución apunta a la etapa donde nació, y puede no ser donde se vio.', 'Documento que falta o que está incompleto'),
        p('Separa las tareas y pide una decisión', 'Users', 'Producción registra. Calidad investiga y decide el lote. A la dirección se le piden recursos y fechas.', 'Una hoja con dos peticiones concretas'),
        p('Deja la decisión por escrito', 'Signature', 'Quién aprobó, qué y para cuándo. Si evita otros casos, conviértela en regla para todos los productos.', 'Acta con decisión, responsable y fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Regla de escalamiento del laboratorio de Manizales',
      alt: 'Un resultado fuera de límite en un lote ya distribuido sube el mismo día. Un ajuste repetido tres veces sube en la semana y le pide recursos a la gerencia.',
      columnas: ['Situación', 'A quién sube', 'Plazo', 'Qué se le pide'],
      filas: [
        ['Fuera de límite en un lote **ya distribuido**', 'Gerencia y dirección técnica', '**El mismo día**', 'Respaldar la decisión de calidad'],
        ['Fuera de límite en un lote que no ha salido', 'Jefatura de calidad', 'El mismo día', 'Nada, salvo que se repita'],
        ['El mismo ajuste **por tercera vez**', 'Jefaturas y gerencia', 'En la semana', 'Una persona y tres días de línea'],
        ['Producto que llega sin las razones de sus parámetros', 'Gerencia', 'En la semana', 'No recibirlo incompleto'],
      ],
      nota: 'Es un ejemplo nuestro. Los plazos los define cada empresa según su riesgo. ICH Q10 recomienda que los problemas lleguen a tiempo a quien decide [1].',
    },
    recursos: excel('escalamiento-a-la-direccion', 'Regla de escalamiento y ajustes por lote', 'Escribe tus plazos y registra los ajustes. La hoja avisa el lote en que el tema tiene que subir a la dirección.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: evaluar el cambio de un proveedor',
      intro: 'Úsalo cuando llega un correo que dice «es el mismo producto». También sirve para guardar lo que sabe una persona que se va.',
      pasos: [
        p('Busca lo que ya se sabe', 'Search', 'Historial del material, lotes hechos con él, quejas y lo que recuerda quien opera el equipo.', 'Resumen de una página, con números de lote'),
        p('Pregunta qué cambió', 'MessageCircle', 'Qué, por qué y desde qué lote. «Cumple la misma especificación» no contesta la pregunta.', 'Respuesta escrita del proveedor'),
        p('Haz las tres preguntas', 'AlertTriangle', 'Qué puede salir mal, qué tan probable es y qué consecuencias tendría para el paciente. Si no se sabe, escribe «no se sabe».', 'Lista de riesgos con probabilidad y consecuencia'),
        p('Define la formalidad', 'Layers', 'Mira cuánto no sabemos, qué tan importante es y qué tan complejo. Si es alto, reúne un equipo.', 'Nivel escogido y nombres del equipo'),
        p('Pide lo que falta', 'FileSearch', 'Perfil de residuos, detalle del cambio y muestras. Mientras llega, sigue con el material anterior.', 'Solicitud con fecha y semanas de inventario'),
        p('Decide y difunde', 'GraduationCap', 'Aprueba, rechaza o pide más. Lo aprendido entra al procedimiento y se le enseña a quien lo usa.', 'Decisión firmada y registro de capacitación'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Evaluación del nuevo aglutinante, con tres «no se sabe»',
      alt: 'Tres riesgos sin dato: residuos del solvente, gránulos más débiles y una tableta que se disuelve distinto. El dictamen es no aprobar todavía.',
      columnas: ['¿Qué puede salir mal?', '¿Qué tan probable es?', '¿Qué consecuencias tendría?', 'Qué se le pide al proveedor'],
      filas: [
        ['Residuos del solvente nuevo', '**No se sabe**', 'Una impureza en la tableta', 'Perfil de residuos'],
        ['Gránulos más débiles', '**No se sabe**', 'Tabletas que se parten', 'Muestras de tres lotes'],
        ['La tableta se disuelve distinto', '**No se sabe**', 'El medicamento puede no actuar igual', 'Detalle del cambio y muestras'],
      ],
      nota: '**Dictamen: no aprobar todavía.** Hay material para once semanas. Caso inventado, con las preguntas de ICH Q9(R1) [2]. Lo que no se sabe se trata como riesgo alto hasta que llegue el dato: es una regla de esta clase.',
    },
    recursos: excel('riesgo-y-conocimiento', 'Evaluación de un cambio y registro de lo que se sabe', 'Escribe los riesgos y la hoja te dice si puedes avanzar. En la otra parte guardas lo que sabe tu gente, en cuatro pasos.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: de una tendencia a una acción que se cierra',
      intro: 'Úsalo cuando los lotes cumplen, pero el dato se mueve. Se necesitan los resultados de al menos cinco lotes.',
      pasos: [
        p('Pon los datos en orden', 'LineChart', 'Un lote por fila y su gráfica. Al revisar un resultado, míralo junto a los cinco anteriores.', 'Gráfica con el límite marcado'),
        p('Calcula a dónde llega', 'TrendingUp', 'Cuánto cambia por lote y en cuál tocaría el límite. Es una alerta, no una predicción.', 'Cálculo escrito, con el lote esperado'),
        p('Busca qué cambió en esa fecha', 'CalendarClock', 'Cruza la gráfica con mantenimiento, materiales, personas y quejas. Coincidir no es demostrar: hay que probarlo.', 'Línea de tiempo con los cuatro archivos'),
        p('Cuida lo ya fabricado', 'ShieldCheck', 'Abre la desviación. Evalúa los lotes retenidos y también los que están en el mercado.', 'Desviación con la lista de lotes'),
        p('Separa las tres acciones', 'Wrench', 'Corregir el caso, quitar la causa y prevenir en otros productos. Si toca el proceso, va por control de cambios.', 'Plan con responsable, fecha y criterio de eficacia'),
        p('Cierra con el dato', 'CheckCircle2', 'El criterio se fija antes de actuar. Sin el dato no se cierra, aunque la fecha se haya cumplido.', 'Resultados de los lotes de comprobación'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Plan CAPA de Popayán: la dureza que bajaba',
      alt: 'Se retienen los lotes 3 a 8, se vuelve a la malla original por control de cambios y se guardan repuestos. Se cierra con diez lotes cercanos a doce kilopondios.',
      columnas: ['Pregunta', 'Lo que quedó escrito', 'Quién responde'],
      filas: [
        ['¿Qué está pasando?', 'La dureza baja medio punto por lote desde el lote 3. A ese ritmo, el 10 llega al límite', 'Producción'],
        ['Corrección', 'Desviación de los lotes 3 a 8. Se evalúan los que están en el mercado', 'Garantía de calidad'],
        ['Causa', 'La malla provisional da otro gránulo. Faltó el repuesto y **nadie tenía que avisar**', 'Equipo de investigación'],
        ['Acción correctiva', 'Volver a la malla original, por control de cambios', 'Mantenimiento y producción'],
        ['Acción preventiva', 'Repuestos críticos en inventario. Revisar qué otros productos usan ese molino', 'Dirección y mantenimiento'],
        ['Criterio de cierre', '**Diez lotes con dureza cercana a 12**', 'Garantía de calidad'],
      ],
      nota: 'Datos inventados. La norma colombiana obliga a investigar y registrar la desviación [2]. Comprobar la eficacia lo recomiendan ICH Q10 y la OMS [1,3].',
    },
    recursos: excel('tendencia-y-capa', 'Tendencia del producto y plan CAPA', 'Pega los resultados por lote. La hoja dibuja la gráfica, calcula en qué lote llegaría al límite y no deja cerrar un plan sin su dato.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: armar un contexto que sirva para decidir',
      intro: 'Se hace en una reunión de dos horas con operación, transporte, calidad y dirección. El documento completo de la norma se compra aparte.',
      pasos: [
        p('Reúne hechos del último año', 'ClipboardList', 'Cierres, cortes, quejas, hallazgos, entregas tarde. Con fecha y con cifra.', 'Lista de hechos con su fuente'),
        p('Pasa el filtro', 'Filter', '¿Puede cambiar la calidad? ¿Qué haríamos distinto? ¿Quién lo vigila? Sin las tres respuestas, sale.', 'Filas que quedaron y filas que salieron'),
        p('Haz la cuenta', 'Calculator', 'Compara lo que aguantas con lo que ya pasó: horas de protección contra horas de demora.', 'Resta con las dos cifras'),
        p('Escribe a quién le importa', 'Users', 'Empieza por quien toma el medicamento. Anota qué necesita cada uno y de dónde lo sacaste.', 'Tabla de partes interesadas'),
        p('Decide qué se vuelve requisito', 'Scale', 'Lo que pide una norma entra siempre. Un contrato también compromete. Lo demás lo decide la empresa.', 'Columna de requisito llena'),
        p('Pon alcance, responsable y fecha', 'CalendarClock', 'Qué sedes y servicios cubre. Vuelve a leerlo cuando pase algo que no esperabas.', 'Alcance escrito y fecha de revisión'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Del renglón inútil al que trabaja',
      alt: 'Los renglones generales como globalización y trabajo en equipo salen. El cierre de vía entra, porque la nevera protege ocho horas y el último cierre duró nueve.',
      columnas: ['Lo que decía', 'El hecho', '¿Qué cambia el lunes?', 'Resultado'],
      filas: [
        ['Desastres naturales', 'La vía se cerró seis veces. El último cierre duró **nueve horas** y la nevera protege **ocho**', 'Neveras de doce horas y punto de respaldo', '**Entra**. Vigila transporte'],
        ['Servicios públicos', 'Hay cortes de energía en la zona', 'Probar el respaldo cada mes', '**Entra**. Vigila mantenimiento'],
        ['Rotación de personal', 'Los conductores cambian con frecuencia', 'Guía de una página antes del primer viaje', '**Entra**. Vigila transporte'],
        ['Globalización', 'Ninguno', 'Nada', 'Sale'],
        ['Trabajo en equipo', 'Ninguno', 'Nada', 'Sale'],
      ],
      nota: 'La bodega es inventada. El filtro es de esta clase, no de la norma.',
    },
    recursos: excel('contexto-y-partes-interesadas', 'Contexto y partes interesadas', 'Escribe cada hecho y contesta tres preguntas. La hoja te dice cuál entra, cuál sale y si tu nevera alcanza para la peor demora.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: convertir un deseo en un objetivo',
      intro: 'Lo hacen juntas la dirección, la jefatura del área y una persona que hace el trabajo. Con tres objetivos por área basta.',
      pasos: [
        p('Mide de dónde partes', 'Calculator', 'Cuenta cuántos revisas y cuántos salen mal. Sin ese dato, la meta se pone a ciegas.', 'Revisados, defectuosos y porcentaje'),
        p('Escoge una meta posible', 'Target', 'Pregúntale a quien hace el trabajo. Compara con otra línea o con un buen mes tuyo.', 'Cifra, o un sí o no que se pueda comprobar'),
        p('Ponle nombre y fecha', 'CalendarClock', 'Una persona responsable. «Entre todos» suele terminar en nadie.', 'Responsable y fecha escritos'),
        p('Aprueba el recurso ese día', 'HandCoins', 'Dinero, repuestos, horas de capacitación. Primero se aprueba y después se anuncia.', 'Aprobación firmada por la dirección'),
        p('Mira el dato en el sitio', 'LineChart', 'El mismo día de cada semana, junto a la línea. Dos subidas seguidas piden buscar la causa.', 'Tablero con el dato de la semana'),
        p('Pregunta si se entendió', 'MessageCircle', 'Que una persona de la línea explique qué hace ella por esa meta. Escuchar vale más que otra cartelera.', 'Registro de difusión y respuestas en planta'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'El objetivo de Fabián, antes y después',
      alt: 'El objetivo viejo no tenía punto de partida, meta, fecha, responsable ni recurso. El nuevo baja los frascos mal cerrados del 7,5 al 3 por ciento antes del 30 de junio.',
      columnas: ['Pregunta', 'Antes', 'Después'],
      filas: [
        ['¿Qué queremos?', 'Garantizar la excelencia', 'Bajar los frascos mal cerrados'],
        ['¿De dónde partimos?', 'No se sabía', '18 de 240: **7,5 %**'],
        ['¿Cuál es la meta?', 'No había', '**3 %** antes del 30 de junio'],
        ['¿Quién responde?', '«Entre todos»', 'Jefatura de envasado'],
        ['¿Qué se necesita?', 'No se dijo', 'Cabezales nuevos y capacitación, **aprobados**'],
        ['¿Cuándo se mira?', 'Al final del año', 'Los lunes, en la línea'],
      ],
      nota: 'Caso inventado. ICH Q10 recomienda que los objetivos tengan recursos e indicadores [1].',
    },
    recursos: excel('objetivos-de-calidad', 'Objetivos de calidad y seguimiento', 'Escribe tu objetivo y la hoja te dice qué le falta para dejar de ser un deseo. Después lleva el dato de cada semana en una gráfica.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: cubrir un faltante sin aprobar a ciegas',
      intro: 'Úsalo cuando un material se va a acabar antes de que llegue el pedido. También cuando llega una oferta en medio de la prisa.',
      pasos: [
        p('Mide el hueco', 'Calculator', 'Resta los días que tienes de los días que tarda. Con la cifra, el susto se vuelve una decisión.', 'Días de inventario, días de demora y diferencia'),
        p('Separa lo urgente de lo interesante', 'GitBranch', 'El faltante es un riesgo y va hoy. La oferta es una oportunidad y va a otro plan.', 'Dos filas distintas en el registro'),
        p('Escribe causa, consecuencia y afectado', 'FileText', 'Por qué podría pasar, qué pasaría y a quién le dolería. Incluye a quien se quedaría sin tratamiento.', 'Riesgo escrito en una frase completa'),
        p('Compara las salidas', 'Scale', 'Primero descarta lo que no esté evaluado ni aprobado. Después mira si cubre los días y si llega a tiempo.', 'Tabla de opciones con su lectura'),
        p('Busca el riesgo nuevo', 'AlertTriangle', 'Transporte, almacenamiento, fecha de reanálisis. Si el nuevo es peor que el primero, busca otra salida.', 'Riesgo nuevo anotado en otra fila'),
        p('Deja preparada la próxima', 'CalendarClock', 'Inventario mínimo y un segundo proveedor en evaluación, con fecha para volver a mirar.', 'Plan con responsable y fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres opciones para un hueco de 35 días',
      alt: 'Esperar deja 35 días sin material. Traer lactosa de la otra planta cubre 45 días con material aprobado. Comprar la granulada exige evaluar al proveedor y validar el cambio.',
      columnas: ['Opción', '¿Cubre los 35 días?', '¿Material y proveedor aprobados?', 'Lectura'],
      filas: [
        ['Esperar el pedido', 'No', 'Sí', 'Pacientes sin tratamiento'],
        ['Traer lactosa de la otra planta', '**Sí: 45 días**', '**Sí**', '**Sirve.** Revisar cómo viajó y cómo se guardó'],
        ['Comprar la lactosa granulada', 'Llega en 20 días', '**No**', 'Primero se evalúa al proveedor y se valida el cambio [6]'],
      ],
      nota: 'Caso inventado. 75 días de demora menos 40 de inventario dejan 35 sin material.',
    },
    recursos: excel('riesgos-y-oportunidades', 'Registro de riesgos y oportunidades', 'Escribe el riesgo y la hoja le pone peso, avisa si aceptaste uno alto y compara las opciones para cubrir un faltante.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: integrar un proceso sin perder lo que obliga',
      intro: 'Se hace con un proceso a la vez y por control de cambios. Lo lidera calidad, con las personas que llenan los formatos.',
      pasos: [
        p('Escoge el proceso que más se repite', 'Target', 'Cuenta registros al mes, formatos por registro y minutos por formato. Ahí está el argumento para la gerencia.', 'Horas al mes, calculadas'),
        p('Pon los formatos en columnas', 'Files', 'Marca los campos que se repiten y los que son propios de uno. Los propios son los que se pierden con la prisa.', 'Comparación campo por campo'),
        p('Busca la exigencia más alta', 'Search', 'En cada paso, mira qué documento pide más. Diseña para ese y los demás quedan cubiertos.', 'Numeral o sección anotada'),
        p('Arma la matriz de correspondencia', 'Layers', 'Una fila por paso, una columna por documento. Marca qué es ley y qué lo eligió la empresa.', 'Matriz sin casillas obligatorias vacías'),
        p('Prueba en una línea', 'FlaskConical', 'Un mes, por control de cambios. Corrige lo que la gente no entienda al llenarlo.', 'Cambio aprobado y notas de la prueba'),
        p('Archiva y extiende', 'Archive', 'Los formatos viejos se guardan el tiempo que corresponda. Después pasa a las otras líneas.', 'Archivo con fechas y capacitación registrada'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Matriz de correspondencia: un procedimiento, tres lectores',
      alt: 'Registrar, investigar, definir acciones y aprobar cambios los exige la Resolución 1160. Comprobar que sirvió lo recomienda ICH Q10 y lo eligió la empresa.',
      columnas: ['Paso', 'Resolución 1160', 'ICH Q10', 'Dónde se cumple', '¿Se puede quitar?'],
      filas: [
        ['Registrar qué pasó, con lote', '**1.2 j**', '3.2.2', 'Formato único, parte 1', '**No: es ley**'],
        ['Investigar la causa', '**1.2 j**', '3.2.2: causa raíz', 'Formato único, parte 2', '**No: es ley**'],
        ['Definir las acciones', '**5.1 y 8.1**: correctivas', '3.2.2: correctivas y preventivas', 'Formato único, parte 3', '**No: es ley**'],
        ['Aprobar el cambio', '**1.2 k**', '3.2.3', 'Procedimiento de cambios', '**No: es ley**'],
        ['Comprobar que sirvió', 'No lo nombra así', '3.2.2: eficacia', 'Formato único, parte 4', 'Lo eligió la empresa'],
      ],
      nota: 'Numerales del Anexo 1 de la Resolución 1160 [1] y secciones de ICH Q10 [2]. En ISO 9001, estos temas están en el capítulo de mejora [6]: los requisitos hay que leerlos en la norma.',
    },
    recursos: excel('matriz-de-correspondencia', 'Matriz de correspondencia y cálculo de horas', 'Escribe cada paso y dónde se cumple. La hoja marca lo que la ley exige y no tiene dónde, y calcula las horas que liberas al unir formatos.'),
  },
];

/** Une cada clase con su procedimiento, su matriz y su Excel. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura] };
};
