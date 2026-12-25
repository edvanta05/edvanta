import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONTIGO_RUTAS_FUTURAS, rutaContigoAntigua } from '../data/edvanta/contigo.js';

const leer = (f) => readFileSync(path.join(process.cwd(), f), 'utf8');

describe('direcciones de las rutas de Contigo', () => {
  it('llevan el nombre de la condición y ningún sufijo', () => {
    expect(CONTIGO_RUTAS_FUTURAS.map((r) => r.to)).toEqual([
      '/contigo/diabetes',
      '/contigo/enfermedad-renal-cronica',
      '/contigo/enfermedades-cardiovasculares',
      '/contigo/asma-y-epoc',
      '/contigo/cancer',
    ]);
  });

  it('las antiguas llegan a la nueva en un solo salto, en nginx, Amplify y la app', () => {
    const nginx = leer('nginx.conf');
    const amplify = leer('amplify.jsonc');
    for (const r of CONTIGO_RUTAS_FUTURAS) {
      for (const valor of [r.id, `ruta-${r.id}`]) {
        const antigua = `/contigo/${valor}/interes`;
        expect(nginx).toContain(`location = ${antigua} { return 301 https://$host${r.to}$is_args$args; }`);
        expect(amplify).toMatch(new RegExp(`"${antigua}": \\{\\s*"to": "${r.to}",\\s*"status": 301`));
        expect(rutaContigoAntigua(valor)?.to).toBe(r.to);
      }
    }
  });
});
