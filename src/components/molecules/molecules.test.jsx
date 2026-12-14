import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import EstadoCarga from './EstadoCarga';
import AlertaError from './AlertaError';
import BarraFiltros from './BarraFiltros';
import FormularioEntrenamiento from './FormularioEntrenamiento';
import TarjetaEntrenamiento from './TarjetaEntrenamiento';
import TarjetaEjercicio from './TarjetaEjercicio';
import ResumenProgreso from './ResumenProgreso';

describe('Componentes Moléculas (Atomic Design)', () => {
  it('EstadoCarga debería mostrar el mensaje accesible con rol status', () => {
    const { rerender } = renderizar(<EstadoCarga />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando información...');

    rerender(<EstadoCarga mensaje="Cargando rutinas..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando rutinas...');
  });

  it('AlertaError debería diferenciar error 404 y error general con acciones de recuperación', async () => {
    const usuario = userEvent.setup();
    const onReintentar = jest.fn();
    const onRestablecer = jest.fn();

    const { rerender } = renderizar(
      <AlertaError
        mensaje="Fallo del servidor"
        codigo={500}
        onReintentar={onReintentar}
        mostrarVolver
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('No fue posible completar la consulta');
    expect(screen.getByRole('link', { name: 'Volver a entrenamientos' })).toHaveAttribute(
      'href',
      '/entrenamientos'
    );
    await usuario.click(screen.getByRole('button', { name: 'Reintentar consulta' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);

    rerender(
      <AlertaError
        mensaje="No encontrado"
        codigo={404}
        onRestablecer={onRestablecer}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Recurso no disponible (404)');
    await usuario.click(screen.getByRole('button', { name: 'Restablecer catálogo' }));
    expect(onRestablecer).toHaveBeenCalledTimes(1);
  });

  it('BarraFiltros debería emitir cambios de búsqueda, limpieza y selección de categoría', async () => {
    const usuario = userEvent.setup();
    const onCambioBusqueda = jest.fn();
    const onSeleccionarCategoria = jest.fn();

    const { rerender } = renderizar(
      <BarraFiltros
        busqueda="HIIT"
        onCambioBusqueda={onCambioBusqueda}
        categorias={['Cardio', 'Fuerza']}
        categoriaSeleccionada="Todas"
        onSeleccionarCategoria={onSeleccionarCategoria}
        totalResultados={1}
      />
    );

    expect(screen.getByTestId('contador-resultados')).toHaveTextContent(
      'Mostrando 1 entrenamiento'
    );

    await usuario.click(screen.getByRole('button', { name: 'Limpiar búsqueda' }));
    expect(onCambioBusqueda).toHaveBeenCalledWith('');

    await usuario.click(screen.getByRole('button', { name: 'Fuerza' }));
    expect(onSeleccionarCategoria).toHaveBeenCalledWith('Fuerza');

    rerender(
      <BarraFiltros
        busqueda=""
        onCambioBusqueda={onCambioBusqueda}
        categorias={['Cardio', 'Fuerza']}
        categoriaSeleccionada="Fuerza"
        onSeleccionarCategoria={onSeleccionarCategoria}
        totalResultados={3}
      />
    );

    expect(screen.getByTestId('contador-resultados')).toHaveTextContent(
      'Mostrando 3 entrenamientos'
    );
    expect(screen.queryByRole('button', { name: 'Limpiar búsqueda' })).not.toBeInTheDocument();
  });

  it('FormularioEntrenamiento debería validar campos obligatorios, enviar datos válidos y mostrar error de servidor', async () => {
    const usuario = userEvent.setup();
    const onRegistrar = jest.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);

    const { rerender } = renderizar(
      <FormularioEntrenamiento
        onRegistrar={onRegistrar}
        guardando={false}
        errorServidor="Error de prueba"
      />
    );

    expect(screen.getByTestId('error-registro')).toHaveTextContent('Error de prueba');

    // Envío inválido: título muy corto y duración fuera de rango
    await usuario.clear(screen.getByLabelText('Duración (minutos)'));
    await usuario.type(screen.getByLabelText('Duración (minutos)'), '2');
    await usuario.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));

    expect(
      screen.getByText('Ingresa un título de al menos 3 caracteres.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('La duración debe estar entre 5 y 180 minutos.')
    ).toBeInTheDocument();
    expect(onRegistrar).not.toHaveBeenCalled();

    // Envío válido con respuesta fallida (mantiene valores en el formulario)
    await usuario.type(screen.getByLabelText('Título del entrenamiento'), 'Cardio 5K');
    await usuario.clear(screen.getByLabelText('Duración (minutos)'));
    await usuario.type(screen.getByLabelText('Duración (minutos)'), '35');
    await usuario.selectOptions(screen.getByLabelText('Categoría'), 'Fuerza');
    await usuario.selectOptions(screen.getByLabelText('Nivel de intensidad'), 'Avanzado');
    await usuario.type(screen.getByLabelText('Descripción breve (opcional)'), 'Plan semanal');

    await usuario.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));
    expect(onRegistrar).toHaveBeenCalledWith({
      titulo: 'Cardio 5K',
      duracionMinutos: 35,
      categoria: 'Fuerza',
      nivel: 'Avanzado',
      descripcion: 'Plan semanal',
    });
    expect(screen.getByLabelText('Título del entrenamiento')).toHaveValue('Cardio 5K');

    // Segundo envío exitoso (limpia los campos)
    await usuario.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));
    expect(screen.getByLabelText('Título del entrenamiento')).toHaveValue('');

    // Estado guardando deshabilita el botón
    rerender(<FormularioEntrenamiento onRegistrar={onRegistrar} guardando />);
    expect(
      screen.getByRole('button', { name: 'Guardando entrenamiento...' })
    ).toBeDisabled();
  });

  it('TarjetaEntrenamiento debería mostrar los datos clave y propagar modoDebug en su enlace', () => {
    const entrenamiento = {
      id: 'cardio-hiit-express',
      titulo: 'Cardio HIIT Express',
      duracion: '30 min',
      categoria: 'Cardio',
      nivel: 'Intermedio',
      caloriasEstimadas: 380,
      descripcion: 'Sesión intensa',
    };

    const { rerender } = renderizar(
      <TarjetaEntrenamiento entrenamiento={entrenamiento} />
    );

    expect(screen.getByText('Cardio HIIT Express')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle y ejercicios' })).toHaveAttribute(
      'href',
      '/entrenamientos/cardio-hiit-express'
    );

    rerender(<TarjetaEntrenamiento entrenamiento={entrenamiento} modoDebug />);
    expect(screen.getByRole('link', { name: 'Ver detalle y ejercicios' })).toHaveAttribute(
      'href',
      '/entrenamientos/cardio-hiit-express?debug=true'
    );
  });

  it('TarjetaEjercicio debería mostrar datos técnicos y alternar estado completado', async () => {
    const usuario = userEvent.setup();
    const onAlternar = jest.fn();
    const ejercicio = {
      id: 'ej-1',
      nombre: 'Burpees',
      series: 4,
      repeticiones: '15 repeticiones',
      descanso: '45 seg',
      calorias: 120,
      grupoMuscular: 'Cuerpo completo',
    };

    const { rerender } = renderizar(
      <TarjetaEjercicio
        ejercicio={ejercicio}
        completado={false}
        onAlternarCompletado={onAlternar}
      />
    );

    const boton = screen.getByRole('button', { name: 'Marcar como completado' });
    expect(boton).toHaveAttribute('aria-pressed', 'false');
    await usuario.click(boton);
    expect(onAlternar).toHaveBeenCalledWith('ej-1');

    rerender(
      <TarjetaEjercicio
        ejercicio={ejercicio}
        completado={true}
        onAlternarCompletado={onAlternar}
      />
    );

    expect(
      screen.getByRole('button', { name: 'Ejercicio completado' })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('ResumenProgreso debería calcular porcentaje, calorías y permitir reiniciar seguimiento', async () => {
    const usuario = userEvent.setup();
    const onReiniciar = jest.fn();

    const { rerender } = renderizar(
      <ResumenProgreso
        tituloEntrenamiento="HIIT"
        ejerciciosCompletados={0}
        totalEjercicios={0}
        caloriasAcumuladas={0}
        caloriasTotales={380}
        onReiniciar={onReiniciar}
      />
    );

    expect(screen.getByTestId('estado-progreso')).toHaveTextContent('Seguimiento en curso');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
    expect(screen.queryByRole('button', { name: 'Reiniciar seguimiento' })).not.toBeInTheDocument();

    rerender(
      <ResumenProgreso
        tituloEntrenamiento="HIIT"
        ejerciciosCompletados={4}
        totalEjercicios={4}
        caloriasAcumuladas={380}
        caloriasTotales={380}
        onReiniciar={onReiniciar}
      />
    );

    expect(screen.getByTestId('estado-progreso')).toHaveTextContent(
      'Entrenamiento completado'
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    await usuario.click(screen.getByRole('button', { name: 'Reiniciar seguimiento' }));
    expect(onReiniciar).toHaveBeenCalledTimes(1);
  });
});
