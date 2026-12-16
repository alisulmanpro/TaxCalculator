/** Says what the three colours mean, so colour is not the only clue. */
export default function LevelLegend({ slabs = false }: { slabs?: boolean }) {
  return (
    <p className="lvl-legend">
      <span>{slabs ? "Slab rate:" : "Tax share of salary:"}</span>
      <span className="lvl lvl-low">{slabs ? "0–1% very low" : "Under 5% very low"}</span>
      <span className="lvl lvl-mid">{slabs ? "11–20% medium" : "5% to under 12% medium"}</span>
      <span className="lvl lvl-high">{slabs ? "25% and above high" : "12% and above high"}</span>
    </p>
  );
}
