import { Link } from 'react-router';

/**
 * Página: Vista 404 para rutas no registradas dentro de la aplicación SPA.
 */
export default function PaginaNoEncontrada() {
  return (
    <section
      data-testid="pagina-404"
      className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm text-center flex flex-col items-center gap-4"
    >
      <span className="inline-block bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
        Error 404
      </span>
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 m-0">
        Página no encontrada
      </h1>
      <p className="text-sm text-slate-600 max-w-md m-0">
        La ruta que intentas consultar no existe dentro de FitTrack Pro. Puedes volver a la portada o explorar los entrenamientos disponibles.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          data-testid="link-volver-inicio"
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-2.5 no-underline"
        >
          Volver al inicio
        </Link>
        <Link
          to="/entrenamientos"
          className="inline-flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-sm px-5 py-2.5 no-underline"
        >
          Ir a entrenamientos
        </Link>
      </div>
    </section>
  );
}
