import { GRAPHQL_ENDPOINT, REST_ENTRENAMIENTOS_ENDPOINT } from './endpoint';
import { apolloClient } from './client';
import { OBTENER_DETALLE_ENTRENAMIENTO } from './operaciones';
import { crearClienteApollo } from '../test/render';

describe('Capa GraphQL (endpoint, cliente Apollo y operación de detalle)', () => {
  it('debería construir las URLs de REST y GraphQL a partir de BASE_URL', () => {
    expect(GRAPHQL_ENDPOINT).toBe('/graphql');
    expect(REST_ENTRENAMIENTOS_ENDPOINT).toBe('/api/entrenamientos');
    expect(apolloClient).toBeDefined();
  });

  it('debería obtener ejercicios, repeticiones y calorías quemadas vía GraphQL con MSW', async () => {
    const cliente = crearClienteApollo();

    const resultado = await cliente.query({
      query: OBTENER_DETALLE_ENTRENAMIENTO,
      variables: { id: 'cardio-hiit-express', simularError: false },
    });

    const entrenamiento = resultado.data.entrenamiento;
    expect(entrenamiento.titulo).toBe('Cardio HIIT Express');
    expect(entrenamiento.caloriasQuemadas).toBe(380);
    expect(entrenamiento.ejercicios).toHaveLength(4);
    expect(entrenamiento.ejercicios[0]).toMatchObject({
      nombre: 'Burpees con salto vertical',
      repeticiones: '15 repeticiones',
    });
  });

  it('debería devolver null cuando el entrenamiento solicitado no existe', async () => {
    const cliente = crearClienteApollo();

    const resultado = await cliente.query({
      query: OBTENER_DETALLE_ENTRENAMIENTO,
      variables: { id: 'rutina-inexistente', simularError: false },
    });

    expect(resultado.data.entrenamiento).toBeNull();
  });
});
