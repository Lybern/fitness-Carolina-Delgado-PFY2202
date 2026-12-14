import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import {
  obtenerEntrenamientos,
  registrarEntrenamiento,
} from '../services/entrenamientosService';
import Boton from '../components/atoms/Boton';
import EstadoCarga from '../components/molecules/EstadoCarga';
import AlertaError from '../components/molecules/AlertaError';
import BarraFiltros from '../components/molecules/BarraFiltros';
import FormularioEntrenamiento from '../components/molecules/FormularioEntrenamiento';
import TarjetaEntrenamiento from '../components/molecules/TarjetaEntrenamiento';

// ---------------------------------------------------------------------------
// Página: Catálogo y Registro de Entrenamientos (REST).
// Consulta GET /api/entrenamientos únicamente al montar la vista, unifica la
// carga inicial y las recargas en un flujo controlado con AbortController para
// evitar condiciones de carrera y habilita altas vía POST /api/entrenamientos.
// ---------------------------------------------------------------------------
export default function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [codigoError, setCodigoError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorRegistro, setErrorRegistro] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  const [searchParams] = useSearchParams();
  const modoDebug = searchParams.get('debug') === 'true';
  const mostrarControlesPrueba = import.meta.env.DEV || modoDebug;

  // Referencia al AbortController activo para abortar peticiones superpuestas o al desmontar
  const abortControllerRef = useRef(null);

  // Ejecuta la petición GET REST y actualiza listado o estado de contingencia
  const ejecutarSolicitud = useCallback((tipoError = '') => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controlador = new AbortController();
    abortControllerRef.current = controlador;

    obtenerEntrenamientos(tipoError, controlador.signal)
      .then((datos) => {
        setEntrenamientos(datos);
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message);
        setCodigoError(err.status || 500);
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });
  }, []);

  const cargarEntrenamientos = useCallback(
    (tipoError = '') => {
      setCargando(true);
      setError('');
      setCodigoError(null);
      ejecutarSolicitud(tipoError);
    },
    [ejecutarSolicitud]
  );

  useEffect(() => {
    ejecutarSolicitud();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [ejecutarSolicitud]);

  const manejarRegistro = async (nuevoPlan) => {
    setGuardando(true);
    setErrorRegistro('');
    setMensajeExito('');

    try {
      const creado = await registrarEntrenamiento(nuevoPlan);
      setEntrenamientos((prev) => [creado, ...prev]);
      setMostrarFormulario(false);
      setCategoriaSeleccionada('Todas');
      setBusqueda('');
      setMensajeExito(`Plan "${creado.titulo}" registrado correctamente.`);
      return true;
    } catch (err) {
      setErrorRegistro(err.message);
      return false;
    } finally {
      setGuardando(false);
    }
  };

  // Evita re-renderizados redundantes al volver a pulsar la categoría ya activa
  const manejarSeleccionCategoria = useCallback(
    (nuevaCategoria) => {
      if (nuevaCategoria === categoriaSeleccionada) {
        return;
      }
      setCategoriaSeleccionada(nuevaCategoria);
    },
    [categoriaSeleccionada]
  );

  // Extrae dinámicamente las categorías únicas disponibles desde la respuesta REST
  const categoriasDisponibles = useMemo(() => {
    const conjunto = new Set(entrenamientos.map((e) => e.categoria).filter(Boolean));
    return Array.from(conjunto);
  }, [entrenamientos]);

  // Normaliza el término de búsqueda una sola vez y memoriza el subconjunto filtrado
  const entrenamientosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return entrenamientos.filter((item) => {
      const coincideCategoria =
        categoriaSeleccionada === 'Todas' || item.categoria === categoriaSeleccionada;
      const coincideTexto =
        !termino ||
        item.titulo.toLowerCase().includes(termino) ||
        item.categoria.toLowerCase().includes(termino) ||
        item.descripcion.toLowerCase().includes(termino);

      return coincideCategoria && coincideTexto;
    });
  }, [entrenamientos, busqueda, categoriaSeleccionada]);

  return (
    <section className="flex flex-col gap-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-200 mb-2">
            Planes Activos
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 m-0">
            Entrenamientos Disponibles
          </h1>
          <p className="text-slate-500 text-sm m-0 mt-1">
            Filtra por categoría, registra nuevas rutinas y revisa los ejercicios de cada plan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Boton
            variant="primary"
            onClick={() => {
              setMostrarFormulario((prev) => !prev);
              setErrorRegistro('');
            }}
            data-testid="btn-toggle-formulario"
          >
            {mostrarFormulario ? 'Cerrar formulario' : 'Nuevo entrenamiento'}
          </Boton>

          <Boton
            variant="secondary"
            onClick={() => cargarEntrenamientos()}
            disabled={cargando}
            data-testid="btn-actualizar-catalogo"
          >
            Actualizar listado
          </Boton>

          {mostrarControlesPrueba && (
            <>
              <Boton
                variant="simulation"
                onClick={() => cargarEntrenamientos('404')}
                disabled={cargando}
                data-testid="btn-simular-404"
              >
                Simular 404
              </Boton>

              <Boton
                variant="simulation"
                onClick={() => cargarEntrenamientos('500')}
                disabled={cargando}
                data-testid="btn-simular-500"
              >
                Simular 500
              </Boton>
            </>
          )}
        </div>
      </div>

      {mensajeExito && (
        <div
          role="status"
          data-testid="aviso-registro-exitoso"
          className="px-4 py-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-sm font-semibold"
        >
          {mensajeExito}
        </div>
      )}

      {mostrarFormulario && (
        <FormularioEntrenamiento
          onRegistrar={manejarRegistro}
          guardando={guardando}
          errorServidor={errorRegistro}
        />
      )}

      {cargando && (
        <EstadoCarga mensaje="Cargando planes de entrenamiento disponibles..." />
      )}

      {error && (
        <AlertaError
          mensaje={error}
          codigo={codigoError}
          onReintentar={codigoError !== 404 ? () => cargarEntrenamientos() : null}
          onRestablecer={codigoError === 404 ? () => cargarEntrenamientos() : null}
          disabledReintento={cargando}
        />
      )}

      {!cargando && error && codigoError !== 404 && entrenamientos.length > 0 && (
        <div className="px-4 py-3 bg-amber-50 border-l-4 border-amber-500 rounded-lg text-amber-900 text-xs font-medium">
          Mostrando en pantalla el último listado en memoria mientras se restablece el servicio.
        </div>
      )}

      {!cargando && codigoError !== 404 && entrenamientos.length > 0 && (
        <>
          <BarraFiltros
            busqueda={busqueda}
            onCambioBusqueda={setBusqueda}
            categorias={categoriasDisponibles}
            categoriaSeleccionada={categoriaSeleccionada}
            onSeleccionarCategoria={manejarSeleccionCategoria}
            totalResultados={entrenamientosFiltrados.length}
          />

          {entrenamientosFiltrados.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {entrenamientosFiltrados.map((entrenamiento) => (
                <TarjetaEntrenamiento
                  key={entrenamiento.id}
                  entrenamiento={entrenamiento}
                  modoDebug={modoDebug}
                />
              ))}
            </div>
          ) : (
            <div
              data-testid="sin-resultados"
              className="bg-white p-8 rounded-2xl border border-slate-200 text-center shadow-sm"
            >
              <p className="text-slate-600 font-medium mb-3">
                No se encontraron entrenamientos que coincidan con los filtros aplicados.
              </p>
              <Boton
                variant="secondary"
                data-testid="btn-limpiar-filtros"
                onClick={() => {
                  setBusqueda('');
                  setCategoriaSeleccionada('Todas');
                }}
              >
                Limpiar filtros
              </Boton>
            </div>
          )}
        </>
      )}

      {!cargando && !error && entrenamientos.length === 0 && (
        <p
          data-testid="catalogo-vacio"
          className="text-slate-500 italic p-6 bg-white rounded-xl border border-dashed border-slate-300 text-center"
        >
          No hay entrenamientos registrados actualmente.
        </p>
      )}
    </section>
  );
}
