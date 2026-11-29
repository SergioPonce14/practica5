import { useState } from 'react';
import { Boton } from './components/Boton';
import { caracteristicas } from './data/contenido';

export default function App() {
  const [oscuro, setOscuro] = useState(false);

  function toggleTema() {
    document.documentElement.classList.toggle('dark');
    setOscuro((prev) => !prev);
  }

  // Codigo JSX para la interfaz de usuario
  return (
    // Contenedor principal con clases para estilos y temas
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Contenedor principal con clases para estilos y temas */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
          <a href="#inicio" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-cesped text-sm text-white dark:bg-cesped-claro dark:text-slate-950">
              P7
            </span>
            <span>Pachanga7</span>
          </a>
          {/* Contenedor para los enlaces de navegación y el botón de cambio de tema */}
          <div className="flex items-center gap-6">
            <ul className="hidden gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
              <li>
                {/* Enlace de navegación al inicio con efecto hover para cambiar el color del texto */}
                <a href="#inicio" className="hover:text-cesped dark:hover:text-cesped-claro">
                  Inicio
                </a>
              </li>
              <li>
                {/* Enlace de navegación a la sección de características con efecto hover para cambiar el color del texto */}
                <a href="#caracteristicas" className="hover:text-cesped dark:hover:text-cesped-claro">
                  Características
                </a>
              </li>
            </ul>
            {/* Botón para cambiar entre el tema oscuro y claro con iconos */}
            <button
              type="button"
              onClick={toggleTema}
              aria-label={oscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-lg hover:bg-slate-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cesped dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 dark:focus-visible:ring-cesped-claro"
            >
              {oscuro ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Sección de inicio con animación de entrada y contenido centrado */}
        <section
          id="inicio"
          className="motion-safe:animate-entrada mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center md:py-24"
        >
          <span className="rounded-full bg-amarilla px-4 py-1 text-xs font-bold text-slate-950">
            Fútbol 7 semanal sin líos
          </span>
          {/* Título principal con clases para estilos y temas */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            Organiza tu pachanga en{' '}
            <span className="text-cesped dark:text-cesped-claro">dos minutos</span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-slate-600 md:text-lg dark:text-slate-300">
            Confirma asistencia en un toque, reparte equipos equilibrados y divide el coste de la pista.
          </p>
          {/* Contenedor para los botones de acción con clases para estilos y temas */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Boton className="w-full sm:w-auto">Crear partido gratis</Boton>
            <Boton variante="secundario" className="w-full sm:w-auto">
              Ver cómo funciona
            </Boton>
          </div>
        </section>
        {/* Sección de características con animación de entrada y contenido centrado */}
        <section id="caracteristicas" className="mx-auto max-w-5xl px-4 py-12 md:px-6">
          <h2 className="text-center text-2xl font-bold md:text-3xl">
            Todo listo antes del pitido inicial
          </h2>
          {/* Contenedor para las características con clases para estilos y temas */}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {caracteristicas.map((item) => (
              <article
                key={item.id}
                className="group rounded-card border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-cesped dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cesped-claro"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-12 items-center justify-center rounded-lg bg-cesped/10 text-2xl transition duration-300 group-hover:scale-110 dark:bg-cesped-claro/15"
                >
                  {item.icono}
                </span>
                <h3 className="mt-4 text-lg font-bold transition group-hover:text-cesped dark:group-hover:text-cesped-claro">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {item.descripcion}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      {/* Pie de página con clases para estilos y temas */}
      <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-600 sm:flex-row md:px-6 dark:text-slate-400">
          <p>© 2026 Pachanga7</p>
          <a href="#inicio" className="hover:text-cesped hover:underline dark:hover:text-cesped-claro">
            Volver arriba
          </a>
        </div>
      </footer>
    </div>
  );
}