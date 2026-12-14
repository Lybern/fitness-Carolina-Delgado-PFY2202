/**
 * Átomo: Indicador visual animado para estados de carga asíncrona.
 */
export default function Spinner({ size = 'md' }) {
  const dimensiones = size === 'sm' ? 'w-4 h-4' : 'w-6 h-6';

  return (
    <svg
      className={`animate-spin text-emerald-600 flex-shrink-0 ${dimensiones}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}
