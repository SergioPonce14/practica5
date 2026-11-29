import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

type Variante = 'primario' | 'secundario';
// Definición de las propiedades del componente Boton
//ButtonProps extiende las propiedades de un botón HTML y agrega una propiedad opcional "variante" que puede ser "primario" o "secundario"
interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}
// Clases base para el botón, aplicando estilos comunes a todas las variantes
const base =
  'inline-flex cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-cesped-claro dark:focus-visible:ring-offset-slate-950';
// Clases específicas para cada variante del botón, aplicando estilos únicos según la variante seleccionada
//Record<Variante, string> es un tipo de TypeScript que define un objeto donde las claves son del tipo Variante
//  y los valores son cadenas de texto (string). Esto permite asociar cada variante con sus clases CSS correspondientes.
const variantes: Record<Variante, string> = {
  primario:
    'bg-cesped text-white hover:bg-cesped-oscuro dark:bg-cesped-claro dark:text-slate-950 dark:hover:bg-cesped-claro/90',
  secundario:
    'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
};
// Componente Boton que renderiza un botón con estilos y variantes personalizables
export function Boton({
  variante = 'primario',
  className,
  children,
  // Se utiliza el operador de propagación para pasar todas las demás propiedades del botón al elemento <button>
  ...props
}: BotonProps) {
  // Renderiza un botón con las clases base, las clases de la variante seleccionada y cualquier clase adicional proporcionada
  return (
    <button
      type={props.type ?? 'button'}
      className={cn(base, variantes[variante], className)}
      {...props}
    >
      {children}
    </button>
  );
}