export default function ProgressBar({ trenutno, skupaj }) {
  const odstotek = Math.round((trenutno / skupaj) * 100);
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label="Napredek kviza"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={odstotek}
    >
      <div className="progress-fill" style={{ width: `${odstotek}%` }} />
    </div>
  );
}
