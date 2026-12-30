/** /carrito, /carrito/pago y /carrito/resultado (src/pages/Carrito.jsx). */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Carrito from '../pages/Carrito';
import { CartProvider } from '../context/CartContext';
import { leerRetorno } from '../lib/compra';
import { olvidarConfigPayPal } from '../lib/paypal';

const CURSO = { id: 'certificado-7', name: 'Curso completo con certificado · Diabetes', price: 60000, category: 'certificado', qty: 1 };
const KIT = { id: 'atencion-farmaceutica', name: 'Kit de Atención Farmacéutica Pro', price: 44900, category: 'Atención', qty: 3 };
const EBOOK = { id: 'farmacoterapia-del-asma-vol-1', name: 'Ebook: Farmacoterapia del asma', price: 100000, category: 'ebook', url: '/ebooks/farmacoterapia-del-asma-vol-1', qty: 1 };
const EBOOK_SIN_PDF = { id: 'ebook-sin-pdf', name: 'Ebook: Uno que aún no se sube', price: 100000, category: 'ebook', qty: 1 };
const ORDEN = '5O190127TN364715T';
let respuestas;
const pedidos = [];

beforeEach(() => {
  pedidos.length = 0;
  respuestas = {
    '/me/courses': [], '/auth/me': { user: { email: 'ana@prueba.co' } }, 'precio-certificado': { precio: 55000, pais: 'CO' },
    '/ebooks/disponibles': { ids: [EBOOK.id] },
  };
  olvidarConfigPayPal();
  window.scrollTo = () => {};
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    pedidos.push([String(url), init?.body ? JSON.parse(init.body) : null, init?.headers || {}]);
    const clave = Object.keys(respuestas).find((k) => String(url).includes(k));
    let r = clave ? respuestas[clave] : { error: { code: 'x', message: 'No disponible' } };
    if (typeof r === 'function') r = r(String(url), init);
    const status = r === 401 ? 401 : (r?.status || (clave ? 200 : 404));
    const cuerpo = r?.cuerpo !== undefined ? r.cuerpo : r;
    return { ok: status < 400, status, json: async () => (r === 401 ? {} : cuerpo) };
  }));
});
afterEach(() => { cleanup(); localStorage.clear(); sessionStorage.clear(); vi.unstubAllGlobals(); delete window.paypal; });

const abrir = (ruta, items = []) => {
  localStorage.setItem('bpkh_cart_v1', JSON.stringify(items));
  return render(
    <MemoryRouter initialEntries={[ruta]}><CartProvider><Routes>
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/carrito/pago" element={<Carrito paso="pago" />} />
      <Route path="/carrito/resultado" element={<Carrito paso="resultado" />} />
    </Routes></CartProvider></MemoryRouter>,
  );
};

describe('la página del carrito', () => {
  it('vacía invita a explorar y no se indexa', () => {
    abrir('/carrito');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Tu carrito está vacío');
    expect(screen.getByRole('link', { name: 'Ver cursos' }).getAttribute('href')).toBe('/cursos');
    expect(document.querySelector('meta[name=robots]').content).toContain('noindex');
  });

  it('usa el precio del servidor y no cobra lo que se pide por WhatsApp', async () => {
    abrir('/carrito', [CURSO, KIT]);
    await waitFor(() => expect(document.querySelector('.q-to').textContent).toContain('$55.000'));
    expect(screen.getByText(/se pide por WhatsApp/)).toBeTruthy();
    expect(decodeURIComponent(screen.getByRole('link', { name: 'Pedir por WhatsApp' }).href)).toContain('Kit de Atención');
  });

  it('desde otro país dice cuánto es en su moneda, en el carrito y al pagar', async () => {
    respuestas['precio-certificado'] = { precio: 120000, pais: 'MX', equivalente: { moneda: 'MXN', valor: 701 } };
    abrir('/carrito', [CURSO]);
    expect(await screen.findByText(/Cerca de MXN 701\. Se cobra en pesos colombianos/)).toBeTruthy();
    cleanup();
    abrir('/carrito/pago', [CURSO]);
    expect(await screen.findByText(/Cerca de MXN 701/)).toBeTruthy();
    cleanup();
    // Con un producto sin equivalente, el total en otra moneda sería falso: no se muestra.
    abrir('/carrito', [CURSO, EBOOK]);
    await waitFor(() => expect(document.querySelector('.q-to').textContent).toContain('$220.000'));
    expect(screen.queryByText(/Cerca de/)).toBeNull();
  });

  it('quitar un producto se puede deshacer', () => {
    abrir('/carrito', [CURSO]);
    fireEvent.click(screen.getByRole('button', { name: 'Quitar Diabetes' }));
    fireEvent.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(screen.getByRole('button', { name: 'Quitar Diabetes' })).toBeTruthy();
  });

  it('un curso pide cuenta y aceptación antes de pagar', async () => {
    respuestas['/me/courses'] = 401;
    abrir('/carrito/pago', [CURSO]);
    const entrar = await screen.findByRole('link', { name: 'Entrar o crear mi cuenta' });
    expect(entrar.getAttribute('href')).toBe('/cuenta?modo=registro&next=%2Fcarrito%2Fpago%3Fcurso%3D7');
    fireEvent.click(screen.getByRole('button', { name: /^Pagar/ }));
    expect(screen.getByText('Marca la casilla para continuar al pago.')).toBeTruthy();
    expect(pedidos.some(([u]) => u.includes('checkout'))).toBe(false);
  });

  it('manda solo ids, el medio y la aceptación; un error del servidor se muestra', async () => {
    abrir('/carrito/pago', [CURSO]);
    await screen.findByText('ana@prueba.co');
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /^Pagar/ }));
    expect((await screen.findByRole('alert')).textContent).toBe('No disponible');
    const [, cuerpo] = pedidos.find(([u]) => u.includes('/me/checkout'));
    // «mercadopago» no filtra: Mercado Pago muestra tarjeta, PSE, Nequi y efectivo.
    expect(cuerpo).toEqual({ items: [{ id: 'certificado-7', qty: 1 }], medio: 'mercadopago', volverA: '/carrito/resultado', aceptaTerminos: true });
  });

  it('sin selector de país: Mercado Pago con todos sus medios y WhatsApp para otro medio', async () => {
    abrir('/carrito/pago', [EBOOK]);
    const mp = await screen.findByRole('radio', { name: /Mercado Pago/ });
    expect(mp.getAttribute('aria-checked')).toBe('true');
    expect(screen.getByText(/Tarjeta de crédito o débito, PSE, Nequi o efectivo/)).toBeTruthy();
    expect(screen.queryByText('País de compra')).toBeNull();
    expect(screen.getByRole('link', { name: 'Escríbenos por WhatsApp' }).getAttribute('href')).toMatch(/^https:\/\/(wa\.me|api\.whatsapp\.com)/);
  });

  it('un pago rechazado vuelve al pago con el carrito intacto; el aprobado lo vacía', async () => {
    abrir('/carrito/resultado?pago=fallido&collection_status=rejected', [CURSO]);
    expect((await screen.findByRole('alert')).textContent).toMatch(/no se hizo ningún cobro/);
    expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(1);
    cleanup();
    abrir('/carrito/resultado?pago=exitoso&collection_status=approved&payment_id=9', [CURSO]);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('¡Pago aprobado!');
    await waitFor(() => expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(0));
  });

  it('lee el estado que agrega cada pasarela', () => {
    expect(leerRetorno('?pago=exitoso&collection_status=approved&payment_id=5')).toEqual({ estado: 'aprobado', numero: '5' });
    expect(leerRetorno('?pago=pendiente&collection_status=in_process').estado).toBe('pendiente');
    expect(leerRetorno('?pago=fallido&collection_status=null&payment_id=null')).toEqual({ estado: 'cancelado', numero: null });
    expect(leerRetorno(`?paypal=retorno&token=${ORDEN}&PayerID=X`)).toMatchObject({ estado: 'capturar', orden: ORDEN, paypal: true });
    expect(leerRetorno(`?paypal=listo&orden=${ORDEN}`)).toMatchObject({ estado: 'capturar', orden: ORDEN });
    expect(leerRetorno('?paypal=listo&orden=<script>').estado).toBeNull();
    expect(leerRetorno(`?paypal=cancelado&token=${ORDEN}`).estado).toBe('cancelado');
    expect(leerRetorno('').estado).toBeNull();
  });

  it('un ebook con PDF se cobra en línea; uno sin PDF se pide por WhatsApp', async () => {
    abrir('/carrito', [EBOOK, EBOOK_SIN_PDF]);
    await waitFor(() => expect(document.querySelector('.q-to').textContent).toContain('$100.000'));
    expect(screen.getAllByText('Ebook')).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Farmacoterapia del asma' }).getAttribute('href')).toBe('/ebooks/farmacoterapia-del-asma-vol-1');
    expect(screen.getAllByText(/se pide por WhatsApp/)).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Continuar al pago' })).toBeTruthy();
  });
});

describe('pagar con PayPal desde el carrito', () => {
  let opciones;
  const botones = () => {
    window.paypal = {
      Buttons: (o) => {
        opciones = o;
        return { isEligible: () => true, render: async (el) => { el.innerHTML = '<button type="button">Botón oficial de PayPal</button>'; }, close: async () => {} };
      },
    };
  };
  const conPayPal = (extra = {}) => {
    respuestas['/paypal/config'] = { activo: true, clientId: 'SBX-CLIENTE', ambiente: 'sandbox', moneda: 'USD', locale: 'es_XC' };
    respuestas['/paypal/cotizacion'] = {
      moneda: 'USD', disponible: true, totalCop: 100000, totalUsd: 25,
      tasa: { valor: 4000, fecha: '2026-12-26', fuente: 'trm-superfinanciera' },
      items: [{ id: EBOOK.id, tipo: 'ebook', nombre: EBOOK.name, cop: 100000, usd: 25, origen: 'trm', disponible: true }],
    };
    Object.assign(respuestas, extra);
  };
  const elegirPayPal = async () => {
    fireEvent.click(await screen.findByRole('radio', { name: /PayPal/ }));
    await screen.findByText('Botón oficial de PayPal');
  };
  const acciones = () => ({ resolve: vi.fn(async () => {}), reject: vi.fn(async () => {}), restart: vi.fn(async () => {}) });

  it('sin PayPal activo en el servidor no se ofrece', async () => {
    abrir('/carrito/pago', [EBOOK]);
    await screen.findByRole('radio', { name: /Mercado Pago/ });
    expect(screen.queryByRole('radio', { name: /PayPal/ })).toBeNull();
  });

  it('muestra el total en USD, la TRM y su fuente; valida el correo antes de abrir PayPal', async () => {
    respuestas['/me/courses'] = 401;
    conPayPal();
    botones();
    abrir('/carrito/pago', [EBOOK]);
    await elegirPayPal();
    expect(document.querySelector('.q-to').textContent).toContain('$25,00');
    expect(document.querySelector('.q-to').textContent).toContain('USD');
    expect(screen.getByText(/TRM oficial del 26 de diciembre de 2026/).textContent).toMatch(/\$4\.000,00 COP por dólar.*Superintendencia Financiera.*\$100\.000 COP/);
    // Sin correo, PayPal no se abre.
    const a = acciones();
    await opciones.onClick({}, a);
    expect(a.reject).toHaveBeenCalled();
    expect(a.resolve).not.toHaveBeenCalled();
    expect(await screen.findByText(/Escribe un correo válido/)).toBeTruthy();
    expect(pedidos.some(([u]) => u.includes('/paypal/ordenes'))).toBe(false);
  });

  it('crea la orden con ids (no precios), captura y quita del carrito solo lo pagado', async () => {
    conPayPal({
      '/capturar': { estado: 'completada', entregada: true, totalUsd: 25, correo: 'a•••@correo.co', items: [{ id: EBOOK.id, tipo: 'ebook', nombre: EBOOK.name, usd: 25 }], mensaje: 'Pago aprobado.' },
      '/paypal/ordenes': { status: 201, cuerpo: { id: 9, ordenId: ORDEN, clave: 'clave-secreta', aprobarUrl: 'https://www.sandbox.paypal.com/checkoutnow?token=x', totalUsd: 25, items: [{ id: EBOOK.id, usd: 25 }] } },
    });
    botones();
    abrir('/carrito/pago', [EBOOK, KIT]);
    await elegirPayPal();
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: 'ana@correo.co' } });
    const a = acciones();
    opciones.onClick({}, a);
    expect(a.resolve).toHaveBeenCalled();
    expect(await opciones.createOrder()).toBe(ORDEN);
    const [, cuerpo] = pedidos.find(([u]) => u.endsWith('/paypal/ordenes'));
    expect(cuerpo).toMatchObject({ items: [{ id: EBOOK.id }], correo: 'ana@correo.co', aceptaTerminos: false });
    expect(JSON.stringify(cuerpo)).not.toContain('100000');
    await opciones.onApprove({ orderID: ORDEN }, acciones());
    const captura = pedidos.find(([u]) => u.includes('/capturar'));
    expect(captura[2]['X-Paypal-Clave']).toBe('clave-secreta');
    expect(await screen.findByRole('heading', { level: 1, name: '¡Pago aprobado!' })).toBeTruthy();
    await waitFor(() => expect(JSON.parse(localStorage.getItem('bpkh_cart_v1')).map((i) => i.id)).toEqual([KIT.id]));
    expect(screen.getByText(`Número de pago PayPal ${ORDEN}`)).toBeTruthy();
  });

  it('tarjeta rechazada: PayPal deja elegir otro medio y el carrito sigue igual', async () => {
    conPayPal({ '/capturar': { estado: 'rechazada', reintentar: true, mensaje: 'PayPal no aprobó ese medio de pago. No se hizo ningún cobro.' } });
    botones();
    abrir('/carrito/pago', [EBOOK]);
    await elegirPayPal();
    sessionStorage.setItem('edv_paypal_v1', JSON.stringify({ [ORDEN]: 'clave' }));
    const a = acciones();
    await opciones.onApprove({ orderID: ORDEN }, a);
    expect(a.restart).toHaveBeenCalled();
    expect((await screen.findByRole('alert')).textContent).toMatch(/No se hizo ningún cobro/);
    expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(1);
  });

  it('cancelar en PayPal avisa sin cobro; si el SDK no carga se ofrece abrir PayPal en su página', async () => {
    conPayPal();
    botones();
    abrir('/carrito/pago', [EBOOK]);
    await elegirPayPal();
    opciones.onCancel();
    expect((await screen.findByRole('alert')).textContent).toMatch(/no se hizo ningún cobro/);
    cleanup();
    delete window.paypal;
    // Sin window.paypal, el SDK se intenta cargar y falla (bloqueador).
    const original = document.head.appendChild.bind(document.head);
    vi.spyOn(document.head, 'appendChild').mockImplementation((n) => { if (n.tagName === 'SCRIPT') { setTimeout(() => n.onerror?.(), 0); return n; } return original(n); });
    abrir('/carrito/pago', [EBOOK]);
    fireEvent.click(await screen.findByRole('radio', { name: /PayPal/ }));
    expect(await screen.findByRole('button', { name: 'Abrir PayPal en su página' })).toBeTruthy();
    vi.restoreAllMocks();
  });

  it('al volver de PayPal sin aprobar, regresa al pago con el carrito intacto', async () => {
    respuestas['/capturar'] = { estado: 'creada', entregada: false, items: [] };
    abrir(`/carrito/resultado?paypal=retorno&token=${ORDEN}`, [EBOOK]);
    expect((await screen.findByRole('alert')).textContent).toMatch(/no se hizo ningún cobro/);
    expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(1);
  });
});
