import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const ORBS = [
  { x: "16%", y: "28%", size: 7, dur: 11, delay: -1, drift: 18 },
  { x: "70%", y: "16%", size: 4, dur: 9, delay: -4, drift: 14 },
  { x: "86%", y: "64%", size: 8, dur: 13, delay: -6, drift: 22 },
  { x: "40%", y: "78%", size: 5, dur: 10, delay: -2, drift: 16 },
  { x: "58%", y: "10%", size: 3, dur: 8, delay: -5, drift: 12 },
  { x: "9%", y: "66%", size: 4, dur: 12, delay: -7, drift: 20 },
  { x: "30%", y: "14%", size: 3, dur: 14, delay: -3, drift: 15 },
  { x: "78%", y: "40%", size: 5, dur: 15, delay: -8, drift: 17 },
];

/**
 * Stellar ambient layer for the hero: slow orbit rings that drift with the
 * pointer, soft gold/blue light beams and floating dust motes. Every motion is
 * transform / opacity only so it stays on the compositor.
 */
export default function HeroAtmosphere() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const nx = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
        const ny = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
        el.style.setProperty("--hero-px", nx.toFixed(3));
        el.style.setProperty("--hero-py", ny.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="hero-atmosphere pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="hero-beam hero-beam--a" />
      <div className="hero-beam hero-beam--b" />

      {/* Slow astrolabe orbit rings — drift with the cursor */}
      <div className="absolute -right-[18%] top-1/2 hidden h-[820px] w-[820px] -translate-y-1/2 sm:block">
        <div className="hero-orbit-layer absolute inset-0">
          <div className="hero-orbit-spin hero-orbit-spin--a absolute inset-0">
            <svg viewBox="0 0 820 820" className="h-full w-full">
              <circle
                cx="410"
                cy="410"
                r="318"
                fill="none"
                stroke="rgba(245,199,106,0.2)"
                strokeWidth="1"
                strokeDasharray="2 9"
              />
              <circle
                cx="410"
                cy="410"
                r="318"
                fill="none"
                stroke="rgba(243,213,138,0.72)"
                strokeWidth="1.3"
                strokeDasharray="72 1928"
                strokeLinecap="round"
              />
              <circle cx="410" cy="92" r="3" fill="rgba(243,213,138,0.85)" />
              <circle cx="410" cy="164" r="1.6" fill="rgba(243,213,138,0.45)" />
            </svg>
          </div>
          <div className="hero-orbit-spin hero-orbit-spin--b absolute inset-0">
            <svg viewBox="0 0 820 820" className="h-full w-full">
              <circle
                cx="410"
                cy="410"
                r="244"
                fill="none"
                stroke="rgba(201,204,209,0.16)"
                strokeWidth="1"
              />
              <circle
                cx="410"
                cy="410"
                r="244"
                fill="none"
                stroke="rgba(201,204,209,0.42)"
                strokeWidth="1"
                strokeDasharray="4 14"
              />
              <path
                d="M410 166 A244 244 0 0 1 654 410"
                fill="none"
                stroke="rgba(245,199,106,0.48)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="654" cy="410" r="2.4" fill="rgba(243,213,138,0.8)" />
            </svg>
          </div>
          <div className="absolute inset-0">
            <svg viewBox="0 0 820 820" className="h-full w-full">
              <circle
                cx="410"
                cy="410"
                r="176"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
                strokeDasharray="1 10"
              />
              <circle cx="410" cy="410" r="150" fill="none" stroke="rgba(245,199,106,0.07)" strokeWidth="18" />
              <circle cx="410" cy="410" r="4" fill="rgba(245,199,106,0.45)" />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating gold motes */}
      <div className="hero-orb-field absolute inset-0">
        {ORBS.map((o, i) => (
          <span
            key={i}
            className="hero-orb"
            style={
              {
                left: o.x,
                top: o.y,
                width: o.size,
                height: o.size,
                animationDuration: `${o.dur}s`,
                animationDelay: `${o.delay}s`,
                "--orb-drift": `${o.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
