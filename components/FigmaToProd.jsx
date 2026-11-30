// Illustration for the About section: design → code → production.
// Pure SVG (no external images) so it stays sharp and loads instantly.
export default function FigmaToProd({ className = "" }) {
  return (
    <svg
      viewBox="0 0 480 400"
      className={className}
      role="img"
      aria-label="Illustration: a design frame becomes code, which ships as a live website"
    >
      <defs>
        <radialGradient id="ftp-glow">
          <stop offset="0" stopColor="#34d399" stopOpacity=".28" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ftp-hero" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <marker id="ftp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 10 5 0 10z" fill="#34d399" />
        </marker>
      </defs>

      <circle cx="340" cy="170" r="150" fill="url(#ftp-glow)" />

      {/* 1 — DESIGN FRAME */}
      <g transform="translate(16 28)">
        <text x="0" y="-10" fill="#8b96a5" fontFamily="ui-monospace,monospace" fontSize="11">01 · design</text>
        <rect width="190" height="140" rx="12" fill="#0d1117" stroke="#1c232d" />
        {/* selection box with handles */}
        <rect x="18" y="20" width="154" height="54" rx="6" fill="#161d27" stroke="#a78bfa" strokeDasharray="4 3" />
        {[[18, 20], [172, 20], [18, 74], [172, 74]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#0d1117" stroke="#a78bfa" />
        ))}
        <rect x="30" y="34" width="84" height="8" rx="4" fill="#e6edf3" opacity=".85" />
        <rect x="30" y="50" width="120" height="6" rx="3" fill="#8b96a5" opacity=".6" />
        <rect x="18" y="90" width="70" height="30" rx="6" fill="#1c232d" />
        <rect x="98" y="90" width="74" height="30" rx="6" fill="#1c232d" />
        <rect x="30" y="102" width="46" height="6" rx="3" fill="#34d399" opacity=".8" />
        {/* color swatches */}
        <g transform="translate(18 128)">
          {["#34d399", "#22d3ee", "#a78bfa", "#e6edf3"].map((c, i) => (
            <circle key={c} cx={i * 14 + 5} cy="0" r="5" fill={c} />
          ))}
        </g>
        {/* cursor */}
        <path d="M150 62 l0 22 6-6 5 10 4-2-5-10 8 0z" fill="#e6edf3" stroke="#07090c" strokeWidth="1" />
      </g>

      {/* 2 — CODE */}
      <g transform="translate(262 96)">
        <text x="0" y="-10" fill="#8b96a5" fontFamily="ui-monospace,monospace" fontSize="11">02 · build</text>
        <rect width="202" height="132" rx="12" fill="#0b0f14" stroke="#1c232d" />
        <circle cx="16" cy="16" r="4" fill="#ff5f57" />
        <circle cx="30" cy="16" r="4" fill="#febc2e" />
        <circle cx="44" cy="16" r="4" fill="#28c840" />
        <g fontFamily="ui-monospace,monospace" fontSize="11">
          <text x="16" y="48"><tspan fill="#a78bfa">export</tspan><tspan fill="#e6edf3"> function </tspan><tspan fill="#7dd3fc">Hero</tspan><tspan fill="#e6edf3">() {"{"}</tspan></text>
          <text x="28" y="66"><tspan fill="#a78bfa">return</tspan><tspan fill="#e6edf3"> (</tspan></text>
          <text x="40" y="84"><tspan fill="#8b96a5">&lt;</tspan><tspan fill="#67e8f9">section</tspan><tspan fill="#8b96a5">&gt;</tspan></text>
          <text x="52" y="102"><tspan fill="#8b96a5">&lt;</tspan><tspan fill="#67e8f9">h1</tspan><tspan fill="#8b96a5">&gt;</tspan><tspan fill="#34d399">Ship it</tspan><tspan fill="#8b96a5">&lt;/</tspan><tspan fill="#67e8f9">h1</tspan><tspan fill="#8b96a5">&gt;</tspan></text>
          <text x="16" y="120" fill="#e6edf3">{"}"}</text>
        </g>
      </g>

      {/* 3 — PRODUCTION */}
      <g transform="translate(60 248)">
        <text x="0" y="-10" fill="#8b96a5" fontFamily="ui-monospace,monospace" fontSize="11">03 · production</text>
        <rect width="250" height="130" rx="12" fill="#0d1117" stroke="#34d399" strokeOpacity=".45" />
        <rect x="0.5" y="0.5" width="249" height="26" rx="12" fill="#121821" />
        <rect x="40" y="7" width="170" height="13" rx="6.5" fill="#07090c" />
        <circle cx="50" cy="13.5" r="3" fill="#34d399" />
        <text x="60" y="17" fill="#8b96a5" fontFamily="ui-monospace,monospace" fontSize="8.5">your-app.com</text>
        <rect x="18" y="42" width="120" height="10" rx="5" fill="url(#ftp-hero)" />
        <rect x="18" y="60" width="170" height="6" rx="3" fill="#8b96a5" opacity=".5" />
        <rect x="18" y="72" width="140" height="6" rx="3" fill="#8b96a5" opacity=".35" />
        <rect x="18" y="92" width="64" height="22" rx="6" fill="#34d399" />
        <rect x="90" y="92" width="64" height="22" rx="6" fill="none" stroke="#1c232d" />
        {/* live badge */}
        <g transform="translate(176 92)">
          <rect width="60" height="22" rx="11" fill="#34d399" fillOpacity=".12" stroke="#34d399" strokeOpacity=".5" />
          <circle cx="13" cy="11" r="3.5" fill="#34d399">
            <animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <text x="22" y="15" fill="#34d399" fontFamily="ui-monospace,monospace" fontSize="10" fontWeight="700">LIVE</text>
        </g>
      </g>

      {/* flow arrows */}
      <path d="M210 100 C 240 100, 250 120, 258 140" fill="none" stroke="#34d399" strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#ftp-arrow)" />
      <path d="M330 232 C 330 270, 330 290, 316 300" fill="none" stroke="#34d399" strokeWidth="1.6" strokeDasharray="5 4" markerEnd="url(#ftp-arrow)" />

      {/* small metric chips */}
      <g fontFamily="ui-monospace,monospace" fontSize="10">
        <g transform="translate(330 292)">
          <rect width="130" height="26" rx="13" fill="#0d1117" stroke="#1c232d" />
          <text x="14" y="17" fill="#e6edf3"><tspan fill="#34d399">✓</tspan> auth · RBAC</text>
        </g>
        <g transform="translate(330 326)">
          <rect width="130" height="26" rx="13" fill="#0d1117" stroke="#1c232d" />
          <text x="14" y="17" fill="#e6edf3"><tspan fill="#34d399">✓</tspan> deployed on Vercel</text>
        </g>
      </g>
    </svg>
  );
}
