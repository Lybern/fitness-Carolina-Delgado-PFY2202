import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';
import {
  obtenerEntrenamientos,
  registrarEntrenamiento,
} from './entrenamientosService';

describe('Servicio REST entrenamientosService (con MSW)', () => {
  it('debería obtener el listado inicial de entrenamientos', async () => {
    const datos = await obtenerEntrenamientos();

    expect(Array.isArray(datos)).toBe(true);
    expect(datos).toHaveLength(5);
    expect(datos[0]).toMatchObject({
      id: 'cardio-hiit-express',
      titulo: 'Cardio HIIT Express',
      duracion: '30 min',
      categoria: 'Cardio',
    });
  });

  it('debería propagar el mensaje de error HTTP 404 y 500 devuelto por MSW', async () => {
    await expect(obtenerEntrenamientos('404')).rejects.toMatchObject({
      message: expect.stringContaining('404'),
      status: 404,
    });

    await expect(obtenerEntrenamientos('500')).rejects.toMatchObject({
      message: expect.stringContaining('500'),
      status: 500,
    });
  });

  it('debería usar mensaje genérico si el error REST no entrega cuerpo JSON válido', async () => {
    server.use(
      http.get(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        new HttpResponse('Error plano', { status: 502 })
      )
    );

    await expect(obtenerEntrenamientos()).rejects.toMatchObject({
      message: 'Error inesperado del servidor (código 502).',
      status: 502,
    });
  });

  it('debería transformar fallos de red en error 503 y respetar AbortError', async () => {
    server.use(
      http.get(REST_ENTRENAMIENTOS_ENDPOINT, () => HttpResponse.error())
    );

    await expect(obtenerEntrenamientos()).rejects.toMatchObject({
      status: 503,
      message: expect.stringContaining('No fue posible conectar'),
    });

    const controlador = new AbortController();
    controlador.abort();
    await expect(obtenerEntrenamientos('', controlador.signal)).rejects.toMatchObject({
      name: 'AbortError',
    });
  });

  it('debería registrar un nuevo entrenamiento vía POST y manejar errores 400, no-JSON y red', async () => {
    const creado = await registrarEntrenamiento({
      titulo: 'Cardio Intervalos 5K',
      duracionMinutos: 25,
      categoria: 'Cardio',
      nivel: 'Intermedio',
      descripcion: 'Series rápidas en pista',
    });

    expect(creado).toMatchObject({
      titulo: 'Cardio Intervalos 5K',
      duracion: '25 min',
      categoria: 'Cardio',
    });

    // Error 400 por datos incompletos
    await expect(
      registrarEntrenamiento({ titulo: '', duracionMinutos: 2, categoria: '' })
    ).rejects.toMatchObject({
      status: 400,
      message: expect.stringContaining('Debes completar'),
    });

    // Error HTTP sin JSON válido
    server.use(
      http.post(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        new HttpResponse('Fallo', { status: 500 })
      )
    );

    await expect(
      registrarEntrenamiento({ titulo: 'Rutina', duracionMinutos: 20, categoria: 'Fuerza' })
    ).rejects.toMatchObject({
      status: 500,
      message: 'No se pudo registrar el entrenamiento (código 500).',
    });

    // Fallo de red
    server.use(
      http.post(REST_ENTRENAMIENTOS_ENDPOINT, () => HttpResponse.error())
    );

    await expect(
      registrarEntrenamiento({ titulo: 'Rutina', duracionMinutos: 20, categoria: 'Fuerza' })
    ).rejects.toMatchObject({
      status: 503,
      message: expect.stringContaining('No fue posible conectar'),
    });
  });
});
