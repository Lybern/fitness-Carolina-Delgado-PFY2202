import { defineConfig } from 'cypress';

// ---------------------------------------------------------------------------
// Configuración End-to-End de Cypress.
// Define la URL base del servidor Vite y un timeout de comandos amplio para
// permitir reintentos automáticos frente a la latencia simulada de MSW sin
// depender de esperas fijas (cy.wait).
// ---------------------------------------------------------------------------
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    screenshotOnRunFailure: true,
  },
  defaultCommandTimeout: 10000,
  viewportWidth: 1280,
  viewportHeight: 800,
});
