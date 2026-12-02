export default function QuizOption({ moznost, stevilka, izbrana, onIzberi }) {
  return (
    <button type="button" className="option" aria-pressed={izbrana} onClick={onIzberi}>
      <kbd className="option-key" aria-hidden="true">
        {stevilka}
      </kbd>
      <span>
        <strong>{moznost.oznaka}</strong>
        <small>{moznost.opis}</small>
      </span>
    </button>
  );
}
