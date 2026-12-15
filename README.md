# FitTrack Pro — Seguimiento de Entrenamientos

Aplicación web desarrollada con **React 19**, **Vite** y **Tailwind CSS**, diseñada bajo una arquitectura desacoplada con **Atomic Design** que integra servicios simulados **REST** y **GraphQL** mediante **Mock Service Worker (MSW)**, enrutamiento declarativo con **React Router** (`react-router`), gestión de consultas GraphQL con **Apollo Client v4**, análisis estático con **ESLint**, pruebas unitarias e integración con **Jest + React Testing Library** y pruebas End-to-End (E2E) con **Cypress**.

* **Repositorio:** [https://github.com/Lybern/fitness-Carolina-Delgado-PFY2202](https://github.com/Lybern/fitness-Carolina-Delgado-PFY2202)

---

## Tecnologías Utilizadas

| Categoría | Tecnología | Versión | Propósito |
| :--- | :--- | :--- | :--- |
| **Entorno y Bundler** | Vite | `^8.3.8` | Servidor de desarrollo con ESM nativo y compilación para producción |
| **Librería UI** | React | `^19.3.1` | Renderizado declarativo basado en componentes modulares |
| **Enrutamiento** | React Router (`react-router`) | `^7.18.6` | Navegación SPA unificada (`/`, `/entrenamientos`, `/entrenamientos/:id`, `*`) |
| **Cliente GraphQL** | Apollo Client (`@apollo/client`) | `^4.3.8` | Gestión de consultas GraphQL, `HttpLink` y caché en memoria (`InMemoryCache`) |
| **Mocking de APIs** | Mock Service Worker (MSW) | `^2.15.0` | Intercepción de peticiones REST y GraphQL en navegador (`setupWorker`) y Node (`setupServer`) |
| **Estilos y Diseño** | Tailwind CSS | `^3.4.19` | Sistema de utilidades CSS con diseño responsivo en 3 cortes |
| **Linting** | ESLint | `^10.16.0` | Análisis estático de código, reglas de React Hooks y consistencia de equipo |
| **Pruebas Unitarias** | Jest + React Testing Library | `^29.7.0` / `^16.3.3` | Pruebas unitarias y de integración con umbrales globales de cobertura |
| **Pruebas E2E** | Cypress + `start-server-and-test` | `^16.5.0` / `^3.0.13` | Automatización de flujos completos de usuario sobre el servidor local |

---

## Arquitectura del Proyecto (Atomic Design)

El código fuente separa los elementos visuales reutilizables (átomos y moléculas) de las vistas por ruta, los servicios de datos y la capa de simulación de red:

```text
fitness-Carolina-Delgado-PFY2202/
├── .github/
│   └── workflows/
│       └── ci.yml                          # Pipeline CI (ESLint, Jest, Build y Cypress)
├── .vscode/
│   └── settings.json                       # Auto-corrección ESLint al guardar
├── cypress/
│   ├── e2e/
│   │   └── fitness-tracker.cy.js           # Suite de 5 pruebas End-to-End con Cypress
│   └── support/
│       └── e2e.js                          # Archivo de arranque de Cypress
├── public/
│   ├── favicon.svg                         # Ícono vectorial de la aplicación
│   └── mockServiceWorker.js                # Script del Service Worker de MSW
├── src/
│   ├── components/                         # Componentes reutilizables (Atomic Design)
│   │   ├── atoms/                          # Átomos: elementos base de interfaz
│   │   │   ├── Boton.jsx                   # Botón con variantes visuales y estado disabled
│   │   │   ├── CampoTexto.jsx              # Input accesible con etiqueta y soporte de error
│   │   │   ├── Insignia.jsx                # Etiqueta visual para categorías y niveles
│   │   │   ├── Spinner.jsx                 # Indicador vectorial animado de carga
│   │   │   └── atoms.test.jsx              # Pruebas unitarias de átomos
│   │   └── molecules/                      # Moléculas: unidades funcionales compuestas
│   │       ├── AlertaError.jsx             # Alerta accesible (role="alert") diferenciada 404/500
│   │       ├── BarraFiltros.jsx            # Buscador por texto, chips de categoría y contador
│   │       ├── EstadoCarga.jsx             # Indicador accesible de espera (role="status")
│   │       ├── FormularioEntrenamiento.jsx # Formulario validado para alta vía POST REST
│   │       ├── ResumenProgreso.jsx         # Barra de avance y calorías acumuladas en sesión
│   │       ├── TarjetaEjercicio.jsx        # Ficha técnica GraphQL con control de completado
│   │       ├── TarjetaEntrenamiento.jsx    # Ficha resumen REST con enlace al detalle
│   │       └── molecules.test.jsx          # Pruebas unitarias de moléculas
│   ├── graphql/                            # Configuración y operaciones GraphQL
│   │   ├── client.js                       # Instancia de Apollo Client (addTypename: false)
│   │   ├── endpoint.js                     # Endpoints dinámicos a partir de BASE_URL
│   │   ├── operaciones.js                  # Query ObtenerDetalleEntrenamiento parametrizada
│   │   └── graphql.test.js                 # Pruebas de integración GraphQL con MSW
│   ├── mocks/                              # Simulación de backend con MSW
│   │   ├── browser.js                      # setupWorker para ejecución en navegador
│   │   ├── handlers.js                     # Handlers combinados REST (GET/POST) y GraphQL
│   │   └── server.js                       # setupServer para pruebas en Node/Jest
│   ├── pages/                              # Vistas asociadas a rutas SPA
│   │   ├── Inicio.jsx                      # Portada de bienvenida sin descargas anticipadas
│   │   ├── Inicio.test.jsx                 # Pruebas de Inicio y PaginaNoEncontrada
│   │   ├── Entrenamientos.jsx              # Catálogo REST con AbortController, filtros y alta
│   │   ├── Entrenamientos.test.jsx         # Pruebas de integración REST con MSW
│   │   ├── DetalleEntrenamiento.jsx        # Vista GraphQL de ejercicios, calorías y progreso
│   │   ├── DetalleEntrenamiento.test.jsx   # Pruebas de integración GraphQL con Apollo y MSW
│   │   └── PaginaNoEncontrada.jsx          # Vista 404 para rutas no registradas
│   ├── services/                           # Capa de consumo REST
│   │   ├── entrenamientosService.js        # Funciones obtenerEntrenamientos y registrarEntrenamiento
│   │   └── entrenamientosService.test.js   # Pruebas unitarias de servicios REST y errores
│   ├── test/                               # Utilidades de entorno de pruebas
│   │   ├── __mocks__/archivoMock.js        # Mock para importaciones estáticas en Jest
│   │   ├── env.js                          # Variables de entorno equivalentes a Vite
│   │   ├── render.jsx                      # Helper renderizar con MemoryRouter y ApolloProvider
│   │   └── setup.js                        # Matchers jest-dom y ciclo de vida de MSW
│   ├── utils/                              # Recursos y helpers de presentación
│   │   └── imagenesEntrenamiento.js        # Fotografías temáticas por categoría fitness
│   ├── App.jsx                             # Layout responsivo y definición de rutas
│   ├── App.test.jsx                        # Pruebas integradas de navegación y flujos completos
│   ├── index.css                           # Directivas de Tailwind CSS y estilos base
│   └── main.jsx                            # Arranque de MSW, ApolloProvider y BrowserRouter
├── .env.example                            # Variables de entorno de ejemplo
├── babel.config.cjs                        # Transformación JSX/ESM e import.meta para Jest
├── cypress.config.js                       # Configuración baseUrl y timeouts de Cypress
├── eslint.config.js                        # Reglas de linting para src/, tests y Cypress
├── index.html                              # Documento HTML raíz de Vite
├── jest.config.cjs                         # Configuración de Jest, jsdom y cobertura global
├── package.json                            # Dependencias y scripts del proyecto
├── postcss.config.js                       # Configuración de PostCSS
├── tailwind.config.js                      # Configuración de Tailwind CSS
└── vite.config.mjs                         # Configuración de Vite
```

---

## Servicios Simulados y Contratos de Datos

### 1. API REST Mock (`/api/entrenamientos`)
* **`GET /api/entrenamientos`**: Lista los planes disponibles con `id`, `titulo`, `duracion`, `duracionMinutos`, `categoria` (`Cardio`, `Fuerza`, `Flexibilidad`, `Funcional`), `nivel`, `caloriasEstimadas` y `descripcion`.
  * Parámetros de prueba: `?error=404` y `?error=500` devuelven respuestas HTTP con cuerpo JSON `{ "mensaje": "..." }`.
* **`POST /api/entrenamientos`**: Registra un nuevo plan de ejercicio validando título, categoría y duración mínima, retornando HTTP `201 Created` y generando sus ejercicios iniciales para consulta GraphQL.

### 2. API GraphQL Mock (`/graphql`)
* **Operación:** `query ObtenerDetalleEntrenamiento($id: ID!, $simularError: Boolean = false)`
* **Datos devueltos:** Información general del plan, `caloriasQuemadas` y arreglo de `ejercicios` (`id`, `nombre`, `series`, `repeticiones`, `descanso`, `calorias`, `grupoMuscular`).
* **Manejo de errores:** Con `$simularError: true` devuelve HTTP `200 OK` con el arreglo estándar `errors` de GraphQL.

---

## Buenas Prácticas y Calidad de Código

1. **Linting con ESLint (`npm run lint`)**:
   * Configuración plana con `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` y reglas explícitas (`no-unused-vars`, `no-console`, `prefer-const`, `no-var`, `eqeqeq`).
   * Integración con VS Code mediante `.vscode/settings.json` (`"source.fixAll.eslint": "always"`).
2. **Consultas bajo demanda y cancelación con `AbortController`**:
   * La portada `/` no realiza solicitudes al backend; el listado REST se consulta al montar `/entrenamientos` cancelando peticiones previas en vuelo, y el detalle GraphQL se consulta únicamente en `/entrenamientos/:id`.
3. **Resiliencia diferenciada por tipo de error**:
   * Ante errores de servidor (`500`), red (`503`) o GraphQL se ofrece reintentar la consulta conservando datos previos en memoria si existen; ante un `404` o identificador inexistente se ofrece restablecer o volver al listado general.
4. **Controles de simulación condicionados a entorno**:
   * Los botones de simulación de errores (`404`, `500`, `GraphQL`) se muestran en desarrollo (`import.meta.env.DEV`) o habilitando `?debug=true` en la URL.

---

## Pruebas Automatizadas

### 1. Pruebas Unitarias e Integración (Jest + React Testing Library + MSW)
* `src/test/setup.js` ejecuta `server.listen({ onUnhandledRequest: 'error' })` en `beforeAll`, `server.resetHandlers()` y `resetearDatosMock()` en `afterEach`, y `server.close()` en `afterAll`.
* **Resultado (`npm run test:coverage`):** 8 suites, 34 pruebas aprobadas.

| Métrica | Cobertura alcanzada |
| :--- | ---: |
| Sentencias (`Stmts`) | **99,55 %** |
| Funciones (`Funcs`) | **100,00 %** |
| Líneas (`Lines`) | **99,54 %** |
| Ramas (`Branch`) | **92,92 %** |

### 2. Pruebas End-to-End (Cypress)
Suite en `cypress/e2e/fitness-tracker.cy.js` con **5 pruebas E2E independientes** basadas en selectores `data-testid`:

| Flujo E2E | Comportamiento verificado |
| :--- | :--- |
| 1. Portada y listado REST | Navegación de `/` a `/entrenamientos`, registro del Service Worker de MSW y carga de los 5 planes iniciales |
| 2. Registro `POST` y filtros | Alta de un nuevo plan mediante formulario, filtrado por categoría, estado sin resultados y limpieza de filtros |
| 3. Detalle GraphQL y progreso | Visualización de ejercicios, repeticiones y calorías, marcado hasta 100 %, reinicio y retorno al catálogo |
| 4. Errores REST y GraphQL | Simulación de errores `404`, `500` y GraphQL con validación de alertas y recuperación completa |
| 5. Entrenamiento y ruta 404 | Avisos claros en `/entrenamientos/plan-inexistente` y `/ruta-no-valida` con regreso a la portada |

---

## Instalación y Comandos

```bash
# 1. Clonar el repositorio
git clone https://github.com/Lybern/fitness-Carolina-Delgado-PFY2202.git

# 2. Ingresar al directorio del proyecto
cd fitness-Carolina-Delgado-PFY2202

# 3. Instalar dependencias
npm install

# 4. Iniciar servidor de desarrollo (http://localhost:5173)
npm run dev

# 5. Ejecutar análisis estático (ESLint)
npm run lint

# 6. Ejecutar pruebas unitarias e integración (Jest + RTL + MSW)
npm test

# 7. Generar informe de cobertura en terminal, lcov y coverage/index.html
npm run test:coverage

# 8. Ejecutar pruebas E2E con Cypress levantando Vite automáticamente
npm run cy:run:servidor

# 9. Abrir interfaz visual de Cypress (con npm run dev activo)
npm run cy:open

# 10. Generar compilación de producción en /dist
npm run build
```
