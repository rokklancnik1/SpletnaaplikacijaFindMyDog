// Glava strani z nadnaslovom, naslovom in poljubno vsebino (children)
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {children}
    </header>
  );
}
