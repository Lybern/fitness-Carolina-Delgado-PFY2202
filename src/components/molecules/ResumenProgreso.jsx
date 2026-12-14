import Boton from '../atoms/Boton';

/**
 * Molécula: Panel de seguimiento en vivo del progreso y calorías quemadas de la sesión.
 */
export default function ResumenProgreso({
  tituloEntrenamiento,
  ejerciciosCompletados,
  totalEjercicios,
  caloriasAcumuladas,
  caloriasTotales,
  onReiniciar,
}) {
  const porcentaje =
    totalEjercicios > 0
      ? Math.round((ejerciciosCompletados / totalEjercicios) * 100)
      : 0;
  const finalizado = totalEjercicios > 0 && ejerciciosCompletados === totalEjercicios;

  return (
    <section
      aria-label="Seguimiento del entrenamiento"
      data-testid="resumen-progreso"
      className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            data-testid="estado-progreso"
            className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-1 ${
              finalizado
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            {finalizado ? 'Entrenamiento completado' : 'Seguimiento en curso'}
          </span>
          <h3 className="text-base font-extrabold text-slate-900 m-0">
            Progreso de {tituloEntrenamiento}
          </h3>
        </div>

        {ejerciciosCompletados > 0 && (
          <Boton
            variant="secondary"
            onClick={onReiniciar}
            data-testid="btn-reiniciar-progreso"
          >
            Reiniciar seguimiento
          </Boton>
        )}
      </div>

      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
        <div
          role="progressbar"
          aria-valuenow={porcentaje}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ width: `${porcentaje}%` }}
          className="h-full bg-emerald-600 transition-all duration-300"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-slate-600">
        <span data-testid="progreso-ejercicios">
          {ejerciciosCompletados} de {totalEjercicios} ejercicios completados ({porcentaje}%)
        </span>
        <span data-testid="progreso-calorias" className="text-emerald-700">
          {caloriasAcumuladas} / {caloriasTotales} kcal quemadas
        </span>
      </div>
    </section>
  );
}
