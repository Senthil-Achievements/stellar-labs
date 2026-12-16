import { forwardRef, useEffect, useId, useRef } from "react";
import { INTRO_CONFIG } from "./introConfig";
import { invalidateFoilTexture, paintFoilCanvas } from "./foilTexture";

export type TornPoint = {
  x: number;
  y: number;
  nx: number;
  ny: number;
  fiberWidth: number;
};

/**
 * Deterministic 1D fractal noise for natural hand-torn jagged foil paper edges.
 */
function fractalTearNoise(u: number): number {
  const macro = Math.sin(u * 23.7 + 0.6) * 0.55 + Math.cos(u * 41.3 + 1.9) * 0.28;
  const micro = Math.sin(u * 97.1 + 2.4) * 0.14 + Math.cos(u * 163.7 + 0.3) * 0.08;
  return macro + micro;
}

/**
 * Samples the invisible curve via path.getPointAtLength and builds a shared jagged
 * hand-torn edge with fractal noise offsets and small paper fibers.
 */
export function buildTornCurvePoints(pathEl: SVGPathElement, vw: number, vh: number): TornPoint[] {
  const { viewWidth, viewHeight } = INTRO_CONFIG.path;
  const { samples, noiseAmplitudePx, fiberAmplitudePx } = INTRO_CONFIG.tear;
  const len = pathEl.getTotalLength();
  const raw: Array<{ x: number; y: number }> = [];

  for (let i = 0; i <= samples; i++) {
    const pt = pathEl.getPointAtLength((i / samples) * len);
    raw.push({
      x: (pt.x / viewWidth) * vw,
      y: (pt.y / viewHeight) * vh,
    });
  }

  const out: TornPoint[] = [];
  for (let i = 0; i <= samples; i++) {
    const prev = raw[Math.max(0, i - 1)];
    const next = raw[Math.min(samples, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const mag = Math.hypot(tx, ty) || 1;
    // Unit normal perpendicular to curve
    const nx = -ty / mag;
    const ny = tx / mag;

    const u = i / samples;
    const edgeTaper = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
    const offset =
      fractalTearNoise(u) * noiseAmplitudePx * (0.35 + 0.65 * edgeTaper) +
      Math.sin(u * 211.3) * fiberAmplitudePx * edgeTaper;

    const fiberWidth =
      INTRO_CONFIG.tear.coreWidthPx * (0.72 + 0.52 * Math.abs(Math.sin(u * 67.4 + 1.1)));

    out.push({
      x: raw[i].x + nx * offset,
      y: raw[i].y + ny * offset,
      nx,
      ny,
      fiberWidth,
    });
  }

  return out;
}

/**
 * Computes progressive clip-path polygons and ragged fibrous paper-core ribbons
 * for both torn halves based on tearProgress (0..1) driven by the eagle's position.
 */
export function updateTearVisuals(
  tornPts: TornPoint[],
  tearProgress: number,
  vw: number,
  vh: number,
  upperClipEl: HTMLElement,
  lowerClipEl: HTMLElement,
  upperCorePoly: SVGPolygonElement | null,
  lowerCorePoly: SVGPolygonElement | null,
  upperShadowPoly: SVGPolygonElement | null,
  lowerShadowPoly: SVGPolygonElement | null,
) {
  const n = tornPts.length - 1;
  if (n <= 0) return;

  const overlap = INTRO_CONFIG.tear.overlapPx;
  const maxGap = INTRO_CONFIG.tear.liveOpenGapPx;

  const upperPts: Array<{ x: number; y: number }> = [];
  const lowerPts: Array<{ x: number; y: number }> = [];

  for (let i = 0; i <= n; i++) {
    const p = tornPts[i];
    const u = i / n;
    if (tearProgress > 0 && u <= tearProgress) {
      // Smooth local separation opening behind the eagle's wings
      // Notice (-nx, -ny) points into the upper half, (+nx, +ny) into the lower half
      const distBehind = Math.min(1, (tearProgress - u) / 0.22);
      const easeGap = distBehind * distBehind * (3 - 2 * distBehind);
      const halfOpen = easeGap * maxGap * 0.5;
      upperPts.push({ x: p.x - p.nx * halfOpen, y: p.y - p.ny * halfOpen });
      lowerPts.push({ x: p.x + p.nx * halfOpen, y: p.y + p.ny * halfOpen });
    } else {
      // Sealed ahead of the eagle with 0.75px overlap so zero seam shows
      upperPts.push({ x: p.x, y: p.y + overlap });
      lowerPts.push({ x: p.x, y: p.y - overlap });
    }
  }

  const upperTrace = [...upperPts]
    .reverse()
    .map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`)
    .join(", ");
  const lowerTrace = lowerPts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(", ");

  upperClipEl.style.clipPath = `polygon(0px 0px, ${vw}px 0px, ${upperTrace})`;
  lowerClipEl.style.clipPath = `polygon(0px ${vh}px, ${lowerTrace}, ${vw}px ${vh}px)`;

  // Update ragged fibrous paper core polygons only behind the eagle (u <= tearProgress)
  if (tearProgress <= 0.005) {
    upperCorePoly?.setAttribute("points", "");
    lowerCorePoly?.setAttribute("points", "");
    upperShadowPoly?.setAttribute("points", "");
    lowerShadowPoly?.setAttribute("points", "");
    return;
  }

  const maxIdx = Math.min(n, Math.floor(tearProgress * n));
  if (maxIdx < 1) return;

  const buildCoreRibbon = (
    pts: Array<{ x: number; y: number }>,
    dir: -1 | 1,
    thicknessScale: number,
  ) => {
    const outer: string[] = [];
    const inner: string[] = [];
    for (let i = 0; i <= maxIdx; i++) {
      const p = pts[i];
      const base = tornPts[i];
      const tipTaper = i > maxIdx - 3 ? Math.max(0.15, (maxIdx - i + 1) / 4) : 1;
      const w = base.fiberWidth * thicknessScale * tipTaper;
      outer.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      inner.push(`${(p.x + base.nx * w * dir).toFixed(1)},${(p.y + base.ny * w * dir).toFixed(1)}`);
    }
    return [...outer, ...inner.reverse()].join(" ");
  };

  // (-nx, -ny) stays strictly inside upperClip; (+nx, +ny) stays strictly inside lowerClip
  if (upperCorePoly) upperCorePoly.setAttribute("points", buildCoreRibbon(upperPts, -1, 1));
  if (upperShadowPoly) upperShadowPoly.setAttribute("points", buildCoreRibbon(upperPts, -1, 2.2));
  if (lowerCorePoly) lowerCorePoly.setAttribute("points", buildCoreRibbon(lowerPts, 1, 1));
  if (lowerShadowPoly) lowerShadowPoly.setAttribute("points", buildCoreRibbon(lowerPts, 1, 2.2));
}

type TearFlapProps = {
  side: "upper" | "lower";
  clipRef: React.RefObject<HTMLDivElement | null>;
  corePolyRef: React.RefObject<SVGPolygonElement | null>;
  shadowPolyRef: React.RefObject<SVGPolygonElement | null>;
};

/**
 * One torn half of the metallic foil sheet with its ragged fibrous paper-core
 * torn edge + inner shadow.
 */
const TearSheet = forwardRef<HTMLDivElement, TearFlapProps>(function TearSheet(
  { side, clipRef, corePolyRef, shadowPolyRef },
  wrapRef,
) {
  const svgId = useId().replace(/:/g, "");
  const foilRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = foilRef.current;
    if (!canvas) return;
    let raf = 0;
    const paint = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => paintFoilCanvas(canvas));
    };
    paint();
    const onResize = () => {
      invalidateFoilTexture();
      paint();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="intro-paper-wrap">
      <div ref={clipRef} className="intro-half">
        {/* Baked metallic foil texture: gradients, grain and hairline frame in
            one bitmap so the tearing clip-path masks a single layer. */}
        <canvas ref={foilRef} data-intro-foil className="intro-foil-canvas" aria-hidden="true" />
        <div data-intro-sweep className="intro-silver-sweep" aria-hidden="true" />

        {/* Fibrous torn paper core + thin inner shadow along the jagged edge */}
        <svg className="pointer-events-none absolute inset-0 z-30 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`core-${svgId}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--intro-paper-core-light)" />
              <stop offset="52%" stopColor="var(--intro-warm-white)" />
              <stop offset="100%" stopColor="var(--intro-paper-core-gold)" />
            </linearGradient>
          </defs>
          <polygon ref={shadowPolyRef} fill="var(--intro-paper-inner-shadow)" />
          <polygon ref={corePolyRef} fill={`url(#core-${svgId})`} />
        </svg>
      </div>
    </div>
  );
});

export default TearSheet;
