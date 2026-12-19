"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; hot: boolean; tw: number };
type Shot = { x: number; y: number; life: number };

const STAR_COUNT_DESKTOP = 340;
const STAR_COUNT_MOBILE = 180;

/**
 * "Yulduzlar orasida uchish" foni: canvas'dagi 3D yulduzlar maydoni.
 * Sahifa aylantirilganda tezlikka qarab yulduzlar "warp" chiziqlariga
 * cho'ziladi, vaqti-vaqti bilan uchar yulduz o'tadi.
 * `prefers-reduced-motion` yoqilgan bo'lsa — faqat statik yulduzlar.
 * Tab yashirin bo'lganda animatsiya to'xtaydi (batareya va CPU tejash).
 */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = motionQuery.matches;

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const count =
      window.innerWidth < 640 ? STAR_COUNT_MOBILE : STAR_COUNT_DESKTOP;
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: rnd() - 0.5,
      y: rnd() - 0.5,
      z: rnd(),
      hot: rnd() < 0.12,
      tw: rnd() * Math.PI * 2,
    }));
    const shots: Shot[] = [];

    let w = 0;
    let h = 0;
    let scroll = window.scrollY;
    let last = scroll;
    let vel = 0;
    let t0 = 0;
    let nextShot = 1800;
    let raf = 0;

    const isLight = () => !document.documentElement.classList.contains("dark");

    const draw = (t: number, dt: number) => {
      const light = isLight();
      const ink = light ? "20,58,92" : "214,232,246";
      const hot = light ? "10,106,150" : "79,195,247";

      vel += (scroll - last - vel) * 0.12;
      last = scroll;
      const warp = still ? 0 : Math.min(1, Math.abs(vel) / 36);
      const dir = vel < 0 ? -1 : 1;
      const fly = still ? 0 : dt * (0.00004 + warp * 0.0011) * dir;

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h * 0.42;
      const f = Math.max(w, h) * 0.55;

      for (const s of stars) {
        s.z -= fly + (still ? 0 : dt * 0.000012);
        if (s.z <= 0.02) {
          s.z += 1;
          s.x = rnd() - 0.5;
          s.y = rnd() - 0.5;
        }
        if (s.z > 1) s.z -= 1;

        const k = f / (s.z * 1.6 + 0.2);
        const x = cx + s.x * k * 1.6;
        const y = cy + s.y * k - scroll * 0.04 * (1 - s.z);
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20) continue;

        const near = 1 - s.z;
        const r = 0.4 + near * 1.9;
        const a =
          (light ? 0.35 : 0.9) *
          (0.25 + near * 0.75) *
          (still ? 1 : 0.75 + 0.25 * Math.sin(t / 700 + s.tw));
        const col = s.hot ? hot : ink;

        if (warp > 0.05) {
          const len = warp * near * 34;
          const dx = x - cx;
          const dy = y - cy;
          const m = Math.hypot(dx, dy) || 1;
          ctx.strokeStyle = `rgba(${col},${a * 0.7})`;
          ctx.lineWidth = r;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - (dx / m) * len * dir, y - (dy / m) * len * dir);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${col},${a})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (still) return;

      nextShot -= dt * (1 + warp * 3);
      if (nextShot <= 0) {
        shots.push({ x: rnd() * w * 0.7, y: rnd() * h * 0.4, life: 0 });
        nextShot = 2600 + rnd() * 4200;
      }
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i];
        s.life += dt;
        const p = s.life / 1100;
        if (p >= 1) {
          shots.splice(i, 1);
          continue;
        }
        const hx = s.x + p * 520;
        const hy = s.y + p * 230;
        const fade = Math.sin(p * Math.PI);
        const g = ctx.createLinearGradient(hx - 170, hy - 75, hx, hy);
        g.addColorStop(0, `rgba(${hot},0)`);
        g.addColorStop(1, `rgba(${hot},${(light ? 0.5 : 0.95) * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hx - 170, hy - 75);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }
    };

    const frame = (t: number) => {
      const dt = Math.min(48, t0 ? t - t0 : 16);
      t0 = t;
      draw(t, dt);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      t0 = 0;
      if (still) draw(0, 0);
      else raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0, 0);
    };

    const onScroll = () => {
      scroll = window.scrollY;
      if (still) draw(0, 0);
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    const onMotionChange = () => {
      still = motionQuery.matches;
      start();
    };

    // Kun/tun almashganda statik rejimda ham ranglarni yangilash
    const themeObserver = new MutationObserver(() => {
      if (still) draw(0, 0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-full"
    />
  );
}
