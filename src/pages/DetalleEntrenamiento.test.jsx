import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { Route, Routes } from 'react-router';
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint';
import { server } from '../mocks/server';
import { renderizar } from '../test/render';
import DetalleEntrenamiento from './DetalleEntrenamiento';

function renderDetalle(ruta = '/entrenamientos/cardio-hiit-express') {
  return renderizar(
    <Routes>
      <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
      <Route path="/entrenamientos" element={<div>Listado entrenamientos</div>} />
    </Routes>,
    { initialEntries: [ruta], conApollo: true }
  );
}

describe('Página DetalleEntrenamiento (integración GraphQL con Apollo y MSW)', () => {
  it('debería mostrar ejercicios, repeticiones y calorías quemadas y permitir actualizar la rutina', async () => {
    const usuario = userEvent.setup();
    renderDetalle();

    expect(screen.getByRole('status')).toHaveTextContent(
      'Consultando ejercicios y calorías del entrenamiento cardio-hiit-express...'
    );

    expect(
      await screen.findByRole('heading', { name: 'Cardio HIIT Express' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('detalle-calorias-totales')).toHaveTextContent(
      '380 kcal estimadas'
    );
    expect(screen.getAllByTestId('ejercicio-card')).toHaveLength(4);
    expect(screen.getByText('Burpees con salto vertical')).toBeInTheDocument();
    expect(screen.getByText('15 repeticiones')).toBeInTheDocument();

    await usuario.click(screen.getByTestId('btn-actualizar-detalle'));
    expect(await screen.findByText('Burpees con salto vertical')).toBeInTheDocument();
  });

  it('debería permitir marcar ejercicios completados, calcular calorías y reiniciar el seguimiento', async () => {
    const usuario = userEvent.setup();
    renderDetalle();

    await screen.findByRole('heading', { name: 'Cardio HIIT Express' });

    const botones = screen.getAllByTestId('btn-completar-ejercicio');
    await usuario.click(botones[0]);
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent(
      '1 de 4 ejercicios completados (25%)'
    );
    expect(screen.getByTestId('progreso-calorias')).toHaveTextContent(
      '120 / 380 kcal quemadas'
    );

    // Desmarcar el primer ejercicio
    await usuario.click(botones[0]);
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent(
      '0 de 4 ejercicios completados (0%)'
    );

    // Completar todos los ejercicios
    for (const boton of screen.getAllByTestId('btn-completar-ejercicio')) {
      await usuario.click(boton);
    }

    expect(screen.getByTestId('estado-progreso')).toHaveTextContent(
      'Entrenamiento completado'
    );
    expect(screen.getByTestId('progreso-calorias')).toHaveTextContent(
      '380 / 380 kcal quemadas'
    );

    // Reiniciar seguimiento
    await usuario.click(screen.getByTestId('btn-reiniciar-progreso'));
    expect(screen.getByTestId('progreso-ejercicios')).toHaveTextContent(
      '0 de 4 ejercicios completados (0%)'
    );
  });

  it('debería mostrar aviso cuando el entrenamiento no existe en el catálogo', async () => {
    renderDetalle('/entrenamientos/rutina-inexistente');

    expect(await screen.findByTestId('entrenamiento-no-encontrado')).toHaveTextContent(
      'Entrenamiento "rutina-inexistente" no registrado en el catálogo'
    );
  });

  it('debería simular error GraphQL y restaurar la consulta en modo normal y debug', async () => {
    const usuario = userEvent.setup();
    renderDetalle('/entrenamientos/cardio-hiit-express?debug=true');

    await screen.findByRole('heading', { name: 'Cardio HIIT Express' });

    await usuario.click(screen.getByTestId('btn-simular-error-gql'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'No fue posible obtener los ejercicios y calorías del entrenamiento seleccionado.'
    );

    await usuario.click(screen.getByTestId('btn-reintentar'));
    expect(await screen.findByText('Burpees con salto vertical')).toBeInTheDocument();

    // Probar también activar y restaurar mediante botón superior
    await usuario.click(screen.getByTestId('btn-simular-error-gql'));
    await screen.findByTestId('alerta-error');
    await usuario.click(screen.getByTestId('btn-restaurar-gql'));
    expect(await screen.findByText('Burpees con salto vertical')).toBeInTheDocument();
  });

  it('debería reintentar ante error real de GraphQL y manejar un entrenamiento sin ejercicios', async () => {
    const usuario = userEvent.setup();
    const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

    server.use(
      apiGraphql.query('ObtenerDetalleEntrenamiento', () =>
        HttpResponse.json({
          errors: [{ message: 'Fallo temporal del servidor GraphQL.' }],
        })
      )
    );

    renderDetalle('/entrenamientos/yoga-movilidad-activa');
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Fallo temporal del servidor GraphQL.'
    );

    server.use(
      apiGraphql.query('ObtenerDetalleEntrenamiento', () =>
        HttpResponse.json({
          data: {
            entrenamiento: {
              id: 'yoga-movilidad-activa',
              titulo: 'Yoga y Movilidad Activa',
              duracion: '35 min',
              duracionMinutos: 35,
              categoria: 'Flexibilidad',
              nivel: 'Principiante',
              descripcion: 'Sesión suave',
              caloriasQuemadas: 180,
              ejercicios: [],
            },
          },
        })
      )
    );

    await usuario.click(screen.getByTestId('btn-reintentar'));
    expect(await screen.findByTestId('sin-ejercicios')).toHaveTextContent(
      'Este entrenamiento aún no tiene ejercicios específicos registrados.'
    );
  });
});
