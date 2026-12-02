// Ponovno uporabno vnosno polje z oznako, namigom in prostorom za napako.
// Z as="textarea" se izriše večvrstično polje.
export default function InputField({ id, label, error, hint, required = false, as = "input", ...ostalo }) {
  const Element = as;
  const opisi = [hint && `${id}-namig`, `${id}-napaka`].filter(Boolean).join(" ");

  return (
    <div className={`field${error ? " field--napaka" : ""}`}>
      <label htmlFor={id}>
        {label} {required && <span className="obvezno" aria-hidden="true">*</span>}
      </label>
      <Element
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={opisi}
        {...ostalo}
      />
      {hint && (
        <span id={`${id}-namig`} className="field-hint">
          {hint}
        </span>
      )}
      <span id={`${id}-napaka`} className="field-error" aria-live="polite">
        {error}
      </span>
    </div>
  );
}
