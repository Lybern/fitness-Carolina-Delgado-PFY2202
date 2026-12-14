const COLORES_INSIGNIA = {
  Cardio: 'bg-orange-100 text-orange-800 border-orange-200',
  Fuerza: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Flexibilidad: 'bg-teal-100 text-teal-800 border-teal-200',
  Funcional: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Principiante: 'bg-sky-100 text-sky-800 border-sky-200',
  Intermedio: 'bg-amber-100 text-amber-800 border-amber-200',
  Avanzado: 'bg-rose-100 text-rose-800 border-rose-200',
  default: 'bg-slate-100 text-slate-700 border-slate-200',
};

/**
 * Átomo: Insignia visual para categorías de entrenamiento y niveles de intensidad.
 */
export default function Insignia({ texto, tipo = 'default', className = '', ...props }) {
  const estilo = COLORES_INSIGNIA[tipo] || COLORES_INSIGNIA[texto] || COLORES_INSIGNIA.default;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${estilo} ${className}`}
      {...props}
    >
      {texto}
    </span>
  );
}
