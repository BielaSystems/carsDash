interface MontoInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
}

/** Campo de pesos con separador de miles. */
export function MontoInput({ label, value, onChange, placeholder }: MontoInputProps) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-semibold text-stone-500">{label}</span>
      <span className="flex items-center rounded-xl border border-stone-300 bg-white px-3 focus-within:border-orange-700 focus-within:ring-2 focus-within:ring-orange-100">
        <span className="text-stone-400">$</span>
        <input
          type="text"
          inputMode="numeric"
          value={value ? value.toLocaleString('es-AR') : ''}
          onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, '').slice(0, 12)))}
          placeholder={placeholder}
          className="w-full min-w-0 bg-transparent py-2.5 pl-2 text-base font-semibold text-stone-900 outline-none placeholder:font-normal placeholder:text-stone-400"
        />
      </span>
    </label>
  );
}
