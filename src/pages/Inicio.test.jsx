import { screen } from '@testing-library/react';
import { renderizar } from '../test/render';
import Inicio from './Inicio';
import PaginaNoEncontrada from './PaginaNoEncontrada';

describe('Páginas Inicio y PaginaNoEncontrada', () => {
  it('Inicio debería renderizar el mensaje principal, los 3 pilares y el enlace al listado', () => {
    renderizar(<Inicio />, { initialEntries: ['/'] });

    expect(
      screen.getByRole('heading', {
        name: /Registra, planifica y cumple cada sesión de entrenamiento/i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByTestId('tarjeta-pilar')).toHaveLength(3);
    expect(
      screen.getByRole('link', { name: 'Explorar entrenamientos' })
    ).toHaveAttribute('href', '/entrenamientos');
  });

  it('Inicio debería propagar ?debug=true al enlace de entrenamientos', () => {
    renderizar(<Inicio />, { initialEntries: ['/?debug=true'] });

    expect(
      screen.getByRole('link', { name: 'Explorar entrenamientos' })
    ).toHaveAttribute('href', '/entrenamientos?debug=true');
  });

  it('PaginaNoEncontrada debería mostrar aviso 404 y enlaces de navegación', () => {
    renderizar(<PaginaNoEncontrada />, { initialEntries: ['/no-existe'] });

    expect(
      screen.getByRole('heading', { name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(
      screen.getByRole('link', { name: 'Ir a entrenamientos' })
    ).toHaveAttribute('href', '/entrenamientos');
  });
});
