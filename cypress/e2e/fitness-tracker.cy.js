// ---------------------------------------------------------------------------
// Suite End-to-End (Cypress) para FitTrack Pro.
// Cada caso de prueba parte de un estado independiente, verifica la integración
// real en el navegador con MSW (REST y GraphQL) y utiliza selectores data-testid
// resistentes a cambios de estilos o maquetación.
// ---------------------------------------------------------------------------
describe('FitTrack Pro — Pruebas E2E de seguimiento de entrenamientos', () => {
  it('1. navega desde la portada hacia el listado REST de entrenamientos con MSW activo', () => {
    cy.visit('/');

    cy.contains('h1', 'FitTrack Pro').should('be.visible');
    cy.get('[data-testid="tarjeta-pilar"]').should('have.length', 3);

    // Comprueba que el Service Worker de MSW esté registrado antes de consultar el catálogo
    cy.window().then((ventana) => {
      return ventana.navigator.serviceWorker.getRegistrations().then((registros) => {
        expect(registros.length).to.be.greaterThan(0);
      });
    });

    cy.get('[data-testid="btn-explorar-entrenamientos"]').click();

    // Valida la ruta y los campos clave devueltos por GET /api/entrenamientos
    cy.location('pathname').should('eq', '/entrenamientos');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 5);
    cy.contains('[data-testid="entrenamiento-titulo"]', 'Cardio HIIT Express').should(
      'be.visible'
    );
    cy.contains('[data-testid="entrenamiento-duracion"]', '30 min').should('be.visible');
    cy.contains('[data-testid="entrenamiento-categoria"]', 'Cardio').should('be.visible');
  });

  it('2. registra un nuevo plan de entrenamiento vía POST REST y filtra por categoría y búsqueda', () => {
    cy.visit('/entrenamientos');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 5);

    // Completa el formulario y persiste un nuevo plan en la API REST simulada
    cy.get('[data-testid="btn-toggle-formulario"]').click();
    cy.get('[data-testid="input-titulo"]').type('Cardio Intervalos 5K');
    cy.get('[data-testid="input-duracion"]').clear().type('35');
    cy.get('[data-testid="select-categoria"]').select('Cardio');
    cy.get('[data-testid="select-nivel"]').select('Avanzado');
    cy.get('[data-testid="input-descripcion"]').type(
      'Bloques progresivos para mejorar velocidad en pista'
    );
    cy.get('[data-testid="btn-guardar-entrenamiento"]').click();

    cy.get('[data-testid="aviso-registro-exitoso"]')
      .should('be.visible')
      .and('contain', 'Cardio Intervalos 5K');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 6);

    // Filtra por chip de categoría Fuerza
    cy.get('[data-testid="filtro-categoria-Fuerza"]').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 2);

    // Verifica el estado sin coincidencias y la recuperación al limpiar filtros
    cy.get('[data-testid="input-busqueda"]').type('Natación Olímpica');
    cy.get('[data-testid="sin-resultados"]').should('be.visible');
    cy.get('[data-testid="btn-limpiar-filtros"]').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 6);
  });

  it('3. consulta el detalle GraphQL con ejercicios y calorías y realiza el seguimiento de progreso', () => {
    cy.visit('/entrenamientos');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 5);

    // Ingresa al detalle GraphQL del plan Cardio HIIT Express
    cy.contains('[data-testid="entrenamiento-titulo"]', 'Cardio HIIT Express')
      .closest('[data-testid="entrenamiento-card"]')
      .within(() => {
        cy.get('[data-testid="ver-detalle-entrenamiento"]').click();
      });

    cy.location('pathname').should('eq', '/entrenamientos/cardio-hiit-express');
    cy.get('[data-testid="detalle-titulo"]')
      .should('be.visible')
      .and('have.text', 'Cardio HIIT Express');
    cy.get('[data-testid="detalle-calorias-totales"]').should('contain', '380 kcal');
    cy.get('[data-testid="ejercicio-card"]').should('have.length', 4);
    cy.contains('[data-testid="ejercicio-nombre"]', 'Burpees con salto vertical').should(
      'be.visible'
    );
    cy.contains('[data-testid="ejercicio-repeticiones"]', '15 repeticiones').should(
      'be.visible'
    );

    // Marca cada ejercicio como completado verificando el cálculo de progreso y calorías
    cy.get('[data-testid="btn-completar-ejercicio"]').each(($btn) => {
      cy.wrap($btn).click();
    });

    cy.get('[data-testid="estado-progreso"]').should(
      'have.text',
      'Entrenamiento completado'
    );
    cy.get('[data-testid="progreso-calorias"]').should('contain', '380 / 380 kcal');

    // Reinicia el progreso y regresa al listado general
    cy.get('[data-testid="btn-reiniciar-progreso"]').click();
    cy.get('[data-testid="progreso-ejercicios"]').should('contain', '0 de 4');
    cy.get('[data-testid="btn-volver-entrenamientos"]').click();
    cy.location('pathname').should('eq', '/entrenamientos');
  });

  it('4. maneja errores simulados en REST (404/500) y GraphQL recuperando la interfaz', () => {
    // Escenarios de contingencia REST (404 y 500) y recuperación controlada
    cy.visit('/entrenamientos');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 5);

    cy.get('[data-testid="btn-simular-404"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'Recurso no disponible (404)');
    cy.get('[data-testid="btn-restablecer"]').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 5);

    cy.get('[data-testid="btn-simular-500"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'fallo interno');
    cy.get('[data-testid="btn-reintentar"]').click();
    cy.get('[data-testid="alerta-error"]').should('not.exist');

    // Escenario de error simulado en GraphQL y restauración de la consulta
    cy.visit('/entrenamientos/fuerza-tren-superior');
    cy.get('[data-testid="detalle-titulo"]').should('have.text', 'Fuerza Tren Superior');

    cy.get('[data-testid="btn-simular-error-gql"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'No fue posible obtener los ejercicios y calorías');

    cy.get('[data-testid="btn-restaurar-gql"]').click();
    cy.get('[data-testid="ejercicio-card"]').should('have.length', 4);
  });

  it('5. muestra avisos claros para un entrenamiento inexistente y rutas 404 con retorno al inicio', () => {
    // ID no registrado en GraphQL (404 lógico)
    cy.visit('/entrenamientos/plan-inexistente');
    cy.get('[data-testid="entrenamiento-no-encontrado"]')
      .should('be.visible')
      .and('contain', 'Entrenamiento "plan-inexistente" no registrado');

    // Ruta SPA inexistente y navegación de retorno a la portada
    cy.visit('/ruta-no-valida');
    cy.get('[data-testid="pagina-404"]')
      .should('be.visible')
      .and('contain', 'Página no encontrada');

    cy.get('[data-testid="link-volver-inicio"]').click();
    cy.location('pathname').should('eq', '/');
    cy.contains('h1', 'FitTrack Pro').should('be.visible');
  });
});
