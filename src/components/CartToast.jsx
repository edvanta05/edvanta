import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

/**
 * «Agregado al carrito»: aviso breve con el acceso al carrito.
 * Colores de la landing aprobada (azul noche y turquesa), botón de 44 px
 * y sin animación si la persona pidió reducir el movimiento.
 */
export default function CartToast() {
  const { lastAdded, openCart } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(t);
  }, [lastAdded]);

  if (!lastAdded) return null;

  return (
    <div
      role="status"
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] transition-all duration-300 motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-3 rounded-xl bg-[#112955] py-2 pl-3 pr-2 text-white shadow-xl max-w-[92vw]">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f7f6] text-[#087d80]">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold leading-none">Agregado al carrito</p>
          <p className="mt-0.5 max-w-[180px] truncate text-xs text-white/80">{lastAdded.name}</p>
        </div>
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() => { setVisible(false); openCart(); }}
          className="ml-1 min-h-[44px] shrink-0 rounded-[10px] bg-[#087d80] px-4 text-xs font-bold text-white transition-colors hover:bg-[#06676a] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#29b6b2]"
        >
          Ver carrito
        </button>
      </div>
    </div>
  );
}
