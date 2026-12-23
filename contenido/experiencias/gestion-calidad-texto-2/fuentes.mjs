/**
 * Fuentes compartidas por las siete clases de la Unidad 2 (marco normativo colombiano).
 * Abiertas el 22-dic-2026 en su texto oficial. Los DOI se copiaron de PubMed.
 *
 * Cada norma es una función: se le pasa el artículo o numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Vigencias comprobadas en los propios textos: el Decreto 334 de 2022 derogó los artículos
 * 18, 79 y 101 del 677; el 843 de 2016 había derogado el 72 literal l, el 73, el 93 y el 94;
 * el Decreto 2200 de 2005 quedó compilado en el 780 de 2016; la Resolución 2955 de 2007
 * modificó la 1403; la 2190 de 2020 modificó los artículos 5, 6 y 10 de la 1160 y
 * derogó la 886 de 2019. La 2334 de 2023 (artículo 1) declaró la permanencia de la 1160 con
 * sus modificaciones.
 */
const MS = 'https://www.minsalud.gov.co';
const NN = `${MS}/Normatividad_Nuevo`;
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const CIT = '[Internet]. Bogotá:';
const norma = (texto, url) => (numeral) => ({ cita: `${texto} ${numeral}.`, url });
const pres = (titulo, ano, url) => norma(`Presidencia de la República de Colombia. ${titulo} ${CIT} Minsalud; ${ano} [citado 22 dic 2026].`, url);

// Leyes
export const ley9 = norma(`Congreso de la República de Colombia. Ley 9 de 1979, por la cual se dictan medidas sanitarias ${CIT} Minsalud; 1979 [citado 22 dic 2026].`, `${NN}/LEY%200009%20DE%201979.pdf`);
export const ley100 = norma(`Congreso de la República de Colombia. Ley 100 de 1993, por la cual se crea el sistema de seguridad social integral ${CIT} Minsalud; 1993 [citado 22 dic 2026].`, `${MS}/sites/rid/Lists/bibliotecadigital/RIDE/DE/DIJ/ley-100-de-1993.pdf`);

// Medicamento, registro y fabricante
export const dec677 = pres('Decreto 677 de 1995, por el cual se reglamenta parcialmente el régimen de registros y licencias, el control de calidad y el régimen de vigilancia sanitaria de medicamentos y otros productos', 1995, `${NN}/DECRETO%200677%20DE%201995.pdf`);
export const dec334 = pres('Decreto 334 de 2022, por el cual se establecen disposiciones para la renovación, modificación y suspensión de registros sanitarios de medicamentos y se dictan otras relacionadas', 2022, `${NN}/Decreto%20No.%20334%20de%202022.pdf`);
export const dec335 = pres('Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de las buenas prácticas de elaboración, laboratorio y manufactura ante el Invima', 2022, `${NN}/Decreto%20No.%20335%20de%202022.pdf`);
export const dec322 = pres('Decreto 322 de 2023, por el cual se modifican los artículos 6, 19, 23, 25, 28 y 29 del Decreto 334 de 2022', 2023, `${DIJ}/decreto-322-de-2023.pdf`);
export const dec1474 = pres('Decreto 1474 de 2023, por el cual se modifican los artículos 5 del Decreto 2086 de 2010 y 8 y 18 del Decreto 334 de 2022', 2023, `${DIJ}/decreto-1474-de-2023.pdf`);
export const dec843 = pres('Decreto 843 de 2016, por el cual se simplifica el procedimiento para la renovación y modificación de los registros sanitarios de los medicamentos de síntesis química y gases medicinales', 2016, `${NN}/Decreto%200843%20de%202016.pdf`);
export const res1160 = norma(`Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los Manuales de Buenas Prácticas de Manufactura y las Guías de Inspección de laboratorios de medicamentos ${CIT} Minsalud; 2016 [citado 22 dic 2026].`, `${NN}/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const res2190 = norma(`Ministerio de Salud y Protección Social. Resolución 2190 de 2020, por la cual se modifican los artículos 5, 6 y 10 de la Resolución 1160 de 2016 ${CIT} Minsalud; 2020 [citado 23 dic 2026].`, `${DIJ}/resolucion-2190-de-2020.pdf`);

// Servicio farmacéutico
export const dec780 = pres('Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social', 2016, `${DIJ}/decreto-780-unico-modificado-2016.pdf`);
export const dec2200 = pres('Decreto 2200 de 2005, por el cual se reglamenta el servicio farmacéutico', 2005, `${DIJ}/decreto-2200-de-2005.pdf`);
export const concepto = norma(`Ministerio de Salud y Protección Social. Concepto jurídico 201611602113111 de 2016, sobre la vigencia de la Resolución 1403 de 2007 ${CIT} Minsalud; 2016 [citado 22 dic 2026].`, `${NN}/Concepto%20Jur%C3%ADdico%20201611602113111%20de%202016.pdf`);
export const res1403 = norma(`Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico y se adopta el Manual de Condiciones Esenciales y Procedimientos ${CIT} Minprotección; 2007 [citado 22 dic 2026].`, `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const res2955 = norma(`Ministerio de la Protección Social. Resolución 2955 de 2007, por la cual se modifican algunos numerales del Manual de Condiciones Esenciales y Procedimientos del Servicio Farmacéutico ${CIT} Minprotección; 2007 [citado 22 dic 2026].`, `${DIJ}/Resoluci%C3%B3n_2955_de_2007.pdf`);

// Organización Mundial de la Salud (en inglés; se parafrasea)
export const trs986 = norma('World Health Organization. WHO good manufacturing practices for pharmaceutical products: main principles. WHO Technical Report Series 986, Annex 2 [Internet]. Geneva: WHO; 2014 [citado 22 dic 2026].', 'https://www.who.int/publications/m/item/trs986-annex2');
export const trs981 = norma('World Health Organization. WHO guidelines on quality risk management. WHO Technical Report Series 981, Annex 2 [Internet]. Geneva: WHO; 2013 [citado 22 dic 2026].', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');

// Artículos: de ellos salen las imágenes y las cifras de casos reales
const doi = (d) => `https://doi.org/${d}`;
export const sakuda = { cita: 'Sakuda M, Yoshida N, Takaoka T, Sanada T, Rahman MS, Tanimoto T, et al. Substandard and falsified medicines in Myanmar. Pharmacy (Basel). 2020;8(1):45.', url: doi('10.3390/pharmacy8010045') };
export const tipke = { cita: 'Tipke M, Diallo S, Coulibaly B, Störzinger D, Hoppe-Tichy T, Sie A, et al. Substandard anti-malarial drugs in Burkina Faso. Malar J. 2008;7:95.', url: doi('10.1186/1475-2875-7-95') };
export const alfarsi = { cita: 'Alfarsi A, Caillet C, Fawbert G, Lawrence S, Krüse J, McSweeney S, et al. Sounding out falsified medicines from genuine medicines using Broadband Acoustic Resonance Dissolution Spectroscopy (BARDS). Sci Rep. 2021;11:12643.', url: doi('10.1038/s41598-021-90323-2') };
export const zuccari = { cita: 'Zuccari G, Alfei S, Marimpietri D, Iurilli V, Barabino P, Marchitto L. Mini-tablets: a valid strategy to combine efficacy and safety in pediatrics. Pharmaceuticals (Basel). 2022;15(1):108.', url: doi('10.3390/ph15010108') };
export const forster = { cita: 'Forster SP, Dippold E, Haser A, Emanuele D, Meier R. Integrated continuous wet granulation and drying: process evaluation and comparison with batch processing. Pharmaceutics. 2023;15(9):2317.', url: doi('10.3390/pharmaceutics15092317') };
export const zou = { cita: 'Zou W, Liu W, Hu C. Characterization of enteric-coated erythromycin tablets by Raman mapping and its pharmaceutical evaluation. Front Chem. 2023;11:1270737.', url: doi('10.3389/fchem.2023.1270737') };
export const sanni = { cita: 'Sanni AM, Opalade AA, Shamirian A, Mattson S, Driscoll E, St Martin M, et al. Analytical microscopy techniques using coaxial and oblique illuminations to detect thin glass particulates generated from glass vials for parenteral drug products. Appl Microsc. 2024;54:9.', url: doi('10.1186/s42649-024-00101-3') };
export const regis = { cita: 'Regis F, Arsiccio A, Bourlès E, Scutellà B, Pisano R. Surface treatment of glass vials for lyophilization: implications for vacuum-induced surface freezing. Pharmaceutics. 2021;13(11):1766.', url: doi('10.3390/pharmaceutics13111766') };
export const stranzinger = { cita: 'Stranzinger S, Faulhammer E, Li J, Dong R, Zeitler JA, Biserni S, et al. Predicting capsule fill weight from in-situ powder density measurements using terahertz reflection technology. Int J Pharm X. 2019;1:100004.', url: doi('10.1016/j.ijpx.2018.100004') };
export const grandal = { cita: 'Grandal-Gonzalez D, Bendicho-Lavilla C, Diaz-Torres E, Sanin-Fontela R, Couce ML, de Castro-López MJ, et al. On-demand hospital manufacturing of baclofen lozenges using pharmaceutical 3D printing. Pharm Res. 2026;43(9):3411-25.', url: doi('10.1007/s11095-026-04164-7') };
export const watrobska = { cita: 'Watrobska-Swietlikowska D. Compatibility of maximum inorganic and organic calcium and phosphate content in neonatal parenteral solutions. Sci Rep. 2019;9:10525.', url: doi('10.1038/s41598-019-46987-y') };
export const harrabi = { cita: 'Harrabi M, Hamdi A, Ouni B, Bel Hadj Tahar J. Real-time temperature anomaly detection in vaccine refrigeration systems using deep learning on a resource-constrained microcontroller. Front Artif Intell. 2024;7:1429602.', url: doi('10.3389/frai.2024.1429602') };
export const takase = { cita: 'Takase T, Masumoto N, Shibatani N, Matsuoka Y, Tanaka F, Hirabatake M, et al. Evaluating the safety and efficiency of robotic dispensing systems. J Pharm Health Care Sci. 2022;8:24.', url: doi('10.1186/s40780-022-00255-w') };
