import { gql } from '@apollo/client';

/**
 * Consulta GraphQL para obtener el detalle completo de un entrenamiento,
 * incluyendo los ejercicios específicos, series, repeticiones y calorías quemadas.
 */
export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($id: ID!, $simularError: Boolean = false) {
    entrenamiento(id: $id, simularError: $simularError) {
      id
      titulo
      duracion
      duracionMinutos
      categoria
      nivel
      descripcion
      caloriasQuemadas
      ejercicios {
        id
        nombre
        series
        repeticiones
        descanso
        calorias
        grupoMuscular
      }
    }
  }
`;
