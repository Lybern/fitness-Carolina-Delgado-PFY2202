// ---------------------------------------------------------------------------
// Configuración de Jest para pruebas unitarias y de integración.
// Utiliza jest-fixed-jsdom para mantener compatibilidad con los globales Web
// requeridos por MSW v2 y Apollo Client v4, junto con umbrales mínimos de
// cobertura global y reportes en terminal, LCOV y HTML.
// ---------------------------------------------------------------------------
module.exports = {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: {
    customExportConditions: [''],
    url: 'http://localhost:5173/',
  },
  // Carga variables de entorno equivalentes a import.meta.env antes de importar módulos
  setupFiles: ['<rootDir>/src/test/env.js'],
  // Configura matchers de jest-dom y el ciclo de vida del servidor mock de MSW
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  transform: {
    '^.+\\.m?[jt]sx?$': 'babel-jest',
  },
  // Permite transformar dependencias ESM publicadas en node_modules
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|until-async|rettime|@open-draft|outvariant|headers-polyfill|strict-event-emitter|is-node-process|@apollo/client|@wry|ts-invariant|zen-observable-ts|optimism|react-router|cookie|graphql|rxjs)/)',
  ],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/src/test/__mocks__/archivoMock.js',
    '\\.(png|jpe?g|gif|svg|webp|avif)$':
      '<rootDir>/src/test/__mocks__/archivoMock.js',
  },
  clearMocks: true,
  restoreMocks: true,
  // Excluye punto de entrada, infraestructura de mocks y archivos de prueba del cálculo
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/**',
    '!src/test/**',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  // Umbrales globales de calidad para prevenir regresiones de cobertura
  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90,
      branches: 80,
    },
  },
};
