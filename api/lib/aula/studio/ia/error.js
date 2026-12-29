/** Fallo de una petición de IA. `uso`: lo que se alcanzó a cobrar. */
export class ErrorDeIA extends Error {
  constructor(codigo, mensaje, { reintentable = false, deCuenta = false, uso = [], modelo = null, esperaMs = 0 } = {}) {
    super(mensaje);
    Object.assign(this, { name: 'ErrorDeIA', codigo, reintentable, deCuenta, uso, modelo, esperaMs });
  }
}
