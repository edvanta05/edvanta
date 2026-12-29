/** Cursos como productos y rendimiento de los correos. */
import { useState } from 'react';
import { get } from '../../../api';
import { cop, copCorto, entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { BarrasHorizontales, ConMargen } from '../../../ui/Graficas';
import { Card } from '../../../ui/Page';
import { ErrorState, LoadingBlock } from '../../../ui/States';
import { Segmented } from '../../../ui/Tabs';
import { Lista } from '../analitica/comun';

const pct = (x) => (x === null || x === undefined ? '—' : `${(x * 100).toLocaleString('es-CO', { maximumFractionDigits: x < 0.1 ? 1 : 0 })} %`);
const Periodo = ({ dias, setDias }) => <Segmented label="Periodo" value={dias} onChange={setDias} options={[{ value: 30, label: '30 días' }, { value: 90, label: '90 días' }, { value: 180, label: '6 meses' }, { value: 365, label: '1 año' }]} />;

export function CursosQueVenden() {
  const [dias, setDias] = useState(90);
  const c = useAsync(({ signal }) => get(`/admin/estrategia/cursos?dias=${dias}`, { signal }), [dias]);
  const d = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Calculando" />;
  const t = d.totales;
  const max = Math.max(0.05, ...d.items.filter((x) => x.conversion && x.suficiente).map((x) => x.conversion.max));
  const mejorar = d.items.filter((x) => x.fuga || x.potencial).sort((a, b) => (b.potencial?.valor || 0) - (a.potencial?.valor || 0) || (b.fuga?.pierde || 0) - (a.fuga?.pierde || 0)).slice(0, 6);
  return (
    <div className="space-y-6">
      <Periodo dias={dias} setDias={setDias} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card title="El camino de quienes se inscribieron" description="Las mismas personas, desde que se inscriben hasta que pagan.">
          <BarrasHorizontales vacio="Sin inscripciones en el periodo." filas={[['Se inscribieron', t.inscritos], ['Empezaron', t.empezaron], ['Terminaron', t.terminaron], ['Pagaron el certificado', t.pagaron]].map(([nombre, valor]) => ({ clave: nombre, nombre, valor, texto: entero(valor), nota: t.inscritos ? pct(valor / t.inscritos) : null }))} />
          <p className="mt-4 text-sm text-[var(--aula-muted)]">Quien se inscribió hace poco puede terminar y pagar después: en periodos cortos la conversión se ve más baja de lo que será.</p>
        </Card>
        <Card title="Dónde se pierde más" description="El paso en el que cada curso rinde menos que los demás, cuando la diferencia no es azar.">
          <Lista clave={(x) => x.id} filas={mejorar} vacio={`Ningún curso con ${d.minimo} inscritos o más se queda atrás de los demás.`} columnas={[
            { titulo: 'Curso', clase: 'min-w-48', valor: (x) => <><span className="font-semibold">{x.titulo}</span><span className="block text-xs text-[var(--aula-muted)]">{x.fuga ? `${x.fuga.nombre}: pasa ${pct(x.fuga.tasa)}; los demás, ${pct(x.fuga.promedio)}` : `Paga ${pct(x.conversion.tasa)} de los inscritos; los demás, ${pct(t.conversion)}`}</span></> },
            { titulo: 'Qué hacer', clase: 'min-w-56', valor: (x) => x.fuga?.que || 'Todavía no hay gente suficiente para señalar un paso. Mira primero a quienes terminaron y no pagaron.' }, { titulo: 'Por ganar', derecha: true, valor: (x) => (x.potencial ? copCorto(x.potencial.valor) : '—') },
          ]} />
        </Card>
      </div>
      <Card title="Cada curso" description={`De los inscritos de los últimos ${dias} días. La raya vertical es el promedio: ${pct(t.conversion)}. La barra clara es el margen de error.`}>
        <Lista clave={(x) => x.id} filas={d.items} limite={25} columnas={[
          { titulo: 'Curso', clase: 'min-w-56', valor: (x) => <><span className="font-semibold">{x.titulo}</span>{x.destaca && <Badge tone="success" className="ml-2">Vende mejor</Badge>}</> },
          ...(d.conVisitas ? [{ titulo: 'Visitas', derecha: true, valor: (x) => entero(x.visitas) }] : []),
          { titulo: 'Inscritos', derecha: true, valor: (x) => entero(x.inscritos) }, { titulo: 'Terminaron', derecha: true, valor: (x) => entero(x.terminaron) }, { titulo: 'Pagaron', derecha: true, valor: (x) => entero(x.pagaron) },
          { titulo: 'Conversión', valor: (x) => (x.suficiente ? <ConMargen intervalo={x.conversion} max={max} referencia={t.conversion} /> : <span className="text-[var(--aula-muted)]">Pocos inscritos</span>) },
          { titulo: 'Ingresos', derecha: true, valor: (x) => cop(x.ingresos) },
        ]} />
        {!d.conVisitas && <p className="mt-3 text-sm text-[var(--aula-muted)]">Las visitas a cada ficha aparecen cuando la analítica haya medido casi todo el periodo.</p>}
      </Card>
    </div>
  );
}

export function CorreosQueVenden() {
  const [dias, setDias] = useState(90);
  const c = useAsync(({ signal }) => get(`/admin/estrategia/correos?dias=${dias}`, { signal }), [dias]);
  const d = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Calculando" />;
  const max = Math.max(0.05, ...d.items.filter((x) => x.enviados >= 30).map((x) => x.tasaClic.max));
  return (
    <div className="space-y-6">
      <Periodo dias={dias} setDias={setDias} />
      <Card title="Qué rinde cada correo" description="Automáticos y campañas que buscan una acción. Sin recibos ni avisos de la cuenta.">
        <Lista clave={(x) => x.clave} filas={d.items} vacio="No se han enviado correos en el periodo." columnas={[
          { titulo: 'Correo', clase: 'min-w-56', valor: (x) => <><span className="font-semibold">{x.nombre}</span>{x.campana && <span className="block text-xs text-[var(--aula-muted)]">Campaña</span>}</> },
          { titulo: 'Enviados', derecha: true, valor: (x) => entero(x.enviados) },
          { titulo: 'Hacen clic', valor: (x) => (x.enviados >= 30 ? <ConMargen intervalo={x.tasaClic} max={max} nombre="Clics" /> : `${entero(x.clics)} ${x.clics === 1 ? 'clic' : 'clics'}`) },
          { titulo: 'Rebotes / quejas', derecha: true, valor: (x) => `${entero(x.rebotes)} / ${entero(x.quejas)}` },
          { titulo: 'Ventas', derecha: true, valor: (x) => <><strong>{cop(x.valor)}</strong><span className="block text-xs text-[var(--aula-muted)]">{entero(x.ventas)} {x.ventas === 1 ? 'compra' : 'compras'}</span></> }, { titulo: 'Por 100 envíos', derecha: true, valor: (x) => copCorto(x.porCada100) },
        ]} />
        <p className="mt-4 max-w-3xl text-sm text-[var(--aula-muted)]">Cada compra se le anota al último correo recibido en los {d.ventana} días anteriores. Parte de esas personas habría comprado igual: sirve para comparar correos entre sí, no para decir que el correo causó la venta.</p>
      </Card>
    </div>
  );
}
