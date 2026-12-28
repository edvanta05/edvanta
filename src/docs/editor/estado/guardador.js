/**
 * Guardado automático de una clase (CONTRATO.md, punto 4.4).
 *
 * - Guarda 2 s después de dejar de escribir, y como máximo cada 30 s
 *   aunque no se deje de escribir.
 * - Nunca dos guardados a la vez: si hay cambios mientras se guarda, se
 *   vuelve a guardar al terminar.
 * - Sin conexión (o el servidor no responde): reintenta solo, cada vez
 *   con más espera (2, 4, 8… hasta 30 s).
 * - 409 (alguien guardó otra versión): se detiene y pide decidir.
 * - Otro error (400, 403, 413): se detiene hasta el próximo cambio.
 *
 * Sin React ni DOM: el componente le da `armar` (qué enviar) y `enviar`
 * (cómo), y escucha `alCambiar`.
 *
 * Fases: 'guardado' | 'pendiente' | 'guardando' | 'sin_conexion' | 'error' | 'conflicto'.
 */

export const RETRASO_MS = 2000;
export const MAX_ESPERA_MS = 30000;

const relojDelNavegador = {
  ahora: () => Date.now(),
  programar: (fn, ms) => setTimeout(fn, ms),
  cancelar: (id) => clearTimeout(id),
};

const sinConexion = (err) => !err || err.status === 0 || err.status === 429 || err.status >= 500 || err.code === 'sin_conexion';

export class Guardador {
  constructor({
    armar, enviar, alGuardar, alCambiar,
    retraso = RETRASO_MS, maxEspera = MAX_ESPERA_MS, reloj = relojDelNavegador,
  }) {
    this.armar = armar;
    this.enviar = enviar;
    this.alGuardar = alGuardar;
    this.alCambiar = alCambiar;
    this.retraso = retraso;
    this.maxEspera = maxEspera;
    this.reloj = reloj;
    this.sucio = false;
    this.desde = null;
    this.timer = null;
    this.enCurso = null;
    this.intentos = 0;
    this.extra = {};
    this.detenido = false;
    this.estado = { fase: 'guardado', error: null, ultimoGuardado: null, proximoIntento: null };
  }

  poner(cambios) {
    this.estado = { ...this.estado, ...cambios };
    this.alCambiar?.(this.estado);
  }

  get pendiente() {
    return this.sucio || Boolean(this.enCurso);
  }

  /** Hubo un cambio en la clase. */
  marcar() {
    if (this.detenido) return;
    this.sucio = true;
    if (this.desde === null) this.desde = this.reloj.ahora();
    if (this.estado.fase === 'conflicto') return;
    if (!this.enCurso && this.estado.fase !== 'sin_conexion') this.poner({ fase: 'pendiente', error: null });
    if (this.estado.fase === 'sin_conexion') return; // el reintento ya está programado
    this.programar();
  }

  programar(ms) {
    if (this.timer) this.reloj.cancelar(this.timer);
    this.timer = null;
    if (this.detenido || this.estado.fase === 'conflicto') return;
    const espera = ms ?? Math.max(0, Math.min(this.retraso, (this.desde ?? this.reloj.ahora()) + this.maxEspera - this.reloj.ahora()));
    this.timer = this.reloj.programar(() => {
      this.timer = null;
      this.correr();
    }, espera);
  }

  /**
   * Guarda ya (Ctrl+S, antes de cambiar de clase, guardar versión).
   * `extra` se agrega a lo que se envía: { guardarVersion, etiqueta, forzar }.
   * Devuelve true si quedó guardado.
   */
  async ahora(extra = {}) {
    if (this.detenido) return false;
    this.extra = { ...this.extra, ...extra };
    if (this.timer) { this.reloj.cancelar(this.timer); this.timer = null; }
    if (this.enCurso) await this.enCurso;
    if (this.sucio || Object.keys(this.extra).length) await this.correr();
    return !this.sucio && !['error', 'conflicto', 'sin_conexion'].includes(this.estado.fase);
  }

  /** Tras un conflicto: { forzar: true } guarda encima; sin nada, solo reanuda. */
  resolver(extra = {}) {
    this.poner({ fase: this.sucio ? 'pendiente' : 'guardado', error: null });
    return this.ahora(extra);
  }

  correr() {
    if (this.detenido) return Promise.resolve();
    if (this.enCurso) return this.enCurso;
    if (this.timer) { this.reloj.cancelar(this.timer); this.timer = null; }
    const extra = this.extra;
    this.extra = {};
    let paquete;
    try {
      paquete = this.armar(extra);
    } catch (err) {
      this.poner({ fase: 'error', error: err });
      return Promise.resolve();
    }
    this.sucio = false;
    this.desde = null;
    this.poner({ fase: 'guardando', error: null, proximoIntento: null });

    this.enCurso = (async () => {
      try {
        const respuesta = await this.enviar(paquete);
        this.intentos = 0;
        this.alGuardar?.(respuesta, paquete);
        this.poner({ fase: this.sucio ? 'pendiente' : 'guardado', error: null, ultimoGuardado: this.reloj.ahora() });
      } catch (err) {
        this.sucio = true;
        if (this.desde === null) this.desde = this.reloj.ahora();
        // Lo pedido (versión con nombre, forzar) se conserva para el próximo intento.
        this.extra = { ...extra, ...this.extra };
        if (err?.status === 409) {
          this.poner({ fase: 'conflicto', error: err });
        } else if (sinConexion(err)) {
          this.intentos += 1;
          const espera = Math.min(30000, 2000 * 2 ** (this.intentos - 1));
          this.poner({ fase: 'sin_conexion', error: err, proximoIntento: this.reloj.ahora() + espera });
          this.programar(espera);
        } else {
          this.poner({ fase: 'error', error: err });
        }
      } finally {
        this.enCurso = null;
      }
      if (this.sucio && this.estado.fase === 'pendiente') this.programar();
    })();
    return this.enCurso;
  }

  /** Vuelve a guardar después de detener (React monta dos veces en desarrollo). */
  reanudar() {
    this.detenido = false;
    if (this.sucio && !this.enCurso && this.estado.fase === 'pendiente') this.programar();
  }

  detener() {
    this.detenido = true;
    if (this.timer) this.reloj.cancelar(this.timer);
    this.timer = null;
  }
}
