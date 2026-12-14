import { Link } from 'react-router';
import Boton from '../atoms/Boton';

// ---------------------------------------------------------------------------
// Molécula: Alerta accesible (role="alert") con acciones diferenciadas.
// Distingue errores 404 (recurso inexistente, ofrece restablecer listado) de
// errores 500, red o GraphQL (ofrece reintentar la consulta fallida).
// ---------------------------------------------------------------------------
export default function AlertaError({
  mensaje,
  codigo = null,
  onReintentar = null,
  onRestablecer = null,
  disabledReintento = false,
  mostrarVolver = false,
}) {
  const esNotFound = codigo === 404;

  return (
    <div
      role="alert"
      data-testid="alerta-error"
      className={`p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
        esNotFound
          ? 'bg-amber-50 border-amber-300 text-amber-950'
          : 'bg-rose-50 border-rose-300 text-rose-950'
      }`}
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-sm sm:text-base font-extrabold m-0">
          {esNotFound
            ? 'Recurso no disponible (404)'
            : 'No fue posible completar la consulta'}
        </h2>
        <p className="text-xs sm:text-sm m-0 opacity-90">{mensaje}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
        {onReintentar && (
          <Boton
            variant="danger"
            onClick={onReintentar}
            disabled={disabledReintento}
            data-testid="btn-reintentar"
          >
            Reintentar consulta
          </Boton>
        )}

        {onRestablecer && (
          <Boton
            variant="secondary"
            onClick={onRestablecer}
            disabled={disabledReintento}
            data-testid="btn-restablecer"
          >
            Restablecer catálogo
          </Boton>
        )}

        {mostrarVolver && (
          <Link
            to="/entrenamientos"
            data-testid="link-volver-desde-error"
            className="inline-flex items-center justify-center font-semibold rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3.5 py-2 text-xs sm:text-sm no-underline"
          >
            Volver a entrenamientos
          </Link>
        )}
      </div>
    </div>
  );
}
