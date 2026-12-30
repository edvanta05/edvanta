"""Los siete Excel de la unidad 4 de Gestión de Calidad. Uso: python3 scripts/matrices/gestion-calidad-4.py

Los casos son los de cada clase (contenido/experiencias/gestion-calidad-texto-4).
"""
from copy import copy
from datetime import date

from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import FormulaRule

from libro import AMBAR, AZUL, ROJO, TURQUESA, Libro, centro, izq, letra

F1 = 8  # primera fila libre después del encabezado
SI_NO = ['Sí', 'No']


def dato(ws, fila, texto, valor, formato='General'):
    """Un parámetro de la hoja: rótulo en A, valor en B."""
    ws.cell(fila, 1, texto).font = letra(10, True)
    ws.cell(fila, 1).alignment = izq
    c = ws.cell(fila, 2, valor)
    c.font, c.alignment, c.number_format = letra(11, True, AZUL), centro, formato
    ws.row_dimensions[fila].height = 22


def oculta_na(ws, rango, celda):
    """Sin dato todavía, la gráfica no dibuja y la celda no muestra #N/A."""
    ws.conditional_formatting.add(rango, FormulaRule(formula=[f'ISNA({celda})'], font=letra(10, False, 'F0F3FD')))


def tono(b, ws, col, a, z, pares):
    """Colorea `col` según el comienzo del texto: [('FALTA', ROJO), …]."""
    for clave, color in pares:
        b.color(ws, f'{col}{a}:{col}{z}', f'LEFT(${col}{a},{len(clave)})="{clave}"', color)


def recorrido():
    b = Libro('recorrido-del-lote', 'Recorrido del lote: trabajo y espera', 'EDV-GC-22', [
        ('Escoge un lote ya liberado', 'El registro de lote tiene las fechas. Escribe el número en la primera casilla.'),
        ('Escribe entrada y salida de cada paso', 'Solo las fechas. Si falta una, déjala vacía: la hoja avisa. Ese vacío también es un dato.'),
        ('Mira la espera más larga', 'La hoja la marca. Pregunta por qué ocurrió y quién respondía por el material mientras estaba quieto.'),
        ('Revisa si se repite', 'En la otra hoja, escribe diez lotes con su espera mayor y el motivo.'),
        ('Lleva la causa a quien decide', 'Si un motivo aparece en más de la mitad de los lotes, propón cambiarlo antes de pedir un equipo.'),
        ('Vuelve a medir', 'Un mes después del cambio, repite la hoja con lotes nuevos.'),
    ], 'La Resolución 1160 de 2016 pide procesos de fabricación definidos y revisados. Esta hoja y sus columnas son de Edvanta. Los días se cuentan completos: si el paso empieza y termina el mismo día, es un día de trabajo.')
    d = lambda n: date(2026, 5, n)
    pasos = [('Pesaje', d(4), d(4), 'Almacén'), ('Granulación y secado', d(6), d(6), 'Nadie'), ('Compresión', d(12), d(12), 'Nadie'), ('Recubrimiento', d(15), d(15), 'Nadie'), ('Empaque', d(19), d(20), 'Nadie'), ('Análisis de laboratorio', d(25), d(26), 'Nadie'), ('Revisión de documentos', d(29), d(29), 'Nadie')]
    for nombre, filas in (('Ejemplo', [(p, x, y, None, None, None, q) for p, x, y, q in pasos]), ('Formato', [()] * 12)):
        e = nombre == 'Ejemplo'
        ws = b.hoja(nombre, [34, 17, 17, 16, 20, 24, 36], e)
        a, z = F1 + 7, F1 + 6 + len(filas)
        dato(ws, F1, 'Producto y lote', 'Tableta, lote 0418' if e else '')
        dato(ws, F1 + 1, 'Días de trabajo', f'=IF(COUNT(D{a}:D{z})=0,"",SUM(D{a}:D{z}))')
        dato(ws, F1 + 2, 'Días de espera', f'=IF(COUNT(E{a}:E{z})=0,"",SUM(E{a}:E{z}))')
        dato(ws, F1 + 3, 'Parte que fue espera', f'=IF(OR(B{F1 + 1}="",B{F1 + 2}=""),"",B{F1 + 2}/(B{F1 + 1}+B{F1 + 2}))', '0.0%')
        mayor = f'MAX(E{a}:E{z})'
        b.dictamen(ws, F1 + 4, 'Por dónde empezar', f'=IF(COUNTIF(F{a}:F{z},"Falta*")+COUNTIF(F{a}:F{z},"REVISA*")>0,"SIN TERMINAR. Hay fechas que faltan o que no cuadran.",IF(COUNT(E{a}:E{z})=0,"Escribe las fechas de cada paso.","EMPIEZA por la espera antes de: "&INDEX(A{a}:A{z},MATCH({mayor},E{a}:E{z},0))&" ("&{mayor}&" días)."))', 7, 'SIN', 'EMPIEZA')
        b.tabla(ws, F1 + 6, ['Paso', 'Entró', 'Salió', 'Días de trabajo', 'Espera antes de empezar', 'Lectura', '¿Quién respondía por la espera?'], filas, {
            4: lambda f: f'=IF(OR(B{f}="",C{f}=""),"",IF(C{f}<B{f},"",C{f}-B{f}+1))',
            5: lambda f: '=IF(A%d="","",0)' % f if f == a else f'=IF(OR(B{f}="",C{f - 1}=""),"",IF(B{f}<=C{f - 1},0,B{f}-C{f - 1}-1))',
            6: lambda f: f'=IF(A{f}="","",IF(OR(B{f}="",C{f}=""),"Falta una fecha",IF(C{f}<B{f},"REVISA las fechas",IF(AND(MAX(E${a}:E${z})>0,E{f}=MAX(E${a}:E${z})),"LA ESPERA MÁS LARGA",IF(E{f}>0,"Hubo espera","Sin espera")))))'},
            (2, 3), 26, {2: 'dd/mm/yyyy', 3: 'dd/mm/yyyy'})
        tono(b, ws, 'F', a, z, [('LA ESPERA', ROJO), ('Falta', ROJO), ('REVISA', ROJO), ('Hubo', AMBAR), ('Sin', TURQUESA)])
    lotes = [('0418', 5, 26, 'Limpieza entre productos'), ('0421', 4, 24, 'Limpieza entre productos'), ('0423', 6, 27, 'Limpieza entre productos'), ('0425', 5, 25, 'Limpieza entre productos'), ('0427', 3, 20, 'Falta de material'), ('0430', 5, 26, 'Limpieza entre productos'), ('0433', 4, 23, 'Limpieza entre productos'), ('0436', 3, 21, 'Equipo dañado'), ('0438', 6, 28, 'Limpieza entre productos'), ('0441', 5, 25, 'Limpieza entre productos')]
    motivos = ['Limpieza entre productos', 'Falta de material', 'Equipo dañado', 'Falta de personal', 'Documentos', 'Otro']
    for nombre, filas in (('Diez lotes (ejemplo)', lotes), ('Diez lotes', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 18, 18, 32, 20, 40], e, 'Los días de cada lote son inventados.' if e else None)
        a, z = F1 + 11, F1 + 10 + len(filas)
        b.tabla(ws, F1 + 2, ['Motivo', 'Lotes', 'Parte del total'], [(m,) for m in motivos], {
            2: lambda f: f'=COUNTIF(D${a}:D${z},A{f})',
            3: lambda f: f'=IF(COUNTA(D${a}:D${z})=0,"",B{f}/COUNTA(D${a}:D${z}))'}, alto=20, formatos={3: '0%'})
        m1, m2 = F1 + 3, F1 + 2 + len(motivos)
        n, tot = f'MAX(B{m1}:B{m2})', f'COUNTA(D{a}:D{z})'
        b.dictamen(ws, F1, '¿Se repite?', f'=IF({tot}<5,"FALTAN LOTES. Revisa al menos cinco; diez es mejor.",IF({n}/{tot}>0.5,"SE REPITE: "&INDEX(A{m1}:A{m2},MATCH({n},B{m1}:B{m2},0))&", en "&{n}&" de "&{tot}&" lotes. Empieza por ahí.","SIN UNA CAUSA QUE DOMINE. Mira cada caso."))', 6, ('FALTAN', 'SE REPITE'), 'SIN UNA')
        b.tabla(ws, F1 + 10, ['Lote', 'Espera mayor (días)', 'Días en total', 'Motivo de la espera', 'Parte del recorrido', 'Nota'], filas, {
            5: lambda f: f'=IF(OR(B{f}="",C{f}="",C{f}=0),"",B{f}/C{f})'}, (1, 2, 3), 20, {5: '0%'})
        b.lista(ws, f'D{a}:D{z}', motivos)
    b.guardar()


def acuerdos():
    b = Libro('acuerdos-de-entrega', 'Acuerdos de entrega y cuenta de la semana', 'EDV-GC-23', [
        ('Una fila por entrega', 'Escribe de quién a quién pasa el producto o la información.'),
        ('Llena las tres preguntas', 'Qué se avisa, a qué hora y cómo se devuelve lo que llega mal. La hoja dice cuál falta.'),
        ('Nombra a una persona', 'Con nombre o cargo de una sola persona. Un área o un comité no responde.'),
        ('Prueba que la hora se pueda cumplir', 'Pregúntale a quien entrega. Un acuerdo imposible se incumple todos los días.'),
        ('Cuenta una semana', 'En la otra hoja, un renglón por pedido: si salió a tiempo y si la entrada llegó a tiempo.'),
        ('Arregla la entrega correcta', 'La hoja separa los retrasos que nacen en la entrada de los propios. Los dos se atienden.'),
    ], 'La Resolución 1403 de 2007 exige a los servicios farmacéuticos identificar la secuencia y la interacción de sus procesos. Los acuerdos, horas y columnas de esta hoja son de este ejemplo.')
    ej = [('Compras a recepción', 'Si cambió el laboratorio o la presentación', 'El mismo día de la compra', 'Se detiene y se llama a la dueña', 'Florelia', 'Sí'),
          ('Recepción a almacenamiento', '«¿Se confunde con otro producto del servicio?»', 'Al recibir', 'No se guarda hasta que ella decida', 'Florelia', 'Sí'),
          ('El piso a la farmacia', 'Fórmula médica completa', '4 p. m. La ronda termina a las 4 y 30', 'Se llama al piso y se anota', 'Florelia', 'No'),
          ('La farmacia al piso', 'Inyectables parecidos, en bolsa aparte', 'Antes de la ronda', '', 'Florelia', 'Sí')]
    for nombre, filas in (('Acuerdos (ejemplo)', ej), ('Acuerdos', [()] * 15)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [32, 40, 30, 36, 24, 18, 34], e, 'Primera versión de Cúcuta: la hoja señala lo que falta. Datos inventados.' if e else None)
        a, z = b.tabla(ws, F1, ['Entrega', 'Qué se avisa', 'A qué hora', 'Cómo se devuelve', 'Quién responde', '¿La hora se puede cumplir?', 'Lectura'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(B{f}="","FALTA qué se avisa",IF(C{f}="","FALTA la hora",IF(D{f}="","FALTA cómo se devuelve",IF(E{f}="","FALTA la persona",IF(F{f}="No","CAMBIAR la hora: no se puede cumplir",IF(F{f}="","Pregunta si la hora se puede","Completo")))))))'}, (6,), 38 if e else 28)
        b.lista(ws, f'F{a}:F{z}', SI_NO)
        tono(b, ws, 'G', a, z, [('FALTA', ROJO), ('CAMBIAR', AMBAR), ('Pregunta', AMBAR), ('Completo', TURQUESA)])
    tarde, propios = (3, 7, 12, 15, 19, 24, 28, 33, 38), (9, 21, 36)
    pedidos = [(i, 'No' if i in tarde + propios else 'Sí', 'No' if i in tarde else 'Sí') for i in range(1, 41)]
    for nombre, filas in (('Registro (ejemplo)', pedidos), ('Registro', [(i,) for i in range(1, 61)])):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 22, 26, 34, 40], e, 'Los 40 pedidos de una semana. Datos inventados.' if e else None)
        a, z = F1 + 9, F1 + 8 + len(filas)
        n = f'(COUNTIF(B{a}:B{z},"Sí")+COUNTIF(B{a}:B{z},"No"))'
        pct = lambda x, y: f'=IF({y}=0,"",{x}/{y})'
        dato(ws, F1, 'Pedidos revisados', f'={n}')
        dato(ws, F1 + 1, 'Llegaron a tiempo', pct(f'COUNTIF(B{a}:B{z},"Sí")', n), '0%')
        dato(ws, F1 + 2, 'Llegaron tarde', f'=COUNTIF(B{a}:B{z},"No")')
        dato(ws, F1 + 3, 'Tarde, porque la entrada llegó tarde', f'=COUNTIFS(B{a}:B{z},"No",C{a}:C{z},"No")')
        dato(ws, F1 + 4, 'Tarde, con la entrada a tiempo', f'=COUNTIFS(B{a}:B{z},"No",C{a}:C{z},"Sí")')
        t, x, y = f'B{F1 + 2}', f'B{F1 + 3}', f'B{F1 + 4}'
        b.dictamen(ws, F1 + 6, 'Lectura', f'=IF(B{F1}=0,"Marca cada pedido.",IF({t}=0,"SIN RETRASOS en lo que contaste.",IF({x}+{y}<{t},"SIN TERMINAR: di si la entrada llegó a tiempo en los pedidos tardíos.",IF({x}>{y},"LA ENTRADA: "&{x}&" de "&{t}&" retrasos nacen antes. Revisa el acuerdo, y también los "&{y}&" propios.","LO PROPIO: "&{y}&" de "&{t}&" retrasos nacen aquí."))))', 5, ('SIN TERMINAR', 'LA ENTRADA', 'LO PROPIO'), 'SIN RETRASOS')
        b.tabla(ws, F1 + 8, ['Pedido', '¿Salió a tiempo?', '¿La entrada llegó a tiempo?', 'Dónde nació el retraso', 'Qué pasó'], filas, {
            4: lambda f: f'=IF(B{f}="","",IF(B{f}="Sí","—",IF(C{f}="No","En la entrada",IF(C{f}="Sí","En nuestro proceso","Falta mirar la entrada"))))'}, (1, 2, 3), 18)
        b.lista(ws, f'B{a}:C{z}', SI_NO)
        tono(b, ws, 'D', a, z, [('En la entrada', AMBAR), ('En nuestro', ROJO), ('Falta', ROJO)])
    b.guardar()


def caracterizacion():
    b = Libro('caracterizacion-de-proceso', 'Mapa, caracterización y prueba en planta', 'EDV-GC-24', [
        ('Escribe todo lo que hay en la pared', 'Una fila por papelito. Responde tres preguntas con Sí o No y la hoja dice si es proceso o actividad.'),
        ('Escoge un proceso', 'El que más problemas te dé. Llena su ficha casilla por casilla.'),
        ('Dale condición a cada entrada', 'Algo que se pueda medir y comparar con un límite. «En buen estado» no sirve.'),
        ('Escribe la autoridad del dueño', 'Qué puede decidir sin consultar: detener la máquina, rechazar un material.'),
        ('Léela en la planta', 'En la última hoja, compara lo que dice la ficha con lo que ves. Marca si es riesgo o buena práctica.'),
        ('Cambia la versión', 'Con fecha, cada vez que cambie un equipo, una condición o un dueño.'),
    ], 'La Resolución 1160 de 2016 exige procesos definidos, verificar el despeje de línea y registrarlo. El documento llamado «mapa» no lo exige con ese nombre. Los tiempos y límites son inventados: los tuyos salen del registro maestro aprobado.')
    pared = [('Compresión', 'Sí', 'Sí', 'Sí'), ('Cambiar punzones', 'No', 'No', 'No'), ('Pesar tabletas en proceso', 'Sí', 'No', 'Sí'), ('Granulación', 'Sí', 'Sí', 'Sí'), ('Fabricar medicamentos', 'Sí', 'Sí', 'No'), ('Control de calidad', 'Sí', 'Sí', 'Sí')]
    for nombre, filas in (('Mapa (ejemplo)', pared), ('Mapa', [()] * 30)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [38, 20, 24, 28, 44], e)
        a, z = b.tabla(ws, F1, ['Lo que está en la pared', '¿Entrega un resultado propio?', '¿Alguien distinto lo espera?', '¿Una persona responde de principio a fin?', 'Qué es'], filas, {
            5: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(B{f}:D{f})>0,"Falta responder",IF(B{f}="No","Actividad: va dentro de una ficha",IF(C{f}="No","Paso intermedio: únelo al siguiente",IF(D{f}="No","Muy grande: divídelo","PROCESO: va al mapa y lleva ficha")))))'}, (2, 3, 4), 24)
        b.lista(ws, f'B{a}:D{z}', SI_NO)
        tono(b, ws, 'E', a, z, [('PROCESO', TURQUESA), ('Muy', AMBAR), ('Falta', ROJO)])
    ficha = [('Objetivo', 'Convertir el granulado liberado en tabletas que cumplan peso, dureza, espesor y friabilidad.', 'Di cuándo el proceso lo hizo bien. No repitas el nombre.'),
             ('Dónde empieza', 'Al recibir un granulado con resultado escrito.', 'Un hecho que cualquiera pueda ver.'),
             ('Dónde termina', 'Al entregar las tabletas a granel, identificadas, al área de espera.', 'Un hecho que cualquiera pueda ver.'),
             ('Dueño', 'Jefatura de compresión', 'Una persona. No un área.'),
             ('Qué puede decidir sin consultar', 'Detener la máquina, rechazar un granulado y pedir una investigación.', 'Si no puede cambiar nada, no es el dueño.'),
             ('Entradas y su condición', 'Granulado: humedad y tamaño dentro del límite, liberado por escrito. Orden: producto, lote y cantidad. Punzones: inspeccionados.', 'Cada una con algo que se mida.'),
             ('Quién las entrega', 'Granulación, planeación, documentación y mantenimiento.', 'Una por cada entrada.'),
             ('Actividades', 'Despejar y verificar la línea, con registro. Montar y ajustar. Comprimir. Controlar. Limpiar. Entregar y conciliar.', 'En orden y con un verbo. El despeje registrado es obligatorio.'),
             ('Controles', 'Peso cada 15 minutos. Dureza y espesor cada 30. Fuera del límite: se detiene, se separa y se avisa.', 'Qué, cada cuánto y qué hacer.'),
             ('Salidas y su condición', 'Tabletas rotuladas y dentro de los límites. Registro de lote completo y firmado en el momento.', 'Pregúntale a quien la recibe.'),
             ('Quién las recibe', 'Recubrimiento o empaque. Control de calidad recibe las muestras.', 'Alguien distinto.'),
             ('Recursos', 'Tableteadora calificada, balanza y durómetro calibrados, dos operarios con entrenamiento vigente.', 'Equipo, gente y condiciones del área.'),
             ('Riesgos y respuesta', 'Polvo pegado al punzón: revisión visual en cada control. Granulado muy húmedo: no se recibe y se avisa en una hora.', 'Cada riesgo con lo que se hace.'),
             ('Indicadores', 'Lotes con ajuste de peso fuera de plan, sobre lotes comprimidos. Horas de paro no programado, sobre horas programadas.', 'Dos o tres. Con su denominador.'),
             ('Registros', 'Registro de lote, despeje, limpieza y hoja de punzones.', 'Lo que queda escrito.'),
             ('Versión y fecha', 'Versión 2. Se incorpora la hoja de punzones.', 'Qué cambió y cuándo.')]
    for nombre in ('Ficha (ejemplo)', 'Ficha'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 84, 44, 16], e, 'Compresión de tabletas. Tiempos y límites inventados.' if e else None)
        dato(ws, F1, 'Proceso', 'Compresión' if e else '')
        a, z = F1 + 5, F1 + 4 + len(ficha)
        vacias = f'COUNTBLANK(B{a}:B{z})'
        b.dictamen(ws, F1 + 2, 'Estado de la ficha', f'=IF({vacias}={len(ficha)},"Empieza por el objetivo.",IF({vacias}>0,"INCOMPLETA: faltan "&{vacias}&" casillas.","LISTA para leerla en la planta."))', 4, 'INCOMPLETA', 'LISTA')
        b.tabla(ws, F1 + 4, ['Casilla', 'Contenido', 'Cómo saber si está bien', 'Estado'], [(t, c if e else None, g) for t, c, g in ficha], {4: lambda f: f'=IF(B{f}="","Falta","Lista")'}, alto=34)
        tono(b, ws, 'D', a, z, [('Falta', ROJO), ('Lista', TURQUESA)])
    visita = [('Entrada: granulado', 'Llega liberado por escrito', 'Llenaban la tolva cuando el resultado «ya casi estaba»', 'Riesgo', 'Esperar el resultado escrito', 'Sí'),
              ('Registros', 'No nombraba ninguna libreta', 'Los operarios anotaban qué punzones daban problemas', 'Buena práctica', 'Volverla registro oficial', 'Sí'),
              ('Regreso', 'Sin flecha de vuelta', 'Se llamaba por teléfono a granulación', 'Riesgo', 'Flecha con aviso, plazo y registro', 'Sí'),
              ('Dueño', '«Producción»', 'Cuarenta personas: no respondía nadie', 'Riesgo', 'Jefatura de compresión', 'Sí'),
              ('Indicador', 'Tabletas fabricadas', 'Contaba mucho y no avisaba nada', 'Diferencia menor', 'Medir ajustes de peso fuera de plan', '')]
    for nombre, filas in (('Prueba en planta (ejemplo)', visita), ('Prueba en planta', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [28, 32, 42, 22, 36, 18, 26], e)
        a, z = b.tabla(ws, F1, ['Casilla', 'Qué dice la ficha', 'Qué se vio', 'Tipo de diferencia', 'Qué se hará', '¿Ya quedó en la ficha?', 'Estado'], filas, {
            7: lambda f: f'=IF(A{f}="","",IF(D{f}="","Falta clasificar",IF(D{f}="Coincide","Sin cambios",IF(E{f}="","Falta decidir",IF(F{f}="Sí","Corregido",IF(D{f}="Riesgo","ABIERTO: es un riesgo","Pendiente"))))))'}, (4, 6), 34 if e else 26)
        b.lista(ws, f'D{a}:D{z}', ['Coincide', 'Riesgo', 'Buena práctica', 'Diferencia menor'])
        b.lista(ws, f'F{a}:F{z}', SI_NO)
        tono(b, ws, 'G', a, z, [('ABIERTO', ROJO), ('Falta', ROJO), ('Pendiente', AMBAR), ('Corregido', TURQUESA)])
    b.guardar()


def indicador():
    b = Libro('ficha-de-indicador', 'Ficha de indicador y seguimiento mensual', 'EDV-GC-25', [
        ('Escribe la pregunta', 'Y la decisión que tomarías. Si ningún resultado cambia lo que haces, no lo midas.'),
        ('Llena la ficha completa', 'Numerador, denominador, exclusiones y fuente. Si falta una casilla, todavía no hay indicador.'),
        ('Haz la prueba de las dos personas', 'Con la misma ficha y los mismos registros deben llegar al mismo número.'),
        ('Fija meta, alerta y cobertura', 'En la hoja de seguimiento. La meta sale de tu línea de base.'),
        ('Registra cada mes tres cuentas', 'El total, los que tienen registro y los que tuvieron el evento. Lo demás se calcula.'),
        ('Lee primero la cobertura', 'Si es baja, la hoja no te deja celebrar: dice que no se sabe. Ordena los casos y busca la causa.'),
    ], 'La Resolución 1403 de 2007 exige registros que demuestren las condiciones de los medicamentos durante el transporte. Metas, alertas y cobertura mínima son de este ejemplo. Cada excursión se evalúa aparte, con los datos del fabricante.')
    ficha = [('Nombre', 'Despachos refrigerados con excursión de temperatura', 'El mismo en todos los informes'), ('Pregunta que contesta', '¿El medicamento llega a la temperatura a la que debe viajar?', 'Una sola, con signo de pregunta'), ('Decisión que permite tomar', 'Cambiar una ruta, un horario o un vehículo', 'Si nada cambiaría, no lo midas'), ('Tipo', 'De resultado', 'Estructura, proceso o resultado'), ('Numerador: qué se cuenta', 'Despachos con más de 10 minutos seguidos por fuera de 2 a 8 °C, según el registrador', 'Una regla que dos personas apliquen igual'), ('Denominador: sobre cuántos', 'Despachos refrigerados del mes con registro completo, del cargue a la entrega', 'El total del que salen los casos'), ('Exclusiones', 'Viajes de prueba sin producto. Se informa cuántos hubo', 'Con motivo y con cantidad'), ('Fuente del dato', 'Archivo del registrador, descargado al regresar', 'Dónde está el registro'), ('Frecuencia', 'Cada mes. Cada excursión se atiende el mismo día', 'Según cuántos casos tienes'), ('Línea de base', '2,5 %', 'Dónde estás hoy'), ('Meta y fecha', '1,5 % en seis meses, con el cambio de horario de dos rutas', 'Sale de la línea de base'), ('Alerta y respuesta', 'Más de 3 % en un mes. Se revisa en 48 horas', 'Quién actúa y en cuánto tiempo'), ('Quién mide', 'Auxiliar de calidad', 'Un cargo o un nombre'), ('Quién decide', 'Dirección técnica: puede cambiar rutas y retirar un vehículo', 'Otra persona, con autoridad para cambiar algo'), ('Indicador compañero', 'Despachos con registro completo sobre el total. Meta: 98 %', 'Cuánto se miró'), ('Prueba de dos personas', 'Hecha: las dos llegaron al mismo número', 'Mismo número, sin hablarse')]
    for nombre in ('Ficha (ejemplo)', 'Ficha'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [36, 76, 44, 16], e)
        a, z = F1 + 3, F1 + 2 + len(ficha)
        v = f'COUNTBLANK(B{a}:B{z})'
        quien = a + 12
        b.dictamen(ws, F1, '¿Se puede publicar?', f'=IF({v}={len(ficha)},"Empieza por la pregunta.",IF({v}>0,"TODAVÍA NO: faltan "&{v}&" casillas.",IF(B{quien}=B{quien + 1},"TODAVÍA NO: quien mide y quien decide deben ser distintos.","SÍ. Pruébalo tres meses antes de premiar o castigar con él.")))', 4, 'TODAVÍA', 'SÍ')
        b.tabla(ws, F1 + 2, ['Casilla', 'Contenido', 'Cómo saber si está bien', 'Estado'], [(t, c if e else None, g) for t, c, g in ficha], {4: lambda f: f'=IF(B{f}="","Falta","Lista")'}, alto=24)
        b.lista(ws, f'B{a + 3}', ['De estructura', 'De proceso', 'De resultado'])
        tono(b, ws, 'D', a, z, [('Falta', ROJO), ('Lista', TURQUESA)])
    meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    cifras = [(400, 250, 0), (400, 262, 0), (400, 268, 0), (410, 388, 12), (415, 400, 10), (425, 412, 8)]
    for nombre, filas in (('Seguimiento (ejemplo)', [(m, *c) for m, c in zip(meses, cifras)]), ('Seguimiento', [(m,) for m in meses])):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 15, 16, 16, 16, 15, 17, 48], e, 'Los dos trimestres de Neiva, mes por mes. Datos inventados.' if e else None)
        a, z = F1 + 6, F1 + 5 + len(filas)
        for i, (t, v) in enumerate((('Meta', 0.015), ('Límite de alerta', 0.03), ('Meta de cobertura', 0.98), ('Cobertura mínima para creer el dato', 0.9))):
            dato(ws, F1 + i, t, v if e else '', '0.0%')
        m, al, mc, cm = (f'$B${F1 + i}' for i in range(4))
        div = lambda x, y, f: f'=IF(OR(B{f}="",C{f}="",D{f}="",{y}=0),NA(),{x}/{y})'
        b.tabla(ws, F1 + 5, ['Mes', 'Total de despachos', 'Con registro', 'Con excursión', 'Excursiones', 'Cobertura', 'Peor caso posible', 'Lectura'], filas, {
            5: lambda f: div(f'D{f}', f'C{f}', f), 6: lambda f: div(f'C{f}', f'B{f}', f), 7: lambda f: div(f'(D{f}+B{f}-C{f})', f'B{f}', f),
            8: lambda f: f'=IF(COUNT(B{f}:D{f})<3,"",IF(OR(C{f}>B{f},D{f}>C{f}),"REVISA: las cuentas no cuadran",IF(COUNT($B${F1}:$B${F1 + 3})<4,"Llena los cuatro límites",IF(F{f}<{cm},"NO SE SABE: faltan "&(B{f}-C{f})&" registros",IF(E{f}>{al},"ALERTA: revisar en 48 horas",IF(E{f}>{m},"Por encima de la meta","Cumple la meta"))&IF(F{f}<{mc},". Sube la cobertura","")))))'},
            (1, 2, 3, 4), 24, {5: '0.0%', 6: '0.0%', 7: '0.0%'})
        oculta_na(ws, f'E{a}:G{z}', f'E{a}')
        tono(b, ws, 'H', a, z, [('NO SE SABE', ROJO), ('ALERTA', ROJO), ('REVISA', ROJO), ('Por encima', AMBAR), ('Cumple', TURQUESA)])
        g = LineChart()
        g.title, g.height, g.width = 'Excursiones y peor caso posible', 8, 25
        for col, c in ((5, ROJO), (7, AMBAR)):
            g.add_data(Reference(ws, min_col=col, min_row=F1 + 5, max_row=z), titles_from_data=True)
            s = g.series[-1]
            s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth, s.marker.symbol = c, 26000, False, 'circle'
        g.set_categories(Reference(ws, min_col=1, min_row=a, max_row=z))
        g.y_axis.number_format, g.y_axis.scaling.min = '0%', 0
        g.x_axis.delete = g.y_axis.delete = False
        g.legend.position = 'b'
        ws.add_chart(g, f'A{z + 2}')
    b.guardar()


def metricas():
    b = Libro('metricas-de-calidad', 'Métricas de calidad por producto', 'EDV-GC-26', [
        ('Escribe las reglas', 'Qué cuenta como queja y a qué año pertenece un lote de diciembre rechazado en enero. No las cambies a mitad de camino.'),
        ('Llena una fila por producto', 'Quejas y unidades de los dos períodos. La hoja calcula las quejas por millón.'),
        ('Mira el que más se movió', 'La hoja lo señala, aunque el total haya bajado.'),
        ('Lee las quejas de ese producto', 'Una por una. En la segunda hoja, clasifícalas: producto, presentación o posible falsificación.'),
        ('Revisa las otras métricas', 'En la tercera hoja, con la pregunta que falta en cada una.'),
        ('Informa conteo y tasa', 'Con pocos casos la tasa se mueve sola. Compárate contigo, no con otra planta.'),
    ], 'La Resolución 1160 de 2016 exige revisar los registros de quejas para encontrar las que se repiten e investigar las desviaciones importantes. No fija un valor bueno. Las definiciones siguen el estudio de Fellows y colaboradores (2022).')
    prod = [('Tableta masticable', 3, 500000, 11, 550000), ('Tableta recubierta', 16, 1000000, 17, 1500000), ('Cápsula', 9, 700000, 12, 1300000), ('Jarabe', 14, 800000, 17, 1400000)]
    for nombre, filas in (('Quejas (ejemplo)', prod), ('Quejas', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [32, 15, 18, 15, 18, 16, 16, 14, 38], e, 'El laboratorio de Armenia. Datos inventados.' if e else None)
        a, z = F1 + 5, F1 + 4 + len(filas)
        dato(ws, F1, 'Avisar si se multiplica por', 1.5 if e else '', '0.0')
        t = z + 1
        cambio = f'MAX(H{a}:H{z})'
        b.dictamen(ws, F1 + 2, 'Lo que la gerencia debe oír', f'=IF(COUNT(H{a}:H{z})=0,"Escribe quejas y unidades de los dos períodos.",IF({cambio}>=IF($B${F1}="",1.5,$B${F1}),"INVESTIGAR YA: "&INDEX(A{a}:A{z},MATCH({cambio},H{a}:H{z},0))&" se multiplicó por "&TEXT({cambio},"0.0")&". El total "&IF(G{t}<F{t},"baja","sube")&" de "&TEXT(F{t},"0")&" a "&TEXT(G{t},"0")&" por millón.","SIN SALTOS por producto. Lee igual los casos."))', 9, 'INVESTIGAR', 'SIN SALTOS')
        tasa = lambda q, u: lambda f: f'=IF(OR({q}{f}="",{u}{f}="",{u}{f}=0),"",{q}{f}/{u}{f}*1000000)'
        fs = {6: tasa('B', 'C'), 7: tasa('D', 'E'), 8: lambda f: f'=IF(OR(F{f}="",G{f}=""),"",IF(F{f}=0,"",G{f}/F{f}))',
              9: lambda f: f'=IF(A{f}="","",IF(OR(F{f}="",G{f}=""),"Faltan datos",IF(AND(F{f}=0,G{f}>0),"NUEVA: antes no había quejas",IF(H{f}="","Sin quejas",IF(H{f}>=IF($B${F1}="",1.5,$B${F1}),"INVESTIGAR YA",IF(H{f}>1,"Sube: leer los casos","Baja")))&IF(AND(D{f}<12,H{f}<>""),". Son pocas: da el conteo",""))))'}
        fmt = {2: '#,##0', 3: '#,##0', 4: '#,##0', 5: '#,##0', 6: '0.0', 7: '0.0', 8: '0.00'}
        b.tabla(ws, F1 + 4, ['Producto', 'Quejas, período anterior', 'Unidades, período anterior', 'Quejas, este período', 'Unidades, este período', 'Por millón, antes', 'Por millón, ahora', 'Cambio (veces)', 'Lectura'], filas, fs, (2, 3, 4, 5), 30, fmt)
        for col in range(1, 10):
            c = ws.cell(t, col)
            c._style = copy(ws.cell(z, 6)._style)
            if col == 1:
                c.value, c.alignment = 'TODO EL PORTAFOLIO', izq
            elif col < 6:
                x = 'BCDE'[col - 2]
                c.value, c.number_format = f'=IF(COUNT({x}{a}:{x}{z})=0,"",SUM({x}{a}:{x}{z}))', '#,##0'
            elif col < 9:
                c.value, c.number_format = fs[col](t), fmt[col]
            else:
                c.value = 'El total puede tapar a un producto'
        ws.row_dimensions[t].height = 28
        tono(b, ws, 'I', a, z, [('INVESTIGAR', ROJO), ('NUEVA', ROJO), ('Faltan', ROJO), ('Sube', AMBAR), ('Baja', TURQUESA)])
    casos = [(f'Q-{i:02}', 'Tableta masticable', 'Producto', 'Llegó partida') for i in range(1, 10)] + [('Q-10', 'Tableta masticable', 'Producto', 'Sabor distinto'), ('Q-11', 'Tableta masticable', 'Presentación', 'La caja se parece a la de adultos')]
    tipos = ['Producto', 'Presentación', 'Posible falsificación']
    for nombre, filas in (('Casos (ejemplo)', casos), ('Casos', [()] * 40)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [34, 28, 24, 36, 46], e, 'Las once quejas de la tableta masticable. Las nueve partidas son del caso; las otras dos se inventaron para llenar la hoja.' if e else None)
        a, z = F1 + 5, F1 + 4 + len(filas)
        for i, t in enumerate(tipos):
            dato(ws, F1 + i, t, f'=COUNTIF(C{a}:C{z},A{F1 + i})')
        b.tabla(ws, F1 + 4, ['Queja', 'Producto', 'De qué habla', 'Qué dice, en pocas palabras', 'Qué hacer'], filas, {
            5: lambda f: f'=IF(A{f}="","",IF(C{f}="","Falta clasificar",IF(C{f}="Producto","Investigar el lote y mirar si otros están igual",IF(C{f}="Presentación","Revisar empaque y avisar a quien lo usa","SUBIR HOY: comprobar si es nuestro"))))'}, (1, 3), 22)
        b.lista(ws, f'C{a}:C{z}', tipos)
        tono(b, ws, 'E', a, z, [('SUBIR', ROJO), ('Falta', ROJO)])
    otras = [('Lotes rechazados', 'Rechazados ÷ producidos', 2, 100, 3, 120, 'Menos', '¿De qué producto y por qué?'), ('Desviaciones recurrentes', 'Recurrentes ÷ total', 12, 60, 18, 72, 'Menos', '¿Qué causa vuelve?'), ('Resultados invalidados', 'Invalidados ÷ fuera de especificación', 5, 25, 6, 27, 'Menos', '¿Hubo una causa de laboratorio demostrada?'), ('CAPA a tiempo', 'Cerradas en plazo ÷ cerradas', 17, 20, 23, 25, 'Más', '¿Funcionaron?'), ('CAPA eficaces', 'Sin repetición ÷ verificadas', 12, 16, 13, 20, 'Más', '¿Se esperó lo suficiente?')]
    for nombre in ('Otras métricas (ejemplo)', 'Otras métricas'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [30, 34, 11, 11, 11, 11, 12, 12, 14, 18, 42], e, 'Los 3 rechazos de 120 lotes son del caso; las demás cifras se inventaron para llenar la hoja.' if e else None)
        r = lambda x, y: lambda f: f'=IF(OR({x}{f}="",{y}{f}="",{y}{f}=0),"",{x}{f}/{y}{f})'
        a, z = b.tabla(ws, F1, ['Métrica', 'Cómo se calcula', 'Casos, antes', 'Total, antes', 'Casos, ahora', 'Total, ahora', 'Antes', 'Ahora', 'Conviene que sea', 'Lectura', 'La pregunta que falta'],
                       [(m, c, *((w, x, y, v) if e else (None,) * 4), None, None, s, None, q) for m, c, w, x, y, v, s, q in otras], {
            7: r('C', 'D'), 8: r('E', 'F'), 10: lambda f: f'=IF(OR(G{f}="",H{f}=""),"",IF(ROUND(G{f},3)=ROUND(H{f},3),"Igual",IF((H{f}<G{f})=(I{f}="Menos"),"Mejora","Empeora")))'}, (3, 4, 5, 6, 9), 34, {7: '0.0%', 8: '0.0%'})
        tono(b, ws, 'J', a, z, [('Empeora', ROJO), ('Mejora', TURQUESA)])
        ws.merge_cells(start_row=z + 2, start_column=1, end_row=z + 2, end_column=11)
        c = ws.cell(z + 2, 1, 'Un número que mejora no prueba que el trabajo mejoró. Rechazar un lote malo es un acierto: no premies a nadie por rechazar o reportar menos.')
        c.font, c.alignment = letra(10, True, AZUL), izq
        ws.row_dimensions[z + 2].height = 26
    b.guardar()


def revision():
    b = Libro('revision-por-la-direccion', 'Agenda, hojas de decisión y acta', 'EDV-GC-27', [
        ('Cuatro semanas antes, reúne las entradas', 'Cada tema con una persona y una fecha. La primera es lo que quedó pendiente de la vez pasada.'),
        ('Una semana antes, envía las hojas', 'Una por tema: qué pasa, qué riesgo trae, qué opciones hay y qué propones.'),
        ('El día, decide', 'Primero lo pendiente. Después, lo que necesita una firma.'),
        ('Escribe la decisión completa', 'Qué, quién, cuándo, con qué y cómo se verifica. La hoja dice qué falta.'),
        ('Escribe también los «no»', 'Con su motivo. Así nadie repite la discusión sin saber por qué se rechazó.'),
        ('Vuelve en la fecha', 'Escribe el resultado. Con él abre la próxima revisión.'),
    ], 'ICH Q10 recomienda que la dirección revise el sistema de forma periódica; la OMS, al menos una vez al año. La Resolución 1160 de 2016 pide a la alta dirección asegurar recursos y evaluar la autoinspección. Para los requisitos de ISO 9001, consulta la norma vigente.')
    ent = [('Qué pasó con las decisiones anteriores', 'Calidad'), ('Objetivos e indicadores, con tendencia', 'Calidad'), ('Quejas, desviaciones y acciones correctivas', 'Calidad'), ('Autoinspección, inspecciones y auditorías de clientes', 'Calidad'), ('Desempeño de los contratistas', 'Compras'), ('Conclusiones de la revisión de los productos', 'Producción'), ('Cambios de afuera: normas, proveedores, tecnología', 'Dirección técnica'), ('Recursos: personas, equipos y presupuesto', 'Gerencia administrativa'), ('Oportunidades de mejora, con costo', 'Todas las áreas')]
    env = [date(2027, 1, 4), date(2027, 1, 5), date(2027, 1, 5), date(2027, 1, 6), date(2027, 1, 6), date(2027, 1, 7), date(2027, 1, 11), None, date(2027, 1, 7)]
    for nombre in ('Entradas (ejemplo)', 'Entradas'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [52, 28, 18, 26, 44], e, 'Fechas inventadas.' if e else None)
        dato(ws, F1, 'Fecha de la reunión', date(2027, 1, 14) if e else '', 'dd/mm/yyyy')
        dato(ws, F1 + 1, 'Enviar a más tardar el', f'=IF(B{F1}="","",B{F1}-7)', 'dd/mm/yyyy')
        a, z = F1 + 6, F1 + 5 + len(ent)
        b.dictamen(ws, F1 + 3, '¿Está lista?', f'=IF(B{F1}="","Escribe la fecha de la reunión.",IF(COUNTIF(D{a}:D{z},"FALTA*")>0,"TODAVÍA NO. Temas sin enviar: "&COUNTIF(D{a}:D{z},"FALTA*")&".",IF(COUNTIF(D{a}:D{z},"Tarde*")>0,"CON RETRASO. Temas enviados con menos de una semana: "&COUNTIF(D{a}:D{z},"Tarde*")&".","LISTA. Todos los temas se enviaron con una semana.")))', 5, ('TODAVÍA', 'CON RETRASO'), 'LISTA')
        b.tabla(ws, F1 + 5, ['Tema', 'Quién lo prepara', 'Se envió el', 'Estado', 'Qué se le pide a la dirección'], [(t, q if e else None, d if e else None) for (t, q), d in zip(ent, env)], {
            4: lambda f: f'=IF(OR($B${F1}="",A{f}=""),"",IF(C{f}="","FALTA enviarlo",IF(C{f}>$B${F1 + 1},"Tarde para leerlo","A tiempo")))'}, (3,), 26, {3: 'dd/mm/yyyy'})
        tono(b, ws, 'D', a, z, [('FALTA', ROJO), ('Tarde', AMBAR), ('A tiempo', TURQUESA)])
        if e:
            ws.cell(a + 7, 5, 'Aprobar el cargo de un analista').alignment = izq
    hoja = [('Qué está pasando, con tendencia', 'La liberación pasó de 9 a 17 días en un año. Los lotes son los mismos.', 'Dos fechas y dos números, no uno solo'), ('Qué riesgo trae y a quién', 'En tres meses, dos hospitales se quedaron sin la crema para quemaduras.', 'Un paciente, un cliente, un cumplimiento'), ('Por qué ocurre', 'Se retiró un analista en febrero. Desde ese mes comenzó la demora.', 'La causa que encontraste, con su evidencia'), ('Opción 1, con costo y riesgo', 'Contratar un analista. Tarda en entrenarse.', 'Cuánto vale y qué puede salir mal'), ('Opción 2, con costo y riesgo', 'Enviar parte de los análisis a un laboratorio externo. Hay que evaluarlo antes.', 'Cuánto vale y qué puede salir mal'), ('Opción 3, con costo y riesgo', 'Fabricar menos. Más hospitales sin producto.', 'Cuánto vale y qué puede salir mal'), ('Qué se propone', 'Contratar un analista antes del 30 de marzo.', 'Una sola, con fecha'), ('Cómo se sabrá que funcionó', 'Liberación en 10 días o menos, medida en julio.', 'Un número y el mes en que se mide')]
    for nombre in ('Hoja de decisión (ejemplo)', 'Hoja de decisión'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [36, 72, 42, 16], e, 'La lámina 71 de Sincelejo, convertida en una hoja. Caso inventado.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(hoja)
        v = f'COUNTBLANK(B{a}:B{z})'
        b.dictamen(ws, F1, '¿Se puede decidir?', f'=IF({v}={len(hoja)},"Escribe una frase por casilla.",IF({v}>0,"TODAVÍA NO: faltan "&{v}&" casillas.","SÍ. Cabe en una hoja y pide una firma."))', 4, 'TODAVÍA', 'SÍ')
        b.tabla(ws, F1 + 2, ['Parte de la hoja', 'Una o dos frases', 'Cómo saber si está bien', 'Estado'], [(t, c if e else None, g) for t, c, g in hoja], {4: lambda f: f'=IF(B{f}="","Falta","Lista")'}, alto=32)
        tono(b, ws, 'D', a, z, [('Falta', ROJO), ('Lista', TURQUESA)])
    acta = [('Contratar un analista para el laboratorio', 'Gerencia administrativa', date(2027, 3, 30), 'Rubro aprobado en la reunión', 'Liberación en 10 días o menos, en julio', '10 días', 'Sí'), ('Revisar el tema de personal', '', None, '', '', '', ''), ('No se aprueba el equipo este año; control adicional cada semana', 'Gerencia general', date(2027, 1, 14), 'No requiere', 'Revisar el riesgo en la próxima reunión', '', '')]
    for nombre, filas in (('Acta (ejemplo)', acta), ('Acta', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 26, 16, 28, 38, 20, 16, 34], e, 'La segunda fila es como se escribía antes: la hoja muestra qué le falta. Caso inventado.' if e else None)
        a, z = b.tabla(ws, F1, ['Qué se decidió', 'Quién', 'Cuándo', 'Con qué', 'Cómo se verifica', 'Qué se midió', '¿Funcionó?', 'Estado'], filas, {
            8: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(B{f}:E{f})>0,"FALTA: "&MID(IF(B{f}="",", quién","")&IF(C{f}="",", cuándo","")&IF(D{f}="",", con qué","")&IF(E{f}="",", cómo se verifica",""),3,60),IF(G{f}="Sí","Verificada",IF(G{f}="No","NO FUNCIONÓ: vuelve a la mesa","Completa. Falta medir"))))'}, (3, 7), 40 if e else 28, {3: 'dd/mm/yyyy'})
        b.lista(ws, f'G{a}:G{z}', SI_NO)
        tono(b, ws, 'H', a, z, [('FALTA', ROJO), ('NO FUNC', ROJO), ('Completa', AMBAR), ('Verificada', TURQUESA)])
    b.guardar()


def tablero():
    b = Libro('tablero-de-la-revision', 'Tablero, comparación y seguimiento de decisiones', 'EDV-GC-28', [
        ('Llena los dos años', 'Casos y total de cada indicador. La hoja calcula y dice si mejora o empeora.'),
        ('Lee la columna completa', 'No uno por uno. Si varios empeoran a la vez, pregunta si es el mismo problema.'),
        ('Prueba una sospecha', 'En la segunda hoja, compara los lotes con y sin la condición que te inquieta.'),
        ('Escribe en qué más se parecen', 'Si no lo haces tú, alguien lo preguntará en la mesa. Una comparación no demuestra la causa.'),
        ('Registra cada decisión', 'Con responsable, fecha, recurso y meta. Escribe también lo que se rechazó.'),
        ('Vuelve en la fecha', 'Mide y di primero lo que no mejoró.'),
    ], 'ICH Q10 recomienda dar seguimiento a lo decidido y comunicarlo a tiempo. La Resolución 1160 de 2016 pide investigar las desviaciones importantes hasta la causa. Las cifras son del caso de la clase, que es inventado.')
    ind = [('Quejas por millón de unidades', 84, 6000000, 96, 8000000, 1000000, 'Menos'), ('Lotes rechazados', 6, 240, 8, 320, 100, 'Menos'), ('Desviaciones repetidas', 28, 140, 45, 150, 100, 'Menos'), ('Resultados invalidados', 8, 38, 14, 40, 100, 'Menos'), ('CAPA eficaces', 21, 28, 18, 30, 100, 'Más'), ('Días promedio para cerrar', 29, 1, 38, 1, 1, 'Menos')]
    for nombre, filas in (('Tablero (ejemplo)', [(n, w, x, y, v, k, None, None, s) for n, w, x, y, v, k, s in ind]), ('Tablero', [(n, None, None, None, None, k, None, None, s) for n, _, _, _, _, k, s in ind] + [()] * 6)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [36, 14, 15, 14, 15, 16, 14, 14, 17, 18], e, 'Dos años de Rionegro. Datos inventados.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        p = f'COUNTIF(J{a}:J{z},"Empeora")'
        b.dictamen(ws, F1, 'Lectura de conjunto', f'=IF(COUNTIF(J{a}:J{z},"?*")=0,"Escribe los casos y el total de los dos años.",IF({p}>=3,"LÉELOS JUNTOS: "&{p}&" indicadores empeoran a la vez. ¿Es el mismo problema?",IF({p}>0,"REVISA "&{p}&" que empeora.","NINGUNO EMPEORA. Pregunta si se está contando todo.")))', 10, ('LÉELOS', 'REVISA'), 'NINGUNO')
        r = lambda x, y: lambda f: f'=IF(OR({x}{f}="",{y}{f}="",{y}{f}=0,F{f}=""),"",{x}{f}/{y}{f}*F{f})'
        b.tabla(ws, F1 + 2, ['Indicador', 'Casos, año anterior', 'Total, año anterior', 'Casos, este año', 'Total, este año', 'Se expresa por cada', 'Año anterior', 'Este año', 'Conviene que sea', 'Lectura'], filas, {
            7: r('B', 'C'), 8: r('D', 'E'), 10: lambda f: f'=IF(OR(G{f}="",H{f}="",I{f}=""),"",IF(ROUND(G{f},2)=ROUND(H{f},2),"Igual",IF((H{f}<G{f})=(I{f}="Menos"),"Mejora","Empeora")))'},
            (2, 3, 4, 5, 6, 9), 26, {**{i: '#,##0' for i in range(2, 7)}, 7: '0.0', 8: '0.0'})
        b.lista(ws, f'I{a}:I{z}', ['Menos', 'Más'])
        tono(b, ws, 'J', a, z, [('Empeora', ROJO), ('Mejora', TURQUESA), ('Igual', AMBAR)])
        ws.merge_cells(start_row=z + 2, start_column=1, end_row=z + 2, end_column=10)
        c = ws.cell(z + 2, 1, 'Un indicador que da igual también se mira: los 8 lotes rechazados son el mismo 2,5 %, y cinco tienen la misma causa.' if e else 'Si un indicador es un promedio, como los días de cierre, escribe el promedio en «Casos» y 1 en «Total».')
        c.font, c.alignment = letra(10, True, AZUL), izq
        ws.row_dimensions[z + 2].height = 26
    for nombre in ('Comparación (ejemplo)', 'Comparación'):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [52, 20, 20, 20, 40], e, 'Los 320 lotes de Rionegro. Datos inventados.' if e else None)
        dato(ws, F1, 'Condición que se sospecha', 'Punzón limpiado hace menos de una hora' if e else '')
        ws.merge_cells(start_row=F1, start_column=2, end_row=F1, end_column=5)
        a, z = b.tabla(ws, F1 + 2, ['Grupo', 'Lotes con el problema', 'Lotes en total', 'Parte con el problema', 'Nota'], [('Con la condición', *((4, 24) if e else ())), ('Sin la condición', *((1, 296) if e else ()))], {4: lambda f: f'=IF(OR(B{f}="",C{f}="",C{f}=0),"",B{f}/C{f})'}, (2, 3), 28, {4: '0.0%'})
        b.dictamen(ws, z + 2, 'Lectura', f'=IF(COUNT(B{a}:C{z})<4,"Escribe los cuatro números.",IF(D{a}<=D{z},"SIN SEÑAL: con la condición no hay más casos.",IF(B{a}+B{z}<10,"HAY SEÑAL, con pocos casos ("&(B{a}+B{z})&"). Es una hipótesis: pide un ensayo.","HAY SEÑAL. Busca otras explicaciones antes de concluir.")))', 5, 'HAY SEÑAL', 'SIN SEÑAL')
        filas = [('Hecho: qué se vio', 'Cinco lotes rechazados con la misma marca. Cuatro arrancaron antes de una hora.'), ('Hipótesis: qué se cree', 'Influye el tiempo entre limpiar el punzón y usarlo.'), ('En qué más se parecen los casos', 'Casi todos esos 24 lotes fueron urgentes. Tal vez la causa sea la prisa.'), ('Qué falta probar', 'Un ensayo con distintos tiempos de espera, antes de mayo.'), ('Qué se le pide a la dirección', 'Registro de limpieza y uso desde febrero, lotes de ensayo y un analista.')]
        f = z + 4
        a2, z2 = b.tabla(ws, f, ['Lo que hay que separar', 'Escríbelo en una frase', '', '', ''], [(t, x if e else None) for t, x in filas], alto=30)
        for r_ in range(f, z2 + 1):
            ws.merge_cells(start_row=r_, start_column=2, end_row=r_, end_column=5)
    dec = [('Contratar una persona para investigar desviaciones', 'Gerencia general', date(2027, 2, 28), 'Cargo aprobado', 'Repetidas en 20 % o menos, al cierre del año', date(2027, 12, 20), '', ''), ('Registrar limpieza y uso de punzones, y ensayar la espera', 'Mantenimiento', date(2027, 4, 30), 'Lotes de ensayo y analista', 'Cero lotes con marcas en 40', date(2027, 7, 5), 'Ninguno en 40', 'Sí'), ('Mover el lanzamiento de marzo a junio', 'Gerencia general', date(2027, 1, 14), 'Tres meses de ventas', 'Cargo cubierto antes de lanzar', date(2027, 6, 15), 'Salió en junio', 'Sí'), ('Revisar las 14 invalidaciones', 'Dirección técnica', date(2027, 3, 31), 'Dos días de un analista', 'Cada una con causa demostrada, o se reabre', date(2027, 3, 31), '', ''), ('No pagar bono por tiempo de cierre', 'Gerencia general', date(2027, 1, 14), 'No requiere', 'Informar el cierre junto con la eficacia', date(2027, 7, 5), 'Cierre en 38 días; eficaces 8 de 10', 'Sí')]
    for nombre, filas in (('Decisiones (ejemplo)', dec), ('Decisiones', [()] * 20)):
        e = 'ejemplo' in nombre
        ws = b.hoja(nombre, [44, 24, 15, 26, 38, 15, 30, 14, 32], e, 'Lo que se miró en julio. Caso inventado.' if e else None)
        dato(ws, F1, 'Fecha del seguimiento', date(2027, 7, 5) if e else '', 'dd/mm/yyyy')
        a, z = b.tabla(ws, F1 + 2, ['Decisión', 'Responsable', 'Fecha', 'Recurso', 'Lo que se prometió', 'Se mide el', 'Lo que se midió', '¿Cumplió?', 'Estado'], filas, {
            9: lambda f: f'=IF(A{f}="","",IF(COUNTBLANK(B{f}:F{f})>0,"FALTA completarla",IF(H{f}="Sí","Cumplida",IF(H{f}="No","NO CUMPLIÓ: vuelve a la mesa",IF($B${F1}="","Escribe la fecha de seguimiento",IF(F{f}<=$B${F1},"PIDE EL DATO: ya pasó la fecha","En plazo"))))))'}, (3, 6, 8), 40 if e else 28, {3: 'dd/mm/yyyy', 6: 'dd/mm/yyyy'})
        b.lista(ws, f'H{a}:H{z}', SI_NO)
        tono(b, ws, 'I', a, z, [('FALTA', ROJO), ('NO CUMP', ROJO), ('PIDE', AMBAR), ('Escribe', AMBAR), ('Cumplida', TURQUESA)])
    b.guardar()


for hacer in (recorrido, acuerdos, caracterizacion, indicador, metricas, revision, tablero):
    hacer()
