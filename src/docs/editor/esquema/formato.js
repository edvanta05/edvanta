/**
 * Formato de letra del editor: color, resaltado de fondo, tamaño y fuente,
 * siempre dentro de la lista del punto 3.2 del contrato. Al leer HTML
 * (pegado, importado o guardado) se descarta todo valor fuera de la lista;
 * al escribirlo, sale normalizado. Así el editor nunca produce algo que el
 * Aula vaya a borrar.
 */
import { Extension } from '@tiptap/core';
import {
  colorPermitido, fuenteCss, fuentePermitida, tamanoPermitido,
} from '../../../aula/ui/formatoPermitido';

const leer = (validar, prop) => (el) => validar(el.style?.getPropertyValue(prop) || '') || null;

export const FormatoDeTexto = Extension.create({
  name: 'formatoDeTexto',

  addGlobalAttributes() {
    return [{
      types: ['textStyle'],
      attributes: {
        color: {
          default: null,
          parseHTML: leer(colorPermitido, 'color'),
          renderHTML: (a) => (a.color ? { style: `color: ${a.color}` } : {}),
        },
        backgroundColor: {
          default: null,
          parseHTML: leer(colorPermitido, 'background-color'),
          renderHTML: (a) => (a.backgroundColor ? { style: `background-color: ${a.backgroundColor}` } : {}),
        },
        fontSize: {
          default: null,
          parseHTML: leer(tamanoPermitido, 'font-size'),
          renderHTML: (a) => (a.fontSize ? { style: `font-size: ${a.fontSize}` } : {}),
        },
        fontFamily: {
          default: null,
          parseHTML: (el) => fuentePermitida(el.style?.getPropertyValue('font-family') || ''),
          renderHTML: (a) => (a.fontFamily ? { style: `font-family: ${fuenteCss(a.fontFamily)}` } : {}),
        },
      },
    }];
  },

  addCommands() {
    const poner = (attr, validar) => (valor) => ({ chain }) => {
      const v = validar(valor);
      if (!v) return false;
      return chain().setMark('textStyle', { [attr]: v }).run();
    };
    const quitar = (attr) => () => ({ chain }) => chain().setMark('textStyle', { [attr]: null }).removeEmptyTextStyle().run();
    return {
      ponerColor: poner('color', colorPermitido),
      quitarColor: quitar('color'),
      ponerFondo: poner('backgroundColor', colorPermitido),
      quitarFondo: quitar('backgroundColor'),
      ponerTamano: poner('fontSize', (v) => tamanoPermitido(typeof v === 'number' ? `${v}px` : v)),
      quitarTamano: quitar('fontSize'),
      ponerFuente: poner('fontFamily', fuentePermitida),
      quitarFuente: quitar('fontFamily'),
    };
  },
});
