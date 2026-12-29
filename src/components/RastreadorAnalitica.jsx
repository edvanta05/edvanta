/**
 * Mide cada página vista del sitio y del aula con el rastreador propio
 * (src/lib/analitica.js, docs/ANALITICA.md). No pinta nada.
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { iniciarAnalitica, registrarPagina } from '../lib/analitica';

export default function RastreadorAnalitica() {
  const { pathname } = useLocation();
  useEffect(() => { iniciarAnalitica(); }, []);
  useEffect(() => { registrarPagina(pathname); }, [pathname]);
  return null;
}
