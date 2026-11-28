import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

type Variante = 'primario' | 'secundario';

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

const base =
  'inline-flex cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-cesped-claro dark:focus-visible:ring-offset-slate-950';

const variantes: Record<Variante, string> = {
  primario:
    'bg-cesped text-white hover:bg-cesped-oscuro dark:bg-cesped-claro dark:text-slate-950 dark:hover:bg-cesped-claro/90',
  secundario:
    'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
};

export function Boton({
  variante = 'primario',
  className,
  children,
  ...props
}: BotonProps) {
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