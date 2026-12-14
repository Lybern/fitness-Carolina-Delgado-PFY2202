import { Routes, Route, NavLink, Link, useSearchParams } from 'react-router';
import Inicio from './pages/Inicio';
import Entrenamientos from './pages/Entrenamientos';
import DetalleEntrenamiento from './pages/DetalleEntrenamiento';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada';

// ---------------------------------------------------------------------------
// Componente raíz de la aplicación: define el layout responsivo en 3 cortes
// (móvil, tablet y escritorio), el menú de navegación y las rutas declarativas
// con react-router. Las consultas REST y GraphQL se delegan a cada vista para
// evitar descargas innecesarias desde la portada.
// ---------------------------------------------------------------------------
export default function App() {
  const [searchParams] = useSearchParams();
  const modoDebug = searchParams.get('debug') === 'true';
  const rutaInicio = modoDebug ? '/?debug=true' : '/';
  const rutaEntrenamientos = modoDebug
    ? '/entrenamientos?debug=true'
    : '/entrenamientos';

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800 antialiased">
      <header className="bg-gradient-to-r from-slate-950 via-emerald-950 to-teal-900 text-white shadow-md border-b border-emerald-900/40">
        <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between flex-wrap gap-4">
          <Link
            to={rutaInicio}
            className="flex items-center gap-3.5 no-underline text-white group"
          >
            <div className="w-11 h-11 bg-emerald-500/20 group-hover:bg-emerald-500/30 rounded-xl border border-emerald-400/30 shadow-sm flex items-center justify-center transition-colors">
              <svg
                width="24"
                height="24"
                className="w-6 h-6 text-emerald-300 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black m-0 tracking-tight">
                FitTrack Pro
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200 m-0">
                Seguimiento inteligente de entrenamientos y planes de ejercicio
              </p>
            </div>
          </Link>

          <span className="hidden sm:inline-flex items-center gap-2 bg-emerald-900/60 border border-emerald-400/30 text-emerald-100 text-xs font-semibold px-3 py-1.5 rounded-full">
            Planes de Ejercicio 2026
          </span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto w-full px-4 py-6 sm:py-8 flex flex-col md:flex-row gap-6 items-start flex-1">
        <nav
          className="w-full md:w-60 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex-shrink-0"
          aria-label="Navegación principal"
        >
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider m-0 mb-3 pb-2 border-b border-slate-100">
            Menú Principal
          </h2>

          <ul className="list-none p-0 m-0 flex flex-row md:flex-col gap-2.5">
            <li className="flex-1 md:flex-initial">
              <NavLink
                to={rutaInicio}
                end
                data-testid="nav-inicio"
                className={({ isActive }) =>
                  `flex items-center justify-center md:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm sm:text-base font-bold transition-all no-underline border-2 ${
                    isActive
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                  }`
                }
              >
                Inicio
              </NavLink>
            </li>
            <li className="flex-1 md:flex-initial">
              <NavLink
                to={rutaEntrenamientos}
                data-testid="nav-entrenamientos"
                className={({ isActive }) =>
                  `flex items-center justify-center md:justify-start gap-2.5 px-4 py-3 rounded-xl text-sm sm:text-base font-bold transition-all no-underline border-2 ${
                    isActive
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                  }`
                }
              >
                Entrenamientos
              </NavLink>
            </li>
          </ul>

          <div className="hidden md:block mt-6 pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-700 m-0 mb-1">
              Guía de seguimiento
            </p>
            <p className="text-xs text-slate-500 leading-relaxed m-0">
              Registra tus planes de ejercicio y accede al detalle de cada sesión para marcar los ejercicios completados.
            </p>
          </div>
        </nav>

        <main className="flex-1 w-full min-w-0" id="contenido-principal">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/entrenamientos" element={<Entrenamientos />} />
            <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
            <Route path="*" element={<PaginaNoEncontrada />} />
          </Routes>
        </main>
      </div>

      <footer className="text-center py-6 bg-white border-t border-slate-200 text-slate-500 text-xs mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="m-0 font-medium text-slate-600">
            FitTrack Pro — Seguimiento de Entrenamientos
          </p>
          <p className="m-0">
            © 2026 FitTrack Pro · Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
