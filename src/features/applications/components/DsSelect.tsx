export interface DsSelectOption<T extends string | number> {
  label: string;
  value: T;
}

export interface DsSelectProps<T extends string | number> {
  id?: string;
  value: T;
  options: DsSelectOption<T>[];
  onChange: (value: T) => void;
  error?: boolean;
}

/** Native select styled like the live compact VSelect (chevron on the inline end). */
export function DsSelect<T extends string | number>({
  id,
  value,
  options,
  onChange,
  error,
}: DsSelectProps<T>) {
  return (
    <div className="ds-select">
      <select
        id={id}
        className={`ds-control${error ? ' ds-control--error' : ''}`}
        value={value}
        onChange={(event) => {
          const raw = event.target.value;
          const next = options.find((option) => String(option.value) === raw);
          onChange((next ? next.value : raw) as T);
        }}
      >
        {options.map((option) => (
          <option key={String(option.value)} value={String(option.value)}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="ds-select__icon"
        aria-hidden="true"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path
          d="M9 4.5L6 7.5L3 4.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
