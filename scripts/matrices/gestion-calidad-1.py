"""Los seis Excel de la unidad 1 de Gestión de Calidad. Uso: python3 scripts/matrices/gestion-calidad-1.py

Los casos son los de cada clase (contenido/experiencias/gestion-calidad-texto-1).
"""
from datetime import date

from openpyxl.worksheet.datavalidation import DataValidation

from libro import AMBAR, AZUL, ROJO, TURQUESA, Libro, centro, izq, letra

F1 = 8  # primera fila libre después del encabezado


def cambios():
    b = Libro('matriz-impacto-de-cambios', 'Matriz de impacto del cambio', 'EDV-GC-01', [
        ('Describe el cambio', 'Qué cambia, desde cuándo y en qué se diferencia de lo aprobado. Una fila por cada área a la que le cambia el trabajo.'),
        ('Pregunta a cada área', 'Lo responde quien hace el trabajo: qué debe hacer antes de usar el material, el equipo o el método nuevo.'),
        ('Asigna y deja evidencia', 'Un responsable con nombre y cargo, y el registro que va a quedar.'),
        ('Recoge el acuse', 'Marca «Sí» solo cuando el área firmó que conoce el cambio y terminó su acción.'),
        ('Lee la decisión', 'Con una sola fila pendiente, la hoja dice BLOQUEADO. Garantía de calidad decide con la matriz completa.'),
        ('Comprueba el primer uso', 'Anota la prueba del primer lote o del primer turno. Si algo se aparta de lo aprobado, abre una desviación.'),
    ], 'Base normativa: Resolución 1160 de 2016 del Ministerio de Salud y Protección Social (control de cambios en el sistema de calidad). Verifica la versión vigente y tu procedimiento interno.')
    ejemplo = [
        ('Aluminio de otro proveedor, más delgado que el aprobado', 'Compras', 'Mantenimiento', 'Ajustar temperatura y presión de sellado al espesor nuevo', 'Jefe de mantenimiento', 'Registro de ajuste y prueba de sellado', 'No'),
        ('Aluminio de otro proveedor, más delgado que el aprobado', 'Compras', 'Control de calidad', 'Verificar el espesor en la recepción y programar la prueba de fuga', 'Jefe de control de calidad', 'Resultado de recepción', 'No'),
        ('Aluminio de otro proveedor, más delgado que el aprobado', 'Compras', 'Garantía de calidad', 'Evaluar el cambio y aprobarlo o rechazarlo', 'Jefe de garantía de calidad', 'Solicitud de cambio con decisión', 'No'),
        ('Aluminio de otro proveedor, más delgado que el aprobado', 'Compras', 'Producción', 'Mostrarle al turno cómo se ve un sello débil', 'Supervisora de empaque', 'Registro de entrenamiento', 'No'),
        ('Cambio de la resistencia de la blistera', 'Mantenimiento', 'Producción', 'Verificar la temperatura real antes de arrancar', 'Supervisora de empaque', 'Control en proceso', 'No'),
        ('Operador que viene de otra línea', 'Producción', 'Producción', 'Acompañarlo en su primer turno', 'Supervisora de empaque', 'Registro de acompañamiento', 'No'),
    ]
    for nombre, filas in (('Ejemplo', ejemplo), ('Formato', [()] * 15)):
        ws = b.hoja(nombre, [5, 30, 15, 18, 34, 21, 25, 11, 13, 14], nombre == 'Ejemplo')
        a, z = F1 + 3, F1 + 2 + len(filas)
        total = f'SUMPRODUCT(--(LEN(D{a}:D{z})>0))'
        listas = f'COUNTIFS(D{a}:D{z},"?*",H{a}:H{z},"Sí")'
        b.dictamen(ws, F1, 'Decisión', f'=IF({total}=0,"Escribe al menos un área afectada.",IF({listas}={total},"LIBRE PARA USAR. Todas las áreas dieron su acuse.","BLOQUEADO. Faltan "&({total}-{listas})&" de "&{total}&" acuses."))', 10, 'BLOQUEADO', 'LIBRE')
        b.tabla(ws, F1 + 2, ['N.º', 'Qué cambia', 'Quién lo origina', 'Área afectada', 'Qué debe hacer antes de usarlo', 'Responsable', 'Evidencia', 'Acuse', 'Fecha del acuse', 'Estado'],
                [(i, *f) for i, f in enumerate(filas, 1)], {10: lambda f: f'=IF(D{f}="","",IF(H{f}="Sí","Listo","Pendiente"))'}, (1, 8, 9), 44 if filas[0] else 32, {9: 'dd/mm/yyyy'})
        b.lista(ws, f'H{a}:H{z}', ['Sí', 'No'])
        b.color(ws, f'J{a}:J{z}', f'$J{a}="Pendiente"', ROJO)
        b.color(ws, f'J{a}:J{z}', f'$J{a}="Listo"', TURQUESA)
    b.guardar()


def estratificacion():
    b = Libro('hoja-de-estratificacion-de-defectos', 'Hoja de estratificación de defectos', 'EDV-GC-02', [
        ('Define el defecto', 'Escribe el límite que separa lo bueno de lo malo. Dos personas deben clasificar igual la misma unidad.'),
        ('Cuenta por origen', 'Boquilla, molde, turno o rollo. Anota también los ceros: un vacío no dice si nadie contó.'),
        ('Lee la señal', 'La hoja compara cada origen con el promedio. El umbral de 2 veces es un punto de partida: ajústalo con tu equipo. No es una prueba estadística.'),
        ('Revisa primero lo marcado', 'Una señal dice dónde mirar, no cuál es la causa. Cambia una sola cosa y anótala.'),
        ('Compara opciones', 'En la hoja «Opciones», escribe el tamaño del lote, el porcentaje con defecto y cuánto detecta la inspección.'),
        ('Vuelve a contar', 'Repite el conteo en los tres lotes siguientes, con la misma definición.'),
    ], 'La cuenta de las opciones supone que cada inspección detecta la misma proporción y que son independientes. En la vida real la segunda revisión suele detectar menos.')
    for nombre, filas in (('Ejemplo', [(i, x, '') for i, x in enumerate([3, 2, 2, 64, 2, 3, 2, 2], 1)]), ('Formato', [()] * 16)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [16, 14, 16, 18, 20, 40], ej)
        a, z = F1 + 5, F1 + 4 + len(filas)
        for f, k, v in ((F1, 'Proceso y lote', 'Llenado de jarabe, un lote' if ej else ''), (F1 + 1, 'Defecto', 'Nivel por debajo de la marca' if ej else ''), (F1 + 2, 'Umbral (veces)', 2)):
            ws.cell(f, 1, k).font = letra(10, True)
            ws.merge_cells(start_row=f, start_column=2, end_row=f, end_column=4)
            ws.cell(f, 2, v).font, ws.cell(f, 2).alignment = letra(10), izq
            ws.row_dimensions[f].height = 20
        b.tabla(ws, F1 + 4, ['Origen', 'Rechazos', '% del total', 'Veces el promedio', 'Lectura', 'Qué se encontró'], filas, {
            3: lambda f: f'=IF(OR(B{f}="",SUM($B${a}:$B${z})=0),"",B{f}/SUM($B${a}:$B${z}))',
            4: lambda f: f'=IF(OR(B{f}="",SUM($B${a}:$B${z})=0),"",B{f}/AVERAGE($B${a}:$B${z}))',
            5: lambda f: f'=IF(D{f}="","",IF(D{f}>=$B${F1 + 2},"Revisar primero","Sin señal"))'}, (1, 2), 22, {3: '0.0%', 4: '0.0'})
        ws.cell(z + 1, 1, 'Total').font = letra(10, True)
        ws.cell(z + 1, 2, f'=SUM(B{a}:B{z})').font, ws.cell(z + 1, 2).alignment = letra(10, True), centro
        b.color(ws, f'A{a}:F{z}', f'$E{a}="Revisar primero"', ROJO)
        if ej:
            ws.cell(a + 3, 6, 'Boquilla con desgaste. Se repara antes del siguiente lote.').alignment = izq
            ws.row_dimensions[a + 3].height = 32
    ws = b.hoja('Opciones', [34, 16, 16, 18, 16, 18, 18], True, 'Compara inspeccionar más con corregir la causa. Cambia los números blancos por los tuyos.')
    b.tabla(ws, F1, ['Opción', 'Unidades', '% con defecto', '% que detecta cada inspección', 'Inspecciones', 'Defectos que se botan', 'Defectos que escapan'],
            [('Una inspección', 10000, .01, .8, 1), ('Dos inspecciones', 10000, .01, .8, 2), ('Reparar la boquilla y una inspección', 10000, .002, .8, 1), (), ()],
            {6: lambda f: f'=IF(B{f}="","",B{f}*C{f}-G{f})', 7: lambda f: f'=IF(B{f}="","",B{f}*C{f}*(1-D{f})^E{f})'}, (2, 3, 4, 5), 30, {2: '#,##0', 3: '0.0%', 4: '0%', 6: '#,##0', 7: '#,##0'})
    ws.merge_cells(start_row=F1 + 7, start_column=1, end_row=F1 + 7, end_column=7)
    ws.cell(F1 + 7, 1, 'Dos inspecciones y reparar dejan escapar lo mismo: 4 frascos. La diferencia es lo que se bota: 96 contra 16.').font = letra(11, True, AZUL)
    b.guardar()


def phva():
    b = Libro('matriz-de-prioridad-y-ficha-phva', 'Matriz de prioridad y ficha PHVA', 'EDV-GC-03', [
        ('Compara tasas, no totales', 'En «Tasas», escribe cuánto preparó y cuánto le rechazaron a cada persona, turno o equipo.'),
        ('Ordena los motivos', 'En «Prioridad», escribe los motivos de mayor a menor. La hoja calcula el porcentaje y el acumulado.'),
        ('Pon la gravedad', '1: molesta, sin efecto en el paciente. 2: puede afectar la calidad o el rastreo. 3: puede llegar a hacer daño.'),
        ('Lee «otros» uno por uno', 'Un error raro puede ser el más grave. Por eso «Otros» no lleva puntaje.'),
        ('Escribe qué esperas', 'En «Ficha PHVA», llena Planear antes de la prueba: cambio, tamaño, resultado esperado y fecha.'),
        ('Decide y anota', 'Compara con lo esperado. Si la muestra fue corta, repite con más antes de cambiar el procedimiento.'),
    ], 'La escala de gravedad de 1 a 3 es de esta clase. Defínela con tu equipo y déjala escrita antes de puntuar.')
    for nombre, personas, motivos in (
        ('Ejemplo', [('Damaris', 2400, 48), ('Compañera 1', 2100, 42), ('Compañera 2', 1500, 30)], [('Etiqueta ilegible', 54, 3, 4), ('Sello abierto', 30, 2, 4), ('Tableta partida', 18, 2, 4), ('Lote sin anotar', 12, 2, 4), ('Otros (leer uno por uno)', 6, '', 4)]),
        ('Formato', [()] * 6, [()] * 10)):
        ws = b.hoja(nombre, [30, 14, 14, 16, 16, 16, 18], nombre == 'Ejemplo')
        b.rotulo(ws, F1, '1. Tasas: ¿alguien se aparta del resto?', 7, AZUL)
        a, z = b.tabla(ws, F1 + 1, ['Persona, turno o equipo', 'Preparadas', 'Rechazadas', 'Tasa'], personas, {4: lambda f: f'=IF(N(B{f})=0,"",C{f}/B{f})'}, (2, 3), 22, {2: '#,##0', 4: '0.0%'})
        b.rotulo(ws, z + 2, '2. Prioridad: frecuencia y gravedad', 7, AZUL)
        t = z + 3
        a, z = t + 1, t + len(motivos)
        suma = f'SUM($B${a}:$B${z})'
        b.tabla(ws, t, ['Motivo (de mayor a menor)', 'Casos', 'Gravedad (1 a 3)', 'Minutos por caso', '% del total', '% acumulado', 'Puntaje'], motivos, {
            5: lambda f: f'=IF(OR(B{f}="",{suma}=0),"",B{f}/{suma})',
            6: lambda f: f'=IF(OR(B{f}="",{suma}=0),"",SUM($B${a}:B{f})/{suma})',
            7: lambda f: f'=IF(OR(B{f}="",C{f}=""),"",B{f}*C{f})'}, (2, 3, 4), 22, {5: '0%', 6: '0%', 7: '#,##0'})
        b.lista(ws, f'C{a}:C{z}', ['1', '2', '3'])
        b.color(ws, f'A{a}:G{z}', f'AND($G{a}<>"",$G{a}=MAX($G${a}:$G${z}))', ROJO)
        ws.cell(z + 1, 1, 'Horas de reproceso en el periodo').font = letra(10, True)
        ws.cell(z + 1, 2, f'=SUMPRODUCT(B{a}:B{z},D{a}:D{z})/60')
        ws.cell(z + 1, 2).font, ws.cell(z + 1, 2).number_format, ws.cell(z + 1, 2).alignment = letra(10, True), '0.0', centro
    ficha = [('PLANEAR', 'Problema con su número', '54 etiquetas ilegibles en 6.000 dosis: 0,9 %'), ('PLANEAR', 'Causa que sospechas', 'La cinta de la impresora se seca al final del rollo'), ('PLANEAR', 'Un solo cambio', 'Cambiar la cinta a la mitad del rollo'), ('PLANEAR', 'Tamaño de la prueba', '200 dosis'), ('PLANEAR', 'Qué esperas ver', 'Menos etiquetas ilegibles que las 2 que saldrían con la tasa de hoy'), ('PLANEAR', 'Responsable y fecha para decidir', 'Damaris, al terminar las 200 dosis'),
             ('HACER', 'Qué pasó en la prueba', '200 dosis reempacadas con la cinta cambiada a la mitad'), ('VERIFICAR', 'Resultado frente a lo esperado', '1 ilegible en 200: 0,5 %. Va en la dirección esperada'), ('VERIFICAR', '¿Alcanza para concluir?', 'No. Con 200 dosis, la diferencia entre 1 y 2 puede ser azar'), ('ACTUAR', 'Decisión', 'Repetir con más dosis antes de cambiar el procedimiento'), ('ACTUAR', 'Qué aprendiste', 'Todo apunta a la cinta, no a quien reempaca. Falta confirmarlo')]
    for nombre, lleno in (('Ficha PHVA (ejemplo)', True), ('Ficha PHVA', False)):
        ws = b.hoja(nombre, [16, 34, 80], lleno)
        b.tabla(ws, F1, ['Etapa', 'Pregunta', 'Respuesta'], [(e, p, r if lleno else '') for e, p, r in ficha], centradas=(1,), alto=30)
        for k, c in (('PLANEAR', AZUL), ('HACER', TURQUESA), ('VERIFICAR', AMBAR), ('ACTUAR', ROJO)):
            b.color(ws, f'A{F1 + 1}:A{F1 + len(ficha)}', f'$A{F1 + 1}="{k}"', c)
    b.guardar()


def recepcion():
    b = Libro('matriz-de-recepcion-de-excipientes', 'Recepción de excipientes de riesgo', 'EDV-GC-04', [
        ('Identifica el material', 'Fabricante, distribuidor, lote del fabricante y número de contenedores. El distribuidor no reemplaza al fabricante.'),
        ('Rotula en cuarentena', 'Antes de muestrear. Nadie puede tomar el material para producción.'),
        ('Revisa cada criterio', 'Escribe lo que dice el certificado y marca Cumple, No cumple o Falta. «No informado» es Falta.'),
        ('Analiza cada contenedor', 'En la hoja «Contenedores» va una fila por contenedor. Escribe el resultado en porcentaje: 0,05 significa 0,05 %.'),
        ('Lee el dictamen', 'Un No cumple manda a rechazar. Un dato crítico que falta manda a retener. Solo libera con todo en Cumple.'),
        ('Firma el dictamen', 'Lo firma control de calidad, no compras ni producción. Cambia el rótulo de cuarentena por el definitivo.'),
    ], 'Límite de 0,10 % para dietilenglicol y para etilenglicol: guía de la FDA de mayo de 2023, sección III (fda.gov/media/167974/download), que remite a la USP. Usa la farmacopea y la especificación aprobadas en tu laboratorio.')
    criterios = [('Fabricante', 'Está en la lista de proveedores aprobados', 'Sí'), ('Dietilenglicol', 'No más de 0,10 %', 'Sí'), ('Etilenglicol', 'No más de 0,10 %', 'Sí'), ('Identidad', 'Comprobada en cada contenedor', 'Sí'), ('Pureza', 'Especificación aprobada', 'Sí'), ('Densidad', 'Especificación aprobada', 'No'), ('Contenido de agua', 'Especificación aprobada', 'No'), ('Lote del fabricante', 'Coincide en certificado y rótulo', 'Sí'), ('Sellos y contenedores', 'Intactos, limpios y sin golpes', 'Sí'), ('Orden de compra', 'Coincide con remisión y rótulo', 'No')]
    llego = [('Solo aparece el distribuidor', 'Falta'), ('No informado', 'Falta'), ('No informado', 'Falta'), ('Sin analizar', 'Falta'), ('99,8 %', 'Cumple'), ('Informada', 'Cumple'), ('Informado', 'Cumple'), ('No se conoce el del fabricante', 'Falta'), ('Tambores nuevos, bien sellados', 'Cumple'), ('Coincide', 'Cumple')]
    for nombre in ('Ejemplo', 'Formato'):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [24, 40, 14, 38, 16, 44], ej)
        a, z = F1 + 3, F1 + 2 + len(criterios)
        mal, falta, vacio = f'COUNTIF(E{a}:E{z},"No cumple")', f'COUNTIFS(C{a}:C{z},"Sí",E{a}:E{z},"Falta")', f'COUNTIFS(A{a}:A{z},"?*",E{a}:E{z},"")'
        b.dictamen(ws, F1, 'Dictamen', f'=IF({mal}>0,"RECHAZAR. "&{mal}&" criterio(s) no cumplen.",IF({falta}>0,"RETENER EN CUARENTENA. Faltan "&{falta}&" datos críticos.",IF({vacio}>0,"Sin terminar: quedan "&{vacio}&" criterios por revisar.",IF(COUNTIF(E{a}:E{z},"Falta")>0,"RETENER EN CUARENTENA. Falta un dato no crítico: decide y justifica.","LIBERAR. Todos los criterios cumplen."))))', 6, ('RECHAZAR', 'RETENER'), 'LIBERAR')
        b.tabla(ws, F1 + 2, ['Qué se revisa', 'Criterio', '¿Crítico?', 'Lo que llegó', 'Resultado', 'Qué se hizo'], [(*c, *(l if ej else ())) for c, l in zip(criterios, llego)], centradas=(3, 5), alto=26)
        b.lista(ws, f'C{a}:C{z}', ['Sí', 'No'])
        b.lista(ws, f'E{a}:E{z}', ['Cumple', 'No cumple', 'Falta'])
        b.color(ws, f'E{a}:E{z}', f'OR($E{a}="Falta",$E{a}="No cumple")', ROJO)
        b.color(ws, f'E{a}:E{z}', f'$E{a}="Cumple"', TURQUESA)
        if ej:
            for f, t in ((a, 'Se pidió por escrito el nombre del fabricante. A los seis días, el distribuidor dijo que no lo conocía.'), (a + 1, 'Se preguntó con qué método se descartó.')):
                ws.cell(f, 6, t).alignment = izq
            ws.row_dimensions[a].height = 42
    ws = b.hoja('Contenedores', [16, 22, 20, 20, 18, 20, 30], False, 'Una fila por contenedor. La contaminación puede variar de un tambor a otro del mismo lote.')
    ws.cell(F1, 1, 'Límite (%)').font = letra(10, True)
    ws.cell(F1, 2, .1).font, ws.cell(F1, 2).number_format, ws.cell(F1, 2).alignment = letra(10, True), '0.00', centro
    a, z = b.tabla(ws, F1 + 2, ['Contenedor', 'Lote del fabricante', 'Dietilenglicol (%)', 'Etilenglicol (%)', 'Identidad', 'Resultado', 'Analista y fecha'], [()] * 20,
                   {6: lambda f: f'=IF(A{f}="","",IF(OR(C{f}="",D{f}="",E{f}=""),"Sin analizar",IF(OR(C{f}>$B${F1},D{f}>$B${F1},E{f}="No conforme"),"No cumple","Cumple")))'}, (1, 2, 3, 4, 5), 22, {3: '0.00', 4: '0.00'})
    b.lista(ws, f'E{a}:E{z}', ['Conforme', 'No conforme'])
    b.color(ws, f'F{a}:F{z}', f'OR($F{a}="No cumple",$F{a}="Sin analizar")', ROJO)
    b.color(ws, f'F{a}:F{z}', f'$F{a}="Cumple"', TURQUESA)
    b.guardar()


def quejas():
    b = Libro('registro-y-tendencia-de-quejas', 'Registro y tendencia de quejas', 'EDV-GC-05', [
        ('Registra todas', 'También las cerradas y las que «no proceden»: ahí se esconden las que se repiten.'),
        ('Clasifica con las palabras del usuario', 'Los motivos están en el tablero y los puedes cambiar. «No pude abrirlo» dice más que «tapa».'),
        ('Fija el umbral antes de contar', 'Desde ese número el motivo se investiga, aunque cada caso cumpla la especificación.'),
        ('Mira a quién le pasa', 'El tablero calcula cuántas quejas son de personas de 65 años o más.'),
        ('Anota lo que no sabes', 'El registro no cuenta a quienes no llamaron. Dilo en el informe.'),
        ('Protege los datos', 'Usa un número de caso. No escribas nombre, cédula ni diagnóstico en esta hoja.'),
    ], 'Base normativa: la Resolución 1160 de 2016 pide revisar con regularidad los registros de quejas para encontrar problemas específicos o recurrentes. El umbral es un ejemplo: defínelo en tu procedimiento.')
    motivos = ['No pude abrir el frasco', 'El gotero no dosifica bien', 'Etiqueta difícil de leer', 'Envase roto o con fuga', 'Cambio de color u olor', 'Otro']
    edades = [78, 71, 69, 82, 45, 74, 67, 88, 70, 59, 76, 73, 66, 91, 38, 72, 80, 68, 62, 75, 77, 70, 51, 84, 69, 79, 64, 73, 86, 47, 81]
    assert len(edades) == 31 and sum(e >= 65 for e in edades) == 24
    dias = [2, 5, 6, 9, 12, 14, 16, 19, 20, 23, 26, 28]
    casos = [(i + 1, date(2026, 1 + i // 11, dias[i % 11]), 'Vitamina D en gotas', motivos[0], e, '«Cumple especificación»', 'Cerrada') for i, e in enumerate(edades)]
    for nombre, filas in (('Ejemplo', casos), ('Formato', [()] * 60)):
        ej = nombre == 'Ejemplo'
        hoja_t = 'Tablero (ejemplo)' if ej else 'Tablero'
        t = b.hoja(hoja_t, [32, 13, 14, 20, 20, 32], ej, 'Se calcula solo con el registro. Cambia los motivos y el umbral si lo necesitas.')
        ws = b.hoja('Registro (ejemplo)' if ej else 'Registro', [9, 14, 26, 32, 10, 34, 14], ej)
        a, z = b.tabla(ws, F1, ['Caso', 'Fecha', 'Producto y lote', 'Motivo', 'Edad', 'Respuesta que se dio', 'Estado'], filas, centradas=(1, 2, 5, 7), alto=20, formatos={2: 'dd/mm/yyyy'})
        ws.print_title_rows = f'{F1}:{F1}'
        r = lambda c: f"'{ws.title}'!${c}${a}:${c}${z}"
        for f, k, v in ((F1, 'Umbral para investigar', 3), (F1 + 1, 'Quejas del periodo', f'=COUNTIF({r("D")},"?*")'), (F1 + 2, 'Cerradas', f'=IF(B{F1 + 1}=0,"",COUNTIF({r("G")},"Cerrada")/B{F1 + 1})'), (F1 + 3, 'De 65 años o más', f'=IF(B{F1 + 1}=0,"",COUNTIF({r("E")},">=65")/B{F1 + 1})')):
            t.cell(f, 1, k).font = letra(10, True)
            t.cell(f, 2, v).font, t.cell(f, 2).alignment = letra(11, True, AZUL), centro
            t.row_dimensions[f].height = 20
        t.cell(F1 + 2, 2).number_format = t.cell(F1 + 3, 2).number_format = '0%'
        m = F1 + 6
        b.tabla(t, m - 1, ['Motivo', 'Quejas', '% del total', 'De 65 años o más', 'Lectura', 'Qué se va a hacer'], [(x, None, None, None, None, 'Llevar el dato a desarrollo de empaques y probar otra tapa' if ej and x == motivos[0] else '') for x in motivos], {
            2: lambda f: f'=COUNTIF({r("D")},A{f})', 3: lambda f: f'=IF($B${F1 + 1}=0,"",B{f}/$B${F1 + 1})', 4: lambda f: f'=COUNTIFS({r("D")},A{f},{r("E")},">=65")',
            5: lambda f: f'=IF(B{f}=0,"Sin quejas",IF(B{f}>=$B${F1},"INVESTIGAR","Vigilar"))'}, alto=32, formatos={3: '0%'})
        b.color(t, f'A{m}:F{m + 5}', f'$E{m}="INVESTIGAR"', ROJO)
        v = DataValidation(type='list', formula1=f"'{hoja_t}'!$A${m}:$A${m + 5}", allow_blank=True)
        ws.add_data_validation(v)
        v.add(f'D{a}:D{z}')
        b.lista(ws, f'G{a}:G{z}', ['Abierta', 'Cerrada'])
        if ej:
            b.rotulo(t, m + 8, 'Prueba con 20 personas mayores: ¿quién abre el frasco al primer intento?', 6, AZUL)
            b.tabla(t, m + 9, ['Tapa', 'Lo abrieron', 'Personas', '% que lo abrió'], [('Actual', 8, 20), ('Opción 1', 11, 20), ('Opción 2', 15, 20)], {4: lambda f: f'=IF(N(C{f})=0,"",B{f}/C{f})'}, (2, 3), 22, {4: '0%'})
            t.merge_cells(start_row=m + 14, start_column=1, end_row=m + 14, end_column=6)
            t.cell(m + 14, 1, 'Son pocas personas: sirve para decidir qué probar en serio, no para concluir.').font = letra(10, False, '3C4468')
    b.guardar()


def no_conformidades():
    b = Libro('matriz-de-no-conformidades-e-indicadores', 'Matriz de no conformidades e indicadores', 'EDV-GC-06', [
        ('Escribe el requisito', 'La frase exacta y de dónde sale: norma, etiqueta, procedimiento o compromiso. Sin requisito, la hoja lo deja como observación.'),
        ('Escribe el hecho', 'Cantidad, lugar y fecha. Sin adjetivos, sin causas y sin nombres de personas.'),
        ('Señala la evidencia', 'El registro, la foto o la medición. Sin evidencia, la hoja dice «Incompleta».'),
        ('Corrige y protege', 'Qué se hizo de inmediato, con hora y responsable. La acción correctiva viene después, con la causa.'),
        ('Mide el periodo', 'En «Indicadores», escribe entregas programadas, a tiempo y horas. La hoja calcula eficacia y eficiencia.'),
        ('Lee las dos cosas', 'Cumplir la meta gastando más horas puede ser una buena decisión, siempre que alguien la tome sabiendo.'),
    ], 'Definiciones de la clase, apoyadas en la norma ISO 9000 y en la Resolución 1403 de 2007. Verifica la versión vigente de cada documento.')
    ejemplo = [('NC-001', date(2026, 4, 30), 'Entregar en la franja confirmada', 'Compromiso con cada usuario', '8 de 400 entregas llegaron tarde en abril', 'Hora de entrega firmada', 'Se llamó a las 8 personas y se confirmó que tuvieran su medicamento', 'Abierta'),
               ('NC-002', date(2026, 4, 30), 'Llamar antes de salir a ruta', 'Procedimiento de entregas', 'En una ruta acompañada no se hizo ninguna llamada', 'Registro del acompañamiento', 'Se reprogramaron las llamadas de la tarde', 'Abierta'),
               ('OB-001', date(2026, 4, 30), '', '', 'Un usuario pidió mensajes en vez de llamadas', 'Llamada de seguimiento', 'Evaluar si se vuelve requisito', 'Abierta')]
    for nombre, filas in (('Ejemplo', ejemplo), ('Formato', [()] * 20)):
        ej = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [11, 13, 26, 24, 32, 26, 34, 12, 20], ej)
        a, z = b.tabla(ws, F1, ['N.º', 'Fecha', 'Requisito', 'De dónde sale', 'Qué pasó', 'Evidencia', 'Corrección inmediata', 'Estado', 'Se registra como'], filas,
                       {9: lambda f: f'=IF(E{f}="","",IF(F{f}="","Incompleta: falta evidencia",IF(OR(C{f}="",D{f}=""),"Observación","No conformidad")))'}, (1, 2, 8), 46 if ej else 30, {2: 'dd/mm/yyyy'})
        b.lista(ws, f'H{a}:H{z}', ['Abierta', 'En análisis', 'Cerrada'])
        b.color(ws, f'I{a}:I{z}', f'$I{a}="No conformidad"', ROJO)
        b.color(ws, f'I{a}:I{z}', f'LEFT($I{a},10)="Incompleta"', AMBAR)
        b.color(ws, f'I{a}:I{z}', f'$I{a}="Observación"', AZUL)
    for nombre, filas in (('Indicadores (ejemplo)', [('Marzo', 400, 376, 47), ('Abril', 400, 392, 70), ('Julio', 400, 388, 68)]), ('Indicadores', [()] * 12)):
        ws = b.hoja(nombre, [16, 16, 14, 14, 14, 20, 20, 30], 'ejemplo' in nombre)
        ws.cell(F1, 1, 'Meta de eficacia').font = letra(10, True)
        ws.cell(F1, 2, .95).font, ws.cell(F1, 2).number_format, ws.cell(F1, 2).alignment = letra(11, True, AZUL), '0%', centro
        a, z = b.tabla(ws, F1 + 2, ['Periodo', 'Programadas', 'A tiempo', 'Horas', 'Eficacia', 'Frente a la meta', 'Eficiencia (a tiempo por hora)', 'Frente al periodo anterior'], filas, {
            5: lambda f: f'=IF(N(B{f})=0,"",C{f}/B{f})', 6: lambda f: f'=IF(E{f}="","",IF(E{f}>=$B${F1},"Eficaz","No llegó a la meta"))', 7: lambda f: f'=IF(N(D{f})=0,"",C{f}/D{f})',
            8: lambda f: '=""' if f == F1 + 3 else f'=IF(OR(G{f}="",G{f - 1}=""),"",IF(ROUND(G{f},1)=ROUND(G{f - 1},1),"Igual de eficiente",IF(G{f}>G{f - 1},"Más eficiente","Menos eficiente")))'}, (1, 2, 3, 4), 24, {5: '0%', 7: '0.0'})
        b.color(ws, f'F{a}:F{z}', f'$F{a}="Eficaz"', TURQUESA)
        b.color(ws, f'F{a}:F{z}', f'LEFT($F{a},2)="No"', ROJO)
    b.guardar()


for hacer in (cambios, estratificacion, phva, recepcion, quejas, no_conformidades):
    hacer()
