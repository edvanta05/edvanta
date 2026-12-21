/**
 * Dibujos propios para los esquemas de las clases. Formas simples, con la
 * paleta de la clase; son decorativos: el texto del esquema lo dice todo.
 */
const A = 'var(--exp-azul)';
const T = 'var(--exp-teal)';
const L = 'var(--exp-lavanda-claro)';
const CLARO = { a: '#c9d8f8', t: '#bfe6e6', l: '#dcd3f8', r: '#f6c9c2' };

const FORMAS = {
  higado: (
    <>
      <path d="M8 34c0-13 13-20 30-19 12 .6 20 4 20 10 0 7-9 9-16 13-7 4-9 12-19 12C14 50 8 44 8 34Z" fill={CLARO.a} stroke={A} />
      <path d="M36 15c0 8-2 14-6 20" fill="none" stroke={A} /><path d="M34 40c4 0 6 3 5 7" fill={CLARO.t} stroke={T} />
      <path d="M17 32c2-5 6-8 11-9" fill="none" stroke="#fff" strokeWidth="2.6" />
    </>
  ),
  intestino: (
    <>
      <path d="M14 14h32a6 6 0 0 1 0 12H20a6 6 0 0 0 0 12h26a6 6 0 0 1 0 12H18" fill="none" stroke={T} strokeWidth="11" strokeLinecap="round" />
      <path d="M14 14h32a6 6 0 0 1 0 12H20a6 6 0 0 0 0 12h26a6 6 0 0 1 0 12H18" fill="none" stroke={CLARO.t} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  musculo: (
    <>
      <path d="M10 46C12 26 24 13 46 10l8 8C51 38 38 52 18 54Z" fill={CLARO.l} stroke={L} />
      <path d="M18 46c4-14 14-25 30-29M24 49c5-11 14-20 26-24M15 40c4-11 12-19 24-24" fill="none" stroke={L} strokeWidth="1.8" />
      <circle cx="12" cy="52" r="4" fill="#fff" stroke={L} /><circle cx="52" cy="12" r="4" fill="#fff" stroke={L} />
    </>
  ),
  rinon: (
    <>
      <path d="M36 9c12 0 18 11 18 23s-7 23-18 23c-8 0-12-5-11-11 1-5 5-7 5-12s-4-7-5-12c-1-6 3-11 11-11Z" fill={CLARO.a} stroke={A} />
      <path d="M41 20c-4 2-6 5-6 8M45 32h-9M41 44c-4-2-6-5-6-8" fill="none" stroke={A} />
      <path d="M31 32H20c-6 0-8 4-8 10v12" fill="none" stroke={T} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  pancreas: (
    <>
      <path d="M7 38c-1-9 7-14 15-12 7 2 11-2 18-5 9-4 18-1 18 6 0 8-9 9-15 12-8 4-13 12-23 12-8 0-12-6-13-13Z" fill={CLARO.t} stroke={T} />
      <g fill="#fff" stroke={T}><circle cx="19" cy="37" r="4" /><circle cx="32" cy="35" r="3.4" /><circle cx="46" cy="28" r="3.4" /></g>
    </>
  ),
  corazon: (
    <>
      <path d="M32 54C17 43 9 34 9 24c0-7 5-12 12-12 5 0 9 3 11 7 2-4 6-7 11-7 7 0 12 5 12 12 0 10-8 19-23 30Z" fill={CLARO.r} stroke="#b9483a" />
      <path d="M13 32h10l4-8 6 15 4-7h14" fill="none" stroke="#b9483a" strokeWidth="2.4" />
    </>
  ),
  celula: (
    <>
      <circle cx="32" cy="32" r="23" fill={CLARO.t} stroke={T} /><circle cx="37" cy="28" r="9" fill={CLARO.l} stroke={L} />
      <path d="M16 38c4-4 10-4 13 0-3 5-10 5-13 0Z" fill="#fff" stroke={A} /><path d="M20 38c2-2 3 2 5 0" fill="none" stroke={A} />
      <circle cx="40" cy="44" r="3" fill="#fff" stroke={T} />
    </>
  ),
  comprimido: (
    <>
      <rect x="6" y="21" width="52" height="22" rx="11" fill="#fff" stroke={A} /><path d="M32 21v22" stroke={A} />
      <path d="M32 21h15a11 11 0 0 1 0 22H32Z" fill={CLARO.a} stroke={A} />
    </>
  ),
  vaso: (
    <>
      <path d="M6 20c18-6 34 6 52 0v24c-18 6-34-6-52 0Z" fill={CLARO.r} stroke="#b9483a" />
      <g fill="#fff" stroke="#b9483a"><ellipse cx="18" cy="31" rx="5" ry="3.4" /><ellipse cx="33" cy="33" rx="5" ry="3.4" /><ellipse cx="47" cy="31" rx="5" ry="3.4" /></g>
    </>
  ),
  cerebro: (
    <>
      <path d="M31 12c-6-4-14 0-14 7-6 1-9 9-5 14-3 7 2 14 9 14 3 5 10 5 10 0V12ZM33 12c6-4 14 0 14 7 6 1 9 9 5 14 3 7-2 14-9 14-3 5-10 5-10 0V12Z" fill={CLARO.l} stroke={L} />
      <path d="M17 19c4 0 6 2 6 5M12 33c5-2 8 0 9 3M47 19c-4 0-6 2-6 5M52 33c-5-2-8 0-9 3" fill="none" stroke={L} />
    </>
  ),
  pulmon: (
    <>
      <path d="M32 9v18" stroke={A} strokeWidth="4" strokeLinecap="round" />
      <path d="M28 27C27 17 21 16 17 23c-6 10-9 20-8 27 1 5 8 5 14 2 5-2 6-6 6-12ZM36 27c1-10 7-11 11-4 6 10 9 20 8 27-1 5-8 5-14 2-5-2-6-6-6-12Z" fill={CLARO.a} stroke={A} />
    </>
  ),
  grasa: (
    <g fill="#fff1d6" stroke="#b9822a"><circle cx="22" cy="23" r="13" /><circle cx="43" cy="25" r="11" /><circle cx="33" cy="43" r="13" /><g fill="#b9822a"><circle cx="13" cy="28" r="1.6" /><circle cx="51" cy="29" r="1.6" /><circle cx="25" cy="50" r="1.6" /></g></g>
  ),
};

export default function Dibujo({ nombre, size = 64 }) {
  const forma = FORMAS[nombre];
  if (!forma) return null;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" focusable="false">{forma}</svg>
  );
}
