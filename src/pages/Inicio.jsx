import { Link, useSearchParams } from 'react-router';

const PILARES = [
  {
    titulo: 'Planes de Entrenamiento REST',
    descripcion:
      'Explora rutinas organizadas por duración, nivel y categoría, y registra tus propios planes personalizados.',
  },
  {
    titulo: 'Detalle Técnico vía GraphQL',
    descripcion:
      'Consulta los ejercicios específicos de cada sesión con sus series, repeticiones, tiempos de descanso y calorías.',
  },
  {
    titulo: 'Seguimiento en Tiempo Real',
    descripcion:
      'Marca cada ejercicio completado durante tu entrenamiento y visualiza tu progreso porcentual y gasto calórico.',
  },
];

/**
 * Página: Portada de bienvenida de FitTrack Pro.
 * No ejecuta llamadas a la API al montar; las consultas se disparan bajo demanda.
 */
export default function Inicio() {
  const [searchParams] = useSearchParams();
  const modoDebug = searchParams.get('debug') === 'true';
  const rutaEntrenamientos = modoDebug
    ? '/entrenamientos?debug=true'
    : '/entrenamientos';

  return (
    <section className="flex flex-col gap-6">
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-900 text-white rounded-3xl p-7 sm:p-10 shadow-md border border-emerald-900/40 flex flex-col gap-5">
        <span className="inline-flex w-fit items-center gap-2 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Plataforma de Seguimiento Fitness
        </span>

        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="text-2xl sm:text-4xl font-black m-0 tracking-tight">
            Registra, planifica y cumple cada sesión de entrenamiento
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/90 m-0 leading-relaxed">
            Organiza tus rutinas de cardio, fuerza, flexibilidad y entrenamiento funcional en un solo lugar con control detallado de ejercicios y calorías quemadas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to={rutaEntrenamientos}
            data-testid="btn-explorar-entrenamientos"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm px-5 py-3 no-underline shadow-md transition-colors"
          >
            Explorar entrenamientos
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PILARES.map((pilar) => (
          <article
            key={pilar.titulo}
            data-testid="tarjeta-pilar"
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-2"
          >
            <h3 className="text-base font-extrabold text-slate-900 m-0">
              {pilar.titulo}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 m-0 leading-relaxed">
              {pilar.descripcion}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
