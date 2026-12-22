/**
 * Curso de Farmacología Gastrointestinal, Unidad 1: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import introduccion from './introduccion-curso.mjs';
import secrecion from './secrecion-acida.mjs';
import ibp from './ibp-mecanismo.mjs';
import seguridad from './ibp-seguridad.mjs';
import ranitidina from './antih2-ranitidina.mjs';
import pcab from './vonoprazan-pcab.mjs';
import antiacidos from './antiacidos-alginatos.mjs';
import deprescripcion from './deprescripcion-ibp.mjs';
import caso from './caso-clinico-ibp.mjs';

export const CURSO = 'Curso de Farmacología Gastrointestinal';
export const MIGRACION = '213_clases_texto_farmacologia_gastrointestinal_1.sql';

export const CLASES = [
  introduccion,
  secrecion,
  ibp,
  seguridad,
  ranitidina,
  pcab,
  antiacidos,
  deprescripcion,
  caso,
];
