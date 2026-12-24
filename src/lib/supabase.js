/**
 * ============================================================
 *  lib/supabase.js — Cliente Supabase (frontend)
 *
 *  Solo usa la anon key (pública). La service_role key NUNCA
 *  se coloca en el frontend.
 *
 *  El paquete se carga cuando hace falta, no al arrancar
 *  (23-dic-2026). Pesa 203 KB y lo descargaba todo el mundo, aunque
 *  viniera de Google a leer un artículo y no fuera a entrar nunca: en
 *  celular medimos que retrasaba un segundo entero el momento en que la
 *  página termina de armarse. Ahora llega cuando alguien entra, cuando
 *  ya hay una sesión guardada en el navegador, o cuando una parte de la
 *  aplicación lo pide.
 *
 *  Quien lo necesite llama a obtenerSupabase() —devuelve null si el
 *  sitio no tiene Supabase configurado— o a requireSupabase(), que
 *  falla con un mensaje claro. Las dos esperan: `await`.
 * ============================================================
 */

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let cliente = null;
let enCamino = null;

/**
 * El cliente, cargando el paquete la primera vez. null si el sitio no
 * tiene Supabase configurado.
 */
export async function obtenerSupabase() {
  if (cliente) return cliente;
  if (!supabaseConfigured) return null;
  enCamino ||= import('@supabase/supabase-js').then(({ createClient }) => {
    cliente = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return cliente;
  });
  return enCamino;
}

/** El cliente ya cargado, o null. Para el código que no puede esperar. */
export function supabaseCargado() {
  return cliente;
}

/**
 * Hay motivo para cargarlo sin que nadie lo pida: la persona vuelve de
 * Google con el token en la dirección, o ya tiene sesión guardada.
 * Supabase guarda la sesión en localStorage con una clave que empieza
 * por «sb-» y termina en «-auth-token».
 */
export function haySesionGuardada() {
  if (typeof window === 'undefined') return false;
  if (/(?:^|[#&?])(access_token|refresh_token|code)=/.test(`${window.location.hash}${window.location.search}`)) {
    return true;
  }
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('sb-') && k.endsWith('-auth-token')) return true;
    }
  } catch { /* sin localStorage (modo privado), se asume que no */ }
  return false;
}

export async function requireSupabase() {
  const c = await obtenerSupabase();
  if (!c) {
    throw new Error('Supabase no está configurado. Revisa VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.');
  }
  return c;
}
