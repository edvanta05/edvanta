/**
 * Claude, con el SDK oficial. La clave sale solo de ANTHROPIC_API_KEY en el
 * servidor. La respuesta viene con la forma del esquema (salida
 * estructurada); aun así, quien la usa la valida de nuevo.
 */
import Anthropic from '@anthropic-ai/sdk';
import { ErrorDeIA } from './error.js';

// Si el modelo declina por sus filtros, Anthropic reintenta en otro modelo
// suyo sin otra llamada nuestra. Haiku no lo admite.
const CON_RESPALDO = /^claude-(opus|sonnet)-5-[56]$/;

function usoDe(m) {
  const u = m?.usage;
  if (!u) return [];
  const uno = (x, modelo) => ({ modelo: modelo || m.model, entrada: x.input_tokens || 0, salida: x.output_tokens || 0, cacheLeida: x.cache_read_input_tokens || 0, cacheEscrita: x.cache_creation_input_tokens || 0 });
  const intentos = (u.iterations || []).filter((i) => i.type === 'message' || i.type === 'fallback_message');
  return intentos.length ? intentos.map((i) => uno(i, i.model)) : [uno(u)];
}

function traducir(e) {
  if (e instanceof ErrorDeIA) return e;
  if (e instanceof Anthropic.APIUserAbortError) return new ErrorDeIA('ia_cancelada', 'La petición se canceló.');
  if (e instanceof Anthropic.AuthenticationError) return new ErrorDeIA('ia_clave', 'Anthropic rechazó la clave del servidor. Hay que revisarla.', { deCuenta: true });
  if (e instanceof Anthropic.PermissionDeniedError) return new ErrorDeIA('ia_permiso', 'La cuenta de Anthropic no tiene acceso a ese modelo.', { deCuenta: true });
  if (e instanceof Anthropic.NotFoundError) return new ErrorDeIA('ia_modelo', 'Ese modelo no está disponible en la cuenta. Elige otro en Configuración.', { deCuenta: true });
  if (e instanceof Anthropic.RateLimitError) return new ErrorDeIA('ia_limite', 'Anthropic pidió esperar: se alcanzó el límite de uso por minuto.', { reintentable: true, esperaMs: (Number(e.headers?.get?.('retry-after')) || 0) * 1000 });
  if (e instanceof Anthropic.BadRequestError) {
    if (/credit balance|billing/i.test(e.message)) return new ErrorDeIA('ia_saldo', 'La cuenta de Anthropic no tiene saldo.', { deCuenta: true });
    if (/retention/i.test(e.message)) return new ErrorDeIA('ia_retencion', 'Ese modelo exige retención de datos de 30 días en la cuenta de Anthropic. Actívala o elige otro modelo en Configuración.', { deCuenta: true });
    return new ErrorDeIA('ia_peticion', 'Anthropic no aceptó la petición de este contenido.');
  }
  if (e instanceof Anthropic.APIError) return new ErrorDeIA('ia_servicio', 'Anthropic no respondió bien.', { reintentable: true });
  return e;
}

export function proveedorAnthropic({ client = new Anthropic({ timeout: 10 * 60 * 1000, maxRetries: 2 }) } = {}) {
  return {
    nombre: 'Anthropic',
    async completar({ modelo, sistema, mensajes, esquema, maxTokens, signal }) {
      let m;
      try {
        m = await client.beta.messages.stream({
          model: modelo, max_tokens: maxTokens, messages: mensajes,
          // Las instrucciones son iguales en todo un trabajo: se cobran una vez y luego se leen de la caché.
          system: [{ type: 'text', text: sistema, cache_control: { type: 'ephemeral' } }],
          output_config: { effort: 'medium', format: { type: 'json_schema', schema: esquema } },
          ...(CON_RESPALDO.test(modelo) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } : {}),
        }, { signal }).finalMessage();
      } catch (e) { throw traducir(e); }
      const uso = usoDe(m);
      const mal = (codigo, mensaje, extra) => new ErrorDeIA(codigo, mensaje, { uso, modelo: m.model, ...extra });
      if (m.stop_reason === 'refusal') throw mal('ia_rechazo', 'El modelo no quiso trabajar este contenido por sus reglas de seguridad.');
      if (m.stop_reason === 'max_tokens' || m.stop_reason === 'model_context_window_exceeded') throw mal('ia_larga', 'La respuesta salió más larga de lo permitido y quedó cortada.');
      const texto = m.content.filter((b) => b.type === 'text').at(-1)?.text;
      if (m.stop_reason !== 'end_turn' || !texto) throw mal('ia_incompleta', 'La respuesta llegó incompleta.', { reintentable: true });
      try { return { json: JSON.parse(texto), uso, modelo: m.model }; } catch { throw mal('ia_incompleta', 'La respuesta no se pudo leer.', { reintentable: true }); }
    },
  };
}
