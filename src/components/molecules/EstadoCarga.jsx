import Spinner from '../atoms/Spinner';

/**
 * Molécula: Indicador accesible de carga mientras se resuelven consultas REST o GraphQL.
 */
export default function EstadoCarga({ mensaje = 'Cargando información...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="estado-carga"
      className="flex items-center justify-center gap-3 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-slate-700 font-medium text-sm"
    >
      <Spinner />
      <span>{mensaje}</span>
    </div>
  );
}
