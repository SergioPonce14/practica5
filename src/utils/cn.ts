import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
// Función cn que combina clases de Tailwind CSS y otras clases condicionales
export function cn(...inputs: ClassValue[]) {
  // Combina las clases usando clsx y luego las fusiona usando twMerge para obtener una cadena de clases final
  return twMerge(clsx(inputs));
}