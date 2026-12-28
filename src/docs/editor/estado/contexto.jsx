/**
 * Contexto del editor de una clase: lo que las vistas de los nodos, la
 * cinta y los paneles necesitan sin pasarlo de mano en mano.
 *
 * Las vistas de los nodos (ReactNodeViewRenderer) se dibujan en portales
 * dentro de <EditorContent>, así que leen este contexto como cualquier
 * otro componente.
 */
import { createContext, useContext } from 'react';

export const ContextoDelEditor = createContext(null);

export function useEditorDeClase() {
  const ctx = useContext(ContextoDelEditor);
  if (!ctx) throw new Error('useEditorDeClase debe usarse dentro del editor de clases.');
  return ctx;
}

/** Igual, pero sin fallar fuera del editor (vistas en pruebas). */
export const useEditorDeClaseOpcional = () => useContext(ContextoDelEditor);
