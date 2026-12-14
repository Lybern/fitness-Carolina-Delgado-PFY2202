import Boton from '../atoms/Boton';
import CampoTexto from '../atoms/CampoTexto';

/**
 * Molécula: Barra de búsqueda por texto y chips de filtrado por categoría de entrenamiento.
 */
export default function BarraFiltros({
  busqueda,
  onCambioBusqueda,
  categorias,
  categoriaSeleccionada,
  onSeleccionarCategoria,
  totalResultados,
}) {
  const opcionesCategoria = ['Todas', ...categorias];

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-end gap-3">
        <div className="flex-1">
          <CampoTexto
            id="busqueda-entrenamientos"
            label="Buscar entrenamiento"
            value={busqueda}
            onChange={(e) => onCambioBusqueda(e.target.value)}
            placeholder="Ej. HIIT, fuerza, movilidad, piernas..."
            data-testid="input-busqueda"
          />
        </div>

        {busqueda && (
          <Boton
            variant="secondary"
            onClick={() => onCambioBusqueda('')}
            data-testid="btn-limpiar-busqueda"
          >
            Limpiar búsqueda
          </Boton>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filtrar por categoría"
        >
          {opcionesCategoria.map((categoria) => {
            const activa = categoria === categoriaSeleccionada;
            return (
              <button
                key={categoria}
                type="button"
                aria-pressed={activa}
                data-testid={`filtro-categoria-${categoria}`}
                onClick={() => onSeleccionarCategoria(categoria)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition border cursor-pointer ${
                  activa
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        <p
          className="text-xs font-semibold text-slate-500 m-0"
          data-testid="contador-resultados"
        >
          Mostrando {totalResultados}{' '}
          {totalResultados === 1 ? 'entrenamiento' : 'entrenamientos'}
        </p>
      </div>
    </div>
  );
}
