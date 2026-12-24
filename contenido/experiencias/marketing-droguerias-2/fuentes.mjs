/**
 * Referencias de la unidad 2 del Curso de Marketing en Droguerías y
 * Farmacias. Los artículos se leyeron en PubMed y en el texto completo de PMC
 * el 23-dic-2026; las normas, completas en la compilación jurídica del INVIMA
 * ese mismo día. Las que ya citan otros cursos de la escuela se reutilizan con
 * la misma cita. Cada clase importa las que cita y las numera según su propio
 * orden.
 */
export { RES1896 } from '../marketing-fundamentos-1/fuentes.mjs';
export { HEIKKILA } from '../marketing-droguerias-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas. */
export const RES1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico, se adopta el Manual de Condiciones Esenciales y Procedimientos y se dictan otras disposiciones. Diario Oficial 46639; 25 de mayo de 2007.', 'resolucion_minproteccion_1403_2007');

/* Clase 2.1: gestión por categorías. */
export const ARMSTRONG = r('Armstrong-Moore R, Benson M, White M. How Does Supermarket Category Management Shape What Is on Supermarket Shelves and Influence Diet and Health? Secondary Analysis of Qualitative Interviews With Retailers and Suppliers. Int J Health Policy Manag. 2026;15:8932.', '10.34172/ijhpm.8932');
export const BARLAGE = r('Barlage L, Seifert R. Substantial non-compliance of online pharmacy catalogues with guidelines. Naunyn Schmiedebergs Arch Pharmacol. 2025;398(5):5195-211.', '10.1007/s00210-024-03571-0');
export const LIU = r('Liu L, Becker MW, Singh S, Wongthanaroj D, Bix L. Personalized labeling: A strategy for supporting self-medicating patients\' decision-making during selection and use. PLoS One. 2026;21(2):e0329725.', '10.1371/journal.pone.0329725');

/* Clase 2.2: surtido, rotación e inventario. */
export const JELIC = r('Jelić AG, Vučenović VT, Vučenović S, Marković-Peković V, Kurdi A, Godman B, et al. Balancing public health needs and economic sustainability: A dual-matrix model for community pharmacy inventory management. Explor Res Clin Soc Pharm. 2026;22:100727.', '10.1016/j.rcsop.2026.100727');
export const KARLSSON = r('Karlsson P, Nakitanda AO, Löfling L, Cesta CE. Patterns of prescription dispensation and over-the-counter medication sales in Sweden during the COVID-19 pandemic. PLoS One. 2021;16(8):e0253944.', '10.1371/journal.pone.0253944');
export const HAYDEN = r('Hayden JC, Byrne S, Cullen C, Lennon E, Pruteanu F, Strawbridge JD. A multi-site repeated prevalence study of medicine shortages in community pharmacies. J Pharm Policy Pract. 2024;17(1):2421271.', '10.1080/20523211.2024.2421271');

/* Clase 2.3: precio, promociones y percepción de valor. */
export const LEY1751 = norma('Congreso de la República de Colombia. Ley Estatutaria 1751 de 2015, por medio de la cual se regula el derecho fundamental a la salud y se dictan otras disposiciones. Artículo 23. Diario Oficial 49427; 16 de febrero de 2015.', 'ley_1751_2015');
export const LEY1438 = norma('Congreso de la República de Colombia. Ley 1438 de 2011, por medio de la cual se reforma el Sistema General de Seguridad Social en Salud y se dictan otras disposiciones. Artículo 87. Diario Oficial 47957; 19 de enero de 2011.', 'ley_1438_2011');
export const PISANI = r('Pisani E, Dewi A, Palagyi A, Praveen D, Ihsan BRP, Lawuningtyas Hariadini A, et al. Variation in Price of Cardiovascular and Diabetes Medicine in Indonesia, and Relationship with Quality: A Mixed Methods Study in East Java. Am J Trop Med Hyg. 2023;108(6):1287-99.', '10.4269/ajtmh.22-0692');
export const GROSS = r('Groß C, Seifert R. Critical analysis of Echinacea preparations marketed in Germany. Naunyn Schmiedebergs Arch Pharmacol. 2025;398(5):5743-56.', '10.1007/s00210-024-03634-2');
export const DIAZLAGO = r('Díaz-Lago M, Blanco F, Matute H. Expensive seems better: The price of a non-effective drug modulates its perceived efficacy. Cogn Res Princ Implic. 2023;8(1):8.', '10.1186/s41235-023-00463-4');
export const HAKONSEN = r('Håkonsen H, Wängberg M, Alani D, Hedenrud T. Generic versus brand-name over-the-counter analgesics: knowledge and attitudes among Swedish pharmacy customers. J Pharm Policy Pract. 2020;13:60.', '10.1186/s40545-020-00269-5');
