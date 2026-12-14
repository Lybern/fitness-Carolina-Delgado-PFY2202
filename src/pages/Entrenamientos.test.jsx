import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';
import { renderizar } from '../test/render';
import Entrenamientos from './Entrenamientos';

describe('Página Entrenamientos (integración REST con MSW)', () => {
  it('debería mostrar estado de carga y luego listar los 5 entrenamientos obtenidos por REST', async () => {
    renderizar(<Entrenamientos />, { initialEntries: ['/entrenamientos'] });

    expect(screen.getByRole('status')).toHaveTextContent(
      'Cargando planes de entrenamiento disponibles...'
    );

    const tarjetas = await screen.findAllByTestId('entrenamiento-card');
    expect(tarjetas).toHaveLength(5);
    expect(screen.getByText('Cardio HIIT Express')).toBeInTheDocument();
    expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
  });

  it('debería filtrar por búsqueda de texto, categoría y limpiar filtros cuando no hay resultados', async () => {
    const usuario = userEvent.setup();
    renderizar(<Entrenamientos />, { initialEntries: ['/entrenamientos'] });

    await screen.findAllByTestId('entrenamiento-card');

    // Filtrar por categoría Fuerza (y repetir clic sobre la categoría activa)
    await usuario.click(screen.getByTestId('filtro-categoria-Fuerza'));
    await usuario.click(screen.getByTestId('filtro-categoria-Fuerza'));
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(2);

    // Buscar término sin coincidencias dentro de Fuerza
    await usuario.type(screen.getByTestId('input-busqueda'), 'Natación Olímpica');
    expect(screen.getByTestId('sin-resultados')).toBeInTheDocument();

    // Limpiar todos los filtros
    await usuario.click(screen.getByTestId('btn-limpiar-filtros'));
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(5);
  });

  it('debería permitir registrar un nuevo entrenamiento y manejar errores del servidor al guardar', async () => {
    const usuario = userEvent.setup();
    renderizar(<Entrenamientos />, { initialEntries: ['/entrenamientos'] });

    await screen.findAllByTestId('entrenamiento-card');

    // Abrir el formulario y simular primero un error en POST
    await usuario.click(screen.getByTestId('btn-toggle-formulario'));
    server.use(
      http.post(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        HttpResponse.json(
          { mensaje: 'Servicio de registro temporalmente no disponible.' },
          { status: 500 }
        )
      )
    );

    await usuario.type(screen.getByTestId('input-titulo'), 'Cardio Intervalos 5K');
    await usuario.click(screen.getByTestId('btn-guardar-entrenamiento'));

    expect(await screen.findByTestId('error-registro')).toHaveTextContent(
      'Servicio de registro temporalmente no disponible.'
    );

    // Restaurar handlers y completar el registro exitosamente
    server.resetHandlers();
    await usuario.click(screen.getByTestId('btn-guardar-entrenamiento'));

    expect(await screen.findByTestId('aviso-registro-exitoso')).toHaveTextContent(
      'Plan "Cardio Intervalos 5K" registrado correctamente.'
    );
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(6);
    expect(screen.getByText('Cardio Intervalos 5K')).toBeInTheDocument();
  });

  it('debería manejar errores REST 404 y 500 y permitir recuperar el listado', async () => {
    const usuario = userEvent.setup();
    renderizar(<Entrenamientos />, { initialEntries: ['/entrenamientos?debug=true'] });

    await screen.findAllByTestId('entrenamiento-card');

    // Error 404 y restablecimiento
    await usuario.click(screen.getByTestId('btn-simular-404'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Recurso no disponible (404)'
    );

    await usuario.click(screen.getByTestId('btn-restablecer'));
    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(5);

    // Error 500 (conserva aviso de resiliencia y ofrece reintentar)
    await usuario.click(screen.getByTestId('btn-simular-500'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'El servidor experimentó un fallo interno'
    );
    expect(
      screen.getByText(/Mostrando en pantalla el último listado en memoria/i)
    ).toBeInTheDocument();

    await usuario.click(screen.getByTestId('btn-reintentar'));
    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(5);

    // Recarga manual con Actualizar listado
    await usuario.click(screen.getByTestId('btn-actualizar-catalogo'));
    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(5);
  });

  it('debería informar cuando el catálogo REST regresa vacío', async () => {
    server.use(
      http.get(REST_ENTRENAMIENTOS_ENDPOINT, () => HttpResponse.json([], { status: 200 }))
    );

    renderizar(<Entrenamientos />, { initialEntries: ['/entrenamientos'] });

    expect(await screen.findByTestId('catalogo-vacio')).toHaveTextContent(
      'No hay entrenamientos registrados actualmente.'
    );
  });
});
