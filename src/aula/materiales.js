/** Nombres de los materiales de campo, iguales para el equipo y para administración. */
import { Mail, MessageCircle, Printer, Share2, Smartphone } from 'lucide-react';

export const CANALES = [
  { clave: 'mostrar', label: 'Mostrar en consulta', Icono: Smartphone },
  { clave: 'imprimir', label: 'Imprimir y dejar', Icono: Printer },
  { clave: 'correo', label: 'Enviar por correo', Icono: Mail },
  { clave: 'mensajeria', label: 'WhatsApp', Icono: MessageCircle },
  { clave: 'redes', label: 'Redes', Icono: Share2 },
];
export const TIPOS = {
  lamina: 'Lámina', ficha: 'Ficha', triptico: 'Tríptico', guia: 'Guía', video: 'Video', formato: 'Formato', otro: 'Material',
};
export const PUBLICOS = {
  medico: 'Médico', farmaceutico: 'Químico farmacéutico', paciente: 'Paciente', interno: 'Equipo interno',
};
export const FORMATOS = { impreso: 'Impreso', digital: 'Digital', tableta: 'Para la tableta', otro: 'Otro' };
export const ESTADOS_PEDIDO = { nueva: 'Nueva', en_proceso: 'En proceso', entregada: 'Entregada', rechazada: 'Rechazada' };
