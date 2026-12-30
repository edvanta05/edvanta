/**
 * Lo que vuelve operativa cada clase de la unidad: el procedimiento con la
 * evidencia de cada paso, la matriz diligenciada con el caso de la clase y la
 * misma matriz en Excel (scripts/matrices/gestion-calidad-1.py).
 *
 * Los datos son los del caso de cada clase, que es inventado. El límite de
 * 0,10 % para dietilenglicol y etilenglicol se leyó el 30-dic-2026 en la guía
 * de la FDA de mayo de 2023, sección III, junto con el muestreo de cada
 * contenedor de cada lote.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/calidad/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: evaluar un cambio antes de usarlo',
      intro: 'Aplica a materiales, equipos, personas y métodos. Lo abre quien propone el cambio y lo cierra garantía de calidad.',
      pasos: [
        p('Describe el cambio', 'FileText', 'Escribe qué cambia, desde cuándo y en qué se diferencia de lo actual. «Aluminio nuevo» no alcanza. «Aluminio de otro proveedor, más delgado que el aprobado» sí permite evaluarlo.', 'Solicitud de cambio con fecha y número'),
        p('Lista las áreas a las que les cambia el trabajo', 'Network', 'Recorre el camino del material o del equipo: quién lo compra, lo recibe, lo analiza, lo ajusta, lo usa y lo libera. Ante la duda, incluye el área.', 'Matriz de impacto con una fila por área'),
        p('Pregunta a cada área qué debe hacer antes', 'Users', 'Que lo responda quien hace el trabajo. Mantenimiento dirá qué ajustar. Producción dirá a quién entrenar. Control de calidad dirá qué prueba agrega.', 'Acción y responsable en cada fila'),
        p('Recoge el acuse', 'Signature', 'Cada área firma que conoce el cambio y que terminó su acción. Un correo sin respuesta no es un acuse.', 'Firma o registro electrónico por área'),
        p('Decide', 'ShieldCheck', 'Garantía de calidad revisa la matriz completa. Si falta una sola fila, el material o el equipo sigue bloqueado.', 'Aprobación o rechazo con fecha'),
        p('Comprueba el primer uso', 'ClipboardCheck', 'Vigila el primer lote o el primer turno con una prueba definida antes de empezar. Si algo se aparta de lo aprobado, abre una desviación.', 'Resultado de la prueba y cierre del cambio'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Matriz de impacto del cambio, diligenciada con la semana de Olga',
      alt: 'La matriz muestra seis avisos que debían darse entre áreas. El sábado, ninguno tenía acuse.',
      columnas: ['Cambio', 'Área afectada', 'Qué hace antes de usarlo', 'Evidencia', 'Acuse'],
      filas: [
        ['Aluminio más delgado', 'Mantenimiento', 'Ajustar el sellado al espesor nuevo', 'Registro de ajuste', '**No**'],
        ['Aluminio más delgado', 'Control de calidad', 'Verificar el espesor y programar la prueba de fuga', 'Resultado de recepción', '**No**'],
        ['Aluminio más delgado', 'Garantía de calidad', 'Evaluar y aprobar el cambio', 'Cambio aprobado', '**No**'],
        ['Aluminio más delgado', 'Producción', 'Mostrarle al turno cómo se ve un sello débil', 'Registro de entrenamiento', '**No**'],
        ['Resistencia de la blistera', 'Producción', 'Verificar la temperatura real antes de arrancar', 'Control en proceso', '**No**'],
        ['Operador de otra línea', 'Producción', 'Acompañarlo en su primer turno', 'Registro de acompañamiento', '**No**'],
      ],
      nota: 'Una sola fila sin acuse mantiene el material bloqueado. Los datos son del caso, que es inventado.',
    },
    recursos: excel('matriz-impacto-de-cambios', 'Matriz de impacto del cambio', 'El caso de la clase diligenciado y un formato en blanco. Calcula sola si el cambio queda bloqueado o libre para usar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: estratificar los rechazos',
      intro: 'Sirve para llenado, tableteado, etiquetado o reempaque. Se hace con lo que ya se rechazó, sin parar la línea.',
      pasos: [
        p('Define el defecto', 'Ruler', 'Escribe el límite que separa lo bueno de lo malo. En los jarabes: nivel por debajo de la marca. Si dos personas clasifican distinto el mismo frasco, la definición no sirve.', 'Definición escrita, con foto o muestra patrón'),
        p('Identifica el origen de cada unidad', 'Tag', 'Marca de qué boquilla, molde, turno o rollo sale cada unidad. Sin esa marca no hay forma de agrupar.', 'Código visible en la unidad o en la bandeja'),
        p('Cuenta por origen', 'ClipboardList', 'Usa los rechazos de un lote completo. Anota también los orígenes con cero: un vacío no dice si no hubo defectos o si nadie contó.', 'Hoja de verificación del lote'),
        p('Compara con el reparto esperado', 'BarChart3', 'Divide el total entre el número de orígenes. Si uno está muy por encima de ese promedio, tienes una señal que investigar.', 'Tabla con porcentaje y veces el promedio'),
        p('Corrige la causa', 'Wrench', 'Revisa primero el origen que concentra los rechazos. Cambia una sola cosa y anota cuál fue.', 'Orden de mantenimiento cerrada'),
        p('Vuelve a contar', 'RefreshCw', 'Repite la misma hoja en los tres lotes siguientes. Si el número no baja, la causa era otra.', 'Comparación antes y después'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Hoja de estratificación: los 80 rechazos de Esneda, por boquilla',
      alt: 'La boquilla cuatro concentra 64 de los 80 rechazos, más de seis veces lo que le tocaría. Las otras siete están por debajo del promedio.',
      columnas: ['Boquilla', 'Rechazos', 'Del total', 'Veces el promedio', 'Lectura'],
      filas: [
        ['1', '3', '3,8 %', '0,3', 'Sin señal'], ['2', '2', '2,5 %', '0,2', 'Sin señal'], ['3', '2', '2,5 %', '0,2', 'Sin señal'],
        ['**4**', '**64**', '**80 %**', '**6,4**', '**Revisar primero**'],
        ['5', '2', '2,5 %', '0,2', 'Sin señal'], ['6', '3', '3,8 %', '0,3', 'Sin señal'], ['7', '2', '2,5 %', '0,2', 'Sin señal'], ['8', '2', '2,5 %', '0,2', 'Sin señal'],
      ],
      nota: 'Promedio esperado: 80 entre 8 boquillas, 10 por boquilla. Los porcentajes están redondeados. Datos inventados.',
    },
    recursos: excel('hoja-de-estratificacion-de-defectos', 'Hoja de estratificación y comparador de opciones', 'Escribe tus conteos y la hoja marca el origen que concentra los rechazos. Trae además la cuenta de Fanor para comparar inspeccionar más con reparar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: priorizar y probar una mejora',
      intro: 'Va del registro de rechazos a una prueba pequeña, con decisión escrita. Cabe en una reunión de una hora y dos semanas de prueba.',
      pasos: [
        p('Convierte los conteos en tasas', 'Percent', 'Divide los errores de cada persona, turno o equipo entre lo que produjo. Compara tasas, nunca totales.', 'Tabla de tasas del periodo'),
        p('Agrupa por motivo', 'BarChart3', 'Ordena de mayor a menor y calcula el acumulado. Marca los motivos que juntos explican la mayor parte.', 'Pareto del mes'),
        p('Agrega la gravedad', 'AlertTriangle', 'Asigna 1, 2 o 3 según el daño posible al paciente. Lee uno por uno los casos de «otros»: un error raro puede ser el más grave.', 'Matriz de frecuencia y gravedad'),
        p('Escribe qué esperas', 'Target', 'Define el cambio, el tamaño de la prueba, el resultado esperado y la fecha para decidir. Hazlo antes de empezar.', 'Ficha de la prueba, parte 1'),
        p('Prueba en pequeño', 'TestTube', 'Cambia una sola cosa, con pocas unidades y sin riesgo para nadie. Registra todo, también lo que salió mal.', 'Datos de la prueba'),
        p('Estudia y decide', 'GitBranch', 'Compara con lo esperado. Adopta, ajusta o abandona, y anota qué aprendiste. Si la muestra fue corta, repite con más.', 'Ficha de la prueba, parte 2'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Matriz de prioridad: frecuencia, gravedad y costo',
      alt: 'La etiqueta ilegible queda de primera porque es la más frecuente y la más grave. Los seis casos de otros se leen uno por uno.',
      columnas: ['Motivo', 'Casos', 'Acumulado', 'Gravedad (1 a 3)', 'Puntaje', 'Minutos al mes'],
      filas: [
        ['**Etiqueta ilegible**', '54', '45 %', '3: puede llevar a dar otro medicamento', '**162**', '216'],
        ['Sello abierto', '30', '70 %', '2: la tableta queda sin protección', '60', '120'],
        ['Tableta partida', '18', '85 %', '2: la dosis puede cambiar', '36', '72'],
        ['Lote sin anotar', '12', '95 %', '2: no se puede rastrear', '24', '48'],
        ['Otros', '6', '100 %', 'Se leen uno por uno', 'Sin puntaje', '24'],
      ],
      nota: 'Puntaje: casos por gravedad. La escala es de esta clase; en tu servicio la define el equipo. Datos inventados.',
    },
    recursos: excel('matriz-de-prioridad-y-ficha-phva', 'Matriz de prioridad y ficha PHVA', 'Tasas por persona, Pareto con gravedad y la ficha de la prueba de la cinta. Los porcentajes y el puntaje se calculan solos.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: recibir un excipiente de riesgo',
      intro: 'Para propilenglicol, glicerina, sorbitol y otros líquidos en los que puede haber dietilenglicol o etilenglicol.',
      pasos: [
        p('Comprueba quién lo fabricó', 'Factory', 'Busca el nombre del fabricante en la lista de proveedores aprobados. El distribuidor no lo reemplaza. Si no aparece, el material no se recibe para uso.', 'Fabricante y sitio en la lista aprobada'),
        p('Inspecciona los contenedores', 'Package', 'Compara orden de compra, remisión y etiqueta. Revisa sellos, golpes y lote en cada tambor.', 'Lista de verificación de recepción'),
        p('Rotula en cuarentena', 'Lock', 'Separa y marca los tambores antes de cualquier muestreo. Nadie los puede tomar para producción.', 'Rótulo de cuarentena y ubicación'),
        p('Lee el certificado contra los peligros', 'FileSearch', 'Anota qué pruebas trae y cuáles faltan. Busca dietilenglicol y etilenglicol por su nombre.', 'Matriz de revisión del certificado'),
        p('Analiza una muestra de cada contenedor', 'TestTube', 'Haz la identidad con la prueba de límite para los dos glicoles. La contaminación puede variar de un tambor a otro.', 'Resultado por contenedor'),
        p('Dictamina', 'Stamp', 'Control de calidad libera, retiene o rechaza. Si falta un dato, se retiene. Si un resultado incumple, se rechaza y se avisa al proveedor.', 'Dictamen firmado y rótulo final'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Matriz de revisión: el propilenglicol que llegó a Santa Marta',
      alt: 'Lo que el certificado trae cumple. Faltan cuatro datos críticos: fabricante, dietilenglicol, etilenglicol e identidad. El dictamen es retener.',
      columnas: ['Qué se revisa', 'Criterio', 'Lo que llegó', 'Resultado'],
      filas: [
        ['Fabricante', 'En la lista de proveedores aprobados [2]', 'Solo aparece el distribuidor', '**Falta**'],
        ['Dietilenglicol', 'No más de 0,10 % [11]', 'No informado', '**Falta**'],
        ['Etilenglicol', 'No más de 0,10 % [11]', 'No informado', '**Falta**'],
        ['Identidad', 'Comprobada en cada contenedor [2]', 'Sin analizar', '**Falta**'],
        ['Pureza', 'Especificación aprobada del laboratorio', '99,8 %', 'Cumple'],
        ['Densidad y agua', 'Especificación aprobada del laboratorio', 'Informadas', 'Cumple'],
        ['Sellos y rótulos', 'Intactos y coinciden con el pedido', 'Tambores nuevos, bien sellados', 'Cumple'],
        ['**Dictamen**', 'Un dato crítico que falta basta para retener', '4 datos críticos sin respuesta', '**Cuarentena**'],
      ],
      nota: 'El límite de 0,10 % es el que la FDA reconoce en las monografías de la USP para estos materiales. Usa el de la farmacopea que aplique a tu laboratorio.',
    },
    referencia: {
      cita: 'U.S. Food and Drug Administration. Testing of glycerin, propylene glycol, maltitol solution, hydrogenated starch hydrolysate, sorbitol solution, and other high-risk drug components for diethylene glycol and ethylene glycol: guidance for industry. Rev 1 [Internet]. Silver Spring: FDA; 2023 [citado 30 dic 2026]. Sección III.',
      url: 'https://www.fda.gov/media/167974/download',
    },
    recursos: excel('matriz-de-recepcion-de-excipientes', 'Matriz de recepción de excipientes de riesgo', 'Revisa el certificado prueba por prueba. La hoja da el dictamen: liberar, retener o rechazar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: buscar tendencias en las quejas',
      intro: 'Una vez al mes, con el registro completo. Lo hace garantía de calidad con alguien que hable con los usuarios.',
      pasos: [
        p('Reúne todas las quejas del periodo', 'Files', 'Incluye las cerradas y las que «no proceden». Ahí se esconden las que se repiten.', 'Registro exportado, con fecha de corte'),
        p('Clasifica con las palabras del usuario', 'Tag', 'Usa pocos motivos y claros: «no pude abrirlo» dice más que «tapa». Si una queja no cabe, agrega un motivo.', 'Motivo asignado a cada queja'),
        p('Cuenta por producto y motivo', 'BarChart3', 'Compara con un umbral fijado antes de contar. Desde ese número, el motivo se investiga aunque cada caso cumpla la especificación.', 'Tabla de tendencia con su umbral'),
        p('Mira a quién le pasa', 'Users', 'Cruza con edad, presentación, lote o ciudad. Anota también lo que el registro no puede decir.', 'Grupo afectado y límites del dato'),
        p('Lleva el dato a quien puede cambiarlo', 'Route', 'Si el motivo es el envase, invita a desarrollo de empaques y al proveedor. Pide una prueba pequeña y con fecha.', 'Acta con responsable y fecha'),
        p('Responde y vuelve a medir', 'RefreshCw', 'Cuéntales a los usuarios qué va a pasar. Repite la cuenta después del cambio.', 'Respuesta enviada y tendencia nueva'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tablero del trimestre: el mismo registro, leído dos veces',
      alt: 'El indicador de cierre estaba en 100 %. La tendencia mostraba 31 quejas por el mismo motivo y ninguna había llegado a empaques.',
      columnas: ['Dato', 'Valor', 'Qué revela', 'Qué pide hacer'],
      filas: [
        ['Quejas cerradas a tiempo', '31 de 31', 'Rapidez, no solución', 'Medir también las que se repiten'],
        ['Mismo motivo: no pude abrir el frasco', '**31**', 'Un problema recurrente', 'Investigar como tendencia'],
        ['De personas mayores de 65 años', '**24 (77 %)**', 'A quién le cuesta más', 'Probar con ese grupo'],
        ['Que llegaron a desarrollo de empaques', '**0**', 'El proceso no llega a quien decide', 'Invitar a empaques y al proveedor'],
        ['Personas que no llamaron', 'No se sabe', 'El límite del registro', 'Decirlo en el informe'],
      ],
      nota: 'La tendencia se busca aunque cada queja, por separado, esté bien respondida. Datos inventados.',
    },
    recursos: excel('registro-y-tendencia-de-quejas', 'Registro y tendencia de quejas', 'Un registro con 31 quejas de ejemplo y un tablero que cuenta por motivo, calcula a quién le pasa y avisa cuando se supera el umbral.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: redactar una no conformidad',
      intro: 'Vale para una planta, un depósito o un servicio farmacéutico. El resultado debe poder leerse sin que nadie lo explique.',
      pasos: [
        p('Busca el requisito', 'BookOpen', 'Encuentra la frase exacta en la norma, la etiqueta, el procedimiento o el compromiso con el usuario. Si no existe, tienes una observación.', 'Documento y numeral'),
        p('Escribe el hecho', 'FileText', 'Cuenta qué pasó, cuántas veces, dónde y cuándo. Sin adjetivos, sin causas y sin nombres de personas.', 'Cantidad, lugar y fecha'),
        p('Señala la evidencia', 'FileSearch', 'Anota el registro, la foto o la medición que lo demuestra. Verifica que el método de medir sea confiable.', 'Código del registro consultado'),
        p('Protege primero', 'ShieldCheck', 'Retén el producto, llama al usuario o corrige la entrega. La corrección no espera al análisis de causa.', 'Corrección con hora y responsable'),
        p('Calcula el indicador del periodo', 'Calculator', 'Separa el caso del conjunto: eficacia frente a la meta y eficiencia frente al recurso. Escribe las dos cosas.', 'Indicadores con su fórmula'),
        p('Haz la prueba del lector', 'Users', 'Pide a dos personas de áreas distintas que lo lean. Si entienden cosas diferentes, corrige el texto.', 'Versión final revisada'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Matriz de no conformidades del programa de entregas',
      alt: 'Cada fila une el requisito, su origen, el hecho y la evidencia. Lo que no tiene requisito escrito queda como observación.',
      columnas: ['Requisito', 'De dónde sale', 'Qué pasó', 'Evidencia', 'Se registra como'],
      filas: [
        ['Entregar en la franja confirmada', 'Compromiso con cada usuario', '8 de 400 entregas llegaron tarde en abril', 'Hora de entrega firmada', '**No conformidad**'],
        ['Llamar antes de salir', 'Procedimiento de entregas', 'En una ruta acompañada no se hizo ninguna llamada', 'Registro del acompañamiento', '**No conformidad**'],
        ['Caja cerrada y seca', 'Se da por entendido', 'Una caja llegó mojada', 'Foto en la puerta', '**Defecto**: afecta el uso previsto'],
        ['Ninguno escrito', '—', 'Un usuario pidió mensajes en vez de llamadas', 'Llamada de seguimiento', '**Observación**: evaluar si se vuelve requisito'],
      ],
      nota: 'La primera fila es la del caso de Libia. Las demás son ejemplos para que veas la diferencia.',
    },
    recursos: excel('matriz-de-no-conformidades-e-indicadores', 'Matriz de no conformidades e indicadores', 'Registra requisito, hecho y evidencia. La segunda hoja calcula eficacia y eficiencia de cada mes y te dice qué palabra usar.'),
  },
];

/** Une cada clase con su procedimiento, su matriz y su Excel. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos, referencia } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura], ...(referencia ? { referencias: [...c.referencias, referencia] } : {}) };
};
