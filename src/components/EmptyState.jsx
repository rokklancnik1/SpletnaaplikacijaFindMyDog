export default function EmptyState({ naslov, children, naslovniNivo = 2 }) {
  const Naslov = `h${naslovniNivo}`;
  return (
    <div className="empty">
      <Naslov>{naslov}</Naslov>
      {children}
    </div>
  );
}
