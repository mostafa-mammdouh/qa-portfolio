export function Stack() {
  return (
    <svg aria-hidden="true" viewBox="0 0 500 440" fill="none">
      <defs>
        <linearGradient id="plate" x2=".8" y2="1">
          <stop stopColor="#164761" />
          <stop offset="1" stopColor="#091629" />
        </linearGradient>
        <linearGradient id="glass" x2=".9" y2="1">
          <stop stopColor="#46ffe0" stopOpacity=".45" />
          <stop offset="1" stopColor="#0e4f63" stopOpacity=".9" />
        </linearGradient>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="#5198ae" opacity=".35" />
        </pattern>
        <filter id="shine" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <path
          id="tile"
          d="M96 135 Q82 127 96 119 L236 38 Q250 30 264 38 L404 119 Q418 127 404 135 L264 216 Q250 224 236 216Z"
        />
      </defs>
      <rect x="15" y="10" width="470" height="420" fill="url(#dots)" />
      <g stroke="#357790">
        <path
          d="M10 208L90 254V334L217 407M480 220L410 260V342L316 396M20 130L150 55M480 110L335 26"
          strokeDasharray="4 5"
        />
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx="250"
            cy="280"
            rx={207 + i * 10}
            ry={119 + i * 6}
            opacity={0.55 - 0.12 * i}
          />
        ))}
      </g>
      {[154, 78, 0].map((y) => (
        <g key={y} transform={"translate(0 " + y + ")"}>
          <use href="#tile" y="16" fill="#081827" stroke="#328b99" />
          <path
            d="M89 127v16L236 230Q250 239 264 230L411 143V127"
            fill="#133244"
            stroke="#418c9c"
          />
          <use
            href="#tile"
            y="7"
            stroke="#43ffda"
            strokeWidth="4"
            filter="url(#shine)"
          />
          <use href="#tile" y="7" stroke="#35e2cc" />
          <use
            href="#tile"
            fill={y ? "url(#plate)" : "url(#glass)"}
            stroke={y ? "#4baabe" : "#74ffe6"}
            strokeWidth="2"
          />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={367 + i * 9}
              cy={162 - i * 5}
              r="2"
              fill="#59ffe4"
            />
          ))}
        </g>
      ))}
      <g transform="translate(250 127) scale(1 .59)">
        <circle r="84" stroke="#54ffdc" strokeWidth="5" filter="url(#shine)" />
        <circle r="84" stroke="#79ffe1" strokeWidth="3" />
        <path
          d="M-45 -3L-12 33L52 -38"
          stroke="#94ffe9"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {[
        [61, 106],
        [416, 73],
        [90, 334],
        [410, 342],
        [217, 407],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="9" fill="#26edcd" filter="url(#shine)" />
          <circle cx={x} cy={y} r="4" fill="#77ffdf" />
        </g>
      ))}
    </svg>
  );
}
