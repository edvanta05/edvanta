/**
 * Referencias de la unidad 1 del Curso de Publicidad y Promoción Ética de
 * Medicamentos. Los artículos se copiaron de PubMed el 23-dic-2026. Los
 * criterios de la OMS se leyeron completos en el repositorio IRIS de la OMS;
 * las normas, en la compilación jurídica del INVIMA, ese mismo día. Las
 * normas que ya cita el Curso de Fundamentos se reutilizan con la misma cita.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
export { LEY9, DEC334, DEC2200, RES886, RES1896, RES2881, AGUDELO } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Normas y criterios internacionales. */
export const LEY9_SANCIONES = { cita: 'Congreso de la República de Colombia. Ley 9 de 1979, por la cual se dictan medidas sanitarias. Artículo 577, modificado por el artículo 98 del Decreto Ley 2106 de 2019. Diario Oficial 35308; 16 de julio de 1979.', url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/ley_0009_1979.htm' };
export const OMS1988 = { cita: 'Organización Mundial de la Salud. Ethical criteria for medicinal drug promotion. Resolución WHA41.17 de la 41.ª Asamblea Mundial de la Salud, 13 de mayo de 1988. Ginebra: OMS; 1988.', url: 'https://iris.who.int/handle/10665/38125' };

/* Por qué se regula. */
export const VARGESSON = r('Vargesson N. Thalidomide-induced teratogenesis: history and mechanisms. Birth Defects Res C Embryo Today. 2015;105(2):140-56.', '10.1002/bdrc.21096');
export const OHAGAN = r('O\'Hagan LA, Runefelt L. "Nerves Need Nourishment": Advertising Phospho-Energon Pills in Early Twentieth-Century Sweden. J Hist Med Allied Sci. 2026;81(3):255-281.', '10.1093/jhmas/jrae033');
export const OTHMAN = r('Othman N, Vitry A, Roughead EE. Quality of pharmaceutical advertisements in medical journals: a systematic review. PLoS One. 2009;4(7):e6350.', '10.1371/journal.pone.0006350');

/* Códigos de la industria y su vigilancia. */
export const FRANCER = r('Francer J, Izquierdo JZ, Music T, Narsai K, Nikidis C, Simmonds H, et al. Ethical pharmaceutical promotion and communications worldwide: codes and regulations. Philos Ethics Humanit Med. 2014;9:7.', '10.1186/1747-5341-9-7');
export const ZETTERQVIST = r('Zetterqvist AV, Merlo J, Mulinari S. Complaints, complainants, and rulings regarding drug promotion in the United Kingdom and Sweden 2004-2012: a quantitative and qualitative study of pharmaceutical industry self-regulation. PLoS Med. 2015;12(2):e1001785.', '10.1371/journal.pmed.1001785');
export const ALVES = r('Leonardo Alves T, Poplavska E, Mezinska S, Salmane-Kulikovska I, Andersone L, Mantel-Teeuwisse AK, et al. Disease awareness campaigns in printed and online media in Latvia: cross-sectional study on consistency with WHO ethical criteria for medicinal drug promotion and European standards. BMC Public Health. 2018;18(1):1322.', '10.1186/s12889-018-6202-2');

/* Publicidad al público. */
export const PHILIPP = r('Philipp M, Seifert R. Legal and scientific deficiencies of drug advertisements on German television. Naunyn Schmiedebergs Arch Pharmacol. 2025;398(5):5287-5301.', '10.1007/s00210-024-03604-8');
