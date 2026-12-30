"""Los siete Excel de la unidad 2 de Gestión de Calidad. Uso: python3 scripts/matrices/gestion-calidad-2.py

Los casos son los de cada clase (contenido/experiencias/gestion-calidad-texto-2).
"""
from datetime import date

from openpyxl.chart import LineChart, Reference

from libro import AMBAR, AZUL, ROJO, TURQUESA, Libro, centro, izq, letra

F1 = 8  # primera fila libre después del encabezado


def dato(ws, fila, texto, valor, formato='General'):
    """Un parámetro de la hoja: rótulo en A, valor en B."""
    ws.cell(fila, 1, texto).font = letra(10, True)
    ws.cell(fila, 1).alignment = izq
    c = ws.cell(fila, 2, valor)
    c.font, c.alignment, c.number_format = letra(11, True, AZUL), centro, formato
    ws.row_dimensions[fila].height = 22


def inventario():
    b = Libro('inventario-normativo', 'Inventario normativo', 'EDV-GC-07', [
        ('Escribe el alcance', 'Arriba va lo que hace la empresa, con verbos: recibe, almacena, distribuye. También lo que no hace.'),
        ('Una fila por documento', 'Escribe el tipo: ley, decreto, resolución, guía o proyecto. Compara siempre con el texto oficial.'),
        ('Responde las dos preguntas', '¿Está derogada completa? ¿Regula algo que ustedes hacen? Con eso la hoja calcula el destino.'),
        ('Anota qué la modificó', 'Una norma puede seguir viva y haber perdido artículos. Escribe cuáles y con qué norma cambiaron.'),
        ('Pon responsable y fecha', 'La hoja avisa cuando pasan los días que definas arriba sin volver a comprobar.'),
        ('Borra lo que no aplica', 'Lo que queda en «Histórico» se conserva con su reemplazo. Lo que no te aplica sale de la carpeta.'),
    ], 'Ninguna norma pide este formato: es una práctica recomendada. Las filas del ejemplo se comprobaron en diciembre de 2026. Verifica la vigencia en la página de cada entidad antes de usarlas.')
    d = date(2026, 12, 30)
    ejemplo = [
        ('Decreto 780 de 2016', 'Decreto', 'No', 'Sí', 'Tener un sistema de gestión de la calidad', 'Secretaría de salud', 'Recogió el contenido del Decreto 2200 de 2005', 'Calidad', d),
        ('Resolución 1403 de 2007', 'Resolución', 'No', 'Sí', 'Inspeccionar lo que llega, dejar acta y comunicar lo que no cumple', 'Secretaría de salud', 'Resolución 2955 de 2007', 'Calidad', d),
        ('Resolución 2955 de 2007', 'Resolución', 'No', 'Sí', 'Aplicar los numerales que cambió del manual', 'Secretaría de salud', 'Se lee junto con la 1403', 'Calidad', d),
        ('Decreto 677 de 1995', 'Decreto', 'No', 'Sí', 'No tener ni vender productos alterados o fraudulentos, e informar', 'Secretaría de salud e INVIMA', 'Decreto 334 de 2022, Decreto 1474 de 2023 y otros', 'Calidad', d),
        ('Decreto 1474 de 2023', 'Decreto', 'No', 'Sí', 'Actualizar la lista de registros: ya no vencen a los diez años', 'El INVIMA lleva los registros', '', 'Compras', d),
        ('Ley 9 de 1979', 'Ley', 'No', 'Sí', 'Conocer las medidas de seguridad que puede tomar la autoridad', 'Secretaría de salud e INVIMA', 'Tiene modificaciones posteriores', 'Calidad', d),
        ('Decreto 2200 de 2005', 'Decreto', 'Sí', 'Sí', '', '', 'Se lee hoy en el Decreto 780 de 2016', 'Calidad', d),
        ('Resolución 1160 de 2016', 'Resolución', 'No', 'No', 'Es para quien fabrica', 'INVIMA', 'Resolución 2190 de 2020 (plazos)', 'Calidad', d),
        ('Guía de BPM de la OMS, 2014', 'Guía', 'No', 'No', 'Es una recomendación', '', '', 'Calidad', d),
        ('Proyecto de decreto en consulta', 'Proyecto', 'No', 'Sí', 'Todavía no obliga', '', '', 'Calidad', d),
    ]
    for nombre, filas in (('Ejemplo', ejemplo), ('Formato', [()] * 25)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [30, 14, 13, 13, 36, 24, 32, 15, 15, 24, 18], ej)
        dato(ws, F1, 'Qué hace la empresa', '')
        ws.merge_cells(start_row=F1, start_column=2, end_row=F1, end_column=7)
        ws.cell(F1, 2, 'Recibe, almacena y distribuye. No fabrica, no dispensa y no tiene registros a su nombre.' if ej else '').alignment = izq
        dato(ws, F1 + 1, 'Volver a comprobar cada (días)', 180)
        a, z = b.tabla(ws, F1 + 3, ['Documento', 'Tipo', '¿Derogada completa?', '¿Regula lo que hacemos?', 'Qué hacer aquí', 'A quién se responde', 'Qué la modificó', 'Responsable', 'Última comprobación', 'Destino', 'Aviso'], filas, {
            10: lambda f: f'=IF(A{f}="","",IF(B{f}="","Falta el tipo",IF(B{f}="Proyecto","En consulta",IF(B{f}="Guía","Guías",IF(C{f}="","Falta comprobar vigencia",IF(C{f}="Sí","Histórico",IF(D{f}="","Falta decidir si aplica",IF(D{f}="Sí","INVENTARIO","No aplica: sale"))))))))',
            11: lambda f: f'=IF(OR(A{f}="",J{f}<>"INVENTARIO"),"",IF(I{f}="","Sin comprobar",IF(TODAY()-I{f}>$B${F1 + 1},"COMPROBAR DE NUEVO","Al día")))'},
            (2, 3, 4, 8, 9), 34 if ej else 26, {9: 'dd/mm/yyyy'})
        b.lista(ws, f'B{a}:B{z}', ['Ley', 'Decreto', 'Resolución', 'Guía', 'Proyecto'])
        b.lista(ws, f'C{a}:D{z}', ['Sí', 'No'])
        b.color(ws, f'J{a}:J{z}', f'$J{a}="INVENTARIO"', TURQUESA)
        b.color(ws, f'J{a}:J{z}', f'LEFT($J{a},5)="Falta"', ROJO)
        b.color(ws, f'J{a}:J{z}', f'OR($J{a}="Histórico",$J{a}="En consulta",$J{a}="Guías")', AMBAR)
        b.color(ws, f'K{a}:K{z}', f'OR($K{a}="COMPROBAR DE NUEVO",$K{a}="Sin comprobar")', ROJO)
    b.guardar()


def registro():
    b = Libro('matriz-de-verificacion-de-registro-sanitario', 'Verificación de registro sanitario', 'EDV-GC-08', [
        ('Identifica la oferta', 'Producto, número de registro, proveedor y fecha. Guarda la consulta del registro.'),
        ('Lee el registro completo', 'Hasta la modalidad y el estado. El número por sí solo no dice si se puede vender en Colombia.'),
        ('Compara cada dato', 'Escribe lo que dice el registro y lo que ves en la caja. Marca Cumple, No cumple o Falta.'),
        ('Lee el dictamen', 'Un solo No cumple detiene la compra. Un dato que falta la deja en espera. Una alerta pide otra mirada.'),
        ('Si hay sospecha, no lo devuelvas', 'Separa e identifica la muestra, y consulta a la autoridad antes de moverla.'),
        ('Lleva el registro de sospechosos', 'En la otra hoja, la causa que marcas dice si la descripción corresponde a alterado o a fraudulento. La calificación definitiva es de la autoridad.'),
    ], 'Base normativa: Decreto 677 de 1995, artículos 2 y 77, y manual de la Resolución 1403 de 2007 (recepción). Verifica la versión vigente.')
    crit = ['Proveedor autorizado', 'El registro existe', 'Estado: activo', 'Modalidad: permite vender en Colombia', 'Titular', 'Fabricante', 'Composición y concentración', 'Forma farmacéutica', 'Presentación', 'Vida útil', 'Lote y vencimiento iguales en caja y blíster', 'Precio']
    ej_datos = [('Carta del titular o autorización', 'No la tiene', 'No cumple'), ('Consulta del INVIMA', 'Existe', 'Cumple'), ('Activo', 'Activo', 'Cumple'), ('**Fabricar y exportar**', 'La ofrecen en Barranquilla', 'No cumple'), ('Laboratorio nacional', 'El mismo', 'Cumple'), ('Laboratorio nacional', 'El mismo', 'Cumple'), ('Amoxicilina 875 mg con ácido clavulánico 125 mg', 'Lo mismo', 'Cumple'), ('Tableta', 'Tableta', 'Cumple'), ('Caja con dos blísteres', 'Caja con dos blísteres', 'Cumple'), ('Dos años', 'Vence en 14 meses', 'Cumple'), ('No aplica', 'Iguales', 'Cumple'), ('Precio de compras anteriores', 'La mitad', 'Alerta')]
    for nombre in ('Ejemplo', 'Formato'):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [38, 38, 34, 16, 42], ej)
        a, z = F1 + 3, F1 + 2 + len(crit)
        n = lambda v: f'COUNTIF(D{a}:D{z},"{v}")'
        b.dictamen(ws, F1, 'Dictamen', f'=IF({n("No cumple")}>0,"NO COMPRAR. "&{n("No cumple")}&" criterio(s) no cumplen. Si hay sospecha de fraude, informa.",IF(COUNTBLANK(D{a}:D{z})>0,"SIN TERMINAR. Quedan "&COUNTBLANK(D{a}:D{z})&" criterios.",IF({n("Falta")}>0,"EN ESPERA. Faltan "&{n("Falta")}&" datos: pídelos por escrito.",IF({n("Alerta")}>0,"REVISAR DE NUEVO. Hay "&{n("Alerta")}&" alerta(s) sin explicar.","SE PUEDE COMPRAR. Revisa cada lote al recibirlo."))))', 5, ('NO COMPRAR', 'SIN', 'EN ESPERA', 'REVISAR'), 'SE PUEDE')
        b.tabla(ws, F1 + 2, ['Qué se comprueba', 'Lo que dice el registro o el documento', 'Lo que se ve en la caja', 'Resultado', 'Qué se hizo'],
                [(c, *((v[0].replace('**', ''), v[1], v[2]) if ej else ())) for c, v in zip(crit, ej_datos)], centradas=(4,), alto=26)
        b.lista(ws, f'D{a}:D{z}', ['Cumple', 'No cumple', 'Falta', 'Alerta'])
        b.color(ws, f'D{a}:D{z}', f'OR($D{a}="No cumple",$D{a}="Falta")', ROJO)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Alerta"', AMBAR)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Cumple"', TURQUESA)
        if ej:
            for f, t in ((a, 'Se anotó quién ofreció, qué y cuándo.'), (a + 3, 'No se compró. Se avisó a la secretaría de salud y al INVIMA.')):
                ws.cell(f, 5, t).alignment = izq
    causas = [('Venció', 'Alterado'), ('No se conservó como debía', 'Alterado'), ('Sello roto o contenido cambiado', 'Alterado'), ('No tiene registro', 'Fraudulento'), ('Imita a otro producto', 'Fraudulento'), ('Lo vende alguien no autorizado', 'Fraudulento'), ('Empaque distinto al autorizado', 'Fraudulento')]
    ws = b.hoja('Registro de sospechosos', [13, 32, 16, 32, 20, 26, 28, 16], False, 'Una fila por producto separado. Describe lo que viste: la calificación definitiva es de la autoridad.')
    casos = [('', '', '', '', None, '', '', '')] * 20
    a, z = b.tabla(ws, F1, ['Fecha', 'Producto y lote', 'Cantidad', 'Qué se encontró', 'Cómo lo llama el decreto', 'Dónde quedó separado', 'A quién se avisó', 'Fecha del aviso'], casos,
                   {5: lambda f: '=IF(D%d="","",IF(OR(%s),"Alterado",IF(OR(%s),"Fraudulento","Consultar")))' % (f, ','.join(f'D{f}="{c}"' for c, k in causas if k == 'Alterado'), ','.join(f'D{f}="{c}"' for c, k in causas if k == 'Fraudulento'))}, (1, 3, 8), 24, {1: 'dd/mm/yyyy', 8: 'dd/mm/yyyy'})
    b.lista(ws, f'D{a}:D{z}', [c for c, _ in causas])
    b.color(ws, f'E{a}:E{z}', f'$E{a}="Fraudulento"', ROJO)
    b.color(ws, f'E{a}:E{z}', f'$E{a}="Alterado"', AMBAR)
    b.guardar()


def cambios():
    b = Libro('hoja-de-decision-de-cambios', 'Hoja de decisión de cambios', 'EDV-GC-09', [
        ('Nombra el cambio completo', 'Lo que cambia y lo que arrastra: «otro proveedor de celulosa, con otro tamaño de partícula».'),
        ('Ubica la familia', 'De la empresa, de la calidad, de la seguridad y eficacia, o ninguna.'),
        ('Busca la clase en la guía', 'La clase la dice la guía vigente del INVIMA para ese tipo de medicamento, no esta hoja. Escribe el numeral.'),
        ('Lee si se puede aplicar', 'La hoja traduce la clase: ya, al recibir el acto o solo con aprobación. Los lotes de estudio se retienen.'),
        ('Haz la cuenta del inventario', 'En «Inventario», escribe los meses que cubres. La hoja los compara con el plazo más largo.'),
        ('Cierra la brecha', 'Si faltan meses, consigue inventario antes de radicar. Si habrá faltantes, se informa al INVIMA.'),
    ], 'Base normativa: Decreto 334 de 2022, artículos 5 a 8, con los ajustes de los Decretos 322 y 1474 de 2023. La clasificación de cada cambio está en las guías del INVIMA. Verifica la versión vigente.')
    clases = ['Sin impacto', 'Menor: notificación', 'Menor: automática', 'Moderado', 'Mayor', 'Seguridad urgente', 'No es sanitario', 'Por confirmar']
    ejemplo = [
        (1, 'Advertencia nueva en el inserto, por una alerta internacional', 'Seguridad y eficacia', 'Seguridad urgente', '', 'Alerta y texto propuesto del inserto', None, 'Hoy se pidió la reunión con el INVIMA'),
        (2, 'Granulador nuevo para la misma tableta', 'Calidad', 'Por confirmar', '', 'Validación, disolución comparada y estabilidad', None, 'El miércoles se fabrica solo para estudio. Los lotes se retienen'),
        (3, 'Nueva dirección de la oficina. La planta no se mueve', 'Administrativo-legal', 'Por confirmar', '', 'Documento con la nueva dirección', None, 'Confirmar en la guía si basta una notificación'),
        (4, 'Estibas de otro color en la bodega', 'Ninguna', 'No es sanitario', '', 'Control interno de la bodega', None, 'Se puede hacer. Queda escrito por qué'),
    ]
    for nombre, filas in (('Ejemplo', ejemplo), ('Formato', [()] * 15)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [14, 42, 20, 20, 22, 34, 34, 40], ej)
        a, z = b.tabla(ws, F1, ['Prioridad', 'Qué cambia', 'Familia', 'Clase según la guía', 'Numeral de la guía', 'Con qué se sostiene', '¿Se puede aplicar?', 'Respuesta al área'], filas, {
            7: lambda f: f'=IF(B{f}="","",IF(OR(D{f}="",D{f}="Por confirmar"),"NO TODAVÍA. Falta la clase en la guía",IF(OR(D{f}="Moderado",D{f}="Mayor"),"NO. Solo con aprobación",IF(D{f}="Menor: automática","AL RECIBIR EL ACTO",IF(D{f}="Seguridad urgente","CON ACUERDO PREVIO. Solicitud en el mes siguiente",IF(D{f}="Menor: notificación","SÍ. Notifica a más tardar en un año","SÍ. Déjalo documentado"))))))'}, (1, 3, 4, 5), 48 if ej else 32)
        b.lista(ws, f'C{a}:C{z}', ['Administrativo-legal', 'Calidad', 'Seguridad y eficacia', 'Ninguna'])
        b.lista(ws, f'D{a}:D{z}', clases)
        b.color(ws, f'G{a}:G{z}', f'LEFT($G{a},2)="NO"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'LEFT($G{a},2)="SÍ"', TURQUESA)
        b.color(ws, f'G{a}:G{z}', f'OR(LEFT($G{a},2)="AL",LEFT($G{a},3)="CON")', AMBAR)
    for nombre, lleno in (('Inventario (ejemplo)', True), ('Inventario', False)):
        ws = b.hoja(nombre, [46, 18, 60], lleno, 'El caso de la celulosa, con el plazo más largo. Datos inventados.' if lleno else None)
        filas = [('Meses de materia prima', 3 if lleno else '', 'Lo que tienes comprado y sirve para el proceso aprobado'), ('Meses de producto terminado', 2 if lleno else '', 'Lo que ya está fabricado y liberado'), ('Meses de estudio del INVIMA', 6, 'Hasta 3 para riesgo moderado y hasta 6 para riesgo mayor'), ('Meses para responder un requerimiento', 1, 'Un mes. El plazo del INVIMA se detiene mientras tanto'), ('Meses de prórroga', 1, 'Se puede pedir un mes más')]
        a, z = b.tabla(ws, F1, ['Dato', 'Meses', 'Qué significa'], filas, centradas=(2,), alto=26)
        for i, (t, fx) in enumerate((('Inventario que cubres', f'=SUM(B{a}:B{a + 1})'), ('Plazo más largo', f'=SUM(B{a + 2}:B{z})'), ('Meses que faltan', f'=MAX(0,B{z + 3}-B{z + 2})')), z + 2):
            dato(ws, i, t, fx, '0.0')
        b.dictamen(ws, z + 6, 'Lectura', f'=IF(COUNT(B{a}:B{a + 1})<2,"Escribe los meses de inventario.",IF(B{z + 4}>0,"NO ALCANZA. Faltan "&B{z + 4}&" meses: consíguelos antes de radicar.","ALCANZA, si todo sale dentro del plazo."))', 3, 'NO ALCANZA', 'ALCANZA')
    b.guardar()


def autoinspeccion():
    b = Libro('informe-de-autoinspeccion', 'Informe de autoinspección y plan de acción', 'EDV-GC-10', [
        ('Escribe el alcance', 'Áreas revisadas, equipo y fecha. También lo que no se alcanzó a revisar.'),
        ('Copia el numeral y la letra', 'Salen de la guía de inspección: anexo 3 para todos, anexo 4 para estériles. Si subes la letra, explica por qué.'),
        ('Protege primero', 'Si hay producto que pudo afectarse, se retiene antes de seguir la visita.'),
        ('Lee la fecha límite', 'La hoja suma los días que tu procedimiento da a cada letra. Los del ejemplo son nuestros: cámbialos.'),
        ('Escribe la causa', 'No la persona. Pregunta qué permitió que pasara.'),
        ('Cierra con un dato', 'La hoja no acepta el cierre sin el dato que muestra que el problema dejó de ocurrir.'),
    ], 'Base normativa: Resolución 1160 de 2016, capítulo de autoinspección y guías de los anexos 3 y 4. Los días de respuesta no están en la norma: los fija tu procedimiento.')
    d = date(2026, 5, 12)
    ejemplo = [
        (1, 'Una persona revisa viales desde las seis, sin descansos registrados', 'Anexo 4, numeral 17.8', 'Crítico', d, 'Turnos con descanso. Dos lotes se vuelven a revisar', 'El turno no tenía relevo', 'Jefe de producción', None, '', ''),
        (2, 'Parada de nueve minutos en el llenado, sin registro ni aprobación', 'Anexo 3, capítulo 16', 'Crítico', d, 'Lote retenido y desviación abierta', 'El formato no tenía dónde anotar paradas cortas', 'Jefe de producción', None, '', ''),
        (3, 'Examen de la vista vencido hace un mes', 'Anexo 4, numeral 17.6', 'Mayor', d, 'Otra persona revisa mientras tanto', 'Nadie recibía aviso del vencimiento', 'Talento humano', None, '', ''),
        (4, 'Perfil de cargo sin suplente', 'Anexo 3, numeral 9.3.2', 'Menor', d, 'Se completa el perfil', 'El perfil se copió de otro cargo', 'Talento humano', None, '', ''),
    ]
    for nombre, filas in (('Ejemplo', ejemplo), ('Formato', [()] * 20)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [22, 36, 20, 12, 14, 30, 30, 20, 14, 14, 34, 22], ej)
        for i, (k, v) in enumerate((('Días para un crítico', 1), ('Días para un mayor', 7), ('Días para un menor', 30))):
            dato(ws, F1 + i, k, v)
        dato(ws, F1 + 3, 'Fecha de hoy', d if ej else '=TODAY()', 'dd/mm/yyyy')
        ws.merge_cells(start_row=F1, start_column=3, end_row=F1, end_column=12)
        ws.merge_cells(start_row=F1 + 1, start_column=3, end_row=F1 + 1, end_column=12)
        ws.cell(F1, 3, 'Se revisó: ' + ('inspección visual, personal y línea de llenado.' if ej else '')).font = letra(10, True)
        ws.cell(F1 + 1, 3, 'No se alcanzó a revisar: ' + ('bodega de material de empaque. Queda para junio.' if ej else '')).font = letra(10, True)
        a, z = b.tabla(ws, F1 + 5, ['N.º', 'Hallazgo', 'Numeral', 'Letra', 'Fecha', 'Qué se hizo ya', 'Causa', 'Responsable', 'Fecha límite', 'Fecha de cierre', 'Dato que muestra que funcionó', 'Estado'], filas, {
            9: lambda f: f'=IF(OR(D{f}="",E{f}=""),"",E{f}+IF(D{f}="Crítico",$B${F1},IF(D{f}="Mayor",$B${F1 + 1},$B${F1 + 2})))',
            12: lambda f: f'=IF(B{f}="","",IF(D{f}="","Falta la letra",IF(J{f}<>"",IF(K{f}="","NO SE CIERRA: falta el dato","Cerrado"),IF(E{f}="","Falta la fecha",IF($B${F1 + 3}>I{f},"VENCIDO","En plazo")))))'},
            (1, 3, 4, 5, 10), 46 if ej else 30, {5: 'dd/mm/yyyy', 9: 'dd/mm/yyyy', 10: 'dd/mm/yyyy'})
        b.lista(ws, f'D{a}:D{z}', ['Crítico', 'Mayor', 'Menor'])
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Crítico"', ROJO)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Mayor"', AMBAR)
        b.color(ws, f'L{a}:L{z}', f'OR($L{a}="VENCIDO",LEFT($L{a},2)="NO",LEFT($L{a},5)="Falta")', ROJO)
        b.color(ws, f'L{a}:L{z}', f'$L{a}="Cerrado"', TURQUESA)
        ws.cell(z + 2, 1, 'Resumen').font = letra(11, True, AZUL)
        for i, k in enumerate(('Crítico', 'Mayor', 'Menor'), z + 3):
            dato(ws, i, k, f'=COUNTIF(D{a}:D{z},"{k}")')
        dato(ws, z + 6, 'Sin cerrar', f'=COUNTIF(B{a}:B{z},"?*")-COUNTIF(L{a}:L{z},"Cerrado")')
    b.guardar()


def control():
    b = Libro('hoja-de-control-en-proceso', 'Hoja de control en proceso', 'EDV-GC-11', [
        ('Copia los límites', 'Salen del proceso validado. Escribe el objetivo y los dos límites antes de arrancar.'),
        ('Escribe la regla', 'Cuántas subidas o bajadas seguidas obligan a avisar y a parar. Debe estar aprobada por calidad.'),
        ('Anota en el momento', 'Hora, promedio e iniciales. No al final del turno, de memoria.'),
        ('Mira la gráfica', 'Pregunta qué está cambiando, no solo si está dentro.'),
        ('Haz lo que diga la última columna', 'SEGUIR, AVISAR o PARAR. Si paras, separa lo producido desde el último dato bueno.'),
        ('Anota causa y ajuste', 'Quién autorizó, qué se ajustó y los datos después del ajuste.'),
    ], 'Base normativa: la Resolución 1160 de 2016 pide registrar e investigar cualquier variación. La regla de 4 y 5 puntos es del ejemplo, no de la norma: defínela con tu equipo.')
    datos = [('11:30 p. m.', 351), ('12:00 a. m.', 352), ('12:30 a. m.', 354), ('1:00 a. m.', 357), ('1:30 a. m.', 361), ('2:00 a. m.', 364)]
    for nombre, filas in (('Ejemplo', [(h, v, None, None, None, None, None, '') for h, v in datos]), ('Formato', [()] * 24)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [30, 14, 14, 14, 16, 18, 16, 34], ej)
        for i, (k, v) in enumerate((('Objetivo', 350), ('Límite inferior', 332.5), ('Límite superior', 367.5), ('Seguidos para avisar', 4), ('Seguidos para parar', 5))):
            dato(ws, F1 + i, k, v if ej or i > 2 else '')
        ws.merge_cells(start_row=F1, start_column=3, end_row=F1, end_column=8)
        ws.cell(F1, 3, 'Dato y unidad: ' + ('peso promedio de 20 cápsulas, en miligramos' if ej else '')).font = letra(10, True)
        t = F1 + 6
        prim = t + 1
        def seguidas(f, op):
            return '=IF(B%d="","",0)' % f if f == prim else '=IF(B{0}="","",IF(AND(ISNUMBER(B{1}),B{0}{2}B{1}),N({3}{1})+1,0))'.format(f, f - 1, op, 'E' if op == '>' else 'F')
        a, z = b.tabla(ws, t, ['Hora', 'Promedio', 'Límite inferior', 'Límite superior', 'Subidas seguidas', 'Bajadas seguidas', 'Qué hacer', 'Qué se encontró y quién autorizó'], filas, {
            3: lambda f: f'=IF(B{f}="",NA(),$B${F1 + 1})', 4: lambda f: f'=IF(B{f}="",NA(),$B${F1 + 2})',
            5: lambda f: seguidas(f, '>'), 6: lambda f: seguidas(f, '<'),
            7: lambda f: f'=IF(B{f}="","",IF(OR(B{f}<$B${F1 + 1},B{f}>$B${F1 + 2},MAX(E{f}:F{f})>=$B${F1 + 4}),"PARAR",IF(MAX(E{f}:F{f})>=$B${F1 + 3},"AVISAR","SEGUIR")))'}, (1, 2), 22, {2: '0.0', 3: '0.0', 4: '0.0'})
        for col in 'CD':  # sin dato todavía: la gráfica no dibuja y la celda no muestra #N/A
            from openpyxl.formatting.rule import FormulaRule
            ws.conditional_formatting.add(f'{col}{a}:{col}{z}', FormulaRule(formula=[f'ISNA({col}{a})'], font=letra(10, False, 'F0F3FD')))
        b.color(ws, f'G{a}:G{z}', f'$G{a}="PARAR"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="AVISAR"', AMBAR)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="SEGUIR"', TURQUESA)
        if ej:
            ws.cell(z, 8, 'Se paró a las 2:07. Una pieza que aprieta el polvo se estaba ajustando sola.').alignment = izq
            ws.row_dimensions[z].height = 44
        g = LineChart()
        g.title, g.height, g.width = 'Promedio y límites', 8.5, 26
        g.add_data(Reference(ws, min_col=2, max_col=4, min_row=t, max_row=z), titles_from_data=True)
        g.set_categories(Reference(ws, min_col=1, min_row=a, max_row=z))
        for s, c, w, m in zip(g.series, (AZUL, ROJO, ROJO), (28000, 16000, 16000), ('circle', 'none', 'none')):
            s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth, s.marker.symbol = c, w, False, m
        if ej:
            g.y_axis.scaling.min, g.y_axis.scaling.max = 330, 370
        g.x_axis.delete = g.y_axis.delete = False
        g.legend.position = 'b'
        ws.add_chart(g, f'A{z + 2}')
    b.guardar()


def formula():
    b = Libro('revision-de-la-formula-medica', 'Revisión de la fórmula médica', 'EDV-GC-12', [
        ('Lee antes de ir al estante', 'Recorre la lista en orden. Marca Está, Falta, No cuadra o No aplica.'),
        ('Haz la cuenta', 'Escribe dosis, tomas al día y días. La hoja calcula la cantidad y la compara con la formulada.'),
        ('Mira qué llevaría cada toma', 'Escribe la concentración de cada frasco que tienes. Si dan distinto, no puedes escoger tú.'),
        ('Lee el dictamen', 'Con un solo dato que falte o no cuadre, no se dispensa todavía: se consulta a quien formuló.'),
        ('Anota la llamada', 'En «Consultas»: hora, con quién hablaste y qué respondió. Sin nombre del paciente.'),
        ('Busca lo que se repite', 'La hoja cuenta por motivo. Llévalo al comité o a la institución que formula.'),
    ], 'Base normativa: Decreto 780 de 2016, artículos 2.5.3.10.16, 2.5.3.10.18 y 2.5.3.10.19 (antes, artículos 17, 19 y 20 del Decreto 2200 de 2005). Los medicamentos de control especial tienen además un recetario propio.')
    lista = [('Quien formula, con sus datos de contacto', 'Hospital, con teléfono', 'Está'), ('Lugar y fecha', 'Pasto, con fecha de hoy', 'Está'), ('Nombre y documento del paciente', 'Legibles', 'Está'), ('Número de la historia clínica', 'Está', 'Está'), ('Tipo de usuario', 'Está', 'Está'), ('Nombre genérico', 'Amoxicilina', 'Está'), ('Concentración', 'En blanco', 'Falta'), ('Forma farmacéutica', 'Suspensión', 'Está'), ('Vía de administración', 'Oral', 'Está'), ('Dosis y frecuencia', '5 ml cada 8 horas', 'Está'), ('Duración del tratamiento', '7 días', 'Está'), ('Cantidad total, en números y letras', '105 ml', 'Está'), ('Indicaciones de quien formula', 'Agitar antes de usar', 'Está'), ('Vigencia de la fórmula', 'Vigente', 'Está'), ('Nombre, firma y registro profesional', 'Legibles', 'Está')]
    for nombre in ('Ejemplo', 'Formato'):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [46, 30, 16, 44], ej)
        a, z = F1 + 3, F1 + 2 + len(lista)
        mal, vac = f'(COUNTIF(C{a}:C{z},"Falta")+COUNTIF(C{a}:C{z},"No cuadra"))', f'COUNTBLANK(C{a}:C{z})'
        b.dictamen(ws, F1, 'Dictamen', f'=IF({mal}>0,"NO DISPENSAR TODAVÍA. Consultar "&{mal}&" dato(s) a quien formuló.",IF({vac}>0,"SIN TERMINAR. Quedan "&{vac}&" datos por leer.","SE PUEDE PREPARAR LA ENTREGA."))', 4, ('NO DISPENSAR', 'SIN'), 'SE PUEDE')
        b.tabla(ws, F1 + 2, ['Dato que debe traer la fórmula', 'Lo que dice', 'Resultado', 'Qué se hizo'], [(q, *((v, r) if ej else ())) for q, v, r in lista], centradas=(3,), alto=22)
        b.lista(ws, f'C{a}:C{z}', ['Está', 'Falta', 'No cuadra', 'No aplica'])
        b.color(ws, f'C{a}:C{z}', f'OR($C{a}="Falta",$C{a}="No cuadra")', ROJO)
        b.color(ws, f'C{a}:C{z}', f'$C{a}="Está"', TURQUESA)
        if ej:
            ws.cell(a + 6, 4, 'Se llamó al hospital. Respondieron: 250 mg por 5 ml. Llegó la fórmula corregida.').alignment = izq
            ws.row_dimensions[a + 6].height = 32
        k = z + 2
        b.rotulo(ws, k, 'La cuenta del tratamiento (líquidos de vía oral)', 4, AZUL)
        for i, (t, v) in enumerate((('Mililitros por toma', 5), ('Tomas al día', 3), ('Días', 7), ('Mililitros formulados', 105)), k + 1):
            dato(ws, i, t, v if ej else '')
        dato(ws, k + 5, 'Mililitros que se necesitan', f'=IF(COUNT(B{k + 1}:B{k + 3})<3,"",B{k + 1}*B{k + 2}*B{k + 3})')
        dato(ws, k + 6, 'Lectura', f'=IF(OR(B{k + 5}="",B{k + 4}=""),"",IF(B{k + 4}=B{k + 5},"Coincide","NO CUADRA: consultar"))')
        for i, (t, mg, ml) in enumerate((('Frasco 1: mg y ml de la etiqueta', 250, 5), ('Frasco 2: mg y ml de la etiqueta', 500, 5)), k + 7):
            dato(ws, i, t, mg if ej else '')
            ws.cell(i, 3, ml if ej else '').font, ws.cell(i, 3).alignment = letra(11, True, AZUL), centro
            ws.cell(i, 4, f'=IF(OR(B{i}="",C{i}="",$B${k + 1}=""),"","Cada toma llevaría "&ROUND(B{i}/C{i}*$B${k + 1},1)&" mg")').font = letra(10, True)
            ws.cell(i, 4).alignment = izq
    motivos = ['Falta la concentración', 'Falta la dosis o la frecuencia', 'Falta la duración o la cantidad', 'No se lee', 'La cantidad no cuadra', 'Falta la firma o el registro', 'Posible error de dosis', 'Otro']
    for nombre, filas in (('Consultas (ejemplo)', [(date(2026, *f), h, motivos[0], 'Hospital, consulta externa', 'Fórmula corregida', m) for f, h, m in (((1, 22), '10:15 a. m.', 12), ((2, 4), '3:40 p. m.', 7), ((2, 18), '6:20 p. m.', 9))] + [(date(2026, 3, 9), '5:05 p. m.', motivos[0], 'Hospital, servicio farmacéutico', 'Respondieron: 250 mg por 5 ml', 4)]), ('Consultas', [()] * 40)):
        ws = b.hoja(nombre, [30, 14, 32, 32, 44, 14], 'ejemplo' in nombre)
        b.rotulo(ws, F1, 'Motivos que se repiten', 6, AZUL)
        t = F1 + 3 + len(motivos)
        a, z = t + 1, t + len(filas)
        b.tabla(ws, F1 + 1, ['Motivo', 'Consultas'], [(m,) for m in motivos], {2: lambda f: f'=COUNTIF($C${a}:$C${z},A{f})'}, alto=20)
        b.color(ws, f'A{F1 + 2}:B{F1 + 1 + len(motivos)}', f'AND($B{F1 + 2}>0,$B{F1 + 2}=MAX($B${F1 + 2}:$B${F1 + 1 + len(motivos)}))', ROJO)
        b.tabla(ws, t, ['Fecha', 'Hora', 'Motivo', 'A quién se consultó', 'Qué respondió', 'Minutos'], filas, centradas=(1, 2, 6), alto=24, formatos={1: 'dd/mm/yyyy'})
        b.lista(ws, f'C{a}:C{z}', motivos)
    b.guardar()


def temperatura():
    b = Libro('riesgos-y-control-de-temperatura', 'Matriz de riesgos y registro de temperatura', 'EDV-GC-13', [
        ('Lista lo que puede salir mal', 'Hazlo con quienes hacen el trabajo. Una fila por situación, sin nombres de personas.'),
        ('Puntúa de 1 a 3', 'Probabilidad: 1 casi nunca, 2 a veces, 3 seguido. Daño: 1 se nota y se arregla, 2 afecta el servicio, 3 puede dañar a alguien.'),
        ('Ubica el punto de control', 'Empieza por los puntajes más altos. Lo más crítico suele ser lo que falla sin avisar.'),
        ('Registra mínima y máxima', 'Al abrir y al cerrar, y reinicia el termómetro. Escribe el número verdadero, aunque sea un nueve.'),
        ('Si se sale, escribe qué se hizo', 'La hoja no da el día por cerrado sin la explicación. Separa el producto y pregunta al fabricante.'),
        ('Revisa el indicador', 'Días en rango sobre días medidos. Mira también los días sin dato: un hueco no es un día bueno.'),
    ], 'Base normativa: Resolución 1403 de 2007, artículo 17 y manual, numerales 3.2 y 3.6. El intervalo de 2 a 8 °C es el que el manual recomienda para biológicos: usa el de la etiqueta de cada producto. La escala de 1 a 3 es de esta clase.')
    riesgos = [('Almacenamiento', 'Se va la luz y la insulina se calienta', 3, 3, None, 'Mínima y máxima al abrir y al cerrar', 'Hoja de temperatura', 'Responsable del turno'), ('Recepción', 'La insulina llega tibia', 2, 3, None, 'Abrir la caja antes de firmar', 'Acta de recepción', 'Quien recibe'), ('Dispensación', 'Se entrega otra concentración', 2, 3, None, 'Comparar con la fórmula antes de entregar', 'Registro de dispensación', 'Quien dispensa'), ('Almacenamiento', 'Se entrega un producto vencido', 1, 3, None, 'Revisión mensual por fecha', 'Lista de próximos a vencer', 'Dirección técnica'), ('Almacenamiento', 'Una caja queda en otro estante', 2, 1, None, 'Orden al cierre', 'No necesita', 'Responsable del turno')]
    for nombre, filas in (('Riesgos (ejemplo)', riesgos), ('Riesgos', [()] * 15)):
        ws = b.hoja(nombre, [20, 38, 14, 12, 14, 38, 26, 24], 'ejemplo' in nombre)
        a, z = b.tabla(ws, F1, ['Proceso', 'Qué puede salir mal', 'Probabilidad', 'Daño', 'Puntaje', 'Punto de control', 'Registro', 'Responsable'], filas, {5: lambda f: f'=IF(OR(C{f}="",D{f}=""),"",C{f}*D{f})'}, (1, 3, 4), 28)
        b.lista(ws, f'C{a}:D{z}', ['1', '2', '3'])
        b.color(ws, f'E{a}:E{z}', f'AND(ISNUMBER($E{a}),$E{a}>=6)', ROJO)
        b.color(ws, f'E{a}:E{z}', f'AND(ISNUMBER($E{a}),$E{a}>=3,$E{a}<6)', AMBAR)
    semana = [('Lunes', 3.4, 6.3, 4.8, 'Auxiliar 1', ''), ('Martes', 3.6, 6.9, 5.1, 'Auxiliar 2', ''), ('Miércoles', 3.2, 6.1, 4.6, 'Auxiliar 1', ''), ('Jueves', 3.5, 11.4, 5.0, 'Auxiliar 2', 'Corte de luz de siete horas. Insulinas separadas y consulta al fabricante.'), ('Viernes', 3.3, 6.5, 4.9, 'Auxiliar 1', '')]
    for nombre, filas in (('Temperatura (ejemplo)', semana), ('Temperatura', [()] * 31)):
        ej = 'ejemplo' in nombre
        ws = b.hoja(nombre, [30, 12, 12, 14, 24, 50, 26], ej)
        dato(ws, F1, 'Mínimo permitido (°C)', 2, '0.0')
        dato(ws, F1 + 1, 'Máximo permitido (°C)', 8, '0.0')
        a, z = F1 + 7, F1 + 6 + len(filas)
        med = f'SUMPRODUCT(--(LEN(G{a}:G{z})>0),--(G{a}:G{z}<>"Falta un dato"))'
        dato(ws, F1 + 2, 'Días medidos', f'={med}')
        dato(ws, F1 + 3, 'Días en rango', f'=COUNTIF(G{a}:G{z},"En rango")')
        dato(ws, F1 + 4, 'Indicador', f'=IF(B{F1 + 2}=0,"",B{F1 + 3}/B{F1 + 2})', '0%')
        b.tabla(ws, F1 + 6, ['Día', 'Mínima', 'Máxima', 'A las 8 a. m.', 'Responsable', 'Si se salió: qué pasó, cuánto duró y qué se separó', 'Lectura'], filas, {
            7: lambda f: f'=IF(COUNTA(A{f}:D{f})=0,"",IF(COUNT(B{f}:C{f})<2,"Falta un dato",IF(AND(B{f}>=$B${F1},C{f}<=$B${F1 + 1}),"En rango",IF(F{f}="","FUERA: falta explicar","Se salió, explicado"))))'}, (1, 2, 3, 4), 34 if ej else 22, {2: '0.0', 3: '0.0', 4: '0.0'})
        b.color(ws, f'G{a}:G{z}', f'OR(LEFT($G{a},5)="FUERA",$G{a}="Falta un dato")', ROJO)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="En rango"', TURQUESA)
    b.guardar()


for hacer in (inventario, registro, cambios, autoinspeccion, control, formula, temperatura):
    hacer()
