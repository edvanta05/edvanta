"""Los ocho Excel de la unidad 3 de Gestión de Calidad. Uso: python3 scripts/matrices/gestion-calidad-3.py

Los casos son los de cada clase (contenido/experiencias/gestion-calidad-texto-3).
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


def grafica(ws, titulo, cols, fila, a, z, donde, colores, limites=None):
    g = LineChart()
    g.title, g.height, g.width = titulo, 8.5, 26
    g.add_data(Reference(ws, min_col=cols[0], max_col=cols[1], min_row=fila, max_row=z), titles_from_data=True)
    g.set_categories(Reference(ws, min_col=1, min_row=a, max_row=z))
    for i, (s, c) in enumerate(zip(g.series, colores)):
        s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth, s.marker.symbol = c, 16000 if i else 28000, False, 'none' if i else 'circle'
    if limites:
        g.y_axis.scaling.min, g.y_axis.scaling.max = limites
    g.x_axis.delete = g.y_axis.delete = False
    g.legend.position = 'b'
    ws.add_chart(g, donde)


def oculta_na(ws, rango, celda):
    """Sin dato todavía, la gráfica no dibuja y la celda no muestra #N/A."""
    from openpyxl.formatting.rule import FormulaRule
    ws.conditional_formatting.add(rango, FormulaRule(formula=[f'ISNA({celda})'], font=letra(10, False, 'F0F3FD')))


def modelos():
    b = Libro('modelos-que-te-aplican', 'Modelos que te aplican', 'EDV-GC-14', [
        ('Una fila por empresa o sede', 'Escribe lo que hace con los medicamentos. Cada actividad trae sus propias normas.'),
        ('Responde las dos primeras preguntas', '¿Fabrica? ¿Almacena, distribuye o dispensa? Con eso la hoja dice qué es obligatorio.'),
        ('Mira si los problemas se repiten', 'Si se repiten, ICH Q10 sirve como plano para lo que falta. Es una recomendación.'),
        ('Mira quién pide un certificado', 'ISO 9001 es voluntaria. No reemplaza el certificado de BPM.'),
        ('Mide el punto de partida', 'En la otra hoja, marca Sí, En parte o No, y escribe la evidencia. Sin evidencia no cuenta como Sí.'),
        ('Lleva el resultado a la dirección', 'Empieza por lo obligatorio que esté en No. Después, lo recomendado.'),
    ], 'Base: Resolución 1160 de 2016 para quien fabrica; Decreto 780 de 2016 y Resolución 1403 de 2007 para servicios y establecimientos farmacéuticos. ICH Q10 no tiene certificación. Verifica la versión vigente de cada norma.')
    ej = [('Laboratorio', 'Fabrica tabletas', 'Sí', 'No', 'No', 'No', 'Pedían un certificado de Q10: no existe. Se adjunta el de BPM.'),
          ('Bodega', 'Almacena y distribuye', 'No', 'Sí', 'No', 'Sí', 'Es voluntario. La dirección decide si se certifica.'),
          ('Droguería', 'Dispensa', 'No', 'Sí', 'No', 'No', 'Sí lo necesitan: la norma no hace excepción por tamaño.')]
    for nombre, filas in (('Ejemplo', ej), ('Formato', [()] * 12)):
        e = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [22, 26, 13, 24, 20, 20, 40, 40, 44], e)
        a, z = b.tabla(ws, F1, ['Empresa o sede', 'Qué hace', '¿Fabrica?', '¿Almacena, distribuye o dispensa?', '¿Los problemas se repiten?', '¿Piden un certificado ISO?', 'Lo obligatorio', 'Después de lo obligatorio', 'Respuesta'],
                       [(*f[:6], None, None, f[6]) for f in filas] if e else filas, {
            7: lambda f: f'=IF(A{f}="","",IF(AND(C{f}="Sí",D{f}="Sí"),"Resolución 1160, Decreto 780 y Resolución 1403",IF(C{f}="Sí","Resolución 1160 (BPM)",IF(D{f}="Sí","Decreto 780 y Resolución 1403",IF(OR(C{f}="",D{f}=""),"Falta decir qué hace","Revisar qué norma aplica")))))',
            8: lambda f: f'=IF(OR(A{f}="",AND(E{f}="",F{f}="")),"",IF(AND(E{f}="Sí",F{f}="Sí"),"Usar Q10 como plano y evaluar ISO 9001",IF(E{f}="Sí","Usar ICH Q10 como plano",IF(F{f}="Sí","Evaluar ISO 9001 sobre lo que ya hay","Mantener lo que funciona"))))'},
            (3, 4, 5, 6), 40 if e else 28)
        b.lista(ws, f'C{a}:F{z}', ['Sí', 'No'])
        b.color(ws, f'G{a}:G{z}', f'LEFT($G{a},5)="Falta"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'AND(LEN($G{a})>0,LEFT($G{a},5)<>"Falta")', TURQUESA)
    partes = [('Política de calidad autorizada por la dirección', 'Cuadro firmado', 'Sí'), ('Cada persona sabe qué hace y quién la reemplaza', 'Una hoja de funciones', 'Sí'), ('Procedimientos que la gente sí usa', 'Se sigue el de recepción; el de limpieza, no', 'En parte'), ('Los problemas se registran e investigan', 'Cuaderno de reclamos con respuesta', 'Sí'), ('Los cambios se aprueban antes de hacerlos', '', 'No'), ('Se sabe quién vende y si está autorizado', 'Lista de proveedores', 'Sí'), ('Se mira con datos si el trabajo sale bien', 'Revisión mensual de vencimientos', 'En parte'), ('La dirección revisa y decide', 'Se hace, pero sin acta', 'En parte')]
    for nombre in ('Punto de partida (ejemplo)', 'Punto de partida'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [46, 40, 14, 44], e, 'Un ejemplo de droguería. Datos inventados.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(partes)
        n = lambda v: f'COUNTIF(C{a}:C{z},"{v}")'
        b.dictamen(ws, F1, 'Avance', f'=IF(COUNTBLANK(C{a}:C{z})>0,"SIN TERMINAR. Quedan "&COUNTBLANK(C{a}:C{z})&" filas.",TEXT(({n("Sí")}+{n("En parte")}/2)/{len(partes)},"0%")&" del sistema tiene evidencia. Empieza por lo que está en No.")', 4, 'SIN', tuple('123456789'))
        b.tabla(ws, F1 + 2, ['Parte del sistema', 'Evidencia', 'Estado', 'Siguiente paso, con responsable y fecha'], [(t, *((v, r) if e else ())) for t, v, r in partes], centradas=(3,), alto=26)
        b.lista(ws, f'C{a}:C{z}', ['Sí', 'En parte', 'No'])
        b.color(ws, f'C{a}:C{z}', f'$C{a}="No"', ROJO)
        b.color(ws, f'C{a}:C{z}', f'$C{a}="En parte"', AMBAR)
        b.color(ws, f'C{a}:C{z}', f'$C{a}="Sí"', TURQUESA)
        b.color(ws, f'B{a}:B{z}', f'AND($C{a}="Sí",$B{a}="")', ROJO)
        if e:
            ws.cell(a + 4, 4, 'Escribir la regla: si toca el proceso, se avisa antes.').alignment = izq
            ws.cell(a + 7, 4, 'Acta de media hora, cada mes.').alignment = izq
    b.guardar()


def escalamiento():
    b = Libro('escalamiento-a-la-direccion', 'Regla de escalamiento y seguimiento de ajustes', 'EDV-GC-15', [
        ('Escribe la regla antes de necesitarla', 'Qué situación sube, a quién y en cuántas horas. La aprueba la dirección.'),
        ('Registra cuando pasa', 'Fecha y hora en que se supo y en que se avisó. La hoja dice si llegó a tiempo.'),
        ('Pide una decisión, no un permiso', 'Personas, equipo, dinero o fechas. Lo técnico lo resuelven las áreas.'),
        ('Lleva la cuenta de los ajustes', 'En la segunda hoja, un ajuste es todo lo que se hizo distinto al procedimiento para que el lote cumpliera.'),
        ('Sube al llegar al límite', 'La hoja avisa cuando los ajustes acumulados llegan al número que definiste.'),
        ('Escribe qué decidió la dirección', 'Con fecha. Sin decisión escrita, el tema sigue abierto.'),
    ], 'ICH Q10 recomienda que los problemas de calidad lleguen a tiempo a la dirección. Los plazos y el número de ajustes son de este ejemplo: los define cada empresa según su riesgo.')
    h = lambda d, hh, mm=0: __import__('datetime').datetime(2026, 5, d, hh, mm)
    regla = [('Resultado fuera de límite en un lote ya distribuido', 'Gerencia y dirección técnica', 8, h(4, 9), h(4, 11), 'Respaldar la decisión de calidad y dar los recursos'),
             ('Lote fuera de límite que no ha salido', 'Jefatura de calidad', 8, h(11, 15), h(11, 16), 'Nada, salvo que se repita'),
             ('El mismo ajuste por tercera vez', 'Jefaturas y gerencia', 120, h(12, 8), h(20, 10), 'Una persona y tres días de línea'),
             ('Producto que llega sin las razones de sus parámetros', 'Gerencia', 120, h(18, 8), None, 'No recibirlo hasta completar el informe')]
    for nombre, filas in (('Regla (ejemplo)', regla), ('Regla', [()] * 15)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 26, 14, 19, 19, 14, 24, 42], e)
        a, z = b.tabla(ws, F1, ['Situación', 'A quién sube', 'Plazo (horas)', 'Cuándo se supo', 'Cuándo se avisó', 'Horas que tardó', 'Lectura', 'Qué se le pide a la dirección'],
                       [(*f[:5], None, None, f[5]) for f in filas] if e else filas, {
            6: lambda f: f'=IF(OR(D{f}="",E{f}=""),"",ROUND((E{f}-D{f})*24,1))',
            7: lambda f: f'=IF(D{f}="","",IF(C{f}="","Falta el plazo",IF(E{f}="","SIN AVISAR",IF(F{f}<=C{f},"A tiempo","TARDE"))))'},
            (2, 3, 4, 5), 36 if e else 28, {4: 'dd/mm/yyyy hh:mm', 5: 'dd/mm/yyyy hh:mm', 6: '0.0'})
        b.color(ws, f'G{a}:G{z}', f'OR($G{a}="TARDE",$G{a}="SIN AVISAR",$G{a}="Falta el plazo")', ROJO)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="A tiempo"', TURQUESA)
    lotes = [0, 10, 15, 0, 12, 18, 20, 0, 15, 22, 25, 20]
    for nombre, filas in (('Ajustes (ejemplo)', [(f'Lote {i}', m, 'No' if i == 12 else 'Sí') for i, m in enumerate(lotes, 1)]), ('Ajustes', [()] * 24)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 18, 16, 22, 28, 44], e, 'El secado de Manizales. Los minutos de cada lote son inventados.' if e else None)
        a, z = F1 + 7, F1 + 6 + len(filas)
        dato(ws, F1, 'Ajustes que obligan a subirlo', 3)
        dato(ws, F1 + 1, 'Lotes con ajuste', f'=COUNTIF(B{a}:B{z},">0")')
        dato(ws, F1 + 2, 'Lotes revisados', f'=COUNT(B{a}:B{z})')
        dato(ws, F1 + 3, 'Lotes que no cumplieron', f'=COUNTIF(C{a}:C{z},"No")')
        dato(ws, F1 + 4, 'Mayor ajuste (minutos)', f'=IF(COUNT(B{a}:B{z})=0,"",MAX(B{a}:B{z}))')
        b.tabla(ws, F1 + 6, ['Lote', 'Minutos de más', '¿Cumplió?', 'Ajustes acumulados', 'Qué hacer', 'Qué se observó'], filas, {
            4: lambda f: f'=IF(B{f}="","",COUNTIF(B${a}:B{f},">0"))',
            5: lambda f: f'=IF(B{f}="","",IF(AND(D{f}=$B${F1},B{f}>0),"SUBE HOY A LA DIRECCIÓN",IF(D{f}>$B${F1},"Ya debía estar arriba","Registrar y seguir")))'}, (1, 2, 3), 22)
        b.lista(ws, f'C{a}:C{z}', ['Sí', 'No'])
        b.color(ws, f'E{a}:E{z}', f'LEFT($E{a},4)="SUBE"', ROJO)
        b.color(ws, f'E{a}:E{z}', f'LEFT($E{a},2)="Ya"', AMBAR)
        b.color(ws, f'C{a}:C{z}', f'$C{a}="No"', ROJO)
    b.guardar()


def conocimiento():
    b = Libro('riesgo-y-conocimiento', 'Evaluación de un cambio y registro de lo que se sabe', 'EDV-GC-16', [
        ('Nombra el cambio', 'Qué cambió exactamente, no «es el mismo producto». Pídele el detalle al proveedor.'),
        ('Haz las tres preguntas', '¿Qué puede salir mal? ¿Qué tan probable es? ¿Qué consecuencias tendría para el paciente?'),
        ('Escribe «No se sabe» cuando no se sabe', 'La hoja lo trata como un riesgo alto hasta que llegue el dato. No pongas «baja» para avanzar.'),
        ('Mide la formalidad', 'Lo que no sabemos, la importancia y la complejidad, de 1 a 3. La hoja sugiere cuánto trabajo merece.'),
        ('Guarda lo que sabe la gente', 'En la otra hoja: quién lo sabe, cómo se comprobó, dónde quedó y quién más lo aprendió.'),
        ('Vuelve cuando llegue el dato', 'Cambia la probabilidad y lee otra vez el dictamen.'),
    ], 'Preguntas y criterios de formalidad: ICH Q9(R1), que es una recomendación. Las escalas de 1 a 3 son de este ejemplo. El análisis no sirve para justificar un incumplimiento de la norma.')
    fallas = [('Residuos del solvente nuevo', 'No se sabe', 'Grave', 'Perfil de residuos del proveedor'), ('Gránulos más débiles', 'No se sabe', 'Moderado', 'Muestras de tres lotes'), ('La tableta se disuelve distinto', 'No se sabe', 'Grave', 'Disolución comparada')]
    for nombre, filas in (('Evaluación (ejemplo)', [(a, c, d, None, f) for a, c, d, f in fallas]), ('Evaluación', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [46, 20, 24, 18, 48], e, 'El cambio de solvente del aglutinante. Caso inventado.' if e else None)
        dato(ws, F1, 'Lo que no sabemos (1 a 3)', 3 if e else '')
        dato(ws, F1 + 1, 'Importancia para el paciente (1 a 3)', 3 if e else '')
        dato(ws, F1 + 2, 'Complejidad (1 a 3)', 3 if e else '')
        dato(ws, F1 + 3, 'Semanas de material anterior', 11 if e else '')
        ws.merge_cells(start_row=F1, start_column=3, end_row=F1 + 2, end_column=5)
        c = ws.cell(F1, 3, f'=IF(COUNT(B{F1}:B{F1 + 2})<3,"Escribe los tres números.",IF(MAX(B{F1}:B{F1 + 2})=3,"FORMALIDAD ALTA: equipo de varias áreas, herramienta de riesgo e informe.",IF(MAX(B{F1}:B{F1 + 2})=2,"FORMALIDAD MEDIA: reunir a las áreas, revisar datos y dejar registro.","FORMALIDAD BAJA: anotar el motivo en el control de cambios.")))')
        c.font, c.alignment = letra(12, True, AZUL), izq
        a, z = F1 + 8, F1 + 7 + len(filas)
        alto = f'COUNTIF(D{a}:D{z},"ALTO*")'
        b.dictamen(ws, F1 + 5, 'Dictamen', f'=IF(COUNTA(A{a}:A{z})=0,"Escribe qué puede salir mal.",IF(COUNTIF(B{a}:B{z},"No se sabe")>0,"NO APROBAR TODAVÍA. "&COUNTIF(B{a}:B{z},"No se sabe")&" riesgo(s) sin dato: pídelo por escrito.",IF({alto}>0,"NO APROBAR ASÍ. "&{alto}&" riesgo(s) altos: reduce antes de decidir.",IF(COUNTIF(D{a}:D{z},"Falta*")>0,"SIN TERMINAR. Faltan datos.","SE PUEDE LLEVAR A CONTROL DE CAMBIOS."))))', 5, ('NO APROBAR', 'SIN'), 'SE PUEDE')
        b.tabla(ws, F1 + 7, ['¿Qué puede salir mal?', '¿Qué tan probable es?', '¿Qué consecuencias tendría?', 'Riesgo', 'Qué dato falta o qué se hará'], filas, {
            4: lambda f: f'=IF(A{f}="","",IF(OR(B{f}="",C{f}=""),"Falta un dato",IF(B{f}="No se sabe","ALTO: no se sabe",IF(OR(AND(B{f}="Probable",C{f}<>"Leve"),AND(B{f}="Posible",C{f}="Grave")),"ALTO",IF(OR(AND(B{f}="Raro",C{f}<>"Grave"),AND(B{f}="Posible",C{f}="Leve")),"Bajo","Medio")))))'}, (2, 3), 30)
        b.lista(ws, f'B{a}:B{z}', ['Raro', 'Posible', 'Probable', 'No se sabe'])
        b.lista(ws, f'C{a}:C{z}', ['Leve', 'Moderado', 'Grave'])
        b.color(ws, f'D{a}:D{z}', f'OR(LEFT($D{a},4)="ALTO",LEFT($D{a},5)="Falta")', ROJO)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Medio"', AMBAR)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Bajo"', TURQUESA)
    sabe = [('Cuando llueve se agrega menos agua', 'Quien opera el granulador', 'Agua usada comparada con la humedad de los lotes anteriores', 'Sí', 'Procedimiento, como intervalo', 'Quien la reemplaza, en tres lotes'),
            ('El sonido del motor avisa que la mezcla está lista', 'Quien opera el granulador', 'Consumo de energía del motor', 'En estudio', '', ''),
            ('Un cambio de lote del aglutinante alteró la dureza', 'Historial de lotes', 'Resultados de dureza', 'Sí', 'Ficha del material', '')]
    for nombre, filas in (('Lo que se sabe (ejemplo)', sabe), ('Lo que se sabe', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 26, 40, 14, 30, 32, 26], e)
        a, z = b.tabla(ws, F1, ['Lo que se sabe', 'Quién lo sabe', 'Cómo se comprueba', '¿Comprobado?', 'Dónde quedó escrito', 'Quién más lo aprendió', 'Estado'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(D{f}="No","Se descartó",IF(D{f}<>"Sí","1. Falta analizar",IF(E{f}="","2. Falta guardar",IF(F{f}="","3. Falta difundir","En uso")))))'}, (4,), 38 if e else 26)
        b.lista(ws, f'D{a}:D{z}', ['Sí', 'En estudio', 'No'])
        b.color(ws, f'G{a}:G{z}', f'LEFT($G{a},1)="1"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'OR(LEFT($G{a},1)="2",LEFT($G{a},1)="3")', AMBAR)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="En uso"', TURQUESA)
    b.guardar()


def tendencia():
    b = Libro('tendencia-y-capa', 'Tendencia del producto y plan CAPA', 'EDV-GC-17', [
        ('Escribe el límite y los resultados', 'Un lote por fila, en el orden en que se fabricaron.'),
        ('Escribe desde qué lote empieza la señal', 'Con ese dato la hoja calcula cuánto cambia por lote y en qué lote llegaría al límite.'),
        ('Mira la gráfica', 'Cumplir no basta: pregunta hacia dónde va.'),
        ('Separa las tres acciones', 'La corrección arregla el caso. La correctiva quita la causa. La preventiva quita una causa que aún no hace daño.'),
        ('Fija el criterio desde el principio', 'Qué dato va a mostrar que sirvió y en cuántos lotes.'),
        ('Cierra con el dato', 'La hoja no acepta el cierre sin él.'),
    ], 'La Resolución 1160 de 2016 obliga a reportar, investigar y registrar las desviaciones. La búsqueda de causa raíz y la verificación de eficacia vienen de ICH Q10 y la OMS, que recomiendan. La proyección supone que nada cambia: es una alerta, no una predicción.')
    val = [12.1, 12.0, 11.6, 11.1, 10.7, 10.1, 9.6, 9.0]
    for nombre, filas in (('Tendencia (ejemplo)', [(i, v) for i, v in enumerate(val, 1)]), ('Tendencia', [(i,) for i in range(1, 25)])):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [36, 16, 18, 18, 20, 44], e, 'Dureza media por lote, en kilopondios. Datos inventados.' if e else None)
        a, z = F1 + 8, F1 + 7 + len(filas)
        dato(ws, F1, 'Límite inferior', 8 if e else '', '0.0')
        dato(ws, F1 + 1, 'La señal empieza en el lote', 2 if e else '')
        ult = f'MAX(INDEX((B{a}:B{z}<>"")*A{a}:A{z},0))'
        dato(ws, F1 + 2, 'Último lote con dato', f'=IF(COUNT(B{a}:B{z})=0,"",SUMPRODUCT(MAX((B{a}:B{z}<>"")*A{a}:A{z})))')
        rng = lambda c: f'INDEX({c}{a}:{c}{z},B{F1 + 1}):INDEX({c}{a}:{c}{z},B{F1 + 2})'
        dato(ws, F1 + 3, 'Cambio por lote', f'=IF(OR(B{F1 + 1}="",B{F1 + 2}=""),"",IF(B{F1 + 2}-B{F1 + 1}<2,"",ROUND(SLOPE({rng("B")},{rng("A")}),2)))', '0.00')
        dato(ws, F1 + 4, 'Lote en que llegaría al límite', f'=IF(OR(B{F1 + 3}="",B{F1}=""),"",IF(B{F1 + 3}>=0,"No baja",B{F1 + 2}+ROUNDUP((INDEX(B{a}:B{z},B{F1 + 2})-B{F1})/-B{F1 + 3},0)))')
        ws.merge_cells(start_row=F1, start_column=3, end_row=F1 + 4, end_column=6)
        c = ws.cell(F1, 3, f'=IF(B{F1 + 4}="","Llena el límite, el lote y al menos tres resultados.",IF(B{F1 + 4}="No baja","Sin caída desde ese lote.","SEÑAL: cambia "&ROUND(B{F1 + 3},1)&" por lote. A ese ritmo, el lote "&B{F1 + 4}&" llega al límite. Investiga ya, aunque todos cumplan."))')
        c.font, c.alignment = letra(13, True, ROJO if e else AZUL), izq
        b.tabla(ws, F1 + 7, ['Lote', 'Resultado', 'Límite inferior', '¿Cumple?', 'Bajadas seguidas', 'Qué cambió en este lote'], filas, {
            3: lambda f: f'=IF(OR(B{f}="",$B${F1}=""),NA(),$B${F1})',
            4: lambda f: f'=IF(OR(B{f}="",$B${F1}=""),"",IF(B{f}>=$B${F1},"Cumple","NO CUMPLE"))',
            5: lambda f: f'=IF(B{f}="","",0)' if f == a else f'=IF(B{f}="","",IF(AND(ISNUMBER(B{f - 1}),B{f}<B{f - 1}),N(E{f - 1})+1,0))'}, (1, 2), 20, {2: '0.0', 3: '0.0'})
        oculta_na(ws, f'C{a}:C{z}', f'C{a}')
        b.color(ws, f'D{a}:D{z}', f'$D{a}="NO CUMPLE"', ROJO)
        b.color(ws, f'E{a}:E{z}', f'AND(ISNUMBER($E{a}),$E{a}>=3)', AMBAR)
        if e:
            ws.cell(a + 2, 6, 'Antes de este lote se cambió la malla del molino.').alignment = izq
        # Resultado y límite: columnas 2 y 3
        grafica(ws, 'Resultado y límite', (2, 3), F1 + 7, a, z, f'A{z + 2}', (AZUL, ROJO), (7, 13) if e else None)
    d = date(2026, 6, 1)
    capa = [('La dureza baja desde el lote 3', 'Se retienen y evalúan los lotes 3 a 8', 'La malla provisional da otro gránulo. Faltó el repuesto y nadie tenía que avisar', 'Volver a la malla original, por control de cambios', 'Repuestos críticos en inventario. Revisar qué productos usan el mismo molino', 'Diez lotes con dureza cercana a 12', 'Garantía de calidad', d, '', '')]
    for nombre, filas in (('CAPA (ejemplo)', capa), ('CAPA', [()] * 12)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [28, 30, 34, 32, 34, 28, 20, 14, 30, 14, 26], e)
        a, z = b.tabla(ws, F1, ['Problema', 'Corrección: arregla el caso', 'Causa', 'Acción correctiva', 'Acción preventiva', 'Criterio de eficacia', 'Responsable', 'Fecha', 'Dato que lo demuestra', 'Fecha de cierre', 'Estado'], filas, {
            11: lambda f: f'=IF(A{f}="","",IF(C{f}="","Falta la causa",IF(F{f}="","Falta el criterio",IF(J{f}="","Abierta",IF(I{f}="","NO SE CIERRA: falta el dato","Cerrada")))))'}, (8, 10), 88 if e else 34, {8: 'dd/mm/yyyy', 10: 'dd/mm/yyyy'})
        b.color(ws, f'K{a}:K{z}', f'OR(LEFT($K{a},5)="Falta",LEFT($K{a},2)="NO")', ROJO)
        b.color(ws, f'K{a}:K{z}', f'$K{a}="Abierta"', AMBAR)
        b.color(ws, f'K{a}:K{z}', f'$K{a}="Cerrada"', TURQUESA)
    b.guardar()


def contexto():
    b = Libro('contexto-y-partes-interesadas', 'Contexto y partes interesadas', 'EDV-GC-18', [
        ('Escribe hechos, no temas', '«La vía se cerró seis veces», en lugar de «desastres naturales».'),
        ('Pasa cada fila por el filtro', '¿Puede cambiar la calidad? ¿Qué harían distinto? ¿Quién lo vigila? Sin las tres respuestas, sale.'),
        ('Lista a quién le importa', 'Empieza por la persona que va a tomar el medicamento, aunque no firme contratos.'),
        ('Decide qué se vuelve requisito', 'Lo que pide una norma entra siempre. Lo que está en un contrato también. Lo demás lo decide la empresa.'),
        ('Haz la cuenta de la autonomía', 'Horas que protege el embalaje contra horas de la peor demora conocida.'),
        ('Ponle fecha', 'Vuelve a leerlo cuando llegue un cliente, cambie una norma o pase algo que no esperabas.'),
    ], 'Los pasos siguen lo que la ISO publica de forma abierta sobre ISO 9001:2026. No reemplazan el texto de la norma. En Colombia, la Resolución 1403 de 2007 ya pide identificar usuarios, destinatarios y proveedores. El filtro de tres preguntas es de esta clase.')
    con = [('La vía principal se cerró seis veces el año pasado. El último cierre duró nueve horas', 'Afuera', 'Sí', 'Neveras de doce horas, punto de respaldo y regla de aviso', 'Transporte'),
           ('Hay cortes de energía en la zona', 'Afuera', 'Sí', 'Respaldo de energía probado cada mes', 'Mantenimiento'),
           ('Llegan dos clientes con productos de cadena de frío', 'Afuera', 'Sí', 'Medir el espacio en frío antes de firmar', 'Bodega'),
           ('Los conductores cambian con frecuencia', 'Adentro', 'Sí', 'Guía de una página antes del primer viaje', 'Transporte'),
           ('Globalización', 'Afuera', 'No', '', ''), ('Trabajo en equipo', 'Adentro', 'Sí', '', '')]
    for nombre, filas in (('Contexto (ejemplo)', con), ('Contexto', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [50, 14, 18, 42, 20, 30], e)
        a, z = b.tabla(ws, F1, ['Hecho', 'Afuera o adentro', '¿Puede cambiar la calidad?', '¿Qué haríamos distinto el lunes?', '¿Quién lo vigila?', 'Lectura'], filas, {
            6: lambda f: f'=IF(A{f}="","",IF(C{f}="","Falta responder",IF(C{f}="No","SALE de la matriz",IF(D{f}="","SALE: no cambia nada",IF(E{f}="","Falta quién lo vigila","ENTRA")))))'}, (2, 3, 5), 36 if e else 26)
        b.lista(ws, f'B{a}:B{z}', ['Afuera', 'Adentro'])
        b.lista(ws, f'C{a}:C{z}', ['Sí', 'No'])
        b.color(ws, f'F{a}:F{z}', f'$F{a}="ENTRA"', TURQUESA)
        b.color(ws, f'F{a}:F{z}', f'LEFT($F{a},4)="SALE"', AMBAR)
        b.color(ws, f'F{a}:F{z}', f'LEFT($F{a},5)="Falta"', ROJO)
        k = z + 2
        b.rotulo(ws, k, 'La cuenta de la autonomía', 6, AZUL)
        dato(ws, k + 1, 'Horas que protege la nevera de transporte', 8 if e else '')
        dato(ws, k + 2, 'Horas de la peor demora conocida', 9 if e else '')
        dato(ws, k + 3, 'Horas sin protección', f'=IF(COUNT(B{k + 1}:B{k + 2})<2,"",MAX(0,B{k + 2}-B{k + 1}))')
        ws.merge_cells(start_row=k + 1, start_column=3, end_row=k + 3, end_column=6)
        c = ws.cell(k + 1, 3, f'=IF(B{k + 3}="","",IF(B{k + 3}>0,"NO ALCANZA: faltan "&B{k + 3}&" hora(s). Llévalo a la dirección con este dato.","Alcanza para la peor demora conocida."))')
        c.font, c.alignment = letra(12, True, AZUL), izq
    par = [('Persona que usa el medicamento', 'Que llegue en buen estado', 'Norma', 'Control de temperatura en almacén y en ruta'), ('Hospital', 'Entregas completas y aviso de retrasos', 'Contrato', 'Aviso en menos de una hora'), ('Autoridad sanitaria', 'Condiciones y registros en orden', 'Norma', 'Registros disponibles y revisados'), ('Laboratorio dueño del producto', 'Datos de temperatura de cada viaje', 'Contrato', 'Envío del registro con cada entrega'), ('Conductores', 'Saber qué hacer si la vía se cierra', 'Decisión de la empresa', 'Guía de una página y teléfono de respaldo'), ('Vecinos', 'Menos ruido de camiones en la noche', 'Ninguno', 'Se atiende por fuera del sistema de calidad')]
    for nombre, filas in (('Partes interesadas (ejemplo)', [(*f[:3], None, f[3]) for f in par]), ('Partes interesadas', [()] * 15)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 40, 24, 30, 46], e)
        a, z = b.tabla(ws, F1, ['¿Quién?', '¿Qué necesita?', '¿De dónde viene?', '¿Se vuelve requisito?', '¿Qué cambia en el trabajo?'], filas, {
            4: lambda f: f'=IF(A{f}="","",IF(C{f}="","Falta decidir",IF(C{f}="Norma","SÍ, siempre",IF(C{f}="Ninguno","No","Sí, por compromiso"))))'}, (3,), 28)
        b.lista(ws, f'C{a}:C{z}', ['Norma', 'Contrato', 'Decisión de la empresa', 'Ninguno'])
        b.color(ws, f'D{a}:D{z}', f'LEFT($D{a},2)="SÍ"', TURQUESA)
        b.color(ws, f'D{a}:D{z}', f'$D{a}="Falta decidir"', ROJO)
    b.guardar()


def objetivos():
    b = Libro('objetivos-de-calidad', 'Objetivos de calidad y seguimiento', 'EDV-GC-19', [
        ('Busca el punto de partida', 'Mide antes de poner la meta. En el ejemplo, 18 de 240 frascos: 7,5 %.'),
        ('Escribe la meta con quien hace el trabajo', 'Puede ser una cifra o un sí o no que se pueda comprobar.'),
        ('Ponle fecha, responsable y recurso', 'La hoja lo llama deseo hasta que estén los tres y se pueda comprobar.'),
        ('Que la dirección apruebe el recurso', 'Antes de anunciar el objetivo, no después.'),
        ('Mira el dato en el sitio', 'En la otra hoja, revisados y defectuosos de cada semana. Dos subidas seguidas piden buscar la causa.'),
        ('Si no se llega, pregunta', 'Qué cambió, qué faltó, si la meta estaba bien puesta. No corras la fecha en silencio.'),
    ], 'La Resolución 1160 de 2016 pide a quien fabrica una política autorizada por la alta dirección y registros de su difusión. ICH Q10 recomienda objetivos alineados con la política, con recursos e indicadores. Pocos objetivos: tres suelen bastar.')
    obj = [('Bajar los frascos mal cerrados', '7,5 % (18 de 240)', '3 %', date(2026, 6, 30), 'Jefatura de envasado', 'Cabezales nuevos y capacitación', 'Lunes, en la línea', 'Sí'),
           ('Calificar el nuevo almacén', 'Sin calificar', 'Calificado: sí o no', date(2026, 8, 31), 'Jefatura de bodega', 'Contrato de calificación', 'Una vez al mes', 'Sí'),
           ('Garantizar la excelencia en el envasado', '', '', None, '', '', '', 'No')]
    for nombre, filas in (('Objetivos (ejemplo)', obj), ('Objetivos', [()] * 8)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [40, 22, 20, 14, 22, 30, 20, 16, 34], e)
        faltan = lambda f: f'IF(C{f}="","meta, ","")&IF(D{f}="","fecha, ","")&IF(E{f}="","responsable, ","")&IF(F{f}="","recurso, ","")&IF(G{f}="","revisión, ","")'
        a, z = b.tabla(ws, F1, ['Objetivo', 'De dónde se parte', 'Meta', 'Fecha', 'Responsable', 'Recurso aprobado', 'Cuándo se mira', '¿Se puede comprobar?', 'Lectura'], filas, {
            9: lambda f: f'=IF(A{f}="","",IF(H{f}<>"Sí","ES UN DESEO: escribe un resultado que se pueda ver",IF(COUNTBLANK(C{f}:G{f})>0,"FALTA: "&LEFT({faltan(f)},LEN({faltan(f)})-2),"ES UN OBJETIVO")))'}, (3, 4, 8), 40 if e else 32, {4: 'dd/mm/yyyy'})
        b.lista(ws, f'H{a}:H{z}', ['Sí', 'No'])
        b.color(ws, f'I{a}:I{z}', f'$I{a}="ES UN OBJETIVO"', TURQUESA)
        b.color(ws, f'I{a}:I{z}', f'LEFT($I{a},8)="ES UN DE"', ROJO)
        b.color(ws, f'I{a}:I{z}', f'LEFT($I{a},5)="FALTA"', AMBAR)
    sem = [(f'Semana {i}', 240, m) for i, m in enumerate((18, 16, 17, 19, 10, 8, 7), 1)]
    for nombre, filas in (('Seguimiento (ejemplo)', sem), ('Seguimiento', [()] * 26)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [26, 14, 16, 16, 12, 20, 26, 46], e, 'Frascos mal cerrados. Solo la primera semana es la del caso; las demás son inventadas.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        dato(ws, F1, 'Meta', 0.03 if e else '', '0.0%')
        b.tabla(ws, F1 + 2, ['Semana', 'Revisados', 'Defectuosos', 'Resultado', 'Meta', 'Subidas seguidas', 'Lectura', 'Qué se encontró y qué se decidió'], filas, {
            4: lambda f: f'=IF(OR(B{f}="",C{f}=""),NA(),C{f}/B{f})',
            5: lambda f: f'=IF(OR(ISNA(D{f}),$B${F1}=""),NA(),$B${F1})',
            6: lambda f: f'=IF(ISNA(D{f}),"",0)' if f == a else f'=IF(ISNA(D{f}),"",IF(ISNA(D{f - 1}),0,IF(D{f}>D{f - 1},N(F{f - 1})+1,0)))',
            7: lambda f: f'=IF(ISNA(D{f}),"",IF(F{f}>=2,"BUSCAR LA CAUSA",IF($B${F1}="","Falta la meta",IF(D{f}<=$B${F1},"En la meta","Seguir"))))'}, (1, 2, 3), 22, {4: '0.0%', 5: '0.0%'})
        oculta_na(ws, f'D{a}:E{z}', f'D{a}')
        b.color(ws, f'G{a}:G{z}', f'$G{a}="BUSCAR LA CAUSA"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="En la meta"', TURQUESA)
        if e:
            ws.cell(a + 3, 8, 'Dos subidas seguidas: cabezales gastados. Se adelanta el cambio.').alignment = izq
            ws.cell(a + 4, 8, 'Cabezales nuevos y capacitación.').alignment = izq
        grafica(ws, 'Resultado y meta', (4, 5), F1 + 2, a, z, f'A{z + 2}', (AZUL, TURQUESA), (0, 0.09) if e else None)
    b.guardar()


def riesgos():
    b = Libro('riesgos-y-oportunidades', 'Registro de riesgos y oportunidades', 'EDV-GC-20', [
        ('Separa las dos listas', '¿Qué nos puede salir mal? ¿Qué podríamos hacer mejor? Si al quitar el «no» la frase dice lo mismo, es un riesgo.'),
        ('Escribe causa, consecuencia y afectado', '«Proveedor» no es un riesgo. Una historia corta, sí. Que un medicamento falte también es un daño.'),
        ('Ponle peso con palabras', 'Raro, posible o probable. Leve, moderado o grave. Entre varias personas y con datos.'),
        ('Escoge la salida', 'Evitar, reducir, compartir o aceptar. Aceptar un riesgo alto no pasa: la hoja lo marca.'),
        ('Busca el riesgo nuevo', 'Toda acción puede traer uno. Escríbelo en otra fila.'),
        ('Haz la cuenta del faltante', 'En «Faltante»: días que tienes, días que tarda y qué opción cubre el hueco sin saltarse la evaluación.'),
    ], 'Preguntas de ICH Q9(R1), que es una recomendación. La Resolución 1160 de 2016 obliga a quien fabrica a evaluar a los proveedores y a validar los cambios significativos. La responsabilidad por el paciente no se comparte.')
    d = lambda m, x: date(2026, m, x)
    reg = [('Riesgo', 'Toda la lactosa viene de una sola fábrica', 'No llega, paramos en 40 días y faltan tabletas', 'Quien toma el medicamento', 'Probable', 'Grave', None, 'Reducir', 'Traer lotes de otra planta aprobada; reserva de 90 días', 'Compras', d(4, 30)),
           ('Riesgo', 'La reserva se guarda en una zona húmeda', 'El material se humedece', 'Producción', 'Posible', 'Moderado', None, 'Reducir', 'Área con humedad controlada y registro semanal', 'Bodega', d(4, 15)),
           ('Riesgo', 'El proveedor cambia de papelería', 'El certificado se ve distinto', 'Recepción', 'Probable', 'Leve', None, 'Aceptar', 'Se avisa a quien recibe', 'Compras', d(4, 1)),
           ('Oportunidad', 'Hay una lactosa granulada', 'La mezcla podría fluir mejor que hoy', 'Producción', 'Posible', '', None, 'Estudiar', 'Ensayo de laboratorio y evaluación del proveedor', 'Garantía de calidad', d(4, 30))]
    for nombre, filas in (('Registro (ejemplo)', reg), ('Registro', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [16, 32, 34, 22, 14, 14, 16, 14, 36, 20, 14, 28], e)
        a, z = b.tabla(ws, F1, ['Tipo', 'Por qué podría pasar', 'Qué pasaría', 'A quién afecta', 'Probabilidad', 'Daño', 'Peso', 'Salida', 'Qué se hará', 'Responsable', 'Revisar el', 'Aviso'], filas, {
            7: lambda f: f'=IF(OR(B{f}="",A{f}=""),"",IF(A{f}="Oportunidad","Por estudiar",IF(OR(E{f}="",F{f}=""),"Falta pesar",IF(OR(AND(E{f}="Probable",F{f}<>"Leve"),AND(E{f}="Posible",F{f}="Grave")),"ALTO",IF(OR(AND(E{f}="Raro",F{f}<>"Grave"),F{f}="Leve"),"Bajo","Medio")))))',
            12: lambda f: f'=IF(OR(B{f}="",A{f}=""),"",IF(AND(G{f}="ALTO",H{f}="Aceptar"),"NO: un riesgo alto no se acepta",IF(H{f}="","Falta la salida",IF(OR(J{f}="",K{f}=""),"Falta responsable o fecha","Con plan"))))'}, (1, 5, 6, 8, 11), 46 if e else 28, {11: 'dd/mm/yyyy'})
        b.lista(ws, f'A{a}:A{z}', ['Riesgo', 'Oportunidad'])
        b.lista(ws, f'E{a}:E{z}', ['Raro', 'Posible', 'Probable'])
        b.lista(ws, f'F{a}:F{z}', ['Leve', 'Moderado', 'Grave'])
        b.lista(ws, f'H{a}:H{z}', ['Evitar', 'Reducir', 'Compartir', 'Aceptar', 'Estudiar'])
        b.color(ws, f'G{a}:G{z}', f'OR($G{a}="ALTO",$G{a}="Falta pesar")', ROJO)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="Medio"', AMBAR)
        b.color(ws, f'G{a}:G{z}', f'$G{a}="Bajo"', TURQUESA)
        b.color(ws, f'L{a}:L{z}', f'OR(LEFT($L{a},2)="NO",LEFT($L{a},5)="Falta")', ROJO)
        b.color(ws, f'L{a}:L{z}', f'$L{a}="Con plan"', TURQUESA)
    opc = [('Esperar el pedido', 0, 75, 'Sí', 'Pacientes sin tratamiento'), ('Traer lactosa de la otra planta', 45, 7, 'Sí', 'El viaje y cómo se guardó: revisar al recibir'), ('Comprar la lactosa granulada', 90, 20, 'No', 'Proveedor sin evaluar y cambio sin validar')]
    for nombre, filas in (('Faltante (ejemplo)', opc), ('Faltante', [()] * 6)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 18, 18, 22, 44, 40], e, 'La huelga del puerto. Los 7 días de traslado y los 90 de la lactosa nueva son supuestos.' if e else None)
        dato(ws, F1, 'Días de material que quedan', 40 if e else '')
        dato(ws, F1 + 1, 'Días que tarda el pedido', 75 if e else '')
        dato(ws, F1 + 2, 'Días sin material', f'=IF(COUNT(B{F1}:B{F1 + 1})<2,"",MAX(0,B{F1 + 1}-B{F1}))')
        a, z = b.tabla(ws, F1 + 4, ['Opción', 'Días que cubre', 'Días que tarda en llegar', '¿Material y proveedor aprobados?', 'Riesgo nuevo que trae', 'Lectura'], filas, {
            6: lambda f: f'=IF(OR(A{f}="",$B${F1 + 2}="",B{f}="",C{f}="",D{f}=""),"",IF(D{f}<>"Sí","NO: primero se evalúa y se valida",IF(B{f}<$B${F1 + 2},"NO CUBRE los "&$B${F1 + 2}&" días",IF(C{f}>$B${F1},"NO: llega tarde","SIRVE. Revisa el riesgo nuevo"))))'}, (2, 3, 4), 32)
        b.lista(ws, f'D{a}:D{z}', ['Sí', 'No'])
        b.color(ws, f'F{a}:F{z}', f'LEFT($F{a},2)="NO"', ROJO)
        b.color(ws, f'F{a}:F{z}', f'LEFT($F{a},5)="SIRVE"', TURQUESA)
    b.guardar()


def correspondencia():
    b = Libro('matriz-de-correspondencia', 'Matriz de correspondencia del sistema integrado', 'EDV-GC-21', [
        ('Escoge un solo proceso', 'El que más duela o más se repita. En el ejemplo, las desviaciones.'),
        ('Una fila por paso o por tema', 'Anota dónde se cumple cada documento: numeral, sección o capítulo.'),
        ('Marca la ley', 'Si la Resolución 1160 lo pide, no se puede quitar. Lo demás lo eligió la empresa.'),
        ('Escribe dónde se cumple', 'El procedimiento o el formato único. Si algo que obliga no tiene dónde, la hoja lo marca.'),
        ('Compara los formatos viejos', 'Los campos que se repiten se unen. Los que son propios de uno pasan al nuevo.'),
        ('Prueba antes de extender', 'Un mes, una línea, por control de cambios. Los formatos viejos se archivan: no se botan.'),
    ], 'Numerales del Anexo 1 de la Resolución 1160 de 2016 y secciones de ICH Q10. La columna de ISO 9001 cita el capítulo según su índice público: los requisitos hay que leerlos en la norma.')
    cor = [('Registrar qué pasó, con número de lote', '1.2 j', 'Sí', '3.2.2', 'Mejora', 'Formato único, parte 1'), ('Investigar la causa', '1.2 j', 'Sí', '3.2.2: causa raíz', 'Mejora', 'Formato único, parte 2'), ('Definir las acciones', '5.1 y 8.1: acciones correctivas', 'Sí', '3.2.2: correctivas y preventivas', 'Mejora', 'Formato único, parte 3'), ('Aprobar el cambio si toca el proceso', '1.2 k', 'Sí', '3.2.3', 'Consultar la norma', 'Procedimiento de cambios'), ('Comprobar que sirvió', 'No lo nombra así', 'No', '3.2.2: eficacia', 'Mejora', 'Formato único, parte 4')]
    for nombre, filas in (('Matriz (ejemplo)', cor), ('Matriz', [()] * 25)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 30, 14, 30, 24, 32, 34], e)
        a, z = b.tabla(ws, F1, ['Paso o tema', 'Resolución 1160', '¿Lo exige la ley?', 'ICH Q10', 'ISO 9001: capítulo', 'Dónde se cumple aquí', 'Lectura'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(C{f}="","Falta decir si es ley",IF(AND(C{f}="Sí",F{f}=""),"FALTA: la ley lo exige",IF(F{f}="","Pendiente",IF(C{f}="Sí","Cubierto. No se puede quitar","Cubierto. Lo eligió la empresa")))))'}, (3,), 32)
        b.lista(ws, f'C{a}:C{z}', ['Sí', 'No'])
        b.color(ws, f'G{a}:G{z}', f'LEFT(UPPER($G{a}),5)="FALTA"', ROJO)
        b.color(ws, f'G{a}:G{z}', f'LEFT($G{a},8)="Cubierto"', TURQUESA)
    for nombre in ('Ahorro (ejemplo)', 'Ahorro'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [46, 22, 74], e)
        filas = [('Registros al mes', 14, 'Cuántas desviaciones se abren'), ('Formatos por registro', 3, 'Cuántas veces se escribe lo mismo'), ('Minutos por formato', 40, 'Lo que tarda cada uno'), ('Minutos del formato único', 60, 'Más completo, pero uno solo'), ('Campos que se repiten', 19, 'Se unen en uno'), ('Campos propios de alguno', 4, 'Pasan al nuevo. Son los que se pierden con la prisa')]
        a, z = b.tabla(ws, F1, ['Dato', 'Valor', 'Qué significa'], [(t, v if e else '', s) for t, v, s in filas], centradas=(2,), alto=24)
        vacio = lambda x: f'=IF(COUNT(B{a}:B{a + 3})<4,"",{x})'
        dato(ws, z + 2, 'Horas al mes, hoy', vacio(f'B{a}*B{a + 1}*B{a + 2}/60'), '0.0')
        dato(ws, z + 3, 'Horas al mes, con uno solo', vacio(f'B{a}*B{a + 3}/60'), '0.0')
        dato(ws, z + 4, 'Horas que se liberan', vacio(f'B{z + 2}-B{z + 3}'), '0.0')
        dato(ws, z + 5, 'Campos del formato nuevo', f'=IF(COUNT(B{a + 4}:B{a + 5})<2,"",B{a + 4}+B{a + 5})')
        b.dictamen(ws, z + 7, 'Lectura', f'=IF(B{z + 4}="","Llena los cuatro primeros datos.",IF(B{z + 4}>0,"SE LIBERAN "&ROUND(B{z + 4},1)&" horas al mes para investigar mejor.","NO AHORRA tiempo. Revisa el formato nuevo."))', 3, 'NO AHORRA', 'SE LIBERAN')
    b.guardar()


for hacer in (modelos, escalamiento, conocimiento, tendencia, contexto, objetivos, riesgos, correspondencia):
    hacer()
