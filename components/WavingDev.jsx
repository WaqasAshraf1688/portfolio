// Original cartoon developer who waves hello. Pure SVG + CSS animation
// (see .wd-* classes in globals.css), so it is crisp and costs no image loads.
export default function WavingDev({ className = "" }) {
  const skin = "#d39a6c";
  const skinShade = "#b97f55";
  const hair = "#231a15";
  const beard = "#1f1713";
  const suit = "#3e5266";
  const suitDark = "#2e3e4f";
  const shirt = "#f4f6f8";
  const tie = "#2ba3d6";
  const tieStripe = "#1b6f99";

  return (
    <svg viewBox="0 0 420 460" className={className} role="img" aria-label="Cartoon of Muhammad Waqas Ashraf waving hello">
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
        {/* body — suit jacket */}
        <path d="M100 470 C100 360 140 318 210 318 C280 318 320 360 320 470 Z" fill={suit} />
        {/* shirt V */}
        <path d="M178 320 L210 410 L242 320 Z" fill={shirt} />
        {/* collar points */}
        <path d="M178 320 L196 352 L210 332 Z" fill="#ffffff" />
        <path d="M242 320 L224 352 L210 332 Z" fill="#ffffff" />
        {/* tie */}
        <g>
          <path d="M202 334 L218 334 L222 346 L210 352 L198 346 Z" fill={tie} />
          <path d="M200 350 L220 350 L230 430 L210 452 L190 430 Z" fill={tie} />
          <g stroke={tieStripe} strokeWidth="4">
            <path d="M193 372 L226 352" />
            <path d="M191 394 L228 372" />
            <path d="M190 416 L229 394" />
            <path d="M196 436 L230 416" />
          </g>
        </g>
        {/* lapels */}
        <path d="M150 336 C166 326 176 322 180 320 L206 420 L178 384 L188 372 Z" fill={suitDark} />
        <path d="M270 336 C254 326 244 322 240 320 L214 420 L242 384 L232 372 Z" fill={suitDark} />

        {/* left arm resting */}
        <path d="M128 372 C112 400 108 430 112 470" stroke={suit} strokeWidth="34" strokeLinecap="round" fill="none" />
      </g>

      {/* neck */}
      <rect x="192" y="270" width="36" height="52" rx="14" fill={skinShade} />

      {/* head */}
      <g className="wd-head">
        <circle cx="146" cy="212" r="14" fill={skinShade} />
        <circle cx="274" cy="212" r="14" fill={skinShade} />
        <ellipse cx="210" cy="206" rx="66" ry="74" fill={skin} />

        {/* hair — voluminous, swept up and back */}
        <path
          d="M142 206 C130 150 150 112 196 100 C236 90 276 108 284 150 C288 172 282 192 276 208 C272 186 266 170 254 160 C240 150 220 146 200 148 C176 150 158 162 150 180 C146 190 144 198 142 206 Z"
          fill={hair}
        />
        {/* volume — tufted top so it reads as hair, swept up and to the right */}
        <path
          d="M152 160 C150 132 160 112 176 104 C174 96 182 90 190 92 C196 82 210 80 218 86 C228 78 244 80 250 90 C262 88 274 96 276 108 C286 116 290 132 286 150 C276 130 258 118 236 114 C212 110 186 116 168 134 C160 142 154 150 152 160 Z"
          fill={hair}
        />
        <path d="M172 132 C184 112 206 102 230 102" stroke="#47362b" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M206 120 C220 110 240 108 258 114" stroke="#47362b" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />

        {/* full beard */}
        <path
          d="M144 214 C142 250 160 284 186 296 C198 302 222 302 234 296 C260 284 278 250 276 214 C270 232 266 246 256 254 C244 244 226 240 210 242 C194 240 176 244 164 254 C154 246 150 232 144 214 Z"
          fill={beard}
        />
        {/* moustache */}
        <path d="M180 246 C190 236 204 236 210 240 C216 236 230 236 240 246 C228 248 220 250 210 248 C200 250 192 248 180 246 Z" fill={beard} />

        {/* eyebrows */}
        <path d="M164 184 Q180 174 198 182" stroke={hair} strokeWidth="7" strokeLinecap="round" fill="none" className="wd-brow" />
        <path d="M222 182 Q240 174 256 184" stroke={hair} strokeWidth="7" strokeLinecap="round" fill="none" className="wd-brow" />

        {/* eyes (blink) */}
        <g className="wd-blink">
          <ellipse cx="182" cy="206" rx="7" ry="7.5" fill="#2a1c14" />
          <ellipse cx="238" cy="206" rx="7" ry="7.5" fill="#2a1c14" />
          <circle cx="184.5" cy="203" r="2" fill="#fff" />
          <circle cx="240.5" cy="203" r="2" fill="#fff" />
        </g>

        {/* nose */}
        <path d="M206 210 C204 222 200 230 202 234 C206 237 214 237 218 234" stroke={skinShade} strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* cheeks */}
        <circle cx="166" cy="228" r="8" fill="#ef8a73" opacity=".2" />
        <circle cx="254" cy="228" r="8" fill="#ef8a73" opacity=".2" />

        {/* smile */}
        <path d="M192 254 Q210 272 228 254 Q210 262 192 254 Z" fill="#7a2e2a" />
        <path d="M197 256 Q210 262 223 256" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".9" />
      </g>

      {/* right arm — waving */}
      <g className="wd-wave">
        <path d="M290 370 C318 340 334 300 338 258" stroke={suit} strokeWidth="34" strokeLinecap="round" fill="none" />
        <path d="M338 262 L340 244" stroke={shirt} strokeWidth="26" strokeLinecap="round" />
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
