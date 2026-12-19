/**
 * Bosh sahifa illyustratsiyasi: qalqon ichidagi neyron tarmoq va uning
 * atrofida aylanayotgan orbitalar. Sof SVG + CSS, reduced-motion'da statik.
 */
export function HeroArt({ label }: { label: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] hero:max-w-[560px]">
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label={label}
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="hero-core" cx="50%" cy="45%" r="55%">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0.15" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="270" fill="none" stroke="var(--border)" />
        <g className="orbit-spin">
          <circle
            cx="300"
            cy="300"
            r="214"
            fill="none"
            stroke="var(--primary)"
            strokeOpacity="0.45"
            strokeDasharray="2 10"
            strokeWidth="2"
          />
          <circle cx="514" cy="300" r="7" fill="var(--primary)" />
          <circle cx="300" cy="86" r="4" fill="var(--accent)" />
          <circle cx="149" cy="451" r="5" fill="var(--primary)" />
        </g>
        <g className="orbit-spin-reverse">
          <ellipse
            cx="300"
            cy="300"
            rx="250"
            ry="96"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            transform="rotate(-24 300 300)"
          />
          <circle cx="530" cy="200" r="6" fill="var(--accent)" />
          <circle cx="74" cy="398" r="4" fill="var(--primary)" />
        </g>
        <circle cx="300" cy="300" r="150" fill="none" stroke="var(--border)" />
        <path
          d="M300 170 392 210v74c0 62-40 100-92 120-52-20-92-58-92-120v-74z"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="2.5"
        />
        <g
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeOpacity="0.8"
        >
          <path d="M300 236 258 290m42-54 42 54M258 290l42 46 42-46M258 290h84M300 236v100" />
        </g>
        <g fill="url(#hero-core)">
          <circle cx="300" cy="236" r="11" />
          <circle cx="258" cy="290" r="11" />
          <circle cx="342" cy="290" r="11" />
          <circle cx="300" cy="336" r="11" />
        </g>
        <g
          aria-hidden="true"
          className="font-display"
          fontSize="15"
          fontWeight="600"
          fill="var(--muted-foreground)"
        >
          <text x="440" y="96">
            ISO/IEC 42001
          </text>
          <text x="40" y="150">
            ISO/IEC 27001
          </text>
          <text x="436" y="520">
            ISO 9001
          </text>
          <text x="60" y="560">
            AI · Cyber
          </text>
        </g>
      </svg>
    </div>
  );
}
