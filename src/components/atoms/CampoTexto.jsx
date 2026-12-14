/**
 * Átomo: Campo de entrada de texto o número accesible con etiqueta y soporte de error.
 */
export default function CampoTexto({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  error = '',
  className = '',
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-bold text-slate-700 uppercase tracking-wide"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
          error ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-300'
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs font-medium text-rose-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
