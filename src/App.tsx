import { useState } from 'react';
import { Boton } from './components/Boton';

export default function App() {
  const [oscuro, setOscuro] = useState(false);

  function toggleTema() {
    document.documentElement.classList.toggle('dark');
    setOscuro((prev) => !prev);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a
            href="#inicio"
            className="flex items-center gap-2 rounded-lg text-lg font-bold tracking-tight focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped dark:focus-visible:ring-cesped-claro"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-cesped text-sm font-bold text-white dark:bg-cesped-claro dark:text-slate-950">
              P7
            </span>
            <span>Pachanga7</span>
          </a>

          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
              <li>
                <a
                  href="#caracteristicas"
                  className="rounded hover:text-cesped focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped dark:hover:text-cesped-claro dark:focus-visible:ring-cesped-claro"
                >
                  Características
                </a>
              </li>
              <li>
                <a
                  href="#precios"
                  className="rounded hover:text-cesped focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped dark:hover:text-cesped-claro dark:focus-visible:ring-cesped-claro"
                >
                  Precios
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={toggleTema}
              aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-lg transition hover:bg-slate-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 dark:focus-visible:ring-cesped-claro"
            >
              {oscuro ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section
          id="inicio"
          className="motion-safe:animate-entrada mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center md:py-24"
        >
          <span className="rounded-full border border-cesped/20 bg-cesped/10 px-4 py-1 text-xs font-semibold text-cesped dark:border-cesped-claro/30 dark:bg-cesped-claro/10 dark:text-cesped-claro">
            Fútbol 7 semanal sin grupos de WhatsApp eternos
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl dark:text-white">
            Organiza tu Partido en{' '}
            <span className="text-cesped dark:text-cesped-claro">
              dos minutos
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg dark:text-slate-300">
            Confirma asistencia en un toque, reparte dos equipos equilibrados y
            divide el coste de la pista sin perseguir a nadie.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Boton className="w-full sm:w-auto">Crear partido gratis</Boton>
            <Boton variante="secundario" className="w-full sm:w-auto">
              Ver cómo funciona
            </Boton>
          </div>
        </section>
      </main>
    </div>
  );
}