/** Vistas de React de los nodos del editor (solo en el editor montado). */
import { ReactNodeViewRenderer } from '@tiptap/react';
import { TIPO_POR_NODO } from '../esquema/nodos';
import VistaConservado from './VistaConservado';
import VistaDeBloque from './VistaDeBloque';
import VistaRecuadro from './VistaRecuadro';

const conVista = (Componente, opciones = {}) => function addNodeView() {
  return ReactNodeViewRenderer(Componente, opciones);
};

export const VISTAS = {
  ...Object.fromEntries(Object.keys(TIPO_POR_NODO).map((nombre) => [nombre, conVista(VistaDeBloque)])),
  recuadro: conVista(VistaRecuadro, { contentDOMElementTag: 'div' }),
  bloqueConservado: conVista(VistaConservado),
};
