/**
 * Endpoints dinámicos basados en BASE_URL para funcionar de forma consistente
 * en desarrollo local, pruebas automatizadas y compilación estática.
 */
export const GRAPHQL_ENDPOINT = `${import.meta.env.BASE_URL}graphql`;
export const REST_ENTRENAMIENTOS_ENDPOINT = `${import.meta.env.BASE_URL}api/entrenamientos`;
