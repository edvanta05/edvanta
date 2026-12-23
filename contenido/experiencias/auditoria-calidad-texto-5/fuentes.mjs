/**
 * Fuentes compartidas por las seis clases de la Unidad 5 de Auditoría de Calidad.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase.
 *
 * Leído en el texto oficial, completo en lo que se cita:
 *   Decreto 335 de 2022 (completo); Decreto 677 de 1995, arts. 103 a 125;
 *   Decreto 780 de 2016, arts. 2.5.3.10.1 a 2.5.3.10.28;
 *   Resolución 1403 de 2007: articulado y las partes citadas del manual; Resolución 2955 de 2007;
 *   Resolución 444 de 2008: articulado y su instrumento de verificación;
 *   Resolución 1229 de 2013: arts. 5 a 11;
 *   Resolución 3100 de 2019: del manual, solo el numeral 11.3.2, servicio farmacéutico;
 *   Resolución 1160 de 2016: Anexo 1, numerales 5, 8, 14.28 a 14.31, 16.4, 16.20 y 17.21; Anexo 3, capítulos 5, 6, 8, 15, 16 y 17;
 *   OMS TRS 996 Anexo 4 (informe de inspección), OMS TRS 1033 Anexo 4 (integridad de datos, las
 *     secciones citadas) y OMS TRS 1025 Anexo 4 (cromatografía, secciones 5, 6 y 13).
 *
 * Vigencias que hay que tener presentes:
 *   - La Resolución 444 remite al Decreto 549 de 2001. El trámite está hoy en el Decreto 335 de 2022,
 *     que derogó el 549 desde el 30 de junio de 2022. La propia 444 admite la norma que lo sustituya.
 *   - La Resolución 3100 ha sido modificada después de 2019. No se abrieron esas modificaciones:
 *     la clase lo advierte y no da valores que puedan haber cambiado.
 *   - La Resolución 886 de 2019 está derogada por la 2190 de 2020 y NO se cita.
 *
 * NO se abrieron: Resolución 1478 de 2006 (control especial), Ley 1437 de 2011, la guía OMS del
 * expediente maestro de sitio (TRS 961 Anexo 14) ni ninguna norma ISO. invima.gov.co no abrió.
 *
 * Artículos: Al Azawei 2025 y Seet 2023 se leyeron en texto completo. De los demás se leyó el
 * resumen de PubMed y, cuando hay figura, la figura y su leyenda.
 */
import { readFileSync } from 'node:fs';

const CITADO = '[citado 22 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const OMSPUB = 'https://www.who.int/publications/m/item';

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);
export const D677 = norma('Presidencia de la República de Colombia. Decreto 677 de 1995, por el cual se reglamenta el régimen de registros y licencias, el control de calidad y la vigilancia sanitaria de medicamentos [Internet]. Bogotá: Minsalud; 1995', `${MS}/Normatividad_Nuevo/DECRETO%200677%20DE%201995.pdf`);
export const D780 = norma('Presidencia de la República de Colombia. Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social [Internet]. Bogotá: Minsalud; 2016', `${DIJ}/decreto-780-unico-modificado-2016.pdf`);
export const R1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const R2955 = norma('Ministerio de la Protección Social. Resolución 2955 de 2007, por la cual se modifican algunos numerales del manual adoptado por la Resolución 1403 de 2007 [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_2955_de_2007.pdf`);
export const R444 = norma('Ministerio de la Protección Social. Resolución 444 de 2008, por la cual se adopta el Instrumento de Verificación de Cumplimiento de Buenas Prácticas de Elaboración de preparaciones magistrales [Internet]. Bogotá: Minprotección; 2008', `${DIJ}/resolucion-444-de-2008.pdf`);
export const R1229 = norma('Ministerio de Salud y Protección Social. Resolución 1229 de 2013, por la cual se establece el modelo de inspección, vigilancia y control sanitario para los productos de uso y consumo humano [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-1229-de-2013.pdf`);
export const R3100 = norma('Ministerio de Salud y Protección Social. Resolución 3100 de 2019, por la cual se definen los procedimientos y condiciones de inscripción de los prestadores y de habilitación de los servicios de salud [Internet]. Bogotá: Minsalud; 2019', `${DIJ}/resolucion-3100-de-2019.pdf`);

// Guías de la Organización Mundial de la Salud
export const OMSINFORME = norma('Organización Mundial de la Salud. Guidance on good manufacturing practices: inspection report. Serie de Informes Técnicos 996, Anexo 4 [Internet]. Ginebra: OMS; 2016', `${OMSPUB}/trs996-annex4-appendix1`);
export const OMSDATOS = norma('Organización Mundial de la Salud. Guideline on data integrity. Serie de Informes Técnicos 1033, Anexo 4 [Internet]. Ginebra: OMS; 2021', `${OMSPUB}/annex-4-trs-1033`);
export const OMSCROMA = norma('Organización Mundial de la Salud. Good chromatography practices. Serie de Informes Técnicos 1025, Anexo 4 [Internet]. Ginebra: OMS; 2020', `${OMSPUB}/trs1025-annex4`);

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const TRAP = doi('Trap B, Kikule K, Vialle-Valentin C, Musoke R, Lajul GO, Hoppenworth K, et al. First regulatory inspections measuring adherence to Good Pharmacy Practices in the public sector in Uganda: a cross-sectional comparison of performance between supervised and unsupervised facilities. J Pharm Policy Pract. 2016;9:18.', '10.1186/s40545-016-0068-4');
export const YONG = doi('Yong YL, Plançon A, Lau YH, Hostetler DM, Fernández FM, Green MD, et al. Collaborative health and enforcement operations on the quality of antimalarials and antibiotics in southeast Asia. Am J Trop Med Hyg. 2015;92(6 Suppl):105-12.', '10.4269/ajtmh.14-0574');
export const PARRAMON = doi('Parramon-Teixido CJ, Rodríguez-Pombo L, Basit AW, Worsley A, Cañete-Ramírez C, Alvarez-Lorenzo C, et al. A framework for conducting clinical trials involving 3D printing of medicines at the point-of-care. Drug Deliv Transl Res. 2025;15(9):3078-97.', '10.1007/s13346-025-01868-y');
export const MACHADO = doi('Machado Alba JE, Moreno Gutiérrez PA, Moncada Escobar JC. Hospital medication errors in a pharmacovigilance system in Colombia. Farm Hosp. 2015;39(6):338-43.', '10.7399/fh.2015.39.6.8899');
export const COUSEIN = doi('Cousein E, Mareville J, Lerooy A, Caillau A, Labreuche J, Dambre D, et al. Effect of automated drug distribution systems on medication error rates in a short-stay geriatric unit. J Eval Clin Pract. 2014;20(5):678-84.', '10.1111/jep.12202');
export const FRAZIER = doi('Frazier M, Webster K, Dewan M, Hutson T, Collins K, Fettig T, et al. Improving usability of the pediatric code cart by combining Lean and Human Factors principles. Pediatr Qual Saf. 2023;8(4):e676.', '10.1097/pq9.0000000000000676');
export const TANEJA = doi('Taneja R, Nahata MC, Scarim J, Pande PG, Scarim A, Hoddinott G, et al. Extemporaneously compounded liquid formulations of clofazimine. Int J Tuberc Lung Dis. 2023;27(2):106-12.', '10.5588/ijtld.22.0331');
export const OBLOM = doi('Öblom H, Sjöholm E, Rautamo M, Sandler N. Towards printed pediatric medicines in hospital pharmacies: comparison of 2D and 3D-printed orodispersible warfarin films with conventional oral powders in unit dose sachets. Pharmaceutics. 2019;11(7):334.', '10.3390/pharmaceutics11070334');
export const AZIZ = doi('Aziz MM, Alboghdadly A, Rasool MF, Shaalan MS, Goresh HK, Najjar MF, et al. A discursive presentation of community pharmacies: premises, storage, staff, documentation and legal compliance. Heliyon. 2023;9(12):e23112.', '10.1016/j.heliyon.2023.e23112');
export const CASTRO = doi('Castro Espinosa J, Jiménez Urrego ÁM, Botero Carvajal A. Factors related to technical management and adverse drug event reporting in independent retail pharmacies in Cali, Colombia. Heliyon. 2022;8(3):e09016.', '10.1016/j.heliyon.2022.e09016');
export const CEBALLOS = doi('Ceballos M, Llano Y, Salazar-Ospina A, Madrigal-Cadavid J, Pino-Marín D, Amariles P. Skills and practices of pharmacy staff for dispensing of drugs with fiscalized substances in drugstores and pharmacies. Rev Saude Publica. 2021;55:44.', '10.11606/s1518-8787.2021055003103');
export const KAALE = doi('Kaale E, Manyanga V, Chambuso M, Liana J, Rutta E, Embrey M, et al. The quality of selected essential medicines sold in accredited drug dispensing outlets and pharmacies in Tanzania. PLoS One. 2016;11(11):e0165785.', '10.1371/journal.pone.0165785');
export const YOSHIDA = doi('Yoshida N, Yuasa M, Sovannarith T, Dararth E, Keila T, Kiet HB, et al. A cross-sectional investigation for verification of globalization of falsified medicines in Cambodia, indicated by tablets of sildenafil citrate. Pharmacy (Basel). 2019;7(3):111.', '10.3390/pharmacy7030111');
export const ALAZAWEI = doi('Al Azawei A, Loughrey K, Surim K, Connolly ME, Naughton BD. The management of good manufacturing practice (GMP) inspections: a scoping review of the evidence. Front Med (Lausanne). 2025;12:1687864.', '10.3389/fmed.2025.1687864');
export const GEYER = doi('Geyer ARC, Sousa VD, Silveira D. Quality of medicines: deficiencies found by Brazilian Health Regulatory Agency (ANVISA) on good manufacturing practices international inspections. PLoS One. 2018;13(8):e0202084.', '10.1371/journal.pone.0202084');
export const ALIADIB = doi('Ali Adib S, Younes HM. From classroom to cleanroom: evaluating industrial field visits as a pedagogical tool in parenteral pharmaceutical manufacturing and quality control education. Pharmacy (Basel). 2026;14(2):62.', '10.3390/pharmacy14020062');
export const SEET = doi('Seet WT, Mat Afandi MA, Ishak MF, Hassan MNF, Ahmat N, Ng MH, et al. Quality management overview for the production of a tissue-engineered human skin substitute in Malaysia. Stem Cell Res Ther. 2023;14(1):298.', '10.1186/s13287-023-03536-9');
export const NGUYEN = doi('Nguyen TT, McKinney B, Pierson A, Luong KN, Hoang QT, Meharwal S, et al. SLIPTA e-Tool improves laboratory audit process in Vietnam and Cambodia. Afr J Lab Med. 2014;3(2):219.', '10.4102/ajlm.v3i2.219');
export const CHIKOWE = doi('Chikowe I, Osei-Safo D, Harrison JJ, Konadu DY, Addae-Mensah I. Post-marketing surveillance of anti-malarial medicines used in Malawi. Malar J. 2015;14:127.', '10.1186/s12936-015-0637-z');
export const KAUFMANN = doi('Kaufmann B, Boulle P, Berthou F, Fournier M, Beran D, Ciglenecki I, et al. Heat-stability study of various insulin types in tropical temperature conditions: new insights towards improving diabetes care. PLoS One. 2021;16(2):e0245372.', '10.1371/journal.pone.0245372');
export const PARK = doi('Park Y, Kwon K. Trends in FDA data integrity enforcement before and after the COVID-19 pandemic: an analysis of 1766 warning letters (2016-2023). Ther Innov Regul Sci. 2026;60(1):190-8.', '10.1007/s43441-025-00870-3');

// Imagen de revista con el crédito que dejó scripts/imagenes-revista.py en imagenes.json
const IMAGENES = JSON.parse(readFileSync(new URL('./imagenes.json', import.meta.url), 'utf8'));
export const revista = (nombre, despuesDe, alt, pie, cambios = '') => {
  const src = `/img/clases/${nombre}.webp`;
  const { ancho, alto, credito } = IMAGENES[src];
  return { tipo: 'revista', despuesDe, src, ancho, alto, alt, pie, credito: { ...credito, cambios } };
};
