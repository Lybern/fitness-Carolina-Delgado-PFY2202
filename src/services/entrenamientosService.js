import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';

// ---------------------------------------------------------------------------
// Capa de servicios REST para consultar y registrar entrenamientos.
// Propaga dinámicamente el mensaje real del backend (JSON) junto con su código
// HTTP y normaliza fallos de conectividad (TypeError) en estado 503.
// ---------------------------------------------------------------------------
export async function obtenerEntrenamientos(tipoError = '', signal) {
  const url = tipoError
    ? `${REST_ENTRENAMIENTOS_ENDPOINT}?error=${encodeURIComponent(tipoError)}`
    : REST_ENTRENAMIENTOS_ENDPOINT;

  try {
    const respuesta = await fetch(url, { signal });

    if (!respuesta.ok) {
      const cuerpoError = await respuesta.json().catch(() => null);
      const mensajeServidor =
        cuerpoError?.mensaje ||
        cuerpoError?.message ||
        `Error inesperado del servidor (código ${respuesta.status}).`;

      const errorHttp = new Error(mensajeServidor);
      errorHttp.status = respuesta.status;
      throw errorHttp;
    }

    return await respuesta.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }
    if (err instanceof TypeError) {
      const errorRed = new Error(
        'No fue posible conectar con el servidor de entrenamientos. Verifica tu conexión e intenta nuevamente.'
      );
      errorRed.status = 503;
      throw errorRed;
    }
    throw err;
  }
}

/**
 * Registra un nuevo plan de entrenamiento enviando una petición POST a la API REST mock.
 */
export async function registrarEntrenamiento(datosEntrenamiento) {
  try {
    const respuesta = await fetch(REST_ENTRENAMIENTOS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datosEntrenamiento),
    });

    if (!respuesta.ok) {
      const cuerpoError = await respuesta.json().catch(() => null);
      const mensajeServidor =
        cuerpoError?.mensaje ||
        cuerpoError?.message ||
        `No se pudo registrar el entrenamiento (código ${respuesta.status}).`;

      const errorHttp = new Error(mensajeServidor);
      errorHttp.status = respuesta.status;
      throw errorHttp;
    }

    return await respuesta.json();
  } catch (err) {
    if (err instanceof TypeError) {
      const errorRed = new Error(
        'No fue posible conectar con el servidor para registrar el entrenamiento.'
      );
      errorRed.status = 503;
      throw errorRed;
    }
    throw err;
  }
}
