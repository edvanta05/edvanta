/**
 * «Estudiar con certificado», en todo el sitio y en el aula: deja el curso
 * en el carrito y abre /carrito. La cuenta, los términos y el medio de pago
 * se piden en /carrito/pago (src/pages/Carrito.jsx).
 */
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export function useComprarCurso() {
  const { addItem } = useCart();
  const navigate = useNavigate();
  return useCallback((producto, opciones) => {
    addItem(producto);
    navigate('/carrito', opciones);
  }, [addItem, navigate]);
}
