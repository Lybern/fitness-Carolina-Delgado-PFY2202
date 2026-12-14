import '@testing-library/jest-dom';
import { server } from '../mocks/server';
import { resetearDatosMock } from '../mocks/handlers';

// ---------------------------------------------------------------------------
// Ciclo de vida global de pruebas con MSW (Node).
// - beforeAll: falla inmediatamente si aparece una petición HTTP/GraphQL no simulada.
// - afterEach: restaura handlers sobrescritos y el estado en memoria entre pruebas.
// - afterAll: cierra el servidor de interceptores al terminar el archivo.
// ---------------------------------------------------------------------------
beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

// Restaura handlers sobrescritos y datos en memoria para asegurar independencia entre pruebas.
afterEach(() => {
  server.resetHandlers();
  resetearDatosMock();
});

// Cierra MSW al terminar la suite del archivo.
afterAll(() => {
  server.close();
});
