// ---------------------------------------------------------------------------
// Catálogo de fotografías temáticas de fitness por categoría de entrenamiento.
// Se usa en las cabeceras visuales de tarjetas y vistas de detalle.
// ---------------------------------------------------------------------------
export const IMAGEN_HERO_INICIO =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80';

const IMAGENES_POR_CATEGORIA = {
  Cardio:
    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80',
  Fuerza:
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80',
  Flexibilidad:
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
  Funcional:
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
};

export function obtenerImagenEntrenamiento(categoria) {
  return IMAGENES_POR_CATEGORIA[categoria] || IMAGEN_HERO_INICIO;
}
