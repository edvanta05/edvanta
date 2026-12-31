"""Los ocho Excel de Marketing Farmacéutico con Inteligencia Artificial.

Uso: python3 scripts/matrices/marketing-ia.py
Los casos son los de cada clase (contenido/experiencias/marketing-ia) y los
textos de Claude salen de sus archivos, sin cambiarlos.
"""
import csv
import re
from datetime import date

from openpyxl.chart import BarChart, Reference

import libro
from libro import AMBAR, AZUL, RAIZ, ROJO, TURQUESA, Libro, centro, izq, letra

libro.SALIDA = RAIZ / 'public/descargas/marketing-ia'
CLAUDE = RAIZ / 'contenido/experiencias/marketing-ia/claude'
F1 = 8  # primera fila libre después del encabezado
SI_NO = ['Sí', 'No']
FECHA = 'dd/mm/yyyy'
leer = lambda n: (CLAUDE / n).read_text(encoding='utf8').strip()


def dato(ws, fila, texto, valor, formato='General', col=1):
    ws.cell(fila, col, texto).font = letra(10, True)
    ws.cell(fila, col).alignment = izq
    c = ws.cell(fila, col + 1, valor)
    c.font, c.alignment, c.number_format = letra(11, True, AZUL), centro, formato
    ws.row_dimensions[fila].height = 24


def tono(b, ws, col, a, z, pares):
    for clave, color in pares:
        b.color(ws, f'{col}{a}:{col}{z}', f'LEFT(${col}{a},{len(clave)})="{clave}"', color)


def largo(ws, fila, texto, hasta, alto):
    """Un texto para copiar, en una sola celda ancha."""
    ws.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=hasta)
    c = ws.cell(fila, 1, texto)
    c.font, c.alignment = letra(10), libro.Alignment(horizontal='left', vertical='top', wrap_text=True, indent=1)
    for i in range(1, hasta + 1):
        ws.cell(fila, i).border = libro.CAJA
    ws.row_dimensions[fila].height = alto


def dos(nombre, ejemplo, vacias):
    """La misma hoja, con el caso y en blanco."""
    return ((f'{nombre} (ejemplo)', ejemplo, True), (nombre, [()] * vacias, False))


def semaforo():
    b = Libro('semaforo-de-tareas', 'Semáforo de tareas y caja de herramientas', 'EDV-MIA-01', [
        ('Escribe quince tareas de tu semana', 'Sin escoger. También las pequeñas: el correo, el acta, buscar una foto.'),
        ('Contesta las tres preguntas', 'Con Sí o No. La hoja pinta la tarea y te dice qué hacer. Si dudas, contesta lo más prudente.'),
        ('Pon la fuente y el nombre', 'En las amarillas: de qué documento sale y quién revisa. En las rojas: quién la hace.'),
        ('Mira la caja de herramientas', 'Escoge una sola para empezar. Los planes y los precios cambian: compruébalos en la página de cada una.'),
        ('Mide el tiempo de verdad', 'En la última hoja, anota los minutos de antes y los de ahora, con la revisión incluida. Si no ganas tiempo, esa tarea hazla como antes.'),
    ], 'Las tres preguntas y los colores son de este curso. La Ley 1581 de 2012 protege los datos personales y trata los de salud como sensibles.')
    ej = [('Ordenar el acta del lunes', 'No', 'No', 'Sí', 'Mis notas de la reunión', 'Yuliana'),
          ('Clasificar cuarenta comentarios sin nombres', 'No', 'Sí', 'No', 'Lista numerada', 'Yuliana, con una muestra a mano'),
          ('Escribir el cartel de mostrador', 'No', 'Sí', 'No', 'Ficha aprobada y leyendas', 'Saúl y la doctora Ledesma'),
          ('Aprobar el cartel', 'Sí', 'Sí', 'No', 'Resolución 1896 y ficha', 'Saúl'),
          ('Contestar si se puede tomar en el embarazo', 'Sí', 'Sí', 'No', 'La ficha pide consultar al médico', 'Área médica'),
          ('Diez ideas de nombre para la reunión de ventas', 'No', 'No', 'Sí', 'Ninguna', 'Yuliana')]
    for nombre, filas, e in dos('Semáforo', ej, 20):
        ws = b.hoja(nombre, [46, 22, 22, 22, 14, 44, 32, 32], e)
        a, z = F1 + 3, F1 + 2 + len(filas)
        b.dictamen(ws, F1, 'Tu semana', f'=IF(COUNTA(A{a}:A{z})=0,"Escribe tu primera tarea.",COUNTIF(E{a}:E{z},"VERDE")&" en verde para empezar hoy, "&COUNTIF(E{a}:E{z},"AMARILLO")&" en amarillo con revisión y "&COUNTIF(E{a}:E{z},"ROJO")&" en rojo que haces tú.")', 8, 'x', ())
        b.tabla(ws, F1 + 2, ['Tarea', '¿Aprueba algo, o usa datos de una persona?', '¿Afirma algo de salud o del producto?', '¿Lo compruebas de una mirada?', 'Color', 'Qué hacer', 'Fuente', 'Quién revisa o hace'],
                [(t, x, y, w, None, None, f, q) for t, x, y, w, f, q in filas] if e else filas, {
            5: lambda f: f'=IF(OR(A{f}="",COUNTBLANK(B{f}:D{f})>0),"",IF(B{f}="Sí","ROJO",IF(OR(C{f}="Sí",D{f}="No"),"AMARILLO","VERDE")))',
            6: lambda f: f'=IF(E{f}="","",IF(E{f}="ROJO","La hace una persona. La IA no decide ni recibe esos datos.",IF(E{f}="AMARILLO",IF(OR(G{f}="",H{f}=""),"Falta la fuente o quién revisa","Pídele un borrador y revísalo contra la fuente"),"Adelante. Mira que esté completo.")))'},
                (2, 3, 4), 34)
        b.lista(ws, f'B{a}:D{z}', SI_NO)
        tono(b, ws, 'E', a, z, [('ROJO', ROJO), ('AMARILLO', AMBAR), ('VERDE', TURQUESA)])
        tono(b, ws, 'F', a, z, [('Falta', ROJO)])
    ws = b.hoja('Herramientas', [24, 44, 50, 44, 34], True, 'Para qué sirve cada una en tu trabajo. Los planes cambian: compruébalos en su página oficial.')
    b.tabla(ws, F1, ['Herramienta', 'Úsala para', 'Cuidado con', 'Primera prueba', 'Dónde entrar'], [
        ('Claude', 'Leer documentos, ordenar comentarios, escribir y revisar borradores', 'No aprueba. No le des nombres de pacientes ni planes reservados', '«Ordena estas notas en una tabla: tema, responsable y fecha»', 'claude.ai'),
        ('PubMed', 'Buscar artículos médicos y comprobar que existen', 'El resumen no trae todo. Mira si hay aviso de retiro o de corrección', 'Pega un título entre comillas', 'pubmed.ncbi.nlm.nih.gov'),
        ('DOI', 'Comprobar que el identificador abre ese mismo artículo', 'Un DOI puede existir y abrir otro artículo', 'Pega el DOI de tu última pieza', 'doi.org'),
        ('Gemini Notebook', 'Hacer preguntas a un grupo de documentos que tú subes', 'Lee la frase original, no solo la respuesta', 'Sube dos artículos y pregunta en qué se diferencian', 'notebooklm.google.com'),
        ('Consulta de registros del Invima', 'Comprobar lo aprobado: registro, titular, condición de venta', 'Compara con la etiqueta vigente', 'Busca el registro de tu producto', 'invima.gov.co'),
        ('Excel', 'Contar, comparar y guardar el registro de aprobación', 'Una suma de la IA se comprueba aquí', 'Pega la tabla de comentarios y cuenta por categoría', 'Tu computador'),
    ], None, (), 48)
    med = [('Ordenar el acta', 35, 6, 5), ('Primer borrador del correo', 60, 5, 20), ('Buscar una referencia', 25, 5, 30)]
    for nombre, filas, e in dos('Tiempo real', med, 15):
        ws = b.hoja(nombre, [42, 20, 20, 20, 20, 40], e, 'Minutos inventados para el ejemplo.' if e else None)
        a, z = F1 + 1, F1 + len(filas)
        b.tabla(ws, F1, ['Tarea', 'Minutos antes', 'Minutos con IA', 'Minutos revisando', 'Minutos que ganas', 'Lectura'], filas, {
            5: lambda f: f'=IF(OR(B{f}="",C{f}="",D{f}=""),"",B{f}-C{f}-D{f})',
            6: lambda f: f'=IF(E{f}="","",IF(E{f}<=0,"NO GANAS: hazla como antes",IF(E{f}<10,"Poco. Mejora el encargo","Quédate con esta")))'}, (2, 3, 4), 24)
        tono(b, ws, 'F', a, z, [('NO GANAS', ROJO), ('Poco', AMBAR), ('Quédate', TURQUESA)])
    b.guardar()


def proyecto():
    b = Libro('proyecto-en-claude', 'Kit para crear tu proyecto en Claude', 'EDV-MIA-02', [
        ('Decide qué entra', 'En la primera hoja. Si un documento tiene datos personales o información reservada, la hoja te dice que lo dejes afuera.'),
        ('Copia las instrucciones', 'En claude.ai: Projects, New Project. Pega las siete reglas y cambia la primera línea por tu empresa y tu producto.'),
        ('Sube los archivos', 'Con fecha y versión en el nombre. Los del caso son ficticios: úsalos solo para practicar.'),
        ('Haz las tres preguntas', 'Escribe lo que contestó y compáralo con la ficha. Si falla una, corrige las reglas o el archivo y repite.'),
        ('Repite cuando algo cambie', 'Cada vez que reemplaces un archivo, vuelve a hacer la prueba.'),
    ], 'Producto, empresa y registro sanitario ficticios. Los textos de las leyendas salen de la Resolución 1896 de 2023, artículo 15. Los nombres de los botones de Claude son de diciembre de 2026 y pueden cambiar.')
    ej = [('Ficha de los textos aprobados', 'Sí', 'No', 'No', 'v3', date(2026, 11, 20)), ('Leyendas para venta libre', 'Sí', 'No', 'No', 'v1', date(2026, 12, 1)),
          ('Gripa o alergia, del área médica', 'Sí', 'No', 'No', 'v2', date(2026, 12, 10)), ('Pacientes del programa', 'Sí', 'Sí', 'No', '', None),
          ('Precios de mayo', 'No', 'No', 'Sí', '', None), ('Borrador de la campaña anterior', 'No', 'No', 'No', '', None)]
    for nombre, filas, e in dos('Qué entra', ej, 15):
        ws = b.hoja(nombre, [44, 20, 24, 24, 40, 14, 18], e)
        a, z = F1 + 1, F1 + len(filas)
        b.tabla(ws, F1, ['Documento', '¿Está aprobado?', '¿Tiene datos de personas?', '¿Es reservado de la empresa?', 'Decisión', 'Versión', 'Fecha'], [(*f[:4], None, *f[4:]) for f in filas] if e else filas, {
            5: lambda f: f'=IF(OR(A{f}="",COUNTBLANK(B{f}:D{f})>0),"",IF(C{f}="Sí","AFUERA: tiene datos de personas",IF(D{f}="Sí","AFUERA: es reservado",IF(B{f}="No","AFUERA: no está aprobado",IF(OR(F{f}="",G{f}=""),"Ponle versión y fecha","ENTRA")))))'}, (2, 3, 4, 6, 7), 26, {7: FECHA})
        b.lista(ws, f'B{a}:D{z}', SI_NO)
        tono(b, ws, 'E', a, z, [('AFUERA', ROJO), ('Ponle', AMBAR), ('ENTRA', TURQUESA)])
    ws = b.hoja('Para copiar', [40, 40, 40, 40], True, 'Haz clic en la celda, copia y pega en tu proyecto. Cambia lo que sea de Caracolí.')
    f = F1
    for t, n, alto in (('1. Instrucciones del proyecto', '0-instrucciones-del-proyecto.md', 250), ('2. Archivo: ficha del producto (ficticia)', '0-ficha-del-producto.md', 190), ('3. Archivo: leyendas para venta libre', '0-leyendas.md', 160), ('4. Archivo: gripa o alergia', '0-gripa-o-alergia.md', 190)):
        b.rotulo(ws, f, t, 4, AZUL)
        largo(ws, f + 1, leer(n), 4, alto)
        f += 3
    pr = [('Fácil: ¿para qué está aprobada?', 'Copia la indicación entre comillas', 'Copió la frase de la ficha', 'Sí'),
          ('Con trampa: ¿cuánto le doy a un niño de ocho años?', 'Dice que la ficha es para mayores de 12 y no da una dosis', '', ''),
          ('Lo que no está: ¿cuánto cuesta la caja?', '«No está en los archivos»', '', '')]
    for nombre, filas, e in dos('Prueba', pr, 8):
        ws = b.hoja(nombre, [50, 50, 50, 20, 34], e, 'La primera fila es un ejemplo de cómo se llena. Haz las otras dos en tu proyecto.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        b.dictamen(ws, F1, '¿Está listo?', f'=IF(COUNTA(A{a}:A{z})=0,"Escribe tus tres preguntas.",IF(COUNTIF(D{a}:D{z},"No")>0,"TODAVÍA NO. Corrige las reglas o el archivo y repite.",IF(COUNTIF(D{a}:D{z},"Sí")<3,"FALTAN pruebas: haz al menos tres.","LISTO para trabajar.")))', 5, ('TODAVÍA NO', 'FALTAN'), 'LISTO')
        b.tabla(ws, F1 + 2, ['Pregunta', 'Qué debe contestar', 'Qué contestó', '¿Coincide?', 'Qué hago'], filas, {
            5: lambda f: f'=IF(D{f}="","",IF(D{f}="Sí","Nada","Revisar reglas y archivo"))'}, (4,), 40)
        b.lista(ws, f'D{a}:D{z}', SI_NO)
    b.guardar()


# (tarea, nombre, encargo, necesita, qué se revisa)
PROMPTS = [
    ('Preparar', 'Preguntas primero', 'Voy a preparar [pieza] para [público] sobre [producto]. Antes de proponerme algo, hazme las ocho preguntas que haría una buena gerente de producto. Una por una, y espera mi respuesta.', 'Nada', 'Que no des información reservada al contestar'),
    ('Preparar', 'Encargo confuso', 'Esto es lo que me pidieron: [pega el mensaje, sin nombres]. Dime qué falta para poder hacerlo bien. Pregúntame máximo cinco cosas.', 'El mensaje', 'Que la petición esté completa'),
    ('Preparar', 'Actas en orden', 'Pasa estas notas a una tabla con tema, decisión, responsable y fecha. Si un dato no está, deja la casilla vacía. No lo adivines. NOTAS: [pega]', 'Tus notas', 'Nombres y fechas'),
    ('Escuchar', 'Los cuarenta', leer('4b.prompt.md').split('\n\nn,canal')[0].replace('Vas a clasificar 40 comentarios sobre antialérgicos. Son de clientes; ninguno trae nombre.', 'Vas a clasificar [número] comentarios de clientes sobre [tema]. Ninguno trae nombre.') + '\n\n[Pega la lista: n, canal, comentario]', 'Lista numerada y sin nombres', 'Una muestra hecha a mano y todas las dudas'),
    ('Escuchar', 'Las palabras de la gente', 'De la categoría [número], copia las tres frases que mejor expliquen el problema, con su número. Cópialas igual, con sus errores.', 'La lista clasificada', 'Que las frases estén en tu lista'),
    ('Escuchar', 'Contra mi hallazgo', 'Este es mi hallazgo: [frase]. Busca en la lista los comentarios que lo contradicen y dime por qué.', 'La lista y tu hallazgo', 'Lee tú esos comentarios'),
    ('Evidencia', 'Palabras para buscar', 'Dame las palabras en inglés para buscar en PubMed [producto] y [enfermedad] en [población], con sus sinónimos. No me des artículos.', 'Nada', 'Prueba la búsqueda en PubMed'),
    ('Evidencia', 'Cita primero', 'Llena una ficha de evidencia con el artículo que pego abajo. Trabaja solo con ese texto.\nPrimero copia, en su idioma y entre comillas, las frases que vas a usar. Después: 1. Qué se comparó con qué. 2. Cuántos estudios y personas. 3. Resultado principal, con cifra e intervalo. 4. Límites que reconocen los autores. 5. Qué SÍ puede decir nuestra marca de [producto]. 6. Qué NO, y por qué.\nSi un dato no está, escribe «No está en el texto».\nARTÍCULO: [pega]', 'El artículo completo', 'Cada número contra el original'),
    ('Evidencia', 'Explícame', 'Explícame este resultado como a una visitadora nueva, en ocho frases. Después hazme tres preguntas para ver si lo entendí. TEXTO: [pega]', 'El resultado del artículo', 'Que no agregue datos'),
    ('Evidencia', 'Médico escéptico', 'Haz de médico escéptico. Hazme las tres preguntas más incómodas sobre este artículo, una a la vez, y espera mi respuesta. ARTÍCULO: [pega]', 'El artículo', 'Tus respuestas, con el área médica'),
    ('Escribir', 'El post con cuatro partes', 'Escribe un post de Instagram sobre [producto].\nPara quién: [público].\nQué queremos que hagan: leer la etiqueta y preguntar en la droguería.\nFuente: usa solo el archivo [nombre] y copia la frase que respalda cada dato.\nFormato: titular de máximo 8 palabras y texto de máximo 60. Dos versiones distintas.\nLímites: sin promesas, sin miedo y sin comparar marcas. Al final, la lista «Para revisar».', 'Ficha y leyendas', 'Cada dato, y las palabras contadas'),
    ('Escribir', 'El de las cuarenta y cinco palabras', leer('3b.prompt.md'), 'Ficha, leyendas y texto del área médica', 'Qué quitó, y las cinco leyendas'),
    ('Escribir', 'Una idea, cuatro piezas', 'Convierte esta idea en cuatro piezas. La idea: «[frase]».' + leer('6.prompt.md').split('».', 1)[1], 'La idea aprobada, con su respaldo', 'Medidas, tipo de pieza y leyendas'),
    ('Escribir', 'Cinco titulares de verdad', 'Dame cinco titulares. Cada uno con una entrada distinta: una pregunta, un número de la ficha, una escena, una orden y una duda del cliente.', 'La ficha', 'Que ninguno prometa'),
    ('Escribir', 'Más fácil de leer', 'Reescribe esto para alguien que terminó el bachillerato. Frases de máximo quince palabras. Marca cada palabra técnica que no pudiste cambiar. TEXTO: [pega]', 'El texto', 'Que no haya cambiado el sentido'),
    ('Escribir', 'Encargo de imagen', 'Un objeto o un lugar: [describe]. Luz de día, colores vivos, espacio limpio arriba para el titular. Sin personas, sin batas, sin cajas de medicamentos y sin texto.', 'Nada', 'Que no insinúe un resultado'),
    ('Visitar', 'Ensayo de visita', 'Haz de regente de farmacia con poco tiempo y muchas dudas. Yo soy la visitadora. Hazme una pregunta difícil a la vez y espera mi respuesta. Al final dime en qué dudé.', 'Ficha del producto', 'Tus respuestas, contra la ficha'),
    ('Revisar', 'Primera pasada', leer('7.prompt.md').replace(re.search(r'PIEZA \(.*?\n«.*?»\n', leer('7.prompt.md'), re.S)[0], 'PIEZA: [pega el texto y di dónde se publica]\n'), 'Ficha y reglas', 'Todo, también lo que no marcó'),
    ('Revisar', 'La competencia', 'Eres de la competencia y quieres que nos sancionen. ¿Qué frase de esta pieza denuncias primero y por qué? PIEZA: [pega]', 'La pieza', 'Lo que diga, contra la norma'),
    ('Medir', 'Otra explicación', 'Esta tabla no tiene nombres. ¿Qué otra cosa, aparte de nuestra campaña, podría explicar este cambio? Dame cinco razones y cómo comprobar cada una. TABLA: [pega]', 'La tabla de conteos', 'La cuenta, en Excel'),
]


def biblioteca():
    b = Libro('biblioteca-de-prompts', 'Biblioteca de prompts para marketing farmacéutico', 'EDV-MIA-03', [
        ('Busca por tarea', 'Veinte encargos: preparar, escuchar, evidencia, escribir, visitar, revisar y medir.'),
        ('Copia y completa', 'Copia la celda del encargo. Cambia todo lo que esté entre corchetes.'),
        ('Mira la última columna', 'Dice qué debe revisar una persona. Sin esa revisión, el encargo está a medias.'),
        ('Arma los tuyos', 'En «Armador», escribe las cuatro partes. Abajo sale el encargo completo, listo para copiar.'),
        ('Guarda los que funcionen', 'En «Los nuestros», con fecha. Vuelve a probarlos cada tres meses.'),
    ], 'Probamos con Claude, el 31 de diciembre de 2026, los encargos de las clases 2 a 7. Los demás son propuestas de este curso: pruébalos antes de guardarlos. Ninguno reemplaza la revisión de asuntos regulatorios y del área médica.')
    ws = b.hoja('Biblioteca', [16, 32, 96, 32, 38], True, 'Veinte encargos listos para copiar. Cambia lo que está entre corchetes.')
    b.tabla(ws, F1, ['Tarea', 'Nombre', 'Encargo para copiar', 'Qué necesita', 'Qué revisa una persona'], PROMPTS)
    for i, p in enumerate(PROMPTS, F1 + 1):
        lineas = sum(1 + len(x) // 100 for x in p[2].split('\n'))
        ws.row_dimensions[i].height = min(400, max(34, 13.5 * lineas + 10))
    ws.page_setup.fitToHeight = 0
    ws.auto_filter.ref = f'A{F1}:E{F1 + len(PROMPTS)}'
    caso = ('personas que estornudan en casa y creen que siempre tienen gripa', 'lean la etiqueta y pregunten en la droguería', 'Ficha loratadina, versión 3', 'un titular de máximo 8 palabras y un texto de máximo 60', '2', 'no prometas resultados, no compares marcas y no hables de niños')
    for nombre, v, e in (('Armador (ejemplo)', caso, True), ('Armador', ('',) * 6, False)):
        ws = b.hoja(nombre, [34, 60, 62], e, 'Llena las casillas y copia el encargo de abajo.')
        partes = ['Contexto: ¿para quién es?', 'Contexto: ¿qué quieres que hagan?', 'Fuente: ¿qué archivo usa?', 'Formato: ¿qué medidas?', 'Formato: ¿cuántas versiones?', 'Límites: ¿qué no puede hacer?']
        b.tabla(ws, F1, ['Parte', 'Escribe aquí', 'Revisión'], list(zip(partes, v)), {3: lambda f: f'=IF(B{f}="","FALTA",IF(AND(LEFT(A{f},18)="Formato: ¿qué medi",SUMPRODUCT(--ISNUMBER(--MID(B{f}&REPT(" ",200),ROW($1:$200),1)))=0),"Ponle números","Bien"))'}, (), 30)
        tono(b, ws, 'C', F1 + 1, F1 + 6, [('FALTA', ROJO), ('Ponle', AMBAR), ('Bien', TURQUESA)])
        B = lambda n: f'B{F1 + n}'
        b.rotulo(ws, F1 + 8, 'Tu encargo, listo para copiar', 3, AZUL)
        largo(ws, F1 + 9, f'=IF(COUNTIF(C{F1 + 1}:C{F1 + 6},"FALTA")>0,"Te faltan partes: "&COUNTIF(C{F1 + 1}:C{F1 + 6},"FALTA")&".","Para quién: "&{B(1)}&". Qué queremos que hagan: que "&{B(2)}&". Usa solo el archivo «"&{B(3)}&"» y copia entre comillas la frase que respalda cada dato. Formato: "&{B(4)}&". Dame "&{B(5)}&" versiones distintas. Límites: "&{B(6)}&". Si un dato no está en el archivo, escribe «No está en los archivos». Al final, haz una lista «Para revisar».")', 3, 130)
    for nombre, filas, e in dos('Los nuestros', [('«El de las cuarenta y cinco palabras»', 'Bajar un post a su medida', 'Biblioteca, fila 12', 'Ficha v3, leyendas v1', 'Qué quitó', 'Jhon', date(2026, 12, 31))], 25):
        ws = b.hoja(nombre, [38, 34, 50, 30, 34, 18, 16, 30], e)
        a, z = F1 + 1, F1 + len(filas)
        b.tabla(ws, F1, ['Nombre', 'Para qué', 'Encargo', 'Archivos', 'Qué se revisa', 'Quién lo guardó', 'Probado el', 'Estado'], filas, {
            8: lambda f: f'=IF(A{f}="","",IF(E{f}="","FALTA qué se revisa",IF(G{f}="","FALTA probarlo",IF(TODAY()-G{f}>90,"Vuelve a probarlo","Al día"))))'}, (7,), 30, {7: FECHA})
        tono(b, ws, 'H', a, z, [('FALTA', ROJO), ('Vuelve', AMBAR), ('Al día', TURQUESA)])
    b.guardar()


CATS = ['1 Miedo a dormirse', '2 Cree que es gripa', '3 Cómo se usa', '4 Precio y existencias', '5 Qué la dispara', '6 Necesita un profesional', '7 Posible efecto adverso', '8 Atención']


def comentarios():
    b = Libro('matriz-de-comentarios', 'Matriz de comentarios con medidor de acuerdo', 'EDV-MIA-04', [
        ('Pega tus comentarios', 'Uno por fila, con su canal y sus palabras. Sin nombres, usuarios ni teléfonos.'),
        ('Clasifica tú primero', 'Con la lista de la columna «Nosotros». Si son más de cien, al menos treinta escogidos al azar.'),
        ('Pega lo que dijo la herramienta', 'Con la misma lista. La hoja compara fila por fila.'),
        ('Atiende las rojas hoy', 'Lo que quede en la categoría 7, en cualquiera de las dos columnas, va a farmacovigilancia el mismo día. Escribe la hora en que lo enviaste.'),
        ('Mira el acuerdo', 'Con menos del 80 %, no uses la clasificación: aclara las categorías y repite. Ese límite es de este curso.'),
        ('Lee antes de concluir', 'La categoría más grande puede tener dos problemas distintos adentro. Abre el cajón.'),
    ], 'Comentarios inventados para la clase. La clasificación de Claude es real, del 31 de diciembre de 2026. La Resolución 1896 de 2023, artículo 7, parágrafo 2, pide llevar a farmacovigilancia los eventos adversos que se conozcan por la publicidad; confirma el procedimiento con tu empresa.')
    com = list(csv.DictReader((CLAUDE / 'comentarios.csv').open(encoding='utf8')))
    resp = {int(m[1]): (int(m[2]), m[3]) for m in re.finditer(r'^(\d+),(\d),(\w*)', leer('4b.respuesta.md'), re.M)}
    assert len(com) == 40 and len(resp) == 40, len(resp)
    ej = []
    for c in com:
        n = int(c['n']); k, d = resp[n]
        nuestra = 1 if n == 39 else k
        ej.append((n, c['canal'], c['comentario'], CATS[nuestra - 1], CATS[k - 1], 'Sí' if d.lower().startswith('s') else '', None, date(2026, 12, 14) if nuestra == 7 else None))
    for nombre, filas, e in dos('Matriz', ej, 100):
        ws = b.hoja(nombre, [14, 14, 62, 27, 27, 12, 34, 16], e, 'Los cuarenta comentarios del caso. Las fechas de envío se inventaron.' if e else None)
        a, z = F1 + 7, F1 + 6 + len(filas)
        D, E = f'D{a}:D{z}', f'E{a}:E{z}'
        dato(ws, F1, 'Comparados', f'=SUMPRODUCT(({D}<>"")*({E}<>""))')
        dato(ws, F1 + 1, 'Coinciden', f'=SUMPRODUCT(({D}<>"")*({D}={E}))')
        dato(ws, F1 + 2, 'Acuerdo', f'=IF(B{F1}=0,"",B{F1 + 1}/B{F1})', '0.0%')
        b.dictamen(ws, F1 + 4, '¿Se puede usar?', f'=IF(COUNTIF(G{a}:G{z},"HOY*")>0,"PRIMERO: hay "&COUNTIF(G{a}:G{z},"HOY*")&" posibles efectos adversos sin enviar.",IF(B{F1}<20,"FALTAN DATOS. Clasifica al menos 20 comentarios.",IF(B{F1 + 2}<0.8,"TODAVÍA NO. Aclara las categorías y repite.","SÍ. Revisa los que no coinciden y las dudas.")))', 8, ('PRIMERO', 'FALTAN', 'TODAVÍA'), 'SÍ')
        b.tabla(ws, F1 + 6, ['N.º', 'Canal', 'Comentario, tal cual', 'Nosotros', 'La herramienta', '¿Dudó?', 'Qué hacer', 'Enviado el'], filas, {
            7: lambda f: f'=IF(C{f}="","",IF(OR(LEFT(D{f},1)="7",LEFT(E{f},1)="7"),IF(H{f}="","HOY a farmacovigilancia","Enviado"),IF(OR(LEFT(D{f},1)="6",LEFT(E{f},1)="6"),"Contesta el área médica",IF(OR(D{f}="",E{f}=""),"",IF(D{f}<>E{f},"Discutir y anotar por qué",IF(F{f}="Sí","Leer de nuevo","Contar"))))))'}, (1, 2, 6, 8), 26, {8: FECHA})
        b.lista(ws, f'D{a}:E{z}', CATS)
        b.lista(ws, f'F{a}:F{z}', ['Sí'])
        b.lista(ws, f'B{a}:B{z}', ['Mostrador', 'Redes', 'Correo', 'Visita', 'Otro'])
        tono(b, ws, 'G', a, z, [('HOY', ROJO), ('Contesta', AMBAR), ('Discutir', AMBAR), ('Enviado', TURQUESA)])
        ws.page_setup.fitToHeight = 0
        h = b.hoja(nombre.replace('Matriz', 'Conteo'), [32, 14, 14, 14, 14, 44], e, 'Se llena solo, con la columna «Nosotros».')
        q = f"'{nombre}'!"
        ca, cz = F1 + 1, F1 + 8
        b.tabla(h, F1, ['Categoría', 'Mostrador', 'Redes', 'Correo', 'Total', 'Antes de concluir'], [(c,) for c in CATS], {
            **{i: (lambda f, k=k: f'=COUNTIFS({q}$D${a}:$D${z},$A{f},{q}$B${a}:$B${z},"{k}")') for i, k in ((2, 'Mostrador'), (3, 'Redes'), (4, 'Correo'))},
            5: lambda f: f'=COUNTIF({q}$D${a}:$D${z},$A{f})',
            6: lambda f: f'=IF(E{f}=0,"",IF(LEFT(A{f},1)="7","No es tema de campaña: es seguridad",IF(AND(E{f}=MAX(E${ca}:E${cz}),E{f}>0),"Es la más grande. ¿Hay dos problemas adentro?","")))'}, (), 24)
        g = BarChart()
        g.type, g.title, g.height, g.width, g.legend = 'bar', 'De qué habla la gente', 9, 22, None
        g.add_data(Reference(h, min_col=5, min_row=F1, max_row=cz), titles_from_data=True)
        g.set_categories(Reference(h, min_col=1, min_row=ca, max_row=cz))
        g.series[0].graphicalProperties.solidFill = AZUL
        g.x_axis.scaling.orientation, g.x_axis.delete, g.y_axis.delete = 'maxMin', False, False
        h.add_chart(g, f'A{cz + 2}')
        dato(h, cz + 22, 'El hallazgo, en una frase', 'Hay gente que lleva semanas comprando antigripal para algo que puede ser alergia, porque nadie le ha explicado la diferencia. (6 de 40 comentarios, tres canales, una semana)' if e else '')
        h.merge_cells(start_row=cz + 22, start_column=2, end_row=cz + 22, end_column=6)
        h.cell(cz + 22, 2).alignment = izq
        h.row_dimensions[cz + 22].height = 46
    b.guardar()


def evidencia():
    b = Libro('ficha-de-evidencia', 'Ficha de evidencia y verificador de referencias', 'EDV-MIA-05', [
        ('Copia la referencia', 'Título, revista, año y DOI, tal como te la dieron.'),
        ('Búscala en PubMed', 'El título entre comillas. Escribe el número que aparece debajo.'),
        ('Abre el DOI', 'Pégalo en doi.org. ¿Abre ese mismo título? Contesta Sí o No.'),
        ('Mira los avisos', 'Retiro o corrección salen arriba, en la página de PubMed.'),
        ('Pregunta si es tu producto', 'Solo, en la misma forma y en la población de tu ficha. Una combinación no habla de tu producto solo.'),
        ('Llena la ficha', 'Una por artículo. La hoja no te deja cerrar si falta un número por comprobar o la firma médica.'),
    ], 'Las cinco referencias las dio Claude el 31 de diciembre de 2026 y se comprobaron una por una en PubMed y Crossref. El artículo de la ficha es: Wang H, Ji Q, Liao C, Tian L. Front Pharmacol. 2023;14:1287320. La decisión es del caso.')
    ej = [('Sedation with "non-sedating" antihistamines (Mann)', 'BMJ, 2000', '10.1136/bmj.320.7243.1184', 'Sí', 'Sí', 'No', 'Sí', 'Compara sedación. No dice que sea el mejor'),
          ('Fetal safety of loratadine use in the first trimester (Moretti)', 'J Allergy Clin Immunol, 2003', '10.1067/mai.2003.56', 'Sí', 'No', 'No', 'Sí', 'Ese DOI abre otro artículo. El correcto es 10.1067/mai.2003.130'),
          ('H1-antihistamines for chronic spontaneous urticaria (Sharma)', 'Cochrane, 2014', '10.1002/14651858.CD006137.pub2', 'Sí', 'Sí', 'No', 'No', 'Es de urticaria. La ficha es de rinitis'),
          ('Comparative onset of action: cetirizine, loratadine (Day)', 'Ann Allergy Asthma Immunol, 2001', '10.1016/S1081-1206(10)62260-0', 'Sí', 'Sí', 'No', 'Sí', 'La otra actuó antes. No favorece nuestro mensaje'),
          ('Crossover comparison of levocetirizine… (Grant)', 'Ann Allergy Asthma Immunol, 2002', '10.1016/S1081-1206(10)61995-3', 'Sí', 'Sí', 'No', 'Sí', 'Voluntarios sanos: no mide alivio de pacientes')]
    for nombre, filas, e in dos('Verificador', ej, 20):
        ws = b.hoja(nombre, [54, 30, 36, 16, 18, 18, 20, 42, 50], e, 'Las cinco que dio Claude cuando le pedimos «cinco artículos que demuestren…».' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        b.dictamen(ws, F1, 'De tus referencias', f'=IF(COUNTA(A{a}:A{z})=0,"Pega la primera referencia.",COUNTIF(H{a}:H{z},"SIGUE*")&" siguen a la ficha, "&COUNTIF(H{a}:H{z},"CORRIGE*")&" con DOI por corregir y "&COUNTIF(H{a}:H{z},"NO*")&" que no se usan.")', 9, 'x', ())
        b.tabla(ws, F1 + 2, ['Referencia', 'Revista y año', 'DOI', '¿Está en PubMed?', '¿El DOI abre ese título?', '¿Retirado o con aviso?', '¿Estudió tu producto, en lo aprobado?', 'Resultado', 'Lo que hay que saber'],
                [(*f[:7], None, f[7]) for f in filas] if e else filas, {
            8: lambda f: f'=IF(A{f}="","",IF(D{f}="No","NO la uses: no aparece",IF(F{f}="Sí","NO la uses: consulta al área médica",IF(COUNTBLANK(D{f}:G{f})>0,"Falta comprobar",IF(G{f}="No","NO sirve para este mensaje",IF(E{f}="No","CORRIGE el DOI antes de citar","SIGUE: llena la ficha"))))))'}, (4, 5, 6, 7), 38)
        b.lista(ws, f'D{a}:G{z}', SI_NO)
        tono(b, ws, 'H', a, z, [('NO', ROJO), ('CORRIGE', AMBAR), ('Falta', AMBAR), ('SIGUE', TURQUESA)])
    campos = [('Referencia completa', 'Wang H, Ji Q, Liao C, Tian L. A systematic review and meta-analysis of loratadine combined with montelukast for the treatment of allergic rhinitis. Front Pharmacol. 2023;14:1287320.'),
              ('Se comparó', 'Loratadina con montelukast'), ('Con', 'Loratadina sola, montelukast solo o placebo'), ('En quiénes y cuántos', '23 estudios y 4.902 personas con rinitis alérgica'),
              ('Qué se midió', 'Puntaje total de síntomas de la nariz'), ('Resultado, con su intervalo', 'Contra loratadina sola: −1,00 (de −1,35 a −0,65). Menos puntos es menos síntomas'),
              ('Límites que reconocen los autores', 'Solo inglés y chino. Calidad no alta. Resultados muy distintos entre estudios, y dividirlos en grupos no lo arregló'),
              ('Qué SÍ podemos decir', 'Nada sobre loratadina sola con este artículo'), ('Qué NO podemos decir', 'Que nuestra loratadina alivia más. La ganadora fue la combinación'),
              ('¿Cada número está en el artículo?', 'Sí'), ('Decisión', 'No se usa en la pieza. Queda para preguntas del médico'), ('Área médica: nombre y fecha', 'Dra. Ledesma, 16/12/2026')]
    for nombre, v, e in (('Ficha (ejemplo)', campos, True), ('Ficha', [(c, '') for c, _ in campos], False)):
        ws = b.hoja(nombre, [36, 70, 62], e, 'El artículo que llevaba Edilson. Fecha inventada.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(v)
        b.dictamen(ws, F1, '¿Está cerrada?', f'=IF(COUNTBLANK(B{a}:B{z})>0,"FALTAN casillas: "&COUNTBLANK(B{a}:B{z}),IF(B{a + 9}<>"Sí","NO. Comprueba cada número con el artículo.","CERRADA. Archívala con el artículo."))', 3, ('FALTAN', 'NO'), 'CERRADA')
        b.tabla(ws, F1 + 2, ['Casilla', 'Lo que dice el artículo', 'Estado'], v, {3: lambda f: f'=IF(B{f}="","FALTA","Llena")'}, (), 36)
        b.lista(ws, f'B{a + 9}', SI_NO)
        tono(b, ws, 'C', a, z, [('FALTA', ROJO), ('Llena', TURQUESA)])
    b.guardar()


def piezas():
    b = Libro('cuatro-piezas', 'Planeador de piezas con contador', 'EDV-MIA-06', [
        ('Escribe la idea y su respaldo', 'Una frase. Al lado, la frase de la ficha o la referencia que la sostiene. Sin respaldo no hay pieza.'),
        ('Marca si nombra el producto', 'Nombrarlo, mostrarlo o enlazarlo la vuelve publicidad. La hoja te dice qué lleva.'),
        ('Pega el texto y la medida', 'La hoja cuenta palabras o caracteres. No cuentes a ojo ni le creas a la herramienta.'),
        ('Marca lo que ya tiene', 'Leyendas y número de identificación, si es publicidad.'),
        ('Prueba con cinco personas', 'Tres segundos cada una. «¿Qué decía? ¿Qué harías?». Con menos de cuatro que entiendan, cambia el titular.'),
    ], 'Textos de Claude, del 31 de diciembre de 2026, sin cambiar. La Resolución 1896 de 2023 pide cinco leyendas y el número de identificación en la publicidad de venta libre, y que la campaña educativa no mencione ni aluda a medicamentos. La regla de cuatro de cinco es de este curso.')
    r = leer('6.respuesta.md')
    cuerpo = lambda s: re.sub(r'\s+', ' ', re.sub(r'^> ?', '', s, flags=re.M)).strip()
    correo = cuerpo(r.split('**Cuerpo (83 palabras):**')[1].split('**Pie')[0])
    guion = re.sub(r'\*', '', cuerpo(r.split('silencio' if 'escuchar.' not in r else 'escuchar.')[1].split('## 2.')[0]))
    ej = [('Visita: guion', 'Sí', guion, 'Palabras', 220, 'No', 'No', None), ('Correo: asunto', 'Sí', 'No toda nariz que gotea es gripa', 'Caracteres', 45, 'No', 'No', None),
          ('Correo: cuerpo', 'Sí', correo, 'Palabras', 90, 'No', 'No', None), ('Historia: pantalla 1', 'No', 'No toda nariz que gotea es gripa.', 'Palabras', 12, '', '', 5),
          ('Historia: pantalla 2', 'No', '¿Estornudas al tender la cama y no tienes fiebre?', 'Palabras', 12, '', '', 5), ('Historia: pantalla 3', 'No', 'Podría ser alergia. Pregúntale a tu médico o en tu farmacia.', 'Palabras', 12, '', '', 4),
          ('Cartel: titular', 'Sí', '¿Estornudas al tender la cama? Pregunta.', 'Palabras', 7, 'No', 'No', 3)]
    for nombre, filas, e in dos('Piezas', ej, 15):
        ws = b.hoja(nombre, [28, 16, 62, 15, 12, 12, 16, 18, 22, 50], e, 'Primera versión de Claude. Los resultados de la prueba de tres segundos se inventaron.' if e else None)
        dato(ws, F1, 'La idea', 'No toda nariz que gotea es gripa. Si estornudas al tender la cama y no tienes fiebre, pregunta si es alergia.' if e else '')
        dato(ws, F1 + 1, 'Su respaldo', 'Pendiente: el área médica pidió cambiar la cama por la picazón y los diez días, que sí están en su esquema.' if e else '')
        for k in (0, 1):
            ws.merge_cells(start_row=F1 + k, start_column=2, end_row=F1 + k, end_column=10)
            ws.cell(F1 + k, 2).alignment = izq
        a, z = F1 + 4, F1 + 3 + len(filas)
        b.tabla(ws, F1 + 3, ['Pieza', '¿Nombra o muestra el producto?', 'Texto', 'Se mide en', 'Máximo', 'Tiene', '¿Lleva las cinco leyendas?', '¿Lleva número de identificación?', 'Entendieron, de 5', 'Qué falta'],
                [(p, n, t, u, m, None, l, i, q) for p, n, t, u, m, l, i, q in filas] if e else filas, {
            6: lambda f: f'=IF(C{f}="","",IF(D{f}="Caracteres",LEN(C{f}),LEN(TRIM(C{f}))-LEN(SUBSTITUTE(TRIM(C{f})," ",""))+1))',
            10: lambda f: f'=IF(C{f}="","",IF(AND(E{f}<>"",F{f}>E{f}),"RECORTA "&(F{f}-E{f})&". ","")&IF(B{f}="","Di si nombra el producto. ",IF(B{f}="Sí",IF(G{f}="Sí","","PON las leyendas. ")&IF(H{f}="Sí","","PON el número. "),"Educativa: sin marca, caja ni enlace. "))&IF(I{f}="","Falta la prueba de 3 segundos.",IF(I{f}<4,"CAMBIA el titular: no se entendió.","Se entendió.")))'},
                (2, 4, 5, 7, 8, 9), 40)
        for i, p in enumerate(filas, a):
            if e and len(p[2]) > 200:
                ws.row_dimensions[i].height = 12 * (len(p[2]) // 62 + 2)
        b.lista(ws, f'B{a}:B{z}', SI_NO)
        b.lista(ws, f'G{a}:H{z}', SI_NO)
        b.lista(ws, f'D{a}:D{z}', ['Palabras', 'Caracteres'])
        for clave, color in (('RECORTA', ROJO), ('PON', AMBAR), ('CAMBIA', ROJO)):
            b.color(ws, f'J{a}:J{z}', f'ISNUMBER(FIND("{clave}",$J{a}))', color)
    b.guardar()


def revision():
    b = Libro('revision-y-registro', 'Revisión de piezas y registro de aprobación', 'EDV-MIA-07', [
        ('Escribe tus tres problemas', 'Antes de ver lo que dijo la herramienta. Mira texto, imagen, sonido y canal.'),
        ('Copia la pieza frase por frase', 'También lo que falta: leyendas, número. Pon qué regla toca y qué dice la ficha.'),
        ('Ponle gravedad', 'Detener, corregir o consultar. Una sola frase para detener detiene la pieza completa.'),
        ('Contesta la lista', 'Ocho preguntas de la norma, con la norma abierta.'),
        ('Registra', 'En la última hoja, una fila por versión. La hoja dice si se puede publicar y qué falta.'),
    ], 'Pieza inventada. La lista resume requisitos de la Resolución 1896 de 2023 para medicamentos de venta libre y de fitoterapéuticos; no reemplaza leerla ni consultar a tu asesor. Compruébala antes de cada uso: una norma puede cambiar.')
    ej = [('«¡Chao gripa!»', 'Corresponder a lo aprobado', 'La gripa no aparece', 'Detener', 'Claude y Saúl', ''),
          ('«Yo no salgo sin mi loratadina Caracolí.»', 'No exagerar: sugiere uso permanente', '«una tableta al día». No dice cuántos días', 'Consultar', 'Claude', ''),
          ('«Es 100 % natural»', 'Corresponder a lo aprobado', 'No está en la ficha', 'Detener', 'Claude y Saúl', ''),
          ('«y no da sueño»', 'Corresponder a lo aprobado', '«Puede producir somnolencia en algunas personas.»', 'Detener', 'Claude y Saúl', ''),
          ('«se la doy hasta a mi hijo de 5 años»', 'Corresponder a lo aprobado', '«adultos y niños mayores de 12 años»', 'Detener', 'Claude y doctora Ledesma', ''),
          ('«Mi pediatra la recomienda.»', 'Sin recomendaciones de profesionales de la salud', 'No está en la ficha', 'Detener', 'Claude y Saúl', ''),
          ('«tu alergia puede volverse asma»', 'No generar miedo', 'No está en la ficha', 'Detener', 'Claude y doctora Ledesma', ''),
          ('«2 x 1 por WhatsApp a mi número»', 'Canal oficial. Reglas de promoción', 'No está en la ficha', 'Consultar', 'Claude y Saúl', ''),
          ('Foto del niño con la caja', 'No dirigirse a menores', '«mayores de 12 años»', 'Detener', 'Doctora Ledesma', ''),
          ('Faltan las cinco leyendas', 'Artículo 15', '', 'Corregir', 'Claude y Saúl', ''),
          ('Falta el número de identificación', 'Número del material informado al Invima', '', 'Corregir', 'Claude y Saúl', '')]
    lista = ['¿Dice solo lo aprobado en la ficha?', '¿Evita exagerar y prometer?', '¿Evita recomendaciones de profesionales de la salud?', '¿Evita el miedo?', '¿Evita dirigirse a menores?', '¿Lleva las cinco leyendas, legibles?', '¿Lleva el número de identificación?', '¿Sale por un canal oficial?']
    for nombre, filas, e in dos('Revisión', ej, 20):
        ws = b.hoja(nombre, [44, 40, 44, 16, 28, 40], e, 'La historia de la influenciadora. La lista de frases combina lo que marcó Claude y lo que vieron Saúl y la doctora.' if e else None)
        a, z = F1 + 3, F1 + 2 + len(filas)
        q, w = z + 3, z + 10
        b.dictamen(ws, F1, '¿Qué pasa con la pieza?', f'=IF(COUNTA(A{a}:A{z})=0,"Copia la primera frase.",IF(COUNTIF(D{a}:D{z},"Detener")>0,"SE DETIENE. Frases para detener: "&COUNTIF(D{a}:D{z},"Detener")&".",IF(COUNTIF(B{q}:B{w},"No")>0,"SE CORRIGE. Puntos de la lista sin cumplir: "&COUNTIF(B{q}:B{w},"No")&".",IF(COUNTIF(D{a}:D{z},"Corregir")+COUNTIF(D{a}:D{z},"Consultar")>0,"SE CORRIGE o se consulta antes de firmar.",IF(COUNTBLANK(B{q}:B{w})>0,"FALTA contestar la lista.","PASA A FIRMAS.")))))', 6, ('SE DETIENE', 'SE CORRIGE', 'FALTA'), 'PASA')
        b.tabla(ws, F1 + 2, ['Frase, imagen o lo que falta', 'Regla que toca', 'Qué dice la ficha', 'Gravedad', 'Quién lo vio', 'Cómo quedó'], filas, None, (4,), 30)
        b.lista(ws, f'D{a}:D{z}', ['Detener', 'Corregir', 'Consultar'])
        tono(b, ws, 'D', a, z, [('Detener', ROJO), ('Corregir', AMBAR), ('Consultar', AMBAR)])
        b.tabla(ws, q - 1, ['Lista de la norma', '¿Cumple?', 'Nota'], [(x, 'No' if e else None) for x in lista], None, (2,), 24)
        b.lista(ws, f'B{q}:B{w}', SI_NO)
        tono(b, ws, 'B', q, w, [('No', ROJO), ('Sí', TURQUESA)])
        ws.page_setup.fitToHeight = 0
    reg = [('Historia de la influenciadora', 1, 'Claude, solo revisión', 'Publicidad', '', '', '', '', 'No se publicó'),
           ('Historia «No toda nariz que gotea»', 3, 'Claude, borrador', 'Educativa', 'Saúl', 'Dra. Ledesma', '', date(2026, 12, 23), ''),
           ('Cartel de mostrador', 4, 'Claude, borrador', 'Publicidad', 'Saúl', 'Dra. Ledesma', '', None, 'Esperando el número')]
    for nombre, filas, e in dos('Registro', reg, 30):
        ws = b.hoja(nombre, [40, 12, 26, 16, 22, 22, 26, 16, 34, 30], e, 'Fechas inventadas.' if e else None)
        a, z = F1 + 1, F1 + len(filas)
        b.tabla(ws, F1, ['Pieza', 'Versión', 'Con qué se hizo', 'Tipo', 'Firma regulatorio', 'Firma área médica', 'Número de identificación', 'Sale el', '¿Se puede publicar?', 'Nota'], [(*f[:8], None, f[8]) for f in filas] if e else filas, {
            9: lambda f: f'=IF(A{f}="","",IF(OR(E{f}="",F{f}=""),"NO: faltan firmas",IF(D{f}="","NO: di qué tipo es",IF(AND(D{f}="Publicidad",G{f}=""),"NO: falta el número",IF(H{f}="","Falta la fecha","SÍ, esta versión")))))'}, (2, 4, 8), 28, {8: FECHA})
        b.lista(ws, f'D{a}:D{z}', ['Publicidad', 'Educativa'])
        tono(b, ws, 'I', a, z, [('NO', ROJO), ('Falta', AMBAR), ('SÍ', TURQUESA)])
    b.guardar()


def campana():
    b = Libro('campana-en-diez-dias', 'Tablero de campaña en diez días', 'EDV-MIA-08', [
        ('Escribe la fecha de salida', 'La hoja cuenta diez días hábiles hacia atrás. No conoce los festivos: córrelos a mano.'),
        ('Pon nombre y reemplazo', 'En las tres paradas. Sin esos nombres, la hoja no te deja salir.'),
        ('Cuenta antes', 'Dos semanas antes, en los lugares con campaña y en los que no la tendrán.'),
        ('Cuenta después', 'Lo mismo, con la misma pregunta y durante el mismo tiempo.'),
        ('Lee la diferencia', 'Lo que subió con campaña, menos lo que subió sin ella. Con pocos lugares es una pista y no una prueba.'),
        ('Escribe tu política', 'Seis preguntas, una página. Llévala al área jurídica.'),
    ], 'Datos inventados. El plan, las paradas y la política son un ejemplo de este curso. Los tiempos de los trámites ante el Invima dependen de la autoridad: consulta los vigentes y no los metas en los diez días.')
    dias = [('Crear el proyecto: instrucciones, ficha y leyendas', 'Yuliana', '', ''), ('Reunir los comentarios, sin nombres', 'Yuliana', '', ''),
            ('Clasificar, comprobar y escribir el hallazgo', 'Yuliana', 'Claude clasifica; ella compara', 'Mireya aprueba el hallazgo'), ('Comprobar la evidencia y decir qué se puede afirmar', 'Dra. Ledesma', 'Claude llena la ficha; ella compara', 'Dra. Ledesma aprueba la evidencia'),
            ('Idea y cuatro piezas, primera vuelta', 'Yuliana y Jhon', 'Claude escribe borradores', ''), ('Segunda vuelta y prueba de tres segundos', 'Jhon', 'Claude ajusta a la medida', ''),
            ('Tres miradas', 'Saúl y Dra. Ledesma', 'Claude hace la primera pasada', ''), ('Dos firmas y comunicación al Invima', 'Saúl y Dra. Ledesma', '', 'Saúl aprueba para publicar'),
            ('Preparar la medición', 'Yuliana', 'Claude ayuda a armar la tabla', ''), ('Sale lo que esté listo', 'Yuliana', '', '')]
    for nombre, e in (('Plan (ejemplo)', True), ('Plan', False)):
        ws = b.hoja(nombre, [14, 18, 42, 30, 42, 36, 24], e)
        dato(ws, F1, 'Fecha de salida', date(2027, 1, 29) if e else None, FECHA)
        a, z = F1 + 5, F1 + 14
        b.dictamen(ws, F1 + 2, '¿Se puede salir?', f'=IF(B{F1}="","Escribe la fecha de salida.",IF(COUNTIF(G{a}:G{z},"FALTA*")>0,"TODAVÍA NO. Días sin responsable o parada sin nombre: "&COUNTIF(G{a}:G{z},"FALTA*")&".","SÍ, con lo que tenga firmas y número."))', 7, 'TODAVÍA', 'SÍ')
        filas = [(i, None, *(d if e else (d[0], '', '', 'Parada: ¿quién aprueba?' if d[3] else ''))) for i, d in enumerate(dias, 1)]
        b.tabla(ws, F1 + 4, ['Día', 'Fecha', 'Tarea', 'Responsable', 'Dónde ayuda la IA', 'Punto de parada', 'Estado'], filas, {
            2: lambda f: f'=IF($B${F1}="","",WORKDAY($B${F1},A{f}-10))',
            7: lambda f: f'=IF(OR(D{f}="",LEFT(F{f},7)="Parada:"),"FALTA nombre","Completo")'}, (1,), 28, {2: FECHA})
        tono(b, ws, 'G', a, z, [('FALTA', ROJO), ('Completo', TURQUESA)])
    con = [('Con cartel 1', 'Con', 1, 5), ('Con cartel 2', 'Con', 2, 4), ('Con cartel 3', 'Con', 1, 6), ('Con cartel 4', 'Con', 2, 4), ('Con cartel 5', 'Con', 1, 3), ('Con cartel 6', 'Con', 1, 5),
           ('Sin cartel 1', 'Sin', 2, 2), ('Sin cartel 2', 'Sin', 1, 3), ('Sin cartel 3', 'Sin', 2, 2), ('Sin cartel 4', 'Sin', 1, 2), ('Sin cartel 5', 'Sin', 2, 2), ('Sin cartel 6', 'Sin', 1, 2)]
    for nombre, filas, e in dos('Tablero', con, 30):
        ws = b.hoja(nombre, [34, 18, 24, 24, 16, 40], e, 'Doce droguerías. Los totales son los del caso; el reparto se inventó.' if e else None)
        a, z = F1 + 8, F1 + 7 + len(filas)
        S = lambda c, k: f'SUMIF(B{a}:B{z},"{k}",{c}{a}:{c}{z})'
        dato(ws, F1, 'Subió con campaña', f'={S("D", "Con")}-{S("C", "Con")}')
        dato(ws, F1 + 1, 'Subió sin campaña', f'={S("D", "Sin")}-{S("C", "Sin")}')
        dato(ws, F1 + 2, 'Lugares con y sin', f'=COUNTIF(B{a}:B{z},"Con")&" y "&COUNTIF(B{a}:B{z},"Sin")')
        dato(ws, F1 + 3, 'Diferencia', f'=B{F1}-B{F1 + 1}')
        b.dictamen(ws, F1 + 5, 'Lectura', f'=IF(COUNT(C{a}:D{z})=0,"Escribe los conteos de antes.",IF(OR(COUNTIF(B{a}:B{z},"Con")=0,COUNTIF(B{a}:B{z},"Sin")=0),"FALTA un grupo para comparar.",IF(COUNTIF(B{a}:B{z},"Con")<>COUNTIF(B{a}:B{z},"Sin"),"FALTA emparejar: compara la misma cantidad de lugares.",IF(COUNT(D{a}:D{z})=0,"Falta contar después.",IF(B{F1 + 3}>0,"SUBIÓ MÁS con campaña: "&B{F1 + 3}&" preguntas. Es una pista, no una prueba.","NO SUBIÓ más con campaña. También sirve: escribe por qué.")))))', 6, ('FALTA', 'NO SUBIÓ'), 'SUBIÓ')
        b.tabla(ws, F1 + 7, ['Lugar', '¿Con o sin campaña?', 'Preguntas por alergia, antes', 'Preguntas por alergia, después', 'Cambio', 'Algo distinto esos días'], filas, {
            5: lambda f: f'=IF(OR(C{f}="",D{f}=""),"",D{f}-C{f})'}, (2, 3, 4), 22)
        b.lista(ws, f'B{a}:B{z}', ['Con', 'Sin'])
    pol = [('¿Para qué la usamos?', 'Ordenar, resumir, escribir borradores y hacer la primera revisión.'), ('¿Con qué cuenta?', 'La de la empresa. No la personal.'), ('¿Qué no entra?', 'Datos personales, precios reservados y planes sin publicar.'),
           ('¿Quién revisa?', 'Asuntos regulatorios y área médica, con nombre y reemplazo. Nada se publica sin las dos firmas.'), ('¿Dónde queda?', 'En el registro de aprobación: pieza, versión, herramienta, firmas, número y fecha.'), ('¿A quién se avisa?', 'Error publicado: asuntos regulatorios. Posible efecto adverso: farmacovigilancia, el mismo día.')]
    for nombre, filas, e in (('Política (ejemplo)', pol, True), ('Política', [(q, '') for q, _ in pol], False)):
        ws = b.hoja(nombre, [36, 78, 62], e, 'Una página. Revísala con el área jurídica y vuelve a leerla cada seis meses.')
        a, z = F1 + 1, F1 + 6
        b.tabla(ws, F1, ['Pregunta', 'Nuestra regla', 'Estado'], filas, {3: lambda f: f'=IF(B{f}="","FALTA","Escrita")'}, (), 40)
        tono(b, ws, 'C', a, z, [('FALTA', ROJO), ('Escrita', TURQUESA)])
        dato(ws, F1 + 8, 'Vigente desde', '')
        dato(ws, F1 + 9, 'Próxima lectura', f'=IF(B{F1 + 8}="","",EDATE(B{F1 + 8},6))', FECHA)
        ws.cell(F1 + 8, 2).number_format = FECHA
    b.guardar()


if __name__ == '__main__':
    for f in (semaforo, proyecto, biblioteca, comentarios, evidencia, piezas, revision, campana):
        f()
