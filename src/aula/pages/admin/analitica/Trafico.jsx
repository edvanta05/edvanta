/** Tráfico (/aula/admin/analitica/trafico): de dónde llega la gente y qué páginas ve. */
import { get } from '../../../api';
import { entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { BarrasApiladas, BarrasHorizontales, COLOR, ComoTabla } from '../../../ui/Graficas';
import { Card } from '../../../ui/Page';
import { ErrorState, LoadingBlock } from '../../../ui/States';
import { DISPOSITIVO, Lista, duracion, nombreArea, nombreCanal, porcentaje, usePeriodo } from './comun';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const hora12 = (h) => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;

function Pagina({ ruta, titulo }) {
  return (
    <span className="block min-w-0">
      <span className="block break-all font-medium">{ruta}</span>
      {titulo && <span className="block text-xs text-[var(--aula-muted)]">{titulo}</span>}
    </span>
  );
}

export default function Trafico() {
  const [dias] = usePeriodo();
  const consulta = useAsync(({ signal }) => get(`/admin/analitica/trafico?dias=${dias}`, { signal }), [dias]);
  const t = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!t) return <LoadingBlock rows={6} label="Calculando" />;
  const total = t.canales.reduce((s, c) => s + c.sesiones, 0);
  const barras = (filas, nombre = (k) => k, color = COLOR.certificados) => (
    <BarrasHorizontales
      color={color}
      filas={filas.map((x) => ({ clave: x.clave, nombre: nombre(x.clave), nota: porcentaje(x.sesiones, total), valor: x.sesiones, texto: entero(x.sesiones) }))}
    />
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Canales" description="Cómo llegó cada visita: el primer clic de la visita decide el canal.">
          <BarrasHorizontales
            filas={t.canales.map((c) => ({
              clave: c.clave, nombre: nombreCanal(c.clave),
              nota: `${porcentaje(c.sesiones, total)} · rebote ${porcentaje(c.rebotes, c.sesiones)} · ${duracion(c.duracion)} de media`,
              valor: c.sesiones, texto: entero(c.sesiones),
            }))}
          />
          <ComoTabla
            columnas={['Canal', 'Visitas', 'Páginas', 'Rebote', 'Duración media']}
            filas={t.canales.map((c) => [nombreCanal(c.clave), entero(c.sesiones), entero(c.paginas), porcentaje(c.rebotes, c.sesiones), duracion(c.duracion)])}
          />
        </Card>
        <Card title="Áreas del sitio" description="Páginas vistas por área. Las de salud se cuentan sin saber quién las vio.">
          <BarrasHorizontales
            color={COLOR.guias}
            filas={t.areas.map((a) => ({ clave: a.clave, nombre: nombreArea(a.clave), nota: `${entero(a.entradas)} entradas · ${duracion(a.segundos)} por página`, valor: a.vistas, texto: entero(a.vistas) }))}
          />
        </Card>
      </div>

      <Card title="Páginas más vistas" description="Las direcciones llegan sin datos personales (los códigos y correos de la dirección se reemplazan).">
        <Lista
          columnas={[
            { titulo: 'Página', valor: (p) => <Pagina ruta={p.clave} titulo={p.titulo} /> },
            { titulo: 'Área', valor: (p) => nombreArea(p.area), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
            { titulo: 'Vistas', valor: (p) => entero(p.vistas), derecha: true },
            { titulo: 'Entradas', valor: (p) => entero(p.entradas), derecha: true },
            { titulo: 'Tiempo medio', valor: (p) => duracion(p.segundos), derecha: true },
          ]}
          filas={t.paginas}
          clave={(p) => p.clave}
        />
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Páginas de entrada" description="Por dónde empezó la visita.">
          <Lista
            columnas={[
              { titulo: 'Página', valor: (p) => <Pagina ruta={p.clave} titulo={p.titulo} /> },
              { titulo: 'Entradas', valor: (p) => entero(p.entradas), derecha: true },
              { titulo: 'Vistas', valor: (p) => entero(p.vistas), derecha: true },
            ]}
            filas={t.entradas}
            clave={(p) => p.clave}
          />
        </Card>
        <Card title="Fuentes" description="utm_source o el sitio de donde vino.">
          <Lista
            columnas={[
              { titulo: 'Fuente', valor: (f) => <span className="break-all">{f.clave}</span> },
              { titulo: 'Canal', valor: (f) => nombreCanal(f.canal), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
              { titulo: 'Visitas', valor: (f) => entero(f.sesiones), derecha: true },
              { titulo: 'Páginas', valor: (f) => entero(f.paginas), derecha: true },
            ]}
            filas={t.fuentes}
            clave={(f) => f.clave}
          />
        </Card>
        <Card title="Campañas" description="utm_campaign. Usa los mismos nombres en anuncios, correos y redes para comparar.">
          <Lista
            columnas={[
              { titulo: 'Campaña', valor: (c) => <span className="break-all font-medium">{c.clave}</span> },
              { titulo: 'Fuente / medio', valor: (c) => [c.fuente, c.medio].filter(Boolean).join(' / ') || '—', clase: 'text-[var(--aula-muted)]' },
              { titulo: 'Visitas', valor: (c) => entero(c.sesiones), derecha: true },
              { titulo: 'Páginas', valor: (c) => entero(c.paginas), derecha: true },
            ]}
            filas={t.campanas}
            clave={(c) => c.clave}
            vacio="Sin visitas con utm_campaign en el periodo."
          />
        </Card>
        <Card title="Sitios que enlazan" description="El sitio anterior, cuando el navegador lo informa.">
          <Lista
            columnas={[
              { titulo: 'Sitio', valor: (r) => <span className="break-all">{r.clave}</span> },
              { titulo: 'Canal', valor: (r) => nombreCanal(r.canal), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
              { titulo: 'Visitas', valor: (r) => entero(r.sesiones), derecha: true },
            ]}
            filas={t.referentes}
            clave={(r) => r.clave}
          />
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Dispositivo">{barras(t.dispositivos, (k) => DISPOSITIVO[k] || k)}</Card>
        <Card title="País" description="Por la zona horaria o el idioma del navegador.">{barras(t.paises)}</Card>
        <Card title="Sistema">{barras(t.sistemas)}</Card>
        <Card title="Navegador">{barras(t.navegadores)}</Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="A qué hora llegan" description="Hora de Colombia, por inicio de la visita.">
          <BarrasApiladas
            alto={220}
            datos={t.porHora.map((n, h) => ({ h, corto: `${h}`, n }))}
            series={[{ clave: 'n', nombre: 'Visitas', color: COLOR.certificados }]}
            formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')}
            etiqueta="corto" titulo={(d) => `De ${hora12(d.h)} a ${hora12((d.h + 1) % 24)}`} descripcion="Visitas por hora del día"
          />
          <ComoTabla columnas={['Hora', 'Visitas']} filas={t.porHora.map((n, h) => [hora12(h), entero(n)])} />
        </Card>
        <Card title="Qué día llegan">
          <BarrasHorizontales filas={DIAS.map((d, i) => ({ clave: d, nombre: d, valor: t.porDiaSemana[i], texto: entero(t.porDiaSemana[i]) }))} />
        </Card>
      </div>
    </div>
  );
}
