"use client";

import { useEffect, useRef } from "react";

// Neyron tarmoq tugunlari va ular orasidagi bog'lanishlar (qalqon ichida)
const nodes = [
  { x: 300, y: 236 },
  { x: 258, y: 290 },
  { x: 342, y: 290 },
  { x: 300, y: 336 },
] as const;

const links = [
  "M300 236 258 290",
  "M300 236 342 290",
  "M258 290 300 336",
  "M342 290 300 336",
  "M258 290H342",
  "M300 236V336",
] as const;

// Tashqaridan qalqonga kirib keladigan "ma'lumot" chiziqlari
const feeds = [
  "M92 150 208 214",
  "M508 104 392 212",
  "M500 500 372 356",
  "M110 520 232 350",
] as const;

const SHIELD = "M300 170 392 210v74c0 62-40 100-92 120-52-20-92-58-92-120v-74z";

function layer(depth: number) {
  return {
    transform: `translate(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px))`,
  };
}

/**
 * Bosh sahifa illyustratsiyasi: qalqon ichidagi neyron tarmoq va uning
 * atrofida aylanayotgan orbitalar. Harakatlar: orbitalar aylanadi, tugunlar
 * pulslanadi, bog'lanishlar bo'ylab signal yuguradi, qalqonni nur "skanerlaydi",
 * tashqaridan ma'lumot oqib keladi, sichqoncha harakatiga qatlamlar siljiydi.
 * Sof SVG + CSS; `prefers-reduced-motion` yoqilgan bo'lsa hammasi statik.
 */
export function HeroArt({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="hero-art relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] hero:max-w-[560px]"
    >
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
          <radialGradient id="hero-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0.5" />
          </linearGradient>
          <clipPath id="hero-shield-clip">
            <path d={SHIELD} />
          </clipPath>
        </defs>

        {/* Orqa qatlam: halo, tashqi halqa, radar yoyi */}
        <g className="hero-layer" style={layer(-6)}>
          <circle
            className="hero-halo"
            cx="300"
            cy="300"
            r="210"
            fill="url(#hero-halo)"
          />
          <circle cx="300" cy="300" r="270" fill="none" stroke="var(--border)" />
          <circle
            className="hero-radar"
            cx="300"
            cy="300"
            r="270"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="120 1577"
          />
          <circle
            className="hero-ripple"
            cx="300"
            cy="300"
            r="150"
            fill="none"
            stroke="var(--primary)"
          />
          <circle
            className="hero-ripple hero-ripple-late"
            cx="300"
            cy="300"
            r="150"
            fill="none"
            stroke="var(--primary)"
          />
        </g>

        {/* Orbitalar */}
        <g className="hero-layer" style={layer(10)}>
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
        </g>

        {/* Tashqaridan qalqonga oqib keladigan ma'lumot */}
        <g
          className="hero-layer"
          style={layer(14)}
          fill="none"
          strokeLinecap="round"
        >
          {feeds.map((d, index) => (
            <g key={d}>
              <path d={d} stroke="var(--border)" />
              <path
                d={d}
                className="hero-feed"
                stroke="var(--primary)"
                strokeWidth="2"
                pathLength={100}
                strokeDasharray="12 100"
                style={{ animationDelay: `${index * 0.9}s` }}
              />
            </g>
          ))}
        </g>

        {/* Qalqon va neyron tarmoq */}
        <g className="hero-layer" style={layer(20)}>
          <circle cx="300" cy="300" r="150" fill="none" stroke="var(--border)" />
          <path
            className="hero-shield"
            d={SHIELD}
            fill="var(--card)"
            stroke="var(--primary)"
            strokeWidth="2.5"
          />
          <g clipPath="url(#hero-shield-clip)">
            <rect
              className="hero-scan"
              x="200"
              y="110"
              width="200"
              height="60"
              fill="url(#hero-scan)"
            />
          </g>
          <g
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeOpacity="0.55"
          >
            {links.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          >
            {links.map((d, index) => (
              <path
                key={d}
                d={d}
                className="hero-signal"
                pathLength={100}
                strokeDasharray="18 100"
                style={{ animationDelay: `${index * 0.45}s` }}
              />
            ))}
          </g>
          <g fill="url(#hero-core)">
            {nodes.map((node, index) => (
              <circle
                key={`${node.x}-${node.y}`}
                className="hero-node"
                cx={node.x}
                cy={node.y}
                r="11"
                style={{ animationDelay: `${index * 0.5}s` }}
              />
            ))}
          </g>
        </g>

        {/* Yozuvlar */}
        <g
          aria-hidden="true"
          className="hero-layer font-display"
          style={layer(28)}
          fontSize="15"
          fontWeight="600"
          fill="var(--muted-foreground)"
        >
          <text className="hero-float" x="440" y="96">
            ISO/IEC 42001
          </text>
          <text
            className="hero-float"
            x="40"
            y="150"
            style={{ animationDelay: "1.2s" }}
          >
            ISO/IEC 27001
          </text>
          <text
            className="hero-float"
            x="436"
            y="520"
            style={{ animationDelay: "2.4s" }}
          >
            ISO 9001
          </text>
          <text
            className="hero-float"
            x="60"
            y="560"
            style={{ animationDelay: "3.6s" }}
          >
            AI · Cyber
          </text>
        </g>
      </svg>
    </div>
  );
}
