/**
 * Extensiones del editor montado (además de las del esquema, que también
 * usa la conversión sin editor).
 */
import { CharacterCount, Focus, Placeholder } from '@tiptap/extensions';
import Typography from '@tiptap/extension-typography';
import { extensionesDeEsquema } from '../esquema';
import { AtajosDeWord } from './atajos';
import { MarcasDelEditor } from './marcas';
import { MenuBarra } from './menuBarra';
import { PegadoDeClase } from './pegado';

export function extensionesDelEditor({ vistas, acciones, almacenBarra, contexto, alTocarComentario }) {
  return [
    ...extensionesDeEsquema({ vistas, redimensionar: true }),
    Placeholder.configure({
      includeChildren: true,
      showOnlyCurrent: true,
      placeholder: ({ node, pos, editor }) => {
        if (node.type.name === 'heading') return 'Título';
        if (node.type.name === 'detailsSummary') return 'Título del desplegable';
        if (editor.state.doc.childCount === 1 && pos === 0) return 'Empieza a escribir la clase, pega tu texto o pulsa «/» para insertar una imagen, un video, una tabla…';
        return 'Escribe o pulsa «/» para insertar';
      },
    }),
    CharacterCount,
    Focus.configure({ className: 'ed-foco', mode: 'shallowest' }),
    Typography.configure({
      oneHalf: false,
      oneQuarter: false,
      threeQuarters: false,
      multiplication: false,
      superscriptTwo: false,
      superscriptThree: false,
      leftArrow: false,
      rightArrow: false,
    }),
    AtajosDeWord.configure({ acciones }),
    MenuBarra.configure({ almacen: almacenBarra, contexto }),
    PegadoDeClase.configure({ contexto }),
    MarcasDelEditor.configure({ alTocarComentario }),
  ];
}
