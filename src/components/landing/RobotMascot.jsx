import React from 'react';

export function RobotMascot({ className = '' }) {
  return (
    <div className={`rp-robot-wrap ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 400 460"
        className="rp-robot-float w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="rbGlow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#A3B18A" stopOpacity="0.38" />
            <stop offset="55%" stopColor="#588157" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#588157" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rbShell" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#F7F1E3" />
            <stop offset="45%" stopColor="#E8DFC9" />
            <stop offset="100%" stopColor="#B9AD92" />
          </linearGradient>
          <linearGradient id="rbShellDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7F9B78" />
            <stop offset="100%" stopColor="#3E6246" />
          </linearGradient>
          <linearGradient id="rbFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F3A2D" />
            <stop offset="100%" stopColor="#0F1F17" />
          </linearGradient>
          <radialGradient id="rbEye" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#F4FFE0" />
            <stop offset="45%" stopColor="#C9E3A8" />
            <stop offset="100%" stopColor="#8DBF7A" />
          </radialGradient>
          <radialGradient id="rbCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4FFE0" />
            <stop offset="60%" stopColor="#A3B18A" />
            <stop offset="100%" stopColor="#588157" stopOpacity="0" />
          </radialGradient>
          <filter id="rbBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="rbSoft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        {/* ambient glow */}
        <ellipse cx="200" cy="230" rx="215" ry="215" fill="url(#rbGlow)" />

        {/* floor shadow */}
        <ellipse className="rp-robot-shadow" cx="200" cy="438" rx="78" ry="10" fill="#050D09" opacity="0.45" filter="url(#rbBlur)" />

        <g>
          {/* antenna */}
          <rect x="196" y="52" width="8" height="34" rx="4" fill="url(#rbShellDark)" />
          <circle className="rp-robot-pulse" cx="200" cy="44" r="20" fill="url(#rbCore)" />
          <circle cx="200" cy="44" r="9" fill="url(#rbEye)" />
          <ellipse cx="197" cy="40" rx="3" ry="2" fill="#fff" opacity="0.85" />

          {/* ear pods */}
          <rect x="38" y="160" width="46" height="84" rx="23" fill="url(#rbShellDark)" />
          <rect x="45" y="176" width="14" height="52" rx="7" fill="#E8DFC9" opacity="0.9" />
          <rect x="316" y="160" width="46" height="84" rx="23" fill="url(#rbShellDark)" />
          <rect x="341" y="176" width="14" height="52" rx="7" fill="#E8DFC9" opacity="0.9" />

          {/* body */}
          <path
            d="M118 318 C118 292 150 282 200 282 C250 282 282 292 282 318 L282 372 C282 406 248 424 200 424 C152 424 118 406 118 372 Z"
            fill="url(#rbShell)"
          />
          <path d="M132 330 C140 300 170 294 190 294" stroke="#fff" strokeOpacity="0.75" strokeWidth="6" strokeLinecap="round" fill="none" filter="url(#rbSoft)" />
          {/* chest panel */}
          <rect x="160" y="326" width="80" height="56" rx="20" fill="url(#rbFace)" />
          <circle className="rp-robot-pulse" cx="200" cy="354" r="24" fill="url(#rbCore)" />
          <path d="M191 346 l-9 8 9 8 M209 346 l9 8 -9 8" stroke="#F4FFE0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M122 380 C130 410 170 424 200 424 C240 424 272 410 278 380 C262 404 236 412 200 412 C164 412 138 404 122 380Z" fill="#7F9B78" opacity="0.35" />

          {/* floating hands */}
          <g className="rp-robot-hand-l">
            <ellipse cx="88" cy="352" rx="28" ry="32" fill="url(#rbShellDark)" />
            <ellipse cx="80" cy="340" rx="9" ry="12" fill="#fff" opacity="0.25" />
            <rect x="72" y="360" width="32" height="9" rx="4.5" fill="#E8DFC9" opacity="0.9" />
          </g>
          <g className="rp-robot-hand-r">
            <ellipse cx="312" cy="352" rx="28" ry="32" fill="url(#rbShellDark)" />
            <ellipse cx="304" cy="340" rx="9" ry="12" fill="#fff" opacity="0.25" />
            <rect x="296" y="360" width="32" height="9" rx="4.5" fill="#E8DFC9" opacity="0.9" />
          </g>

          {/* neck ring */}
          <rect x="150" y="266" width="100" height="26" rx="13" fill="url(#rbShellDark)" />

          {/* head */}
          <rect x="62" y="84" width="276" height="196" rx="84" fill="url(#rbShell)" />
          <path d="M92 150 C96 112 130 98 170 96" stroke="#fff" strokeOpacity="0.8" strokeWidth="8" strokeLinecap="round" fill="none" filter="url(#rbSoft)" />
          <rect x="62" y="84" width="276" height="196" rx="84" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M150 90 C180 82 220 82 250 90" stroke="#588157" strokeWidth="6" strokeLinecap="round" fill="none" />

          {/* face plate */}
          <rect x="88" y="124" width="224" height="130" rx="58" fill="url(#rbFace)" />
          <rect x="88" y="124" width="224" height="130" rx="58" fill="none" stroke="#A3B18A" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M112 146 C140 132 190 130 214 134" stroke="#A3B18A" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* eyes */}
          <g className="rp-robot-eyes">
            <ellipse cx="152" cy="186" rx="26" ry="30" fill="#8DBF7A" opacity="0.35" filter="url(#rbBlur)" />
            <ellipse cx="248" cy="186" rx="26" ry="30" fill="#8DBF7A" opacity="0.35" filter="url(#rbBlur)" />
            <ellipse cx="152" cy="186" rx="17" ry="23" fill="url(#rbEye)" />
            <ellipse cx="248" cy="186" rx="17" ry="23" fill="url(#rbEye)" />
            <ellipse cx="147" cy="176" rx="5" ry="7" fill="#fff" opacity="0.95" />
            <ellipse cx="243" cy="176" rx="5" ry="7" fill="#fff" opacity="0.95" />
          </g>

          {/* smile + cheeks */}
          <path d="M180 226 C192 238 208 238 220 226" stroke="#C9E3A8" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="116" cy="222" rx="11" ry="6" fill="#E8DFC9" opacity="0.18" />
          <ellipse cx="284" cy="222" rx="11" ry="6" fill="#E8DFC9" opacity="0.18" />
        </g>
      </svg>
    </div>
  );
}