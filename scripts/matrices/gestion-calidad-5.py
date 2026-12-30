"""Los siete Excel de la unidad 5 de Gestión de Calidad. Uso: python3 scripts/matrices/gestion-calidad-5.py

Los casos son los de cada clase (contenido/experiencias/gestion-calidad-texto-5).
"""
from datetime import date

from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import FormulaRule

from libro import AMBAR, AZUL, ROJO, TURQUESA, Libro, centro, izq, letra

F1 = 8  # primera fila libre después del encabezado
SI_NO = ['Sí', 'No']
FECHA = 'dd/mm/yyyy'


def dato(ws, fila, texto, valor, formato='General'):
    """Un parámetro de la hoja: rótulo en A, valor en B."""
    ws.cell(fila, 1, texto).font = letra(10, True)
    ws.cell(fila, 1).alignment = izq
    c = ws.cell(fila, 2, valor)
    c.font, c.alignment, c.number_format = letra(11, True, AZUL), centro, formato
    ws.row_dimensions[fila].height = 22


def tono(b, ws, col, a, z, pares):
    """Colorea `col` según el comienzo del texto: [('FALTA', ROJO), …]."""
    for clave, color in pares:
        b.color(ws, f'{col}{a}:{col}{z}', f'LEFT(${col}{a},{len(clave)})="{clave}"', color)


def aviso(ws, fila, texto, hasta):
    ws.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=hasta)
    c = ws.cell(fila, 1, texto)
    c.font, c.alignment = letra(10, True, AZUL), izq
    ws.row_dimensions[fila].height = 30


def linea(ws, titulo, series, encabezado, a, z, donde, formato='0', minimo=None, maximo=None):
    """`series`: [(columna, color)]. Las categorías salen de la columna A."""
    g = LineChart()
    g.title, g.height, g.width = titulo, 8, 24
    for col, color in series:
        g.add_data(Reference(ws, min_col=col, min_row=encabezado, max_row=z), titles_from_data=True)
        s = g.series[-1]
        s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth = color, 26000, False
        s.marker.symbol = 'circle' if color == AZUL else 'none'
    g.set_categories(Reference(ws, min_col=1, min_row=a, max_row=z))
    g.y_axis.number_format = formato
    if minimo is not None:
        g.y_axis.scaling.min = minimo
    if maximo is not None:
        g.y_axis.scaling.max = maximo
    g.x_axis.delete = g.y_axis.delete = False
    g.legend.position = 'b'
    ws.add_chart(g, donde)


def oculta_na(ws, rango, celda):
    """Sin dato todavía, la gráfica no dibuja y la celda no muestra #N/A."""
    ws.conditional_formatting.add(rango, FormulaRule(formula=[f'ISNA({celda})'], font=letra(10, False, 'F0F3FD')))


def papelitos():
    b = Libro('papelitos-con-ruta', 'Papelitos con ruta y prueba de antes y después', 'EDV-GC-29', [
        ('Camina y copia lo que dice', 'Una fila por papelito o truco. Escríbelo tal cual, con sus palabras. No lo despegues todavía.'),
        ('Contesta las tres preguntas', 'Con Sí o No y con quien trabaja ahí. La hoja sigue ese orden y dice qué es y qué hacer hoy.'),
        ('Protege lo que está en marcha', 'Si hubo un cambio sin aprobar o una falla, revisa también lo que ya se hizo así.'),
        ('Pon una persona y una fecha', 'Sin eso, el papelito vuelve a la pared.'),
        ('Contesta a quien lo pegó', 'Escribe la fecha. Es lo que hace que el próximo aviso llegue por la puerta y no en cinta.'),
        ('Si era conocimiento, pruébalo', 'En la segunda hoja, escribe los datos de antes y de después. En la planta, con protocolo aprobado.'),
    ], 'La Resolución 1160 de 2016 pide registrar e investigar las desviaciones importantes y tener un sistema para aprobar los cambios que puedan afectar la calidad. Las tres preguntas y las columnas de esta hoja son de Edvanta.')
    ej = [('«Jarabe de niños: velocidad 3»', 'Llenadora', 'No', 'Sí', 'No', 'Jefatura de producción', date(2026, 2, 6), date(2026, 2, 4)),
          ('«La manguera corta gotea, ponerle trapo»', 'Llenadora', 'Sí', 'No', 'No', 'Mantenimiento', date(2026, 2, 2), date(2026, 2, 3)),
          ('«Los lunes, prender la bomba 20 minutos antes. Pregúntele a Adelmo»', 'Llenadora', 'No', 'No', 'Sí', 'Marisol', date(2026, 4, 6), None)]
    for nombre, filas in (('Papelitos (ejemplo)', [(q, d, x, y, w, None, None, r, f, c) for q, d, x, y, w, r, f, c in ej]), ('Papelitos', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 18, 17, 18, 17, 24, 44, 24, 15, 17, 24], e, 'Los tres papelitos de Envigado. Fechas inventadas.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        cuenta = lambda t: f'COUNTIF(F{a}:F{z},"{t}*")'
        b.dictamen(ws, F1, 'Qué encontraste', f'=IF(COUNTA(A{a}:A{z})=0,"Empieza por copiar lo que dice cada papelito.",IF(COUNTIF(K{a}:K{z},"FALTA*")>0,"INCOMPLETO. Papelitos con algo sin llenar: "&COUNTIF(K{a}:K{z},"FALTA*")&". ","")&"Fallas: "&{cuenta("FALLA")}&". Cambios sin aprobar: "&{cuenta("CAMBIO")}&". Conocimiento de una persona: "&{cuenta("CONOCIMIENTO")}&".")', 11, 'INCOMPLETO', 'Fallas')
        b.tabla(ws, F1 + 2, ['Qué dice, tal cual', 'Dónde está', '¿Tapa algo que funciona mal?', '¿Hace algo distinto de lo aprobado?', '¿Lo sabe una sola persona?', 'Qué es', 'Qué hacer hoy', 'Quién responde', 'Para cuándo', 'Se le contestó el', 'Estado'], filas, {
            6: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(C{f}:E{f})>0,"Contesta las tres",IF(C{f}="Sí","FALLA",IF(D{f}="Sí","CAMBIO sin aprobar",IF(E{f}="Sí","CONOCIMIENTO","Pregunta a quien lo pegó")))))',
            7: lambda f: f'=IF(F{f}="FALLA","Registrar la desviación y revisar lo que pudo afectarse"&IF(D{f}="Sí",". También hay un cambio sin aprobar",""),IF(F{f}="CAMBIO sin aprobar","Volver a lo aprobado, revisar lotes anteriores y pedir el cambio",IF(F{f}="CONOCIMIENTO","Probarlo con esa persona y escribirlo","")))',
            11: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(C{f}:E{f})>0,"FALTA contestar",IF(OR(H{f}="",I{f}=""),"FALTA persona o fecha",IF(J{f}="","Pendiente: contestarle","Con ruta y respuesta"))))'}, (3, 4, 5, 9, 10), 42 if e else 30, {9: FECHA, 10: FECHA})
        b.lista(ws, f'C{a}:E{z}', SI_NO)
        tono(b, ws, 'F', a, z, [('FALLA', ROJO), ('CAMBIO', AMBAR), ('CONOCIMIENTO', TURQUESA)])
        tono(b, ws, 'K', a, z, [('FALTA', ROJO), ('Pendiente', AMBAR), ('Con ruta', TURQUESA)])
    antes, despues = (29, 34, 31, 28, 33, 32, 30, 31), (7, 5, 6, 8, 6, 5, 6, 5)
    for nombre, filas in (('Antes y después (ejemplo)', [(f'Lunes {i}', x, y) for i, (x, y) in enumerate(zip(antes, despues), 1)]), ('Antes y después', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [32, 20, 20, 24, 46], e, 'Frascos descartados al arrancar los lunes. Los promedios, 31 y 6, son del caso; cada lunes se inventó.' if e else None)
        a, z = F1 + 9, F1 + 8 + len(filas)
        dato(ws, F1, 'Qué se cuenta', 'Frascos descartados' if e else '')
        dato(ws, F1 + 1, 'Conviene que sea', 'Menos' if e else '')
        b.lista(ws, f'B{F1 + 1}', ['Menos', 'Más'])
        for i, (t, c) in enumerate((('Promedio de antes', 'B'), ('Promedio de después', 'C'))):
            dato(ws, F1 + 2 + i, t, f'=IF(COUNT({c}{a}:{c}{z})=0,"",AVERAGE({c}{a}:{c}{z}))', '0.0')
        dato(ws, F1 + 4, 'Cambio', f'=IF(OR(B{F1 + 2}="",B{F1 + 3}="",B{F1 + 2}=0),"",B{F1 + 3}/B{F1 + 2}-1)', '0%')
        B, C, s = f'B{a}:B{z}', f'C{a}:C{z}', f'B{F1 + 1}'
        b.dictamen(ws, F1 + 6, '¿Funcionó?', f'=IF(OR(COUNT({B})<5,COUNT({C})<5),"FALTAN DATOS. Mide al menos cinco veces antes y cinco después.",IF({s}="","Escribe si conviene que sea menos o más.",IF(OR(AND({s}="Menos",MAX({C})<MIN({B})),AND({s}="Más",MIN({C})>MAX({B}))),"SÍ, Y SE NOTA: el peor día de después es mejor que el mejor de antes.",IF((AVERAGE({C})<AVERAGE({B}))=({s}="Menos"),"TAL VEZ: el promedio mejora, pero los datos se cruzan. Mide más.","NO. El promedio no mejoró."))))', 5, ('FALTAN', 'TAL VEZ', 'NO.'), 'SÍ')
        b.tabla(ws, F1 + 8, ['Medición', 'Antes', 'Después', 'Diferencia', 'Algo distinto ese día'], filas, {4: lambda f: f'=IF(OR(B{f}="",C{f}=""),"",C{f}-B{f})'}, (1, 2, 3), 20)
    b.guardar()


def phva():
    b = Libro('hoja-phva', 'Hoja PHVA con vueltas encadenadas', 'EDV-GC-30', [
        ('Escribe el punto de partida', 'Cuántos casos malos, de cuántos revisados. La primera fila es la situación de hoy.'),
        ('Escribe la meta', 'Como porcentaje. «Mejorar» no es una meta.'),
        ('Escribe la predicción y su fecha', 'Antes de probar: cuántos casos esperas y por qué. Si la fecha es posterior a la prueba, la vuelta no cuenta.'),
        ('Prueba y anota lo raro', 'En pequeño y donde no toque a un paciente. Si puede afectar al producto, consulta a calidad antes.'),
        ('Compara', 'La hoja pone el resultado al lado de la predicción. Si no coinciden, busca qué tienen en común los casos malos.'),
        ('Decide y sigue midiendo', 'Adoptar, ajustar o abandonar. Lo adoptado se mide cada mes en la última hoja.'),
    ], 'La Resolución 1160 de 2016 pide aprobar los cambios que puedan afectar la calidad: en la planta, adoptar pasa por control de cambios. El PHVA no lo exige ninguna de las normas de esta clase. El formato es de Edvanta.')
    d = lambda m, n: date(2026, m, n)
    planta = [('Partida', 'Guía actual', None, None, None, '', d(3, 2), 20, 500, None, None, 'Frascos reprocesados', None),
              ('Vuelta 1', 'Guía nueva', d(3, 4), 5, 500, 'El frasco dejará de moverse', d(3, 9), 9, 500, None, None, 'Casi todas, al final del rollo: cambia la tensión', 'Ajustar'),
              ('Vuelta 2', 'Cambiar el rollo antes del final', d(3, 11), 5, 500, 'La tensión se mantiene pareja', None, None, None, None, None, '', None)]
    farmacia = [('Partida', 'Partir a mano', None, None, None, '', d(5, 4), 13, 20, None, None, 'Se deshacen y quedan desiguales', None),
                ('Vuelta 1', 'Cortador de tabletas', d(5, 5), 2, 20, 'La cuchilla corta parejo', d(5, 6), 5, 20, None, None, 'Las cinco tenían la ranura torcida', 'Ajustar'),
                ('Vuelta 2', 'Ranura frente a la cuchilla', d(5, 6), 2, 20, 'Se corta por donde se debe', d(5, 7), 1, 20, None, None, 'Falta probar con otra persona', 'Ajustar'),
                ('Vuelta 3', 'Otra persona, de noche, con instrucciones', d(5, 8), 4, 40, 'Las instrucciones bastan', d(5, 11), 3, 40, None, None, 'Funciona sin quien lo inventó', 'Adoptar')]
    for nombre, filas, meta, tema in (('Planta (ejemplo)', planta, 0.01, 'Etiquetas torcidas en frascos de jarabe'), ('Farmacia (ejemplo)', farmacia, 0.1, 'Mitades a más del 10 % del peso esperado'), ('Formato', [('Partida',)] + [(f'Vuelta {i}',) for i in range(1, 8)], None, '')):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [24, 34, 15, 13, 13, 32, 15, 13, 13, 13, 40, 36, 15], e, 'Fechas inventadas. Los conteos son los del caso.' if e else None)
        dato(ws, F1, 'Qué se quiere mejorar', tema)
        ws.merge_cells(start_row=F1, start_column=2, end_row=F1, end_column=6)
        dato(ws, F1 + 1, 'Meta', meta, '0.0%')
        a, z = F1 + 6, F1 + 5 + len(filas)
        m = f'$B${F1 + 1}'
        ult = f'LOOKUP(2,1/(J{a}:J{z}<>""),J{a}:J{z})'
        cual = f'LOOKUP(2,1/(J{a}:J{z}<>""),A{a}:A{z})'
        b.dictamen(ws, F1 + 3, 'Cómo va', f'=IF(COUNT(J{a}:J{z})=0,"Empieza por contar cómo estás hoy.",IF({m}="","Escribe la meta.",IF(COUNTIF(K{a}:K{z},"NO CUENTA*")>0,"REVISA: hay una vuelta sin predicción escrita antes.",IF({ult}<={m},"EN LA META: ","TODAVÍA NO: ")&"empezaste en "&ROUND(J{a}*100,1)&" %"&" y vas en "&ROUND({ult}*100,1)&" %"&" ("&LOWER({cual})&"). Meta: "&ROUND({m}*100,1)&" %"&".")))', 13, ('TODAVÍA', 'REVISA'), 'EN LA META')
        b.tabla(ws, F1 + 5, ['Vuelta', 'Qué se probó', 'La predicción se escribió el', 'Casos que espero', 'De un total de', '¿Por qué lo creo?', 'Se probó el', 'Casos que salieron', 'De un total de', 'Resultado', 'Lectura', 'Lo que enseñó', 'Decisión'], filas, {
            10: lambda f: f'=IF(OR(H{f}="",I{f}="",I{f}=0),"",H{f}/I{f})',
            11: lambda f: (f'=IF(J{f}="","Cuenta cómo estás hoy","Punto de partida")' if f == a else
                           f'=IF(B{f}="","",IF(OR(C{f}="",D{f}="",E{f}="",F{f}=""),IF(J{f}="","Falta la predicción","NO CUENTA: falta la predicción"),IF(J{f}="","Lista para probar",IF(G{f}="","Falta la fecha de la prueba",IF(C{f}>G{f},"NO CUENTA: se predijo después",IF(J{f}<=D{f}/E{f},"Cumplió la predicción","NO LLEGÓ: esperaba "&ROUND(D{f}/E{f}*100,1)&" %"&". Busca el porqué"))))))')},
            (3, 4, 5, 7, 8, 9, 13), 40 if e else 34, {3: FECHA, 7: FECHA, 10: '0.0%'})
        b.lista(ws, f'M{a + 1}:M{z}', ['Adoptar', 'Ajustar', 'Abandonar'])
        tono(b, ws, 'K', a, z, [('NO CUENTA', ROJO), ('NO LLEGÓ', AMBAR), ('Falta', ROJO), ('Cumplió', TURQUESA), ('Lista', TURQUESA)])
    meses = ['Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo']
    malas = (1, 2, 1, 4, 1, 1)
    for nombre, filas in (('Seguimiento (ejemplo)', [(m, x, 20) for m, x in zip(meses, malas)]), ('Seguimiento', [(f'Mes {i}',) for i in range(1, 13)])):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [30, 18, 18, 16, 16, 44, 40], e, 'Veinte mitades cada primer lunes. Los conteos mensuales se inventaron.' if e else None)
        dato(ws, F1, 'Meta', 0.1 if e else '', '0.0%')
        a, z = F1 + 3, F1 + 2 + len(filas)
        b.tabla(ws, F1 + 2, ['Mes', 'Casos malos', 'Revisados', 'Resultado', 'Meta', 'Lectura', 'Qué pasó'], [(*f, None, None, None, 'Entró una persona nueva sin leer las instrucciones' if e and f[0] == 'Septiembre' else None) for f in filas], {
            4: lambda f: f'=IF(OR(B{f}="",C{f}="",C{f}=0),NA(),B{f}/C{f})', 5: lambda f: f'=IF($B${F1}="",NA(),$B${F1})',
            6: lambda f: f'=IF(ISNA(D{f}),"",IF(ISNA(E{f}),"Escribe la meta",IF(D{f}>E{f},"REVISAR: se salió de la meta","Se mantiene")))'}, (1, 2, 3), 22, {4: '0.0%', 5: '0.0%'})
        oculta_na(ws, f'D{a}:E{z}', f'D{a}')
        tono(b, ws, 'F', a, z, [('REVISAR', ROJO), ('Se mantiene', TURQUESA)])
        linea(ws, '¿Se mantiene?', ((4, AZUL), (5, ROJO)), F1 + 2, a, z, f'A{z + 2}', '0%', 0)
    b.guardar()


def recorridos():
    b = Libro('recorridos-y-tendencia', 'Recorridos, pasos que sobran y tendencia', 'EDV-GC-31', [
        ('Cuenta los viajes de un turno', 'Una fila por producto o sitio: cuántos viajes y cuántos metros, ida y vuelta.'),
        ('Mueve primero lo que más metros gasta', 'La hoja lo señala. En la planta, mover algo aprobado pasa antes por control de cambios.'),
        ('Marca los que se parecen', 'Nombre, caja o concentración. La hoja no te deja cerrar si dos parecidos quedaron juntos.'),
        ('Pregunta si un paso sobra', 'En la segunda hoja. Lo que exige una norma o atrapa errores se queda.'),
        ('Mira la tendencia', 'En la tercera hoja, los promedios de tus lotes en orden. Un proceso puede cumplir y estarse yendo.'),
        ('Vuelve a contar', 'La misma cuenta, el mismo turno. Déjala escrita donde se vea.'),
    ], 'La Resolución 1403 de 2007 pide evaluar el servicio por su eficiencia, eficacia y efectividad; no obliga a usar 5S ni Lean. Los niveles de aviso de la tercera hoja son de este ejemplo: usa los de tu procedimiento.')
    meds = [('Acetaminofén', 9), ('Losartán 50 mg', 7), ('Losartán 100 mg', 4), ('Metformina', 6), ('Omeprazol', 5), ('Amlodipino', 5), ('Ibuprofeno', 5), ('Levotiroxina', 4), ('Atorvastatina', 4), ('Enalapril', 3)]
    ej = [(m, n, 28, 8, None, None, {'Losartán 50 mg': 'Losartán 100 mg', 'Losartán 100 mg': 'Losartán 50 mg'}.get(m), 'Sí' if 'Losartán' in m else None) for m, n in meds] + [('Todos los demás', 28, 20, 20, None, None, None, None)]
    for nombre, filas in (('Recorridos (ejemplo)', ej), ('Recorridos', [()] * 25)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [32, 15, 17, 17, 15, 15, 28, 18, 34], e, 'El turno de Farid: 80 viajes. Los totales son del caso; el reparto por producto se inventó.' if e else None)
        a, z = F1 + 8, F1 + 7 + len(filas)
        dato(ws, F1, 'Viajes', f'=SUM(B{a}:B{z})', '#,##0')
        dato(ws, F1 + 1, 'Metros antes', f'=SUM(E{a}:E{z})', '#,##0')
        dato(ws, F1 + 2, 'Metros después', f'=SUM(F{a}:F{z})', '#,##0')
        dato(ws, F1 + 3, 'Cambio', f'=IF(OR(B{F1 + 1}=0,B{F1 + 2}=0),"",B{F1 + 2}/B{F1 + 1}-1)', '0%')
        b.dictamen(ws, F1 + 5, 'Lectura', f'=IF(B{F1 + 1}=0,"Cuenta viajes y metros de un turno.",IF(COUNTIF(I{a}:I{z},"SEPARAR*")>0,"TODAVÍA NO. Productos parecidos que siguen juntos: "&COUNTIF(I{a}:I{z},"SEPARAR*")&".",IF(B{F1 + 2}=0,"EMPIEZA por "&INDEX(A{a}:A{z},MATCH(MAX(E{a}:E{z}),E{a}:E{z},0))&": es donde más se camina.","MENOS CAMINO: "&TEXT(B{F1 + 1}-B{F1 + 2},"0")&" metros menos en un turno, sin dejar parecidos juntos.")))', 9, ('TODAVÍA', 'EMPIEZA'), 'MENOS')
        b.tabla(ws, F1 + 7, ['Qué se buscó', 'Viajes', 'Metros por viaje, antes', 'Metros por viaje, después', 'Metros, antes', 'Metros, después', '¿Con cuál se confunde?', '¿Ya están separados?', 'Lectura'], filas, {
            5: lambda f: f'=IF(OR(B{f}="",C{f}=""),"",B{f}*C{f})', 6: lambda f: f'=IF(OR(B{f}="",D{f}=""),"",B{f}*D{f})',
            9: lambda f: f'=IF(A{f}="","",IF(AND(G{f}<>"",H{f}<>"Sí"),"SEPARAR antes de cerrar",IF(OR(E{f}="",F{f}=""),"Falta medir",IF(F{f}<E{f},"Más cerca","Sin cambio"))))'}, (2, 3, 4, 8), 22, {5: '#,##0', 6: '#,##0'})
        b.lista(ws, f'H{a}:H{z}', SI_NO)
        tono(b, ws, 'I', a, z, [('SEPARAR', ROJO), ('Falta', AMBAR), ('Más cerca', TURQUESA)])
    pasos = [('Segunda revisión antes de entregar', 1.5, 'No', 'Sí', ''), ('Registro de temperatura', 1, 'Sí', '', ''), ('Copiar el mismo dato en un tercer formato', 2, 'No', 'No', 'No'), ('Firma de recibido en dos hojas', 0.5, 'No', 'No se sabe', ''), ('Explicar cómo se toma el medicamento', 3, 'Sí', '', '')]
    for nombre, filas in (('Pasos (ejemplo)', pasos), ('Pasos', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 18, 20, 24, 26, 52], e, 'Minutos inventados.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        dato(ws, F1, 'Minutos que se pueden poner a prueba', f'=SUMIF(F{a}:F{z},"PRUEBA*",B{a}:B{z})', '0.0')
        b.tabla(ws, F1 + 2, ['Paso', 'Minutos por vez', '¿Lo exige una norma?', '¿Atrapa errores que nadie más ve?', '¿Le sirve a quien espera?', 'Lectura'], filas, {
            6: lambda f: f'=IF(A{f}="","",IF(C{f}="","Contesta la primera pregunta",IF(C{f}="Sí","SE QUEDA: hazlo más fácil",IF(D{f}="","Contesta la segunda pregunta",IF(D{f}="Sí","SE QUEDA: está protegiendo a alguien",IF(D{f}="No se sabe","CUENTA un mes qué detecta y decide después",IF(E{f}="","Contesta la tercera pregunta",IF(E{f}="Sí","Se queda; tal vez se pueda acortar","PRUEBA a quitarlo en pequeño y mide"))))))))'}, (2, 3, 4, 5), 24, {2: '0.0'})
        b.lista(ws, f'C{a}:C{z}', SI_NO)
        b.lista(ws, f'D{a}:D{z}', ['Sí', 'No', 'No se sabe'])
        b.lista(ws, f'E{a}:E{z}', SI_NO)
        tono(b, ws, 'F', a, z, [('SE QUEDA', TURQUESA), ('CUENTA', AMBAR), ('PRUEBA', AMBAR)])
        aviso(ws, z + 2, 'En la planta, quitar un paso de un proceso aprobado es un cambio y se evalúa como tal.', 6)
    prom = (250, 250, 251, 251, 252, 253, 254, 254, 255, 256)
    for nombre, filas in (('Tendencia (ejemplo)', [(f'Lote {i}', p) for i, p in enumerate(prom, 1)]), ('Tendencia', [()] * 25)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [30, 18, 14, 14, 14, 18, 44], e, 'La tableta de 250 mg de la clase: los diez lotes cumplen. Datos inventados.' if e else None)
        for i, (t, v) in enumerate((('Centro', 250), ('Límite inferior', 237.5), ('Límite superior', 262.5))):
            dato(ws, F1 + i, t, v if e else '', '0.0')
        ce, li, ls = (f'$B${F1 + i}' for i in range(3))
        a, z = F1 + 7, F1 + 6 + len(filas)
        listo = f'COUNT($B${F1}:$B${F1 + 2})=3'
        n = f'COUNT(B{a}:B{z})'
        ult, uso = f'INDEX(B{a}:B{z},{n})', f'INDEX(F{a}:F{z},{n})'
        b.dictamen(ws, F1 + 4, 'Lectura', f'=IF(NOT({listo}),"Escribe el centro y los dos límites.",IF({n}<5,"FALTAN LOTES. Escribe al menos cinco, en orden.",IF({uso}>1,"FUERA DEL LÍMITE: el último lote no cumple.",IF({uso}>=0.4,"BUSCA LA CAUSA: cumple, pero ya gastó "&TEXT({uso},"0%")&" del margen.","TRANQUILO: el último lote usa "&TEXT({uso},"0%")&" del margen. Sigue mirando."))))', 7, ('FUERA', 'BUSCA', 'FALTAN'), 'TRANQUILO')
        b.tabla(ws, F1 + 6, ['Lote, en orden', 'Promedio', 'Centro', 'Inferior', 'Superior', 'Margen gastado', 'Lectura'], filas, {
            3: lambda f: f'=IF(OR(B{f}="",{ce}=""),NA(),{ce})', 4: lambda f: f'=IF(OR(B{f}="",{li}=""),NA(),{li})', 5: lambda f: f'=IF(OR(B{f}="",{ls}=""),NA(),{ls})',
            6: lambda f: f'=IF(OR(B{f}="",NOT({listo})),"",IF(B{f}>={ce},(B{f}-{ce})/({ls}-{ce}),({ce}-B{f})/({ce}-{li})))',
            7: lambda f: f'=IF(F{f}="","",IF(F{f}>1,"FUERA del límite",IF(F{f}>=0.75,"ACTÚA: queda muy poco margen",IF(F{f}>=0.4,"Busca la causa","Sigue mirando"))))'}, (1, 2), 19, {2: '0.0', 3: '0.0', 4: '0.0', 5: '0.0', 6: '0%'})
        oculta_na(ws, f'C{a}:E{z}', f'C{a}')
        tono(b, ws, 'G', a, z, [('FUERA', ROJO), ('ACTÚA', ROJO), ('Busca', AMBAR), ('Sigue', TURQUESA)])
        linea(ws, 'Todos cumplen. ¿Hacia dónde van?', ((2, AZUL), (3, TURQUESA), (4, ROJO), (5, ROJO)), F1 + 6, a, z, f'A{z + 2}', '0', 235 if e else None, 265 if e else None)
    b.guardar()


def cambios():
    b = Libro('control-de-cambios', 'Control de cambios: ficha, criterios y cierre', 'EDV-GC-32', [
        ('Llena la ficha', 'Empieza por el objetivo, con un número. Después, qué puede salir mal y qué pasa si no se hace.'),
        ('Fija los límites antes de probar', 'En la segunda hoja, con fecha. Si los límites se firman después del primer ensayo, la hoja lo señala.'),
        ('Escribe los resultados de los tres lotes', 'La hoja los compara con tus límites. Usa los de tu registro aprobado.'),
        ('Completa las tareas', 'Fecha de corte, documentos, turnos capacitados, material viejo y registro sanitario. Sin eso no se aplica.'),
        ('Vuelve a mirar', 'Meses después, compara con el objetivo y escribe lo que nadie había previsto.'),
        ('Escribe la lección', 'Una frase que le sirva al próximo cambio.'),
    ], 'La Resolución 1160 de 2016 obliga al fabricante a tener un sistema para aprobar cambios y a calificar y validar los significativos. Los límites de la segunda hoja son inventados. El formato es de Edvanta.')
    ficha = [('Qué se quiere cambiar', 'Lactosa molida por lactosa secada por aspersión, de otro proveedor.', 'Que se entienda sin preguntar'), ('Para qué, con un número', 'Bajar el rechazo por peso de 1,8 % a 1 % o menos.', 'Lo que se va a medir al final'), ('Quiénes evaluaron', 'Producción (Bernabé), desarrollo, calidad, asuntos regulatorios, compras y área médica.', 'Incluye a quien toca el material'), ('Qué puede salir mal', 'Que la mezcla se separe. Que la tableta tarde más en disolverse. Que el grado de la lactosa esté en el expediente.', 'Cada riesgo con la prueba que lo busca'), ('Qué pasa si no se cambia', 'Sigue el rechazo de 1,8 %. No hay riesgo de desabastecimiento.', 'También se decide sobre no cambiar'), ('Decisión y condiciones', 'Sí, con condiciones: tres lotes de validación, estabilidad en marcha y ninguna venta hasta resolver el trámite.', 'Sí, no, o sí con condiciones'), ('Registro sanitario', 'Trámite necesario. Lo lleva asuntos regulatorios.', 'Si aplica, y qué dice la guía vigente'), ('Quién aprobó y cuándo', 'Unidad de calidad, 2 de marzo de 2026.', 'Un cargo y una fecha'), ('Cuándo se verifica', 'Agosto de 2026, con tres meses de datos.', 'Una fecha después de aplicarlo'), ('Lección', 'En todo cambio de proveedor, preguntar por la presentación del empaque.', 'Se escribe al cerrar')]
    for nombre in ('Ficha (ejemplo)', 'Ficha'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 84, 42, 16], e, 'La lactosa de Girardot. Caso y fechas inventados.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(ficha)
        v = f'COUNTBLANK(B{a}:B{z - 1})'
        b.dictamen(ws, F1, 'Estado de la ficha', f'=IF({v}={len(ficha) - 1},"Empieza por el objetivo.",IF({v}>0,"INCOMPLETA: faltan "&{v}&" casillas antes de decidir.",IF(B{z}="","LISTA para decidir. La lección se escribe al cerrar.","LISTA Y CERRADA, con su lección.")))', 4, 'INCOMPLETA', 'LISTA')
        b.tabla(ws, F1 + 2, ['Casilla', 'Contenido', 'Cómo saber si está bien', 'Estado'], [(t, c if e else None, g) for t, c, g in ficha], {4: lambda f: f'=IF(B{f}="","Falta","Lista")'}, alto=32)
        tono(b, ws, 'D', a, z, [('Falta', ROJO), ('Lista', TURQUESA)])
    crit = [('Peso promedio (mg)', 285, 315, 300.4, 299.1, 301.2), ('Uniformidad de la dosis (valor de aceptación)', None, 15, 5.2, 6.1, 4.8), ('Dureza (kp)', 8, 14, 10.6, 11.0, 10.2), ('Friabilidad (%)', None, 1, 0.3, 0.2, 0.3), ('Disolución a los 30 minutos (%)', 80, None, 94, 92, 95)]
    for nombre, filas in (('Criterios (ejemplo)', crit), ('Criterios', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 16, 14, 14, 14, 14, 40], e, 'Límites y resultados inventados. Los tuyos salen del registro aprobado.' if e else None)
        dato(ws, F1, 'Los límites se firmaron el', date(2026, 3, 2) if e else '', FECHA)
        dato(ws, F1 + 1, 'El primer ensayo fue el', date(2026, 3, 10) if e else '', FECHA)
        a, z = F1 + 6, F1 + 5 + len(filas)
        b.dictamen(ws, F1 + 3, '¿Los lotes cumplen?', f'=IF(OR(B{F1}="",B{F1 + 1}=""),"Escribe las dos fechas.",IF(B{F1}>=B{F1 + 1},"NO SIRVE: los límites deben firmarse antes del primer ensayo.",IF(COUNTIF(G{a}:G{z},"NO CUMPLE*")>0,"NO. Criterios que no cumplen: "&COUNTIF(G{a}:G{z},"NO CUMPLE*")&". Se investiga; el límite no se mueve.",IF(COUNTIF(G{a}:G{z},"Falta*")>0,"TODAVÍA NO: faltan límites o resultados.",IF(COUNTIF(G{a}:G{z},"Cumple*")=0,"Escribe los criterios y sus límites.","SÍ. Los tres lotes cumplen los límites fijados antes.")))))', 7, ('NO', 'TODAVÍA'), 'SÍ')
        b.tabla(ws, F1 + 5, ['Criterio', 'Mínimo', 'Máximo', 'Lote 1', 'Lote 2', 'Lote 3', 'Lectura'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(AND(B{f}="",C{f}=""),"Falta el límite",IF(COUNT(D{f}:F{f})<3,"Faltan lotes",IF(OR(AND(B{f}<>"",MIN(D{f}:F{f})<B{f}),AND(C{f}<>"",MAX(D{f}:F{f})>C{f})),"NO CUMPLE: investigar","Cumple"))))'}, (2, 3, 4, 5, 6), 26)
        tono(b, ws, 'G', a, z, [('NO CUMPLE', ROJO), ('Falta', AMBAR), ('Cumple', TURQUESA)])
    d = lambda m, n: date(2026, m, n)
    tareas = [('Trámite ante la autoridad resuelto', 'Asuntos regulatorios', d(5, 8), 'Sí', 'Acto notificado'), ('Desde qué lote se aplica', 'Planeación', d(5, 11), 'Sí', 'Orden de producción'), ('Fórmula maestra, registro de lote y especificación', 'Documentación', d(5, 11), 'Sí', 'Versiones nuevas'), ('Código nuevo de la materia prima', 'Almacén', d(5, 11), 'Sí', 'Pantallazo del código'), ('Capacitación del turno de día', 'Producción', d(5, 13), 'Sí', 'Lista de asistencia'), ('Capacitación del turno de noche', 'Producción', d(5, 14), 'Sí', 'Lista de asistencia'), ('Once bultos de la lactosa vieja con destino', 'Almacén', d(5, 15), 'Sí', 'Seis cerrados y cinco a medio usar, con rótulo')]
    for nombre in ('Aplicación (ejemplo)', 'Aplicación'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [50, 28, 16, 14, 46, 22], e, 'Fechas inventadas.' if e else None)
        a, z = F1 + 3, F1 + 2 + (len(tareas) if e else 14)
        filas = tareas if e else [(('Once bultos de la lactosa vieja con destino' == t and 'Material viejo con destino' or t),) for t, *_ in tareas] + [()] * 7
        b.dictamen(ws, F1, '¿Ya se puede aplicar?', f'=IF(COUNTA(B{a}:D{z})=0,"Reparte las tareas, con fecha.",IF(COUNTIF(F{a}:F{z},"FALTA*")>0,"TODAVÍA NO. Tareas sin hacer: "&COUNTIF(F{a}:F{z},"FALTA*")&".","SÍ. Todo está hecho y con prueba."))', 6, 'TODAVÍA', 'SÍ')
        b.tabla(ws, F1 + 2, ['Tarea', 'Quién', 'Para cuándo', '¿Hecha?', 'La prueba', 'Estado'], filas, {6: lambda f: f'=IF(A{f}="","",IF(D{f}<>"Sí","FALTA",IF(E{f}="","FALTA la prueba","Hecha")))'}, (3, 4), 24, {3: FECHA})
        b.lista(ws, f'D{a}:D{z}', SI_NO)
        tono(b, ws, 'F', a, z, [('FALTA', ROJO), ('Hecha', TURQUESA)])
    ver = [('Rechazo por peso (%)', 1.8, 0.7, 1, 'Menos', 'El objetivo'), ('Disolución a los 30 minutos (%)', 94, 94, 80, 'Más', 'Que no se perdiera'), ('Kilos que sobran por mezcla', 0, 10, 0, 'Menos', 'Nadie lo previó: los bultos son de 20 kg y la mezcla lleva 50')]
    for nombre, filas in (('Verificación (ejemplo)', ver), ('Verificación', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 14, 14, 14, 18, 56, 36], e, 'Tres meses después de aplicar el cambio. Las cifras de disolución se inventaron.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        b.dictamen(ws, F1, '¿Se puede cerrar?', f'=IF(COUNTIF(G{a}:G{z},"?*")=0,"Escribe lo que mediste antes y después.",IF(COUNTIF(G{a}:G{z},"ATENDER*")>0,"TODAVÍA NO. Medidas por atender: "&COUNTIF(G{a}:G{z},"ATENDER*")&".","SÍ. Escribe la lección en la ficha."))', 7, 'TODAVÍA', 'SÍ')
        b.tabla(ws, F1 + 2, ['Qué se midió', 'Antes', 'Después', 'Meta', 'Conviene que sea', 'Nota', 'Lectura'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(OR(COUNT(B{f}:D{f})<3,E{f}=""),"Faltan datos",IF(OR(AND(E{f}="Menos",C{f}<=D{f}),AND(E{f}="Más",C{f}>=D{f})),"En la meta","ATENDER: fuera de la meta")))'}, (2, 3, 4, 5), 28)
        b.lista(ws, f'E{a}:E{z}', ['Menos', 'Más'])
        tono(b, ws, 'G', a, z, [('ATENDER', ROJO), ('Faltan', AMBAR), ('En la meta', TURQUESA)])
        aviso(ws, z + 2, 'Pregunta siempre a quien toca el producto: «¿qué apareció que no estaba en la hoja?». Un cambio que se cierra el día que se aplica se cierra sin saber si salió bien.', 7)
    b.guardar()


def paises():
    b = Libro('plan-de-cambio-por-pais', 'Plan de un cambio por país e inventario puente', 'EDV-GC-33', [
        ('Comprueba qué documento rige', 'En la primera hoja. Un borrador no se usa para tramitar, aunque tenga logo.'),
        ('Compara la ficha con tu cambio', 'Escribe cada condición de la guía y dónde está su prueba. Si una falla, esa ficha no es la tuya.'),
        ('Escribe los tiempos', 'En qué mes aprueba cada país y hasta qué mes puedes fabricar la versión anterior.'),
        ('Calcula la reserva', 'La hoja multiplica los meses de espera por el consumo. Suma lo que tú agregarías por seguridad.'),
        ('Revisa la vida útil', 'La reserva envejece en la bodega. La hoja dice si el último envío llega con lo que pide el país.'),
        ('Avisa', 'A médicos, farmacias y pacientes, antes de que vean una tableta distinta.'),
    ], 'En Colombia, las modificaciones del registro sanitario de medicamentos se rigen por el Decreto 334 de 2022 y sus modificaciones, y por las guías del INVIMA. Consulta la versión vigente el día del trámite. Los tiempos y consumos del ejemplo son inventados.')
    hoy = date(2026, 12, 22)
    docs = [('Decreto 334 de 2022', 'Sí', 'Sí', 'Decretos 322 y 1474 de 2023', hoy), ('Decreto 322 de 2023', 'Sí', '', '', hoy), ('Decreto 1474 de 2023', 'Sí', '', '', hoy), ('Proyecto de decreto en consulta, 2026 («Código: xxx»)', 'No', '', '', hoy), ('ICH Q12, 2019', 'Sí', '', '', hoy)]
    for nombre, filas in (('Qué rige (ejemplo)', docs), ('Qué rige', [()] * 15)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [50, 18, 24, 36, 18, 52], e, 'La carpeta de Lucinda. Los renglones vacíos muestran lo que falta comprobar.' if e else None)
        a, z = b.tabla(ws, F1, ['Documento, con número y año', '¿Está firmado o adoptado?', '¿Algo posterior lo modificó?', '¿Cuál?', 'Se consultó el', 'Lectura'], filas, {
            6: lambda f: f'=IF(A{f}="","",IF(B{f}="","Falta saber si está firmado",IF(B{f}="No","BORRADOR: sirve para prepararse, no para tramitar",IF(E{f}="","Falta el día de la consulta",IF(C{f}="","Falta comprobar si algo lo modificó",IF(C{f}="Sí",IF(D{f}="","Falta escribir qué lo modificó","Se lee junto con lo que lo modificó"),"Se puede usar"))))))'}, (2, 3, 5), 28, {5: FECHA})
        b.lista(ws, f'B{a}:C{z}', SI_NO)
        tono(b, ws, 'F', a, z, [('BORRADOR', ROJO), ('Falta', AMBAR), ('Se ', TURQUESA)])
        aviso(ws, z + 2, 'ICH Q12 orienta a la industria y no reemplaza la norma colombiana. Que un documento esté adoptado por ICH no lo vuelve obligatorio aquí.', 6)
    cond = [('El colorante no cumple otra función', 'Sí', 'Concepto de desarrollo: no protege de la luz', hoy), ('La disolución es equivalente', 'Sí', 'Informe de disolución', hoy), ('La especificación solo cambia en el aspecto', 'Sí', 'Especificación comparada', hoy), ('Hay un compromiso de estabilidad', 'Sí', 'Protocolo firmado', hoy)]
    for nombre, filas in (('Condiciones (ejemplo)', cond), ('Condiciones', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [50, 16, 52, 18, 34], e, 'La ficha de práctica de la clase, que es inventada. No es una ficha del INVIMA.' if e else None)
        dato(ws, F1, 'Descripción del cambio', 'Retirar un colorante de la cubierta' if e else '')
        ws.merge_cells(start_row=F1, start_column=2, end_row=F1, end_column=5)
        dato(ws, F1 + 1, '¿La ficha describe tu cambio exacto?', 'Sí' if e else '')
        dato(ws, F1 + 2, 'Procedimiento que indica la ficha', 'Aprobación previa' if e else '')
        ws.merge_cells(start_row=F1 + 2, start_column=2, end_row=F1 + 2, end_column=3)
        b.lista(ws, f'B{F1 + 1}', SI_NO)
        b.lista(ws, f'B{F1 + 2}', ['Aprobación previa', 'Notificación', 'Solo se documenta'])
        a, z = F1 + 7, F1 + 6 + len(filas)
        p, q = f'B{F1 + 1}', f'B{F1 + 2}'
        b.dictamen(ws, F1 + 4, '¿Esta ficha te sirve?', f'=IF({p}="No","NO: el cambio es parecido, no el mismo. Busca otra ficha.",IF(OR({p}="",COUNTA(A{a}:A{z})=0),"Compara la descripción y copia las condiciones.",IF(COUNTIF(E{a}:E{z},"FALLA*")>0,"NO: falla una condición. Esa ficha no es la tuya.",IF(COUNTIF(E{a}:E{z},"Falta*")>0,"TODAVÍA NO: hay condiciones sin prueba.",IF({q}="","Escribe el procedimiento que indica la ficha.",IF({q}="Aprobación previa","SÍ. No se vende la versión nueva hasta tener la aprobación.","SÍ. Mira desde cuándo permite aplicarlo."))))))', 5, ('NO', 'TODAVÍA'), 'SÍ')
        b.tabla(ws, F1 + 6, ['Condición, copiada de la guía', '¿Se cumple?', 'Dónde está la prueba', 'Fecha', 'Lectura'], filas, {5: lambda f: f'=IF(A{f}="","",IF(B{f}="No","FALLA",IF(OR(B{f}="",C{f}="",D{f}=""),"Falta la prueba","Con prueba")))'}, (2, 4), 26, {4: FECHA})
        b.lista(ws, f'B{a}:B{z}', SI_NO)
        tono(b, ws, 'E', a, z, [('FALLA', ROJO), ('Falta', AMBAR), ('Con prueba', TURQUESA)])
    ej = [('Colombia', 3, 5000, 12), ('País A', 9, 3000, 12), ('País B', 15, 1200, 18)]
    for nombre, filas in (('Plan por país (ejemplo)', ej), ('Plan por país', [()] * 15)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [42, 18, 18, 22, 17, 16, 20, 52], e, 'Los meses de aprobación son del caso. Consumos y vida útil se inventaron, y son distintos de los de la práctica.' if e else None)
        dato(ws, F1, 'Último mes en que se fabrica la anterior', 6 if e else '')
        dato(ws, F1 + 1, 'Vida útil de la versión anterior (meses)', 24 if e else '')
        dato(ws, F1 + 2, 'Reserva adicional por seguridad', 0.1 if e else '', '0%')
        a, z = F1 + 7, F1 + 6 + len(filas)
        m, v, s = (f'$B${F1 + i}' for i in range(3))
        b.dictamen(ws, F1 + 4, 'Qué hay que resolver', f'=IF(OR({m}="",{v}=""),"Escribe los dos datos de arriba.",IF(COUNT(B{a}:D{z})=0,"Escribe un renglón por país.",IF(COUNTIF(H{a}:H{z},"NO ALCANZA*")>0,"NO ALCANZA LA VIDA ÚTIL en "&COUNTIF(H{a}:H{z},"NO ALCANZA*")&IF(COUNTIF(H{a}:H{z},"NO ALCANZA*")=1," país."," países.")&" Reserva total: "&TEXT(SUM(F{a}:F{z}),"0")&" cajas.","ALCANZA. Reserva total: "&TEXT(SUM(F{a}:F{z}),"0")&" cajas, listas antes de terminar el mes "&{m}&".")))', 8, 'NO ALCANZA', 'ALCANZA')
        b.tabla(ws, F1 + 6, ['Destino', 'Mes en que aprueba', 'Cajas que gasta al mes', 'Vida que exige al llegar (meses)', 'Meses que hay que cubrir', 'Cajas de reserva', 'Vida que queda en el último envío', 'Lectura'], filas, {
            5: lambda f: f'=IF(OR(B{f}="",{m}=""),"",MAX(0,B{f}-{m}))', 6: lambda f: f'=IF(OR(E{f}="",C{f}=""),"",ROUNDUP(E{f}*C{f}*(1+{s}),0))',
            7: lambda f: f'=IF(OR(E{f}="",{v}=""),"",IF(E{f}=0,"—",{v}-E{f}))',
            8: lambda f: f'=IF(A{f}="","",IF(OR(F{f}="",G{f}="",D{f}=""),"Faltan datos",IF(E{f}=0,"Sin reserva: aprueba antes de que se acabe",IF(G{f}<D{f},"NO ALCANZA: último envío, mes "&({m}+{v}-D{f})&". Negocia o fabrica más tarde","Alcanza"))))'}, (2, 3, 4), 34, {3: '#,##0', 6: '#,##0'})
        tono(b, ws, 'H', a, z, [('NO ALCANZA', ROJO), ('Faltan', AMBAR), ('Alcanza', TURQUESA), ('Sin reserva', TURQUESA)])
        aviso(ws, z + 2, 'Mientras haya dos versiones: código distinto para cada una y revisión del destino en cada despacho.', 8)
    b.guardar()


def cultura():
    b = Libro('reportes-y-cultura', 'Reportes con respuesta y tres miradas', 'EDV-GC-34', [
        ('Registra cada aviso el mismo día', 'Qué contaron, no quién. No hay columna de nombres a propósito.'),
        ('Protege primero', 'Si hay producto dudoso o un paciente, eso va antes que el formato.'),
        ('Pon responsable y fecha de respuesta', 'La hoja cuenta los días. El plazo lo escribes tú arriba.'),
        ('Copia el cartel', 'La hoja escribe la frase del mes: cuántas cosas contaron, cuántas se arreglaron y cuáles van en camino.'),
        ('Resume la encuesta en personas', 'Con grupos pequeños, «4 de 11» dice más que un porcentaje. Si contestaron muy pocos, no la publiques.'),
        ('Compara tres miradas', 'Lo que dicen, lo que hacen y lo que muestran los datos. Donde se contradicen hay que ir a mirar.'),
    ], 'La Resolución 1403 de 2007 pide mecanismos de motivación y comunicación efectiva con el personal. Ninguna de las normas de la clase obliga a medir la cultura con una encuesta. El plazo y los mínimos de esta hoja son de este ejemplo.')
    d = lambda n: date(2026, 8, n)
    av = [(d(3), 'Dos ampollas casi iguales en la misma gaveta', 'No', 'Gavetas de color distinto', 'Jefe de turno', d(3), 'Arreglado'), (d(3), 'Frasco de polvo con el contenido hundido', 'No', 'Apartado, aviso al proveedor y revisión del lote', 'Regente de farmacia', d(11), 'Arreglado'), (d(10), 'La impresora deja etiquetas borrosas', 'No', 'Cinta nueva y prueba al iniciar turno', 'Regente de farmacia', d(12), 'Arreglado'), (d(13), 'Una fórmula con la dosis confusa', 'No', 'Llamada al médico antes de alistarla y aviso al piso', 'Químico farmacéutico', d(14), 'Arreglado'), (d(18), 'La nevera no cierra bien', 'No', 'Productos en otra nevera; reparación con fecha', 'Mantenimiento', d(21), 'En camino'), (d(20), 'Domingo en la noche con una sola persona', 'No', 'Propuesta de turno ante la gerencia', 'Jefe de turno', d(26), 'En camino')]
    for nombre, filas in (('Avisos (ejemplo)', [(f, q, p, h, r, c, None, s) for f, q, p, h, r, c, s in av]), ('Avisos', [()] * 30)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [22, 46, 18, 44, 26, 17, 13, 17, 36], e, 'El mes de Riohacha. Fechas inventadas.' if e else None)
        dato(ws, F1, 'Días para contestar', 8 if e else '')
        a, z = F1 + 5, F1 + 4 + len(filas)
        n = f'COUNTA(B{a}:B{z})'
        ar, ca = f'COUNTIF(H{a}:H{z},"Arreglado")', f'COUNTIF(H{a}:H{z},"En camino")'
        b.dictamen(ws, F1 + 2, 'El cartel de este mes', f'=IF({n}=0,"Registra el primer aviso.",IF(COUNTIF(I{a}:I{z},"CONTESTAR*")+COUNTIF(I{a}:I{z},"PRIMERO*")>0,"ANTES DEL CARTEL: hay avisos por atender. Mira la última columna.","Nos contaron "&{n}&IF({n}=1," cosa."," cosas.")&" Ya arreglamos "&{ar}&"."&IF({ca}=0,"",IF({ca}=1," Esta va en camino."," Estas "&{ca}&" van en camino."))))', 9, 'ANTES', 'Nos')
        b.tabla(ws, F1 + 4, ['Fecha del aviso', 'Qué contaron (sin nombres)', '¿Llegó a un paciente?', 'Qué se hace', 'Quién responde', 'Se le contestó el', 'Días', 'Estado', 'Lectura'], filas, {
            7: lambda f: f'=IF(OR(A{f}="",F{f}=""),"",F{f}-A{f})',
            9: lambda f: f'=IF(B{f}="","",IF(C{f}="Sí","PRIMERO EL PACIENTE: avisa y reporta",IF(F{f}="","CONTESTAR",IF(G{f}<0,"Revisa las fechas",IF(G{f}>IF($B${F1}="",8,$B${F1}),"Contestado tarde",IF(OR(E{f}="",H{f}=""),"Falta responsable o estado","Contestado a tiempo"))))))'}, (1, 3, 6, 8), 26, {1: FECHA, 6: FECHA})
        b.lista(ws, f'C{a}:C{z}', SI_NO)
        b.lista(ws, f'H{a}:H{z}', ['Arreglado', 'En camino'])
        tono(b, ws, 'I', a, z, [('PRIMERO', ROJO), ('CONTESTAR', ROJO), ('Contestado tarde', AMBAR), ('Falta', AMBAR), ('Revisa', AMBAR), ('Contestado a', TURQUESA)])
    enc = [('Nos ayudamos entre compañeros', 10), ('Hay tiempo para trabajar con cuidado', 5), ('Puedo contar un error sin temor', 4), ('Supe qué pasó con lo que reporté', 2)]
    for nombre in ('Encuesta (ejemplo)', 'Encuesta'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [46, 18, 20, 26, 48], e, 'Once respuestas de un equipo de catorce. Datos inventados.' if e else None)
        dato(ws, F1, 'Personas en el equipo', 14 if e else '')
        dato(ws, F1 + 1, 'Personas que contestaron', 11 if e else '')
        dato(ws, F1 + 2, 'Mínimo de respuestas para publicarla', 5 if e else '')
        a, z = F1 + 7, F1 + 6 + 10 if not e else F1 + 6 + len(enc)
        t, n, k = f'$B${F1}', f'$B${F1 + 1}', f'$B${F1 + 2}'
        menor = f'MIN(B{a}:B{z})'
        b.dictamen(ws, F1 + 4, 'Por dónde empezar', f'=IF(COUNT({t},{n},{k})<3,"Escribe los tres datos de arriba.",IF({n}<{k},"NO LA PUBLIQUES: con tan pocas respuestas se sabe quién dijo qué.",IF(COUNT(B{a}:B{z})=0,"Escribe cuántas personas dijeron que sí.","EMPIEZA por: «"&INDEX(A{a}:A{z},MATCH({menor},B{a}:B{z},0))&"». Solo "&{menor}&" de "&{n}&".")))', 5, ('NO LA', 'EMPIEZA'), 'LISTA')
        b.tabla(ws, F1 + 6, ['Pregunta', 'Dijeron que sí', 'Para el cartel', 'Lectura', 'Qué haremos'], [(q, v if e else None, None, None, ('Contestar siempre, en ocho días o menos' if v == 2 else None) if e else None) for q, v in enc] + ([] if e else [()] * 6), {
            3: lambda f: f'=IF(OR(B{f}="",{n}=""),"",B{f}&" de "&{n})', 4: lambda f: f'=IF(OR(B{f}="",{n}=""),"",IF(B{f}>{n},"REVISA la cuenta",IF(B{f}<{n}/2,"Menos de la mitad","La mitad o más")))'}, (2,), 26)
        tono(b, ws, 'D', a, z, [('REVISA', ROJO), ('Menos', AMBAR), ('La mitad', TURQUESA)])
    mir = [('Contar un error', 'Mal', 'Mal', 'Bien', 'Cero reportes en noventa días. Cuatro de once hablarían sin temor.'), ('Ayuda entre compañeros', 'Bien', 'Bien', 'Bien', 'Se cubren en las pausas.'), ('Respuesta a lo reportado', 'Mal', 'Mal', 'Mal', 'Dos de once supieron qué pasó.')]
    for nombre, filas in (('Tres miradas (ejemplo)', [(t, x, y, w, None, n) for t, x, y, w, n in mir]), ('Tres miradas', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [36, 18, 18, 20, 46, 58], e, 'El primer mes de Riohacha. Datos inventados.' if e else None)
        a, z = b.tabla(ws, F1, ['Tema', 'Lo que dicen', 'Lo que hacen', 'Lo que queda escrito', 'Lectura', 'Qué se vio'], filas, {
            5: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(B{f}:D{f})>0,"Falta una mirada",IF(AND(B{f}=C{f},C{f}=D{f}),IF(B{f}="Bien","Van parejo: cuídalo","COINCIDEN: hay que arreglarlo"),"SE CONTRADICEN: ve a mirar ahí")))'}, (2, 3, 4), 32)
        b.lista(ws, f'B{a}:D{z}', ['Bien', 'Regular', 'Mal'])
        tono(b, ws, 'E', a, z, [('SE CONTRADICEN', AMBAR), ('COINCIDEN', ROJO), ('Falta', AMBAR), ('Van parejo', TURQUESA)])
        aviso(ws, z + 2, 'Cero reportes puede ser buena noticia o puro silencio. No premies a nadie por reportar menos.', 6)
    b.guardar()


def ruta():
    b = Libro('hoja-de-ruta-del-sgc', 'Hoja de ruta: diagnóstico, plan y doce meses', 'EDV-GC-35', [
        ('Camina antes de abrir la norma', 'Sigue una caja o un lote. Después sí, compara con cada punto.'),
        ('Marca cada punto', 'Cumple, a medias o no cumple. Escribe la norma y su numeral exacto.'),
        ('Pregunta si puede lastimar a alguien', 'Esta semana. Lo que tenga un Sí va primero, sin esperar documentos.'),
        ('Conviértelo en tarea', 'En la segunda hoja: qué pasa, cómo se ve resuelto y la acción más pequeña.'),
        ('Sigue los doce meses', 'Marca lo que terminaste. Los plazos son una propuesta: ajústalos a tu sitio.'),
        ('Muestra un antes y un después', 'En la última hoja. Es lo que sostiene al equipo cuando se cansa.'),
    ], 'Decreto 780 de 2016 y Resolución 1403 de 2007 para el servicio farmacéutico; Resolución 1160 de 2016 para fabricantes. Escribe el numeral exacto de tu norma. El plan, los plazos y las columnas son de Edvanta.')
    R = 'Resolución 1403 de 2007, numeral ___'
    pts = [('Registro de temperatura de la nevera, también el fin de semana', R, 'No cumple', 'Sí'), ('Vencidos separados e identificados', R, 'No cumple', 'Sí'), ('Tabletas partidas con nombre y lote', R, 'No cumple', 'Sí'), ('Seguimiento de lo próximo a vencer', R, 'No cumple', 'No'), ('Revisión de lo que se recibe', R, 'A medias', 'No'), ('Procedimientos escritos por quien los usa', R, 'A medias', 'No'), ('Responsables con nombre', R, 'A medias', 'No'), ('Política de calidad conocida', 'Decreto 780 de 2016, artículo ___', 'No cumple', 'No'), ('Indicadores del servicio', R, 'No cumple', 'No'), ('Estantes limpios y rotulados', R, 'Cumple', 'No'), ('Acceso restringido a la bodega', R, 'Cumple', 'No'), ('Capacitación con registro', R, 'A medias', 'No')]
    estados = ['Cumple', 'A medias', 'No cumple']
    for nombre, filas in (('Diagnóstico (ejemplo)', pts), ('Diagnóstico', [()] * 50)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [58, 40, 18, 26, 32], e, 'Doce de los 48 puntos de Jaider, inventados. El numeral lo escribes tú, con la norma en la mano.' if e else None)
        a, z = F1 + 7, F1 + 6 + len(filas)
        for i, t in enumerate(estados):
            dato(ws, F1 + i, t, f'=COUNTIF(C{a}:C{z},A{F1 + i})')
        u = f'COUNTIF(E{a}:E{z},"ESTA SEMANA*")'
        b.dictamen(ws, F1 + 4, 'Por dónde empezar', f'=IF(COUNTA(C{a}:C{z})=0,"Marca cada punto.",IF({u}>0,"ESTA SEMANA: "&{u}&IF({u}=1," punto puede"," puntos pueden")&" lastimar a alguien. Lo demás espera su turno.",IF(COUNTIF(E{a}:E{z},"Falta*")>0,"TERMINA de contestar la segunda pregunta.","SIN URGENCIAS. Pasa al plan lo que no se cumple.")))', 5, ('ESTA SEMANA', 'TERMINA'), 'SIN URG')
        b.tabla(ws, F1 + 6, ['Punto', 'Norma y numeral', 'Estado', '¿Puede lastimar a alguien esta semana?', 'Lectura'], filas, {
            5: lambda f: f'=IF(OR(A{f}="",C{f}=""),"",IF(C{f}="Cumple","Mantener",IF(D{f}="Sí","ESTA SEMANA",IF(D{f}="","Falta la pregunta",IF(C{f}="No cumple","Al plan","Al plan, después")))))'}, (3, 4), 22)
        b.lista(ws, f'C{a}:C{z}', estados)
        b.lista(ws, f'D{a}:D{z}', SI_NO)
        tono(b, ws, 'E', a, z, [('ESTA SEMANA', ROJO), ('Falta', AMBAR), ('Al plan', AMBAR), ('Mantener', TURQUESA)])
    d = lambda m, n: date(2026, m, n)
    plan = [('Nadie mira la nevera el fin de semana', 'Cuatro fines de semana con registro completo', 'Termómetro con memoria y un aviso probado', 'Jaider', d(1, 23), 'Registro de temperatura', 'Sí'), ('Los vencidos, en caja abierta junto a los buenos', 'Ningún vencido por fuera de la caja', 'Caja con llave', 'Ciro', d(1, 16), 'Lista de lo que entra y sale', 'Sí'), ('Tabletas partidas en bolsa sin nombre ni lote', 'Todas las bolsas rotuladas', 'Etiquetas y cortador de tabletas', 'Ciro', d(1, 16), 'Registro de lo que se parte', 'Sí'), ('Algo se vence y nos enteramos tarde', 'Ninguna unidad vencida en el estante el último viernes', 'Cinta de color en lo que vence en tres meses, en la droguería uno', 'Ciro', d(2, 27), 'Hoja mensual con fecha, unidades y firma', ''), ('Mejorar la gestión de existencias', '', '', '', None, '', '')]
    for nombre, filas in (('Plan (ejemplo)', plan), ('Plan', [()] * 25)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [42, 42, 42, 18, 16, 36, 13, 38], e, 'La última fila es como se escribía antes: la hoja muestra qué le falta. Fechas inventadas.' if e else None)
        dato(ws, F1, 'Día en que revisas el plan', date(2026, 2, 9) if e else '', FECHA)
        a, z = F1 + 5, F1 + 4 + len(filas)
        c = lambda t: f'COUNTIF(H{a}:H{z},"{t}*")'
        b.dictamen(ws, F1 + 2, 'Cómo va', f'=IF(COUNTA(A{a}:A{z})=0,"Escribe la primera tarea.",IF({c("FALTA")}+{c("ATRASADA")}>0,"ATENCIÓN. Atrasadas: "&{c("ATRASADA")}&". Mal escritas: "&{c("FALTA")}&". ","AL DÍA. ")&"Terminadas: "&{c("Terminada")}&" de "&COUNTA(A{a}:A{z})&".")', 8, 'ATENCIÓN', 'AL DÍA')
        b.tabla(ws, F1 + 4, ['Lo que pasa', 'Cómo se ve resuelto', 'La acción más pequeña', 'Quién', 'Para cuándo', 'Lo que queda escrito', '¿Hecha?', 'Estado'], filas, {
            8: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(B{f}:F{f})>0,"FALTA: "&MID(IF(B{f}="",", cómo se ve resuelto","")&IF(C{f}="",", la acción","")&IF(D{f}="",", quién","")&IF(E{f}="",", cuándo","")&IF(F{f}="",", el registro",""),3,80),IF(G{f}="Sí","Terminada",IF($B${F1}="","En marcha",IF(E{f}<$B${F1},"ATRASADA","En marcha")))))'}, (4, 5, 7), 40 if e else 30, {5: FECHA})
        b.lista(ws, f'G{a}:G{z}', SI_NO)
        tono(b, ws, 'H', a, z, [('FALTA', ROJO), ('ATRASADA', ROJO), ('En marcha', AMBAR), ('Terminada', TURQUESA)])
    fases = [('Mes 1', 'Mirar', 'Recorrido, comparación con la norma y arreglos urgentes', 'Dibujo de una hoja, lista de puntos y fotos'), ('Meses 2 a 4', 'Decidir', 'Promesa, dueños, cinco procesos y cuatro medidas', 'Una página firmada'), ('Meses 5 a 9', 'Usar', 'Un procedimiento a la vez, reportes con respuesta y cambios por escrito', 'Nueve procedimientos y sus registros'), ('Mes 10', 'Revisarse', 'Autoinspección: una sede mira a la otra', 'Informe con hallazgos'), ('Mes 11', 'Decidir otra vez', 'Revisión por la dirección', 'Tres decisiones con dueño y fecha'), ('Mes 12', 'Mostrar', 'Visita del cliente o de quien certifica, y plan del año siguiente', 'Resultados y plan nuevo')]
    for nombre in ('Doce meses (ejemplo)', 'Doce meses'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [20, 22, 58, 44, 18, 36], e, 'Florencia, a mitad de agosto.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(fases)
        b.dictamen(ws, F1, 'En qué vas', f'=IF(COUNTIF(E{a}:E{z},"Terminado")={len(fases)},"TERMINASTE LA PRIMERA VUELTA. Empieza la siguiente.","SIGUE: "&INDEX(B{a}:B{z},MATCH(TRUE,INDEX(E{a}:E{z}<>"Terminado",0),0))&" ("&LOWER(INDEX(A{a}:A{z},MATCH(TRUE,INDEX(E{a}:E{z}<>"Terminado",0),0)))&").")', 6, 'SIGUE', 'TERMINASTE')
        b.tabla(ws, F1 + 2, ['Cuándo', 'Etapa', 'Qué se hace', 'Lo que queda', 'Avance', 'Nota'], [(*f, ('Terminado' if i < 2 else 'En curso' if i == 2 else 'Sin empezar') if e else None) for i, f in enumerate(fases)], {}, (1, 5), 30)
        b.lista(ws, f'E{a}:E{z}', ['Sin empezar', 'En curso', 'Terminado'])
        tono(b, ws, 'E', a, z, [('Terminado', TURQUESA), ('En curso', AMBAR)])
        aviso(ws, z + 2, 'Lo que ya es obligatorio, como la cadena de frío, no espera su turno en este calendario.', 6)
    meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    for nombre, filas in (('Antes y después (ejemplo)', list(zip(meses, (14, 13, 11, 8, 6, 5, 3, 2)))), ('Antes y después', [(m,) for m in meses])):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 20, 14, 40, 46], e, 'Unidades vencidas halladas en el estante. Enero y agosto son del caso; los demás meses se inventaron.' if e else None)
        dato(ws, F1, 'Qué se cuenta', 'Unidades vencidas' if e else '')
        dato(ws, F1 + 1, 'Meta: no más de', 0 if e else '')
        a, z = F1 + 6, F1 + 5 + len(filas)
        n = f'COUNT(B{a}:B{z})'
        u = f'LOOKUP(9E+99,B{a}:B{z})'
        b.dictamen(ws, F1 + 3, 'Para contarle al equipo', f'=IF({n}<2,"Escribe al menos dos meses.",IF({u}<B{a},"VAMOS MEJOR: de "&B{a}&" a "&{u}&".",IF({u}=B{a},"SEGUIMOS IGUAL: "&{u}&". ¿Qué falta?","VAMOS PEOR: de "&B{a}&" a "&{u}&". ¿Qué cambió?")))', 5, ('SEGUIMOS', 'VAMOS PEOR'), 'VAMOS MEJOR')
        b.tabla(ws, F1 + 5, ['Mes', 'Cuántas', 'Meta', 'Lectura', 'Qué se hizo ese mes'], filas, {
            3: lambda f: f'=IF($B${F1 + 1}="",NA(),$B${F1 + 1})', 4: lambda f: f'=IF(B{f}="","",IF(ISNA(C{f}),"Escribe la meta",IF(B{f}<=C{f},"En la meta","Todavía hay")))'}, (1, 2), 20)
        oculta_na(ws, f'C{a}:C{z}', f'C{a}')
        tono(b, ws, 'D', a, z, [('Todavía', AMBAR), ('En la meta', TURQUESA)])
        linea(ws, 'Mes a mes', ((2, AZUL), (3, TURQUESA)), F1 + 5, a, z, f'A{z + 2}', '0', 0)
    b.guardar()


if __name__ == '__main__':
    papelitos(), phva(), recorridos(), cambios(), paises(), cultura(), ruta()
