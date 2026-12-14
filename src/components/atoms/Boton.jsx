const VARIANTES = {
  primary:
    'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 shadow-sm',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
  success:
    'bg-teal-600 hover:bg-teal-700 text-white border border-teal-700 shadow-sm',
  danger:
    'bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 shadow-sm',
  simulation:
    'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300',
  simulationActive:
    'bg-amber-600 hover:bg-amber-700 text-white border border-amber-700 shadow-sm',
};

/**
 * Átomo: Botón reutilizable con variantes visuales y soporte accesible de estado deshabilitado.
 */
export default function Boton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  ...props
}) {
  const estilosVariante = VARIANTES[variant] || VARIANTES.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold rounded-lg px-3.5 py-2 text-xs sm:text-sm transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${estilosVariante} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
