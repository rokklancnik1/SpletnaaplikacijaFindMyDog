// Ponovno uporaben spustni seznam z oznako
export default function SelectField({ id, label, options, placeholder, error, required = false, ...ostalo }) {
  return (
    <div className={`field${error ? " field--napaka" : ""}`}>
      <label htmlFor={id}>
        {label} {required && <span className="obvezno" aria-hidden="true">*</span>}
      </label>
      <select
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-napaka`}
        {...ostalo}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span id={`${id}-napaka`} className="field-error" aria-live="polite">
        {error}
      </span>
    </div>
  );
}
