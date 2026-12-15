import { Link, useSearchParams } from 'react-router';
import { IMAGEN_HERO_INICIO } from '../utils/imagenesEntrenamiento';

// ---------------------------------------------------------------------------
// Tarjetas informativas de la portada con fotografía temática por módulo.
// ---------------------------------------------------------------------------
const PILARES = [
  {
    etiqueta: 'Catálogo REST',
    titulo: 'Planes de Entrenamiento REST',
    descripcion:
      'Explora rutinas organizadas por duración, nivel y categoría, y registra tus propios planes personalizados.',
    imagen:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80',
    alt: 'Corredor entrenando resistencia cardiovascular al aire libre',
  },
  {
    etiqueta: 'Detalle GraphQL',
    titulo: 'Detalle Técnico vía GraphQL',
    descripcion:
      'Consulta los ejercicios específicos de cada sesión con sus series, repeticiones, tiempos de descanso y calorías.',
    imagen:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    alt: 'Entrenamiento de fuerza con pesas en gimnasio moderno',
  },
  {
    etiqueta: 'Control en Vivo',
    titulo: 'Seguimiento en Tiempo Real',
    descripcion:
      'Marca cada ejercicio completado durante tu entrenamiento y visualiza tu progreso porcentual y gasto calórico.',
    imagen:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    alt: 'Sesión funcional y seguimiento de actividad física',
  },
];

// ---------------------------------------------------------------------------
// Página: Portada de bienvenida de FitTrack Pro.
// No ejecuta llamadas a la API al montar; las consultas se disparan bajo demanda.
// ---------------------------------------------------------------------------
export default function Inicio() {
  const [searchParams] = useSearchParams();
  const modoDebug = searchParams.get('debug') === 'true';
  const rutaEntrenamientos = modoDebug
    ? '/entrenamientos?debug=true'
    : '/entrenamientos';

  return (
    <section className="flex flex-col gap-6">
      {/* Hero Banner con fotografía panorámica de fondo, gradiente profundo y métricas */}
      <div className="relative overflow-hidden bg-slate-950 text-white rounded-3xl p-7 sm:p-10 shadow-lg border border-emerald-900/40">
        <img
          src={IMAGEN_HERO_INICIO}
          alt="Gimnasio equipado para entrenamiento físico"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950/90 to-teal-900/80" />

        <div className="relative z-10 flex flex-col gap-5 max-w-2xl">
          <span className="inline-flex w-fit items-center gap-2 bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Plataforma de Seguimiento Fitness
          </span>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-4xl font-black m-0 tracking-tight leading-tight">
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
              className="inline-flex items-center justify-center rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm sm:text-base px-6 py-3 no-underline shadow-md hover:-translate-y-0.5 transition-all"
            >
              Explorar entrenamientos
            </Link>
          </div>

          {/* Indicadores visuales de la plataforma */}
          <div className="grid grid-cols-3 gap-4 mt-3 pt-5 border-t border-white/15">
            <div>
              <span className="block text-xl sm:text-2xl font-black text-emerald-300">
                5+
              </span>
              <span className="text-xs text-emerald-100/80">Planes activos</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black text-amber-300">
                20+
              </span>
              <span className="text-xs text-emerald-100/80">Ejercicios guiados</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black text-teal-300">
                100%
              </span>
              <span className="text-xs text-emerald-100/80">Seguimiento en vivo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjetas de características con cabecera fotográfica en 3 cortes responsivos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PILARES.map((pilar, index) => (
          <article
            key={pilar.titulo}
            data-testid="tarjeta-pilar"
            className={`group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col ${
              index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <div className="relative h-44 bg-slate-900 overflow-hidden">
              <img
                src={pilar.imagen}
                alt={pilar.alt}
                loading="lazy"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent" />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                {pilar.etiqueta}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col gap-2">
              <h3 className="text-base font-extrabold text-slate-900 m-0">
                {pilar.titulo}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 m-0 leading-relaxed">
                {pilar.descripcion}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
