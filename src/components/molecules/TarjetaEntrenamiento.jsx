import { Link } from 'react-router';
import Insignia from '../atoms/Insignia';
import { obtenerImagenEntrenamiento } from '../../utils/imagenesEntrenamiento';

// ---------------------------------------------------------------------------
// Molécula: Tarjeta resumen de un entrenamiento obtenido desde la API REST.
// Incorpora cabecera fotográfica por categoría, insignias de nivel y duración,
// y enlace directo hacia la ficha detallada GraphQL.
// ---------------------------------------------------------------------------
export default function TarjetaEntrenamiento({ entrenamiento, modoDebug = false }) {
  const rutaDetalle = modoDebug
    ? `/entrenamientos/${entrenamiento.id}?debug=true`
    : `/entrenamientos/${entrenamiento.id}`;

  const imagen = obtenerImagenEntrenamiento(entrenamiento.categoria);

  return (
    <article
      data-testid="entrenamiento-card"
      className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* Cabecera visual con fotografía temática e insignias flotantes */}
        <div className="relative h-44 bg-slate-900 overflow-hidden">
          <img
            src={imagen}
            alt={`Entrenamiento ${entrenamiento.titulo} de categoría ${entrenamiento.categoria}`}
            loading="lazy"
            className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/30 to-transparent" />

          <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
            <Insignia
              texto={entrenamiento.categoria}
              tipo={entrenamiento.categoria}
              data-testid="entrenamiento-categoria"
            />
            <Insignia texto={entrenamiento.nivel} tipo={entrenamiento.nivel} />
          </div>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <h2
              className="text-lg font-extrabold m-0 drop-shadow-sm"
              data-testid="entrenamiento-titulo"
            >
              {entrenamiento.titulo}
            </h2>
          </div>
        </div>

        <div className="p-5 pb-3">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
            {entrenamiento.descripcion}
          </p>
        </div>
      </div>

      <div className="p-5 pt-3 flex flex-col gap-3 border-t border-slate-100">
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
