/**
 * Curso de Marketing Farmacéutico con Inteligencia Artificial, las 8 clases con la
 * plantilla (docs/PLANTILLA-CLASE.md). Un solo caso de principio a fin: la campaña de un
 * antialérgico de venta libre de Laboratorios Caracolí (ficticio).
 *
 * Las respuestas de Claude son reales y están en ./claude, con su encargo al lado.
 *
 * Clases según la migración 338 (curso en borrador).
 * Generar la migración con: node scripts/generar-migracion-experiencias.mjs marketing-ia
 */
import introduccion from './introduccion.mjs';
import claudePasoAPaso from './claude-paso-a-paso.mjs';
import promptQueSirve from './prompt-que-sirve.mjs';
import escucharAlCliente from './escuchar-al-cliente.mjs';
import delArticuloAlMensaje from './del-articulo-al-mensaje.mjs';
import unaIdeaCuatroPiezas from './una-idea-cuatro-piezas.mjs';
import revisarAntesDePublicar from './revisar-antes-de-publicar.mjs';
import proyectoFinal from './proyecto-final.mjs';
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Marketing Farmacéutico con Inteligencia Artificial';
export const MIGRACION = '339_experiencias_marketing_ia.sql';

export const CLASES = [
  introduccion, claudePasoAPaso, promptQueSirve, escucharAlCliente,
  delArticuloAlMensaje, unaIdeaCuatroPiezas, revisarAntesDePublicar, proyectoFinal,
].map(conProcedimiento).map((c, i) => ({ ...c, presentaciones: LAMINAS[i] }));
