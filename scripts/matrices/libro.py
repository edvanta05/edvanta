"""Libros de Excel de las clases: mismo encabezado, colores y hojas en todos.

Cada libro lleva el caso de la clase diligenciado (Ejemplo), la misma hoja en
blanco con sus fórmulas y listas (Formato) y cómo llenarla (Instrucciones).
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.drawing.image import Image
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation

RAIZ = Path(__file__).resolve().parents[2]
SALIDA = RAIZ / 'public/descargas/calidad'
AZUL, TURQUESA, ROJO, AMBAR, GRIS = '1138A8', '0B7F87', 'C6203C', 'A84A05', '14214A'
SUAVE = {AZUL: 'E6EBFB', TURQUESA: 'DCF1F1', ROJO: 'FBE3E7', AMBAR: 'FDEEDD'}
RAYA = Side(style='thin', color='B9C3E6')
CAJA = Border(left=RAYA, right=RAYA, top=RAYA, bottom=RAYA)
relleno = lambda c: PatternFill('solid', start_color=c, end_color=c)
letra = lambda n=10, b=False, c=GRIS: Font(name='Arial', size=n, bold=b, color=c)
centro = Alignment(horizontal='center', vertical='center', wrap_text=True)
izq = Alignment(horizontal='left', vertical='center', wrap_text=True, indent=1)


class Libro:
    def __init__(self, archivo, titulo, codigo, pasos, fuente):
        self.wb = Workbook()
        self.wb.remove(self.wb.active)
        self.archivo, self.titulo, self.codigo, self.pasos, self.fuente = archivo, titulo, codigo, pasos, fuente

    def hoja(self, nombre, columnas, ejemplo, subtitulo=None):
        """`columnas`: anchos. Devuelve la hoja con encabezado; el contenido empieza en la fila 8."""
        ws = self.wb.create_sheet(nombre)
        n = len(columnas)
        for i, w in enumerate(columnas, 1):
            ws.column_dimensions[L(i)].width = max(w, 14) if i == 1 and nombre != 'Instrucciones' else w
        ws.sheet_view.showGridLines = False
        img = Image(RAIZ / 'public/img/logo-edvanta.png')
        img.height, img.width = 52, int(52 * img.width / img.height)
        ws.add_image(img, 'A1')
        for f, h in ((1, 30), (2, 22), (3, 8), (4, 20), (5, 20), (6, 20), (7, 8)):
            ws.row_dimensions[f].height = h
        ws.merge_cells(start_row=1, start_column=3, end_row=1, end_column=n)
        ws['C1'] = self.titulo
        ws['C1'].font, ws['C1'].alignment = letra(16, True, AZUL), izq
        ws.merge_cells(start_row=2, start_column=3, end_row=2, end_column=n)
        ws['C2'] = subtitulo or ('Ejemplo diligenciado con el caso de la clase. Los datos son inventados.' if ejemplo else 'Formato en blanco. Llena solo las celdas blancas: las de color se calculan solas.')
        ws['C2'].font, ws['C2'].alignment = letra(10, False, '3C4468'), izq
        if nombre == 'Instrucciones':
            self.impresion(ws, nombre)
            return ws
        datos = [('Código', self.codigo if ejemplo else ''), ('Versión', '01' if ejemplo else ''), ('Vigente desde', '')]
        firmas = [('Elaboró', ''), ('Revisó', ''), ('Aprobó', '')]
        corte = max(3, n // 2 + 1)
        for f, (a, b) in enumerate(zip(datos, firmas), 4):
            for col, (k, v) in ((1, a), (corte, b)):
                c = ws.cell(f, col, k)
                c.font, c.fill, c.border, c.alignment = letra(9, True), relleno('F6F8FF'), CAJA, izq
                fin = (corte - 1) if col == 1 else n
                for x in range(col + 1, fin + 1):
                    ws.cell(f, x).border = CAJA
                if fin > col + 1:
                    ws.merge_cells(start_row=f, start_column=col + 1, end_row=f, end_column=fin)
                if fin > col:
                    ws.cell(f, col + 1, v).font, ws.cell(f, col + 1).alignment = letra(9), izq
                else:  # sin columna libre: la firma va en la misma celda
                    c.value, c.fill = f'{k}:', PatternFill()
        self.impresion(ws, nombre)
        return ws

    def impresion(self, ws, nombre):
        ws.page_setup.orientation, ws.page_setup.paperSize, ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 'landscape', 1, 1, 0 if nombre.startswith('Registro') else 1
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.page_margins.left = ws.page_margins.right = 0.4
        ws.page_margins.top, ws.page_margins.bottom = 0.45, 0.7
        ws.oddFooter.left.text = 'Edvanta · Documento de práctica: adáptalo a tu sistema documental'
        ws.oddFooter.right.text = 'Página &P de &N'

    def rotulo(self, ws, fila, texto, hasta, color=GRIS):
        ws.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=hasta)
        c = ws.cell(fila, 1, texto)
        c.font, c.alignment = letra(12, True, color), izq
        ws.row_dimensions[fila].height = 24

    def tabla(self, ws, fila, titulos, filas, formulas=None, centradas=(), alto=30, formatos=None, desde=1):
        """`formulas`: {columna: función(fila) -> fórmula}. Devuelve (primera, última) fila de datos."""
        formulas, formatos = formulas or {}, formatos or {}
        for i, t in enumerate(titulos, desde):
            c = ws.cell(fila, i, t)
            c.font, c.fill, c.alignment, c.border = letra(10, True, 'FFFFFF'), relleno(AZUL), centro, CAJA
        ws.row_dimensions[fila].height = 32
        for f, valores in enumerate(filas, fila + 1):
            ws.row_dimensions[f].height = alto
            for i in range(desde, desde + len(titulos)):
                c = ws.cell(f, i)
                if i in formulas:
                    c.value, c.fill = formulas[i](f), relleno('F0F3FD')
                elif i - desde < len(valores):
                    c.value = valores[i - desde]
                c.font, c.border = letra(10, i in formulas), CAJA
                c.alignment = centro if i in centradas or i in formulas else izq
                if i in formatos:
                    c.number_format = formatos[i]
        return fila + 1, fila + len(filas)

    def lista(self, ws, rango, opciones):
        v = DataValidation(type='list', formula1=f'"{",".join(opciones)}"', allow_blank=True)
        v.error, v.errorTitle = 'Elige una opción de la lista.', 'Dato no válido'
        ws.add_data_validation(v)
        v.add(rango)

    def color(self, ws, rango, formula, tono):
        ws.conditional_formatting.add(rango, FormulaRule(formula=[formula], fill=relleno(SUAVE[tono]), font=Font(bold=True, color=tono)))

    def dictamen(self, ws, fila, texto, formula, hasta, malo, bueno):
        """La respuesta de la hoja: una barra grande que cambia de color."""
        ws.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=2)
        ws.merge_cells(start_row=fila, start_column=3, end_row=fila, end_column=hasta)
        for i in range(1, hasta + 1):
            ws.cell(fila, i).border = CAJA
        a, b = ws.cell(fila, 1, texto), ws.cell(fila, 3, formula)
        a.font, a.fill, a.alignment = letra(12, True, 'FFFFFF'), relleno(GRIS), izq
        b.font, b.alignment = letra(12, True), izq
        ws.row_dimensions[fila].height = 34
        zona = f'C{fila}:{L(hasta)}{fila}'
        for clave, tono in ((malo, ROJO), (bueno, TURQUESA)):
            for k in clave if isinstance(clave, tuple) else (clave,):
                self.color(ws, zona, f'LEFT($C${fila},{len(k)})="{k}"', tono)

    def guardar(self):
        ws = self.hoja('Instrucciones', [5, 40, 78], False, 'Cómo se llena, paso a paso.')
        f = 4
        for i, (t, d) in enumerate(self.pasos, 1):
            for col, v in enumerate((i, t, d), 1):
                c = ws.cell(f, col, v)
                c.font, c.border, c.alignment = letra(10, col < 3, AZUL if col == 1 else GRIS), CAJA, centro if col == 1 else izq
            ws.row_dimensions[f].height = 18 + 14 * (len(d) // 78)
            f += 1
        ws.merge_cells(start_row=f + 1, start_column=1, end_row=f + 1, end_column=3)
        ws.cell(f + 1, 1, self.fuente).font = letra(9, False, '3C4468')
        ws.cell(f + 1, 1).alignment = izq
        ws.row_dimensions[f + 1].height = 48
        for h in self.wb:
            h.freeze_panes = None
        self.wb.properties.creator, self.wb.properties.title = 'Edvanta', self.titulo
        SALIDA.mkdir(parents=True, exist_ok=True)
        self.wb.save(SALIDA / f'{self.archivo}.xlsx')
        print(self.archivo)
