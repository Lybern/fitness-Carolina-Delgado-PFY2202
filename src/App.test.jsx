import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from './test/render';
import App from './App';

describe('Integración general de App (rutas, REST y GraphQL)', () => {
  it('debería navegar desde Inicio al listado REST y abrir el detalle GraphQL de un entrenamiento', async () => {
    const usuario = userEvent.setup();
    renderizar(<App />, { initialEntries: ['/'], conApollo: true });

    expect(
      screen.getByRole('heading', { name: 'FitTrack Pro' })
    ).toBeInTheDocument();

    await usuario.click(screen.getByTestId('nav-entrenamientos'));

    expect(
      await screen.findByRole('heading', { name: 'Cardio HIIT Express' })
    ).toBeInTheDocument();

    const enlacesDetalle = screen.getAllByTestId('ver-detalle-entrenamiento');
    await usuario.click(enlacesDetalle[0]);

    expect(
      await screen.findByRole('heading', { name: 'Ejercicios de la sesión' })
    ).toBeInTheDocument();
    expect(screen.getByText('Burpees con salto vertical')).toBeInTheDocument();
  });

  it('debería mostrar PaginaNoEncontrada en rutas inválidas y conservar ?debug=true en el menú', () => {
    renderizar(<App />, {
      initialEntries: ['/ruta-desconocida?debug=true'],
      conApollo: true,
    });

    expect(
      screen.getByRole('heading', { name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('nav-inicio')).toHaveAttribute('href', '/?debug=true');
    expect(screen.getByTestId('nav-entrenamientos')).toHaveAttribute(
      'href',
      '/entrenamientos?debug=true'
    );
  });
});
