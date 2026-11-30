// Original cartoon developer who waves hello. Pure SVG + CSS animation
// (see .wd-* classes in globals.css), so it is crisp and costs no image loads.
export default function WavingDev({ className = "" }) {
  const skin = "#d9a273";
  const skinShade = "#c48a5c";
  const hair = "#1d1714";
  const hoodie = "#10b981";
  const hoodieDark = "#0b8f64";

  return (
    <svg viewBox="0 0 420 460" className={className} role="img" aria-label="Cartoon of Waqas waving hello">
      <defs>
        <radialGradient id="wd-bg" cx="50%" cy="55%" r="50%">
          <stop offset="0" stopColor="#34d399" stopOpacity=".28" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <clipPath id="wd-clip">
          <circle cx="210" cy="250" r="190" />
        </clipPath>
      </defs>

      {/* backdrop */}
      <circle cx="210" cy="250" r="190" fill="url(#wd-bg)" />
      <circle cx="210" cy="250" r="160" fill="none" stroke="#34d399" strokeOpacity=".18" strokeDasharray="3 7" className="wd-spin" />

      {/* floating code chips */}
      <g className="wd-float" fontFamily="ui-monospace,monospace" fontSize="14" fontWeight="700">
        <g transform="translate(44 300)">
          <rect width="58" height="30" rx="9" fill="#0d1117" stroke="#1c232d" />
          <text x="12" y="20" fill="#34d399">{"</>"}</text>
        </g>
      </g>
      <g className="wd-float wd-float-2" fontFamily="ui-monospace,monospace" fontSize="13" fontWeight="700">
        <g transform="translate(330 330)">
          <rect width="64" height="30" rx="9" fill="#0d1117" stroke="#1c232d" />
          <text x="11" y="20" fill="#7dd3fc">{"{ }"}</text>
          <text x="38" y="20" fill="#a78bfa">js</text>
        </g>
      </g>

      <g clipPath="url(#wd-clip)">
        {/* body / hoodie */}
        <path d="M100 470 C100 360 140 318 210 318 C280 318 320 360 320 470 Z" fill={hoodie} />
        <path d="M170 322 C178 352 242 352 250 322 C238 330 182 330 170 322 Z" fill={hoodieDark} />
        {/* hoodie strings */}
        <path d="M192 340 L188 386" stroke="#e6edf3" strokeWidth="3" strokeLinecap="round" />
        <path d="M228 340 L232 386" stroke="#e6edf3" strokeWidth="3" strokeLinecap="round" />
        <circle cx="188" cy="389" r="3.5" fill="#e6edf3" />
        <circle cx="232" cy="389" r="3.5" fill="#e6edf3" />
        {/* chest logo */}
        <text x="210" y="425" textAnchor="middle" fontFamily="ui-monospace,monospace" fontSize="18" fontWeight="700" fill="#07090c" opacity=".55">
          {"</>"}
        </text>

        {/* left arm resting */}
        <path d="M128 372 C112 400 108 430 112 470" stroke={hoodie} strokeWidth="34" strokeLinecap="round" fill="none" />
      </g>

      {/* neck */}
      <rect x="192" y="270" width="36" height="52" rx="14" fill={skinShade} />

      {/* head */}
      <g className="wd-head">
        <circle cx="146" cy="212" r="14" fill={skinShade} />
        <circle cx="274" cy="212" r="14" fill={skinShade} />
        <ellipse cx="210" cy="206" rx="66" ry="74" fill={skin} />

        {/* hair */}
        <path
          d="M144 200 C134 140 168 112 212 114 C258 116 288 146 276 202 C270 178 256 160 236 154 C246 166 246 172 240 176 C222 160 196 156 172 164 C158 170 148 184 144 200 Z"
          fill={hair}
        />
        <path d="M176 120 C190 98 232 96 246 116 C228 108 200 110 176 120 Z" fill={hair} />

        {/* light stubble */}
        <path d="M152 226 C160 284 260 284 268 226 C262 262 234 278 210 278 C186 278 158 262 152 226 Z" fill={hair} opacity=".22" />

        {/* eyebrows */}
        <path d="M168 180 Q182 172 196 179" stroke={hair} strokeWidth="5" strokeLinecap="round" fill="none" className="wd-brow" />
        <path d="M224 179 Q238 172 252 180" stroke={hair} strokeWidth="5" strokeLinecap="round" fill="none" className="wd-brow" />

        {/* eyes (blink) */}
        <g className="wd-blink">
          <ellipse cx="182" cy="204" rx="6.5" ry="8" fill={hair} />
          <ellipse cx="238" cy="204" rx="6.5" ry="8" fill={hair} />
          <circle cx="184.5" cy="201" r="2" fill="#fff" />
          <circle cx="240.5" cy="201" r="2" fill="#fff" />
        </g>

        {/* glasses */}
        <g stroke="#0b0f14" strokeWidth="3.5" fill="#ffffff" fillOpacity=".08">
          <rect x="162" y="188" width="40" height="32" rx="12" />
          <rect x="218" y="188" width="40" height="32" rx="12" />
          <path d="M202 202 Q210 196 218 202" fill="none" />
        </g>

        {/* cheeks */}
        <circle cx="166" cy="236" r="9" fill="#ef8a73" opacity=".35" />
        <circle cx="254" cy="236" r="9" fill="#ef8a73" opacity=".35" />

        {/* smile */}
        <path d="M186 240 Q210 266 234 240 Q210 252 186 240 Z" fill="#7a2e2a" />
        <path d="M192 243 Q210 250 228 243" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".9" />
      </g>

      {/* right arm — waving */}
      <g className="wd-wave">
        <path d="M290 370 C318 340 334 300 338 258" stroke={hoodie} strokeWidth="34" strokeLinecap="round" fill="none" />
        <path d="M338 262 L340 236" stroke={skinShade} strokeWidth="22" strokeLinecap="round" />
        {/* hand */}
        <g transform="translate(342 214)">
          <ellipse cx="0" cy="0" rx="22" ry="24" fill={skin} />
          {[-15, -5, 5, 15].map((x, i) => (
            <rect key={x} x={x - 4.5} y={-44 + Math.abs(i - 1.5) * 4} width="9" height="28" rx="4.5" fill={skin} />
          ))}
          <rect x="-34" y="-8" width="22" height="10" rx="5" fill={skin} transform="rotate(-35 -23 -3)" />
        </g>
        {/* motion lines */}
        <g stroke="#34d399" strokeWidth="3" strokeLinecap="round" className="wd-lines">
          <path d="M384 170 L398 160" />
          <path d="M390 198 L408 196" />
          <path d="M378 146 L386 130" />
        </g>
      </g>

      {/* speech bubble */}
      <g className="wd-bubble">
        <path d="M24 64 h120 a18 18 0 0 1 18 18 v38 a18 18 0 0 1 -18 18 h-62 l-22 22 4 -22 h-40 a18 18 0 0 1 -18 -18 v-38 a18 18 0 0 1 18 -18 Z" fill="#ffffff" />
        <text x="84" y="111" textAnchor="middle" fontFamily="var(--font-geist-sans), system-ui, sans-serif" fontSize="30" fontWeight="800" fill="#07090c">
          Hi! 👋
        </text>
      </g>
    </svg>
  );
}
