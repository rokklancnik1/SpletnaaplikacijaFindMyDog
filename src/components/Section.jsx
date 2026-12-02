// Ovojnica za vsebinski razdelek strani (uporablja children)
export default function Section({ title, children, className = "" }) {
  const id = title ? `razdelek-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : undefined;
  return (
    <section className={`section ${className}`} aria-labelledby={id}>
      {title && <h2 id={id}>{title}</h2>}
      {children}
    </section>
  );
}
