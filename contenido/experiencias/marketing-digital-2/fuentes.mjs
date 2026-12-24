/**
 * Referencias de la unidad 2 del Curso de Marketing Digital Farmacéutico.
 * Los datos bibliográficos se copiaron de Europe PMC el 23-dic-2026. Las
 * referencias que ya citan otros cursos de la escuela se reutilizan con la
 * misma cita. Cada clase importa las que cita y las numera según su propio
 * orden.
 */
export { RES1896, DEC334 } from '../marketing-fundamentos-1/fuentes.mjs';
export { OSMAN } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 2.1: estrategia de contenidos educativos en salud. */
export const SORENSEN = r('Sørensen K, Pelikan JM, Röthlin F, Ganahl K, Slonska Z, Doyle G, et al. Health literacy in Europe: comparative results of the European health literacy survey (HLS-EU). Eur J Public Health. 2015;25(6):1053-8.', '10.1093/eurpub/ckv043');
export const ALVES2018 = r('Leonardo Alves T, Poplavska E, Mezinska S, Salmane-Kulikovska I, Andersone L, Mantel-Teeuwisse AK, et al. Disease awareness campaigns in printed and online media in Latvia: cross-sectional study on consistency with WHO ethical criteria for medicinal drug promotion and European standards. BMC Public Health. 2018;18(1):1322.', '10.1186/s12889-018-6202-2');
export const ALVES2014 = r('Leonardo Alves T, Martins de Freitas AF, van Eijk ME, Mantel-Teeuwisse AK. Compliance of disease awareness campaigns in printed Dutch media with national and international regulatory guidelines. PLoS One. 2014;9(9):e106599.', '10.1371/journal.pone.0106599');

/* Clase 2.2: SEO para salud. */
export const KAMINSKI = r('Kamiński M, Łoniewski I, Misera A, Marlicz W. Heartburn-Related Internet Searches and Trends of Interest across Six Western Countries: A Four-Year Retrospective Analysis Using Google Ads Keyword Planner. Int J Environ Res Public Health. 2019;16(23):4591.', '10.3390/ijerph16234591');
export const ALLAM = r('Allam A, Schulz PJ, Nakamoto K. The impact of search engine selection and sorting criteria on vaccination beliefs and attitudes: two experiments manipulating Google output. J Med Internet Res. 2014;16(4):e100.', '10.2196/jmir.2642');
export const NGUYEN = r('Nguyen C. The accuracy and completeness of drug information in Google snippet blocks. J Med Libr Assoc. 2021;109(4):613-7.', '10.5195/jmla.2021.1229');
export const WARDLE = r('Wardle C, Urbani S, Wang E. Evolving Health Information-Seeking Behavior in the Context of Google AI Overviews, ChatGPT, and Alexa: Interview Study Using the Think-Aloud Protocol. J Med Internet Res. 2025;27:e79961.', '10.2196/79961');

/* Clase 2.3: lenguaje claro y accesibilidad. */
export const PEARSON = r('Pearson K, Ngo S, Ekpo E, Sarraju A, Baird G, Knowles J, et al. Online Patient Education Materials Related to Lipoprotein(a): Readability Assessment. J Med Internet Res. 2022;24(1):e31284.', '10.2196/31284');
export const MILLAR = r('Millar BC, Peters C, Moore JE. An Analysis of the Readability of Public-Facing Information Relating to Prevention of Infectious Diseases by Vaccination. Br J Biomed Sci. 2025;82:15435.', '10.3389/bjbs.2025.15435');
export const LEE2022 = r('Lee SE, Farzal Z, Kimple AJ, Moreno-Luna R, Senior BA, Thorp BD, et al. Availability of Readable Online Spanish Rhinosinusitis Outcome Measures. J Clin Med. 2022;11(24):7364.', '10.3390/jcm11247364');
export const GIUMMARRA = r('Giummarra MJ, Brown E, Rose TA, Lannin NA, Parsons B, Power E, et al. How accessible are the websites of health services for people who have had a stroke? Int J Equity Health. 2025;24(1):112.', '10.1186/s12939-025-02459-6');
