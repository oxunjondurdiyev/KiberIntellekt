"use client";

import { useEffect, useRef } from "react";

// Qalqon ichidagi neyron tarmoq: markazdagi yadro va uning atrofidagi olti tugun
const CORE = { x: 300, y: 284 };
const RING_RADIUS = 56;
const ring = Array.from({ length: 6 }, (_, index) => {
  const angle = (Math.PI / 3) * index - Math.PI / 2;
  return {
    x: Math.round(CORE.x + RING_RADIUS * Math.cos(angle)),
    y: Math.round(CORE.y + RING_RADIUS * Math.sin(angle)),
  };
});
// Tashqi tugunlarni o'zaro bog'lovchi olti burchak
const hexagon = `M${ring.map((node) => `${node.x} ${node.y}`).join("L")}Z`;

const SHIELD = "M300 170 392 210v74c0 62-40 100-92 120-52-20-92-58-92-120v-74z";

function layer(depth: number) {
  return {
    transform: `translate(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px))`,
  };
}

/**
 * Bosh sahifa illyustratsiyasi: qalqon ichidagi neyron tarmoq va uning
 * atrofida aylanayotgan orbitalar. Harakatlar: orbitalar aylanadi, tugunlar
 * pulslanadi, ulardan yadroga signal oqadi, qalqon chegarasi bo'ylab nur aylanadi,
 * sichqoncha harakatiga qatlamlar siljiydi.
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

        {/* Qalqon va neyron tarmoq */}
        <g className="hero-layer" style={layer(20)}>
          <circle cx="300" cy="300" r="150" fill="none" stroke="var(--border)" />
          <path
            className="hero-shield"
            d={SHIELD}
            fill="var(--card)"
            stroke="var(--primary)"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
          {/* Qalqon chegarasi bo'ylab aylanib yuruvchi nur */}
          <path
            className="hero-trace"
            d={SHIELD}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="16 84"
          />

          {/* Bog'lanishlar: olti burchak va yadroga boruvchi nurlar */}
          <g fill="none" stroke="var(--accent)" strokeWidth="1.5">
            <path d={hexagon} strokeOpacity="0.35" />
            {ring.map((node) => (
              <path
                key={`spoke-${node.x}-${node.y}`}
                d={`M${node.x} ${node.y}L${CORE.x} ${CORE.y}`}
                strokeOpacity="0.4"
              />
            ))}
          </g>
          {/* Tugunlardan yadroga oqayotgan signal */}
          <g
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            {ring.map((node, index) => (
              <path
                key={`signal-${node.x}-${node.y}`}
                d={`M${node.x} ${node.y}L${CORE.x} ${CORE.y}`}
                className="hero-signal"
                pathLength={100}
                strokeDasharray="22 100"
                style={{ animationDelay: `${index * 0.4}s` }}
              />
            ))}
          </g>

          {/* Tashqi tugunlar */}
          {ring.map((node, index) => (
            <circle
              key={`node-${node.x}-${node.y}`}
              className="hero-node"
              cx={node.x}
              cy={node.y}
              r="6"
              fill="var(--primary)"
              style={{ animationDelay: `${index * 0.4}s` }}
            />
          ))}

          {/* Yadro: sun'iy intellekt "miyasi" */}
          <circle
            className="hero-core-halo"
            cx={CORE.x}
            cy={CORE.y}
            r="30"
            fill="url(#hero-halo)"
          />
          <circle
            className="hero-core-ring"
            cx={CORE.x}
            cy={CORE.y}
            r="22"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />
          <circle cx={CORE.x} cy={CORE.y} r="13" fill="url(#hero-core)" />
          <circle cx={CORE.x} cy={CORE.y} r="5" fill="var(--accent)" />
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
