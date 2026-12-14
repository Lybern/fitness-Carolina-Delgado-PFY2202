import Boton from '../atoms/Boton';
import Insignia from '../atoms/Insignia';

/**
 * Molécula: Tarjeta individual de un ejercicio obtenido desde la API GraphQL,
 * permitiendo marcarlo como completado durante el seguimiento del plan.
 */
export default function TarjetaEjercicio({
  ejercicio,
  completado = false,
  onAlternarCompletado,
}) {
  return (
    <article
      data-testid="ejercicio-card"
      className={`rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 ${
        completado
          ? 'bg-emerald-50/70 border-emerald-400 shadow-sm'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h4
            className="text-base font-extrabold text-slate-900 m-0"
            data-testid="ejercicio-nombre"
          >
            {ejercicio.nombre}
          </h4>
          <Insignia texto={`${ejercicio.calorias} kcal`} tipo="Cardio" />
        </div>

        <p className="text-xs font-semibold text-slate-500 m-0">
          Grupo muscular: <span className="text-slate-700">{ejercicio.grupoMuscular}</span>
        </p>

        <dl className="grid grid-cols-3 gap-2 m-0 mt-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
          <div>
            <dt className="text-slate-500 font-medium">Series</dt>
            <dd className="m-0 font-bold text-slate-900" data-testid="ejercicio-series">
              {ejercicio.series} series
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 font-medium">Repeticiones</dt>
            <dd
              className="m-0 font-bold text-slate-900"
              data-testid="ejercicio-repeticiones"
            >
              {ejercicio.repeticiones}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 font-medium">Descanso</dt>
            <dd className="m-0 font-bold text-slate-900">{ejercicio.descanso}</dd>
          </div>
        </dl>
      </div>

      <Boton
        variant={completado ? 'success' : 'secondary'}
        aria-pressed={completado}
        onClick={() => onAlternarCompletado(ejercicio.id)}
        data-testid="btn-completar-ejercicio"
        className="w-full"
      >
        {completado ? 'Ejercicio completado' : 'Marcar como completado'}
      </Boton>
    </article>
  );
}
