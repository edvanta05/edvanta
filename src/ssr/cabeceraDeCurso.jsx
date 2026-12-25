/**
 * ============================================================
 *  cabeceraDeCurso.jsx — La cabecera de la ficha, escrita por la misma ficha
 *
 *  PageSpeed (24-dic-2026): la ficha de curso llegaba en el HTML como
 *  texto simple (main > .ed-prose con un h1 sin estilo) y, cuando React
 *  montaba, la primera pantalla cambiaba entera por el encabezado del
 *  sitio y el héroe del curso (main.pg.cu, .u-h, h1.h1.md). En el
 *  celular, con red 4G, eso pasaba entre 2,5 y 5 s después del primer
 *  pintado; en escritorio la foto del héroe solo existía tras ese cambio.
 *
 *  Aquí se renderiza FichaDeCurso tal cual, con la ficha que la API dejó
 *  en <script id="datos-iniciales">, para quedarse con lo que dibuja
 *  primero: el encabezado del sitio, el héroe y la tira de datos. Es el
 *  mismo componente y el mismo primer estado (visitante, sin opiniones
 *  ni oferta todavía), así que al montar React pinta lo mismo en el mismo
 *  sitio: un solo h1 y nada que salte.
 *
 *  No se hidrata: la aplicación sigue montando con createRoot y
 *  reemplaza este HTML. Lo usa scripts/lib/cabecera-de-curso.mjs al
 *  compilar (con jsdom como documento) y lo compara
 *  src/__tests__/cabecera-de-curso.test.jsx con la ficha montada.
 * ============================================================
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../context/CartContext.jsx';
import { AuthProvider } from '../context/AuthContext';
import { ProfessionalProvider } from '../context/ProfessionalContext';
import FichaDeCurso from '../pages/FichaDeCurso';

/** Donde empieza lo que la ficha dibuja debajo de la cabecera. */
export const FIN_DE_LA_CABECERA = '<div class="u-b">';
export const INICIO_DE_LA_FICHA = '<div class="min-h-screen bg-white">';
export const MAIN_DE_LA_FICHA = '<main class="pg cu">';

/**
 * La ficha completa en su primer renderizado, con los mismos proveedores
 * y el mismo envoltorio (.edvanta-theme) que le da App.jsx. Lee la ficha
 * de #datos-iniciales en el documento, como en el navegador.
 */
export function primerRenderDeFicha(slug) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/${slug}`]}>
      <CartProvider>
        <AuthProvider>
          <ProfessionalProvider>
            <div className="edvanta-theme">
              <FichaDeCurso key={slug} modo="publico" slugPublico={slug} />
            </div>
          </ProfessionalProvider>
        </AuthProvider>
      </CartProvider>
    </MemoryRouter>,
  );
}

/**
 * La parte de arriba de ese renderizado, abierta: el envoltorio, el
 * encabezado del sitio, <main class="pg cu">, el héroe y la tira de
 * datos. Quien la usa pone debajo su contenido y cierra
 * </main></div></div>. null si la ficha no salió como se espera.
 */
export function cabeceraDeFicha(html) {
  const inicio = html.indexOf(`<div class="edvanta-theme">${INICIO_DE_LA_FICHA}`);
  const main = html.indexOf(MAIN_DE_LA_FICHA);
  const fin = html.indexOf(FIN_DE_LA_CABECERA, main);
  if (inicio !== 0 || main < 0 || fin < 0) return null;
  const cabecera = html.slice(0, fin);
  if ((cabecera.match(/<h1\b/g) || []).length !== 1 || !cabecera.includes('class="ha l u-h')) return null;
  return cabecera;
}

/** La cabecera estática de un curso: primer renderizado, ya recortado. */
export function cabeceraDeCurso(slug) {
  return cabeceraDeFicha(primerRenderDeFicha(slug));
}
