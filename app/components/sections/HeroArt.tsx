/*
 * Decorative illustration of the home hero: salary slip, calculator, coins and a rising line.
 * Original drawing, inline SVG: no image request, so it cannot delay the page. Styles: calculator-theme.css.
 * The drawing stays inside its own 270 x 320 box, so the year card beside it never covers it.
 */
const keys = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function HeroArt() {
  return (
    <svg className="fx-hero-art" viewBox="0 0 270 320" aria-hidden="true" focusable="false">
      <circle cx="135" cy="164" r="118" fill="#ffffff" fillOpacity="0.07" />
      <circle cx="135" cy="164" r="133" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeDasharray="3 9" />

      {/* Rising line behind everything */}
      <path className="fx-art-line" d="M6 236 L42 212 L84 224 L250 30" pathLength="1" fill="none" stroke="#7fe0b4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M226 32 L252 28 L251 54" fill="none" stroke="#7fe0b4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Salary slip */}
      <g transform="rotate(-7 104 132)">
        <rect x="34" y="36" width="140" height="192" rx="14" fill="#f4fbf7" />
        <rect x="50" y="54" width="72" height="10" rx="5" fill="#0f5c45" />
        <rect x="50" y="72" width="46" height="7" rx="3.5" fill="#9dbfae" />
        {[96, 118, 140].map((y) => (
          <g key={y}>
            <rect x="50" y={y} width="60" height="8" rx="4" fill="#c4dbce" />
            <rect x="126" y={y} width="32" height="8" rx="4" fill="#7fa893" />
          </g>
        ))}
        <path d="M50 166h108" stroke="#c4dbce" strokeWidth="2" />
        <rect x="50" y="180" width="108" height="30" rx="8" fill="#e3f1e9" />
        <rect x="60" y="191" width="40" height="8" rx="4" fill="#0f5c45" />
        <rect x="112" y="189" width="36" height="12" rx="6" fill="#f28c28" />
      </g>

      {/* Calculator */}
      <g>
        <rect x="112" y="112" width="140" height="184" rx="18" fill="#0a3f30" stroke="#6fbf9b" strokeWidth="2" />
        <rect x="126" y="127" width="112" height="42" rx="9" fill="#ddf2e6" />
        <text x="228" y="156" textAnchor="end" fontSize="23" fontWeight="750" fill="#0f5c45">
          Rs. %
        </text>
        {keys.map((i) => (
          <rect key={i} x={126 + (i % 3) * 40} y={182 + Math.floor(i / 3) * 34} width="32" height="26" rx="7" fill={i === 8 ? "#f28c28" : "#2f7a60"} />
        ))}
      </g>

      {/* Coins */}
      <g className="fx-art-coins">
        {[284, 270, 256, 242].map((y) => (
          <g key={y}>
            <path d={`M20 ${y}v10c0 8 18 14 40 14s40-6 40-14v-10`} fill="#d9761a" />
            <ellipse cx="60" cy={y} rx="40" ry="14" fill="#ffb259" stroke="#d9761a" strokeWidth="2" />
          </g>
        ))}
        <text x="60" y="247" textAnchor="middle" fontSize="15" fontWeight="800" fill="#7d4300">
          Rs
        </text>
      </g>

      {/* Percent badge */}
      <g className="fx-art-badge">
        <circle cx="40" cy="52" r="29" fill="#f28c28" />
        <path d="M29 63l22-23" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="30" cy="43" r="5" fill="none" stroke="#ffffff" strokeWidth="3.5" />
        <circle cx="50" cy="60" r="5" fill="none" stroke="#ffffff" strokeWidth="3.5" />
      </g>
    </svg>
  );
}
