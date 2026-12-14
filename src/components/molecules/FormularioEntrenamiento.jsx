import { useState } from 'react';
import Boton from '../atoms/Boton';
import CampoTexto from '../atoms/CampoTexto';

const CATEGORIAS_DISPONIBLES = ['Cardio', 'Fuerza', 'Flexibilidad', 'Funcional'];
const NIVELES_DISPONIBLES = ['Principiante', 'Intermedio', 'Avanzado'];

/**
 * Molécula: Formulario accesible para registrar un nuevo plan de entrenamiento vía POST REST.
 */
export default function FormularioEntrenamiento({
  onRegistrar,
  guardando = false,
  errorServidor = '',
}) {
  const [titulo, setTitulo] = useState('');
  const [duracionMinutos, setDuracionMinutos] = useState('30');
  const [categoria, setCategoria] = useState('Cardio');
  const [nivel, setNivel] = useState('Intermedio');
  const [descripcion, setDescripcion] = useState('');
  const [errores, setErrores] = useState({});

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    const nuevosErrores = {};
    const tituloLimpio = titulo.trim();
    const minutos = Number(duracionMinutos);

    if (tituloLimpio.length < 3) {
      nuevosErrores.titulo = 'Ingresa un título de al menos 3 caracteres.';
    }

    if (!Number.isFinite(minutos) || minutos < 5 || minutos > 180) {
      nuevosErrores.duracionMinutos = 'La duración debe estar entre 5 y 180 minutos.';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    const creado = await onRegistrar({
      titulo: tituloLimpio,
      duracionMinutos: minutos,
      categoria,
      nivel,
      descripcion: descripcion.trim(),
    });

    if (creado) {
      setTitulo('');
      setDuracionMinutos('30');
      setCategoria('Cardio');
      setNivel('Intermedio');
      setDescripcion('');
    }
  };

  return (
    <form
      onSubmit={manejarEnvio}
      noValidate
      data-testid="formulario-entrenamiento"
      className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col gap-4"
    >
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 m-0">
          Registrar nuevo plan de entrenamiento
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 m-0 mt-1">
          Agrega una rutina personalizada para seguir su progreso y ejercicios asociados.
        </p>
      </div>

      {errorServidor && (
        <div
          role="alert"
          data-testid="error-registro"
          className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold"
        >
          {errorServidor}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CampoTexto
          id="nuevo-titulo"
          label="Título del entrenamiento"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej. Cardio Intervalos 5K"
          error={errores.titulo}
          data-testid="input-titulo"
        />

        <CampoTexto
          id="nueva-duracion"
          label="Duración (minutos)"
          type="number"
          min="5"
          max="180"
          value={duracionMinutos}
          onChange={(e) => setDuracionMinutos(e.target.value)}
          placeholder="30"
          error={errores.duracionMinutos}
          data-testid="input-duracion"
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="nueva-categoria"
            className="text-xs font-bold text-slate-700 uppercase tracking-wide"
          >
            Categoría
          </label>
          <select
            id="nueva-categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            data-testid="select-categoria"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {CATEGORIAS_DISPONIBLES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="nuevo-nivel"
            className="text-xs font-bold text-slate-700 uppercase tracking-wide"
          >
            Nivel de intensidad
          </label>
          <select
            id="nuevo-nivel"
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
            data-testid="select-nivel"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {NIVELES_DISPONIBLES.map((niv) => (
              <option key={niv} value={niv}>
                {niv}
              </option>
            ))}
          </select>
        </div>
      </div>

      <CampoTexto
        id="nueva-descripcion"
        label="Descripción breve (opcional)"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        placeholder="Objetivo principal o enfoque de la sesión"
        data-testid="input-descripcion"
      />

      <div className="flex justify-end">
        <Boton
          type="submit"
          variant="primary"
          disabled={guardando}
          data-testid="btn-guardar-entrenamiento"
        >
          {guardando ? 'Guardando entrenamiento...' : 'Guardar entrenamiento'}
        </Boton>
      </div>
    </form>
  );
}
