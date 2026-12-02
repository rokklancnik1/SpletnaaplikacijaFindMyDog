// Krožni prikaz odstotka ujemanja
export default function MatchRing({ odstotek, size }) {
  return (
    <div
      className={`ring${size ? ` ring--${size}` : ""}`}
      style={{ "--p": odstotek }}
      role="img"
      aria-label={`Ujemanje ${odstotek} %`}
    >
      <span aria-hidden="true">{odstotek}%</span>
    </div>
  );
}
