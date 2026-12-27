/**
 * La imagen para publicar: foto, título, QR del enlace y el aviso de
 * afiliado, en 1080×1350 (publicación) o 1080×1920 (historia). Se dibuja en
 * el navegador de la persona; se carga solo cuando la pide.
 */
import QRCode from 'qrcode';

export const FORMATOS = { publicacion: [1080, 1350], historia: [1080, 1920] };

// Por fetch y no con <img>: una foto de otro dominio sin permiso dejaría el
// lienzo bloqueado y no se podría descargar.
async function leer(src) {
  try {
    const r = await fetch(src, { credentials: 'omit' });
    return r.ok ? await createImageBitmap(await r.blob()) : null;
  } catch { return null; }
}

function lineas(ctx, texto, ancho) {
  const salida = [];
  let actual = '';
  for (const palabra of texto.split(/\s+/)) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (actual && ctx.measureText(prueba).width > ancho) { salida.push(actual); actual = palabra; } else actual = prueba;
  }
  return [...salida, actual];
}

export async function dibujarPieza({ url, titulo, etiqueta, apoyo, fotos, entera = false, formato = 'publicacion' }) {
  const [w, h] = FORMATOS[formato];
  const lienzo = document.createElement('canvas');
  lienzo.width = w; lienzo.height = h;
  const ctx = lienzo.getContext('2d');
  let foto = null;
  for (const f of fotos.filter(Boolean)) { foto = await leer(f); if (foto) break; } // eslint-disable-line no-await-in-loop
  const [logo] = await Promise.all([
    leer('/img/logo-edvanta.webp'),
    document.fonts?.load('800 72px Manrope').catch(() => null), document.fonts?.load('600 34px Inter').catch(() => null),
  ]);
  const m = 72;
  const altoFoto = formato === 'historia' ? 1130 : 600;
  const altoPie = 350;
  ctx.fillStyle = '#F8F7FC'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#DDEEF0'; ctx.fillRect(0, 0, w, altoFoto);
  if (foto) {
    const e = entera ? Math.min((w - 2 * m) / foto.width, (altoFoto - 80) / foto.height) : Math.max(w / foto.width, altoFoto / foto.height);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, altoFoto); ctx.clip();
    ctx.drawImage(foto, (w - foto.width * e) / 2, (altoFoto - foto.height * e) / 2, foto.width * e, foto.height * e);
    ctx.restore();
  }
  // El título baja de tamaño hasta caber entre la foto y el pie.
  ctx.textBaseline = 'top';
  const alto = h - altoFoto - altoPie - 150;
  let cuerpo = 76; let filas;
  do { ctx.font = `800 ${cuerpo}px Manrope, Arial, sans-serif`; filas = lineas(ctx, titulo, w - 2 * m); cuerpo -= 4; } while (filas.length * cuerpo * 1.2 > alto && cuerpo > 34);
  let y = altoFoto + 52;
  ctx.fillStyle = '#27747B'; ctx.font = '700 32px Inter, Arial, sans-serif'; ctx.fillText(etiqueta, m, y);
  y += 56;
  ctx.fillStyle = '#152D60'; ctx.font = `800 ${cuerpo + 4}px Manrope, Arial, sans-serif`;
  for (const f of filas) { ctx.fillText(f, m, y); y += (cuerpo + 4) * 1.16; }

  const pie = h - altoPie;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, pie, w, altoPie);
  const lado = 246;
  const qr = document.createElement('canvas');
  await QRCode.toCanvas(qr, url, { width: lado, margin: 1, color: { dark: '#152D60', light: '#FFFFFF' } });
  ctx.drawImage(qr, w - m - lado, pie + 52, lado, lado);
  if (logo) ctx.drawImage(logo, m, pie + 44, 190, (190 * logo.height) / logo.width);
  ctx.fillStyle = '#152D60'; ctx.font = '600 32px Inter, Arial, sans-serif';
  let yp = pie + 176;
  for (const f of lineas(ctx, apoyo, w - 3 * m - lado)) { ctx.fillText(f, m, yp); yp += 42; }
  ctx.fillStyle = '#44566E'; ctx.font = '400 26px Inter, Arial, sans-serif'; ctx.fillText('Enlace de afiliado', m, h - 62);
  return new Promise((ok, mal) => { lienzo.toBlob((b) => (b ? ok(b) : mal(new Error('sin imagen'))), 'image/png'); });
}
