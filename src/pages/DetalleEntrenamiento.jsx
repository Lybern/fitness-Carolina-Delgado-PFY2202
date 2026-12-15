import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { Link, useParams, useSearchParams } from 'react-router';
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones';
import Boton from '../components/atoms/Boton';
import Insignia from '../components/atoms/Insignia';
import EstadoCarga from '../components/molecules/EstadoCarga';
import AlertaError from '../components/molecules/AlertaError';
import TarjetaEjercicio from '../components/molecules/TarjetaEjercicio';
import ResumenProgreso from '../components/molecules/ResumenProgreso';
import { obtenerImagenEntrenamiento } from '../utils/imagenesEntrenamiento';

// ---------------------------------------------------------------------------
// Página: Detalle y Seguimiento de Entrenamiento (GraphQL).
// Consume el endpoint GraphQL simulado mediante useQuery de Apollo Client para
// desplegar ejercicios específicos, repeticiones y calorías quemadas, además de
// gestionar el seguimiento interactivo del progreso de la sesión.
// ---------------------------------------------------------------------------
export default function DetalleEntrenamiento() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [completadosIds, setCompletadosIds] = useState([]);

  const simularError = searchParams.get('error') === 'graphql';
  const modoDebug = searchParams.get('debug') === 'true';
  const mostrarControlesPrueba = import.meta.env.DEV || modoDebug || simularError;
  const rutaListado = modoDebug ? '/entrenamientos?debug=true' : '/entrenamientos';

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_ENTRENAMIENTO, {
    variables: { id, simularError },
    notifyOnNetworkStatusChange: true,
  });

  const entrenamiento = data?.entrenamiento;
  const ejercicios = entrenamiento?.ejercicios || [];

  // Alterna el estado completado de un ejercicio individual sin mutar el arreglo previo
  const alternarEjercicio = (ejercicioId) => {
    setCompletadosIds((prev) =>
      prev.includes(ejercicioId)
        ? prev.filter((item) => item !== ejercicioId)
        : [...prev, ejercicioId]
    );
  };

  // Restablece a cero el avance de la sesión actual
  const reiniciarProgreso = () => {
    setCompletadosIds([]);
  };

  // Suma únicamente las calorías de los ejercicios marcados como completados
  const caloriasAcumuladas = ejercicios.reduce(
    (acumulado, ej) =>
      completadosIds.includes(ej.id) ? acumulado + ej.calorias : acumulado,
    0
  );

  const activarSimulacionError = () => {
    setSearchParams(
      modoDebug ? { debug: 'true', error: 'graphql' } : { error: 'graphql' }
    );
  };

  const limpiarSimulacionError = () => {
    setSearchParams(modoDebug ? { debug: 'true' } : {});
  };

  const manejarReintentoGraphql = () => {
    if (simularError) {
      limpiarSimulacionError();
    } else {
      refetch();
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-teal-200 mb-1.5">
            Ficha Técnica GraphQL
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 m-0">
            Detalle y Seguimiento del Entrenamiento
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm m-0 mt-0.5">
            Revisa cada ejercicio, sus repeticiones y registra las calorías quemadas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={rutaListado}
            data-testid="btn-volver-entrenamientos"
            className="inline-flex items-center justify-center font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 px-3.5 py-2 text-xs sm:text-sm no-underline"
          >
            Volver a entrenamientos
          </Link>

          {!simularError && (
            <Boton
              variant="secondary"
              onClick={() => refetch()}
              disabled={loading}
              data-testid="btn-actualizar-detalle"
            >
              Actualizar rutina
            </Boton>
          )}

          {mostrarControlesPrueba &&
            (simularError ? (
              <Boton
                variant="simulationActive"
                onClick={limpiarSimulacionError}
                data-testid="btn-restaurar-gql"
              >
                Restaurar consulta
              </Boton>
            ) : (
              <Boton
                variant="simulation"
                onClick={activarSimulacionError}
                data-testid="btn-simular-error-gql"
              >
                Simular error GraphQL
              </Boton>
            ))}
        </div>
      </div>

      {loading && (
        <EstadoCarga
          mensaje={`Consultando ejercicios y calorías del entrenamiento ${id}...`}
        />
      )}

      {error && (
        <AlertaError
          mensaje={error.message}
          onReintentar={manejarReintentoGraphql}
          disabledReintento={loading}
          mostrarVolver={true}
        />
      )}

      {!loading && !error && !entrenamiento && (
        <div
          role="alert"
          data-testid="entrenamiento-no-encontrado"
          className="p-6 bg-amber-50 border border-amber-300 rounded-2xl text-amber-950 text-sm shadow-sm"
        >
          <h2 className="text-base font-extrabold m-0 mb-1">
            Entrenamiento &quot;{id}&quot; no registrado en el catálogo
          </h2>
          <p className="m-0 mb-4 text-amber-900">
            No encontramos ejercicios asociados al identificador indicado. Selecciona un plan disponible desde el listado general.
          </p>
          <Link
            to="/entrenamientos"
            className="inline-flex items-center justify-center font-semibold rounded-lg bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 px-4 py-2 text-sm no-underline"
          >
            Volver al listado de entrenamientos
          </Link>
        </div>
      )}

      {!loading && !error && entrenamiento && (
        <div className="flex flex-col gap-6">
          {/* Banner Hero del entrenamiento con fotografía panorámica de fondo */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="relative h-48 sm:h-56 bg-slate-950 overflow-hidden">
              <img
                src={obtenerImagenEntrenamiento(entrenamiento.categoria)}
                alt={`Vista de entrenamiento ${entrenamiento.titulo}`}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/50 to-transparent flex flex-col justify-end p-6 text-white gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Insignia
                    texto={entrenamiento.categoria}
                    tipo={entrenamiento.categoria}
                  />
                  <Insignia texto={entrenamiento.nivel} tipo={entrenamiento.nivel} />
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-0.5 rounded-full">
                    Duración: {entrenamiento.duracion}
                  </span>
                  <span
                    data-testid="detalle-calorias-totales"
                    className="bg-emerald-500/25 border border-emerald-400/50 text-emerald-100 text-xs font-bold px-3 py-0.5 rounded-full"
                  >
                    {entrenamiento.caloriasQuemadas} kcal estimadas
                  </span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-black m-0"
                  data-testid="detalle-titulo"
                >
                  {entrenamiento.titulo}
                </h2>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-slate-600 text-sm sm:text-base m-0 leading-relaxed">
                {entrenamiento.descripcion}
              </p>
            </div>
          </div>

          <ResumenProgreso
            tituloEntrenamiento={entrenamiento.titulo}
            ejerciciosCompletados={completadosIds.length}
            totalEjercicios={ejercicios.length}
            caloriasAcumuladas={caloriasAcumuladas}
            caloriasTotales={entrenamiento.caloriasQuemadas}
            onReiniciar={reiniciarProgreso}
          />

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-extrabold text-slate-900 m-0">
                Ejercicios de la sesión
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                {ejercicios.length}{' '}
                {ejercicios.length === 1 ? 'ejercicio' : 'ejercicios'}
              </span>
            </div>

            {ejercicios.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ejercicios.map((ejercicio) => (
                  <TarjetaEjercicio
                    key={ejercicio.id}
                    ejercicio={ejercicio}
                    completado={completadosIds.includes(ejercicio.id)}
                    onAlternarCompletado={alternarEjercicio}
                  />
                ))}
              </div>
            ) : (
              <p
                data-testid="sin-ejercicios"
                className="text-slate-500 italic p-5 bg-white rounded-xl border border-dashed border-slate-300"
              >
                Este entrenamiento aún no tiene ejercicios específicos registrados.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
