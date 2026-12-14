import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Boton from './Boton';
import CampoTexto from './CampoTexto';
import Insignia from './Insignia';
import Spinner from './Spinner';

describe('Componentes Átomos (Atomic Design)', () => {
  describe('Boton', () => {
    it('debería renderizar el texto, disparar onClick y respetar el estado disabled', async () => {
      const usuario = userEvent.setup();
      const manejarClick = jest.fn();

      const { rerender } = render(
        <Boton onClick={manejarClick} variant="primary">
          Guardar plan
        </Boton>
      );

      const boton = screen.getByRole('button', { name: 'Guardar plan' });
      expect(boton).toBeEnabled();

      await usuario.click(boton);
      expect(manejarClick).toHaveBeenCalledTimes(1);

      rerender(
        <Boton onClick={manejarClick} variant="inexistente" disabled>
          Guardar plan
        </Boton>
      );

      expect(screen.getByRole('button', { name: 'Guardar plan' })).toBeDisabled();
    });
  });

  describe('CampoTexto', () => {
    it('debería renderizar etiqueta, capturar escritura y mostrar mensaje de error accesible', async () => {
      const usuario = userEvent.setup();
      const manejarCambio = jest.fn();

      const { rerender } = render(
        <CampoTexto
          id="campo-titulo"
          label="Título"
          value=""
          onChange={manejarCambio}
          placeholder="Escribe aquí"
        />
      );

      const input = screen.getByLabelText('Título');
      expect(input).toHaveAttribute('aria-invalid', 'false');

      await usuario.type(input, 'Cardio');
      expect(manejarCambio).toHaveBeenCalled();

      rerender(
        <CampoTexto
          id="campo-titulo"
          value=""
          onChange={manejarCambio}
          error="Campo obligatorio"
        />
      );

      expect(screen.getByRole('alert')).toHaveTextContent('Campo obligatorio');
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('Insignia', () => {
    it('debería aplicar estilos según categoría conocida y respaldo por defecto', () => {
      const { rerender } = render(<Insignia texto="Cardio" tipo="Cardio" />);
      expect(screen.getByText('Cardio')).toHaveClass('bg-orange-100');

      rerender(<Insignia texto="Personalizada" tipo="Otra" />);
      expect(screen.getByText('Personalizada')).toHaveClass('bg-slate-100');
    });
  });

  describe('Spinner', () => {
    it('debería renderizar el SVG en tamaño pequeño y mediano', () => {
      const { container, rerender } = render(<Spinner />);
      expect(container.querySelector('svg')).toHaveClass('w-6', 'h-6');

      rerender(<Spinner size="sm" />);
      expect(container.querySelector('svg')).toHaveClass('w-4', 'h-4');
    });
  });
});
