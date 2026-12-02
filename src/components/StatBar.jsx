// Stolpec za prikaz lastnosti na lestvici 1–5
export default function StatBar({ oznaka, vrednost, najvec = 5 }) {
  return (
    <div className="stat-bar">
      <div className="stat-bar-head">
        <span>{oznaka}</span>
        <span>
          {vrednost}/{najvec}
        </span>
      </div>
      <div
        className="stat-bar-track"
        role="meter"
        aria-label={oznaka}
        aria-valuemin={0}
        aria-valuemax={najvec}
        aria-valuenow={vrednost}
      >
        <div className="stat-bar-fill" style={{ width: `${(vrednost / najvec) * 100}%` }} />
      </div>
    </div>
  );
}
