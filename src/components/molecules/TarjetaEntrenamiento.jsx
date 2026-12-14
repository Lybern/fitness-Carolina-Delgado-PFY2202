import { Link } from 'react-router';
import Insignia from '../atoms/Insignia';

/**
 * Molécula: Tarjeta resumen de un entrenamiento obtenido desde la API REST.
 */
export default function TarjetaEntrenamiento({ entrenamiento, modoDebug = false }) {
  const rutaDetalle = modoDebug
    ? `/entrenamientos/${entrenamiento.id}?debug=true`
    : `/entrenamientos/${entrenamiento.id}`;

  return (
    <article
      data-testid="entrenamiento-card"
      className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Insignia
            texto={entrenamiento.categoria}
            tipo={entrenamiento.categoria}
            data-testid="entrenamiento-categoria"
          />
          <Insignia texto={entrenamiento.nivel} tipo={entrenamiento.nivel} />
        </div>

        <h2
          className="text-lg font-extrabold text-slate-900 m-0"
          data-testid="entrenamiento-titulo"
        >
          {entrenamiento.titulo}
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
          {entrenamiento.descripcion}
        </p>
      </div>

      <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
          <span data-testid="entrenamiento-duracion">
            Duración: <strong className="text-slate-900">{entrenamiento.duracion}</strong>
          </span>
          <span>
            Estimado:{' '}
            <strong className="text-emerald-700">
              {entrenamiento.caloriasEstimadas} kcal
            </strong>
          </span>
        </div>

        <Link
          to={rutaDetalle}
          data-testid="ver-detalle-entrenamiento"
          className="inline-flex items-center justify-center w-full rounded-xl bg-slate-900 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 no-underline transition-colors"
        >
          Ver detalle y ejercicios
        </Link>
      </div>
    </article>
  );
}
