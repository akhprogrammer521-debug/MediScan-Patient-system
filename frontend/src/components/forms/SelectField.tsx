interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;        // ← تسمية اختيارية
  options: Option[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  id?: string;
}

export default function SelectField({
  label,
  options,
  value,
  onChange,
  id = "select-" + Math.random().toString(36).slice(2, 9),
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1 my-2">
      {label && (
        <label htmlFor={id} className="text-sm">
          {label}
        </label>
      )}

      <select
        id={id}
        value={value}
        onChange={onChange}
        aria-label={label || "اختيار"}   // ✔ يحل مشكلة الوصولية
        className="
          w-full px-4 py-2 rounded-xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-slate-800
          focus:outline-none focus:ring-2 focus:ring-primary-600
        "
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
