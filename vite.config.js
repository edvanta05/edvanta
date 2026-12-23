import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { jsDespuesDePintar } from './scripts/lib/js-despues-de-pintar.mjs'

// Lee el puerto desde la variable de entorno PORT (usado por el panel de preview)
// o usa 5173 por defecto en desarrollo local
export default defineConfig({
  plugins: [react(), jsDespuesDePintar()],
  build: {
    // El manifiesto dice qué hoja de estilos corresponde a cada
    // componente. Lo usa el prerenderizado para enlazar, junto al héroe
    // que escribe en el HTML, las hojas que ese héroe necesita: sin
    // ellas el navegador lo pinta sin su diseño y la página salta de
    // sitio cuando React monta (scripts/lib/heroe-ssr.mjs).
    manifest: true,
    rolldownOptions: {
      output: {
        // Un archivo por icono costaba un viaje de red cada uno: en
        // /contigo medimos treinta de ellos en fila, con 150 ms de
        // espera por viaje (23-dic-2026). Con un tamaño mínimo, los
        // pedazos diminutos se juntan con quien los usa y la cascada
        // de peticiones se acorta, sin dejar de separar por ruta.
        codeSplitting: {
          groups: [
            // Los iconos: un archivo por icono costaba un viaje de red
            // cada uno. En /contigo medimos treinta en fila, con 150 ms
            // de espera por viaje (23-dic-2026). Juntos son un solo
            // archivo que se guarda un año y no vuelve a pedirse.
            { name: 'iconos', test: /node_modules[/\\]lucide-react[/\\]/, priority: 20 },
          ],
        },
      },
    },
  },
  server: {
    port: parseInt(process.env.PORT) || 5173,
    strictPort: false,
    proxy: {
      // Todo /api va al servidor, menos /api/lib/: ahí viven módulos que el
      // cliente importa (api/lib/meta-seo.js) y que Vite debe servir como código.
      '^/api/(?!lib/)': {
        target: process.env.VITE_API_TARGET || 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
})
