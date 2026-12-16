import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { INTRO_CONFIG } from "./introConfig";

export type LogoParticlePhase = "blank" | "assemble" | "locked" | "fade";

export type LogoDustHandle = {
  setPhase: (phase: LogoParticlePhase) => void;
  dispose: () => void;
};

export type ParsedLogoSvg = {
  kind: "svg";
  viewBox: string;
  paths: Array<{ d: string; originalFill?: string }>;
};

export type ParsedLogoData = ParsedLogoSvg | { kind: "raster"; src: string };

const PALETTE = [
  INTRO_CONFIG.colors.goldBright,
  INTRO_CONFIG.colors.gold,
  INTRO_CONFIG.colors.goldAntique,
  INTRO_CONFIG.colors.silverLight,
  INTRO_CONFIG.colors.silverDark,
];

let cachedLogoPromise: Promise<ParsedLogoData> | null = null;

/**
 * Fetches /public/logo.svg and breaks SVG geometry into individual path strings.
 * If /logo.svg is replaced with a raster image, falls back to pixel sampling.
 */
export function loadParsedLogo(): Promise<ParsedLogoData> {
  if (cachedLogoPromise) return cachedLogoPromise;
  cachedLogoPromise = (async () => {
    try {
      const res = await fetch(INTRO_CONFIG.logoUrl);
      const ct = res.headers.get("content-type") || "";
      const text = await res.text();
      if (ct.includes("svg") || text.includes("<svg")) {
        const doc = new DOMParser().parseFromString(text, "image/svg+xml");
        const svgEl = doc.querySelector("svg");
        if (svgEl) {
          const viewBox = svgEl.getAttribute("viewBox") || "0 0 420 120";
          const shapeEls = svgEl.querySelectorAll(
            "path, rect, circle, polygon, polyline, ellipse, line",
          );
          const paths: Array<{ d: string; originalFill?: string }> = [];
          shapeEls.forEach((node) => {
            const tag = node.tagName.toLowerCase();
            let d = "";
            if (tag === "path") {
              d = node.getAttribute("d") || "";
            } else if (tag === "rect") {
              const x = Number(node.getAttribute("x") || 0);
              const y = Number(node.getAttribute("y") || 0);
              const w = Number(node.getAttribute("width") || 0);
              const h = Number(node.getAttribute("height") || 0);
              d = `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
            } else if (tag === "polygon" || tag === "polyline") {
              const pts = (node.getAttribute("points") || "").trim().split(/\s+/);
              if (pts.length >= 2) {
                d = `M${pts.join(" L")}${tag === "polygon" ? " Z" : ""}`;
              }
            } else if (tag === "line") {
              const x1 = node.getAttribute("x1") || "0";
              const y1 = node.getAttribute("y1") || "0";
              const x2 = node.getAttribute("x2") || "0";
              const y2 = node.getAttribute("y2") || "0";
              d = `M${x1} ${y1}L${x2} ${y2}`;
            } else if (tag === "circle" || tag === "ellipse") {
              const cx = Number(node.getAttribute("cx") || 0);
              const cy = Number(node.getAttribute("cy") || 0);
              const rx = Number(node.getAttribute("rx") || node.getAttribute("r") || 0);
              const ry = Number(node.getAttribute("ry") || node.getAttribute("r") || 0);
              d = `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
            }
            if (d) {
              paths.push({ d, originalFill: node.getAttribute("fill") || undefined });
            }
          });
          if (paths.length > 0) {
            return { kind: "svg", viewBox, paths };
          }
        }
      }
    } catch {}
    return { kind: "raster", src: INTRO_CONFIG.logoUrl };
  })();
  return cachedLogoPromise;
}

type LogoReconstructProps = {
  isPrimary?: boolean;
  onLogoReady?: () => void;
};

const LogoReconstruct = forwardRef<LogoDustHandle, LogoReconstructProps>(
  function LogoReconstruct({ isPrimary = false, onLogoReady }, ref) {
    const gradId = useId().replace(/:/g, "");
    const [logoData, setLogoData] = useState<ParsedLogoData | null>(null);

    const boxRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const phaseRef = useRef<LogoParticlePhase>("blank");
    const rafRef = useRef<number | null>(null);
    const disposedRef = useRef(false);

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    useImperativeHandle(ref, () => ({
      setPhase(phase: LogoParticlePhase) {
        phaseRef.current = phase;
      },
      dispose() {
        disposedRef.current = true;
        stopLoop();
        const c = canvasRef.current;
        if (c) {
          c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
        }
      },
    }));

    useEffect(() => {
      let cancelled = false;
      loadParsedLogo().then((data) => {
        if (!cancelled) {
          setLogoData(data);
        }
      });
      return () => {
        cancelled = true;
      };
    }, []);

    useEffect(() => {
      if (logoData && onLogoReady) {
        onLogoReady();
      }
    }, [logoData, onLogoReady]);

    // Primary layer runs the single 2D particle canvas sampled from /logo.svg
    useEffect(() => {
      if (!isPrimary || !logoData) return;
      const canvas = canvasRef.current;
      const box = boxRef.current;
      if (!canvas || !box) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      disposedRef.current = false;
      phaseRef.current = "blank";

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let vw = window.innerWidth || 1280;
      let vh = window.innerHeight || 800;

      const resizeCanvas = () => {
        vw = window.innerWidth || 1280;
        vh = window.innerHeight || 800;
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resizeCanvas();

      const maxParticles =
        vw < INTRO_CONFIG.particles.mobileBreakpoint
          ? INTRO_CONFIG.particles.mobileCount
          : INTRO_CONFIG.particles.desktopCount;

      let count = 0;
      const px = new Float32Array(maxParticles);
      const py = new Float32Array(maxParticles);
      const vx = new Float32Array(maxParticles);
      const vy = new Float32Array(maxParticles);
      const tx = new Float32Array(maxParticles);
      const ty = new Float32Array(maxParticles);
      const sz = new Float32Array(maxParticles);
      const seed = new Float32Array(maxParticles);

      const sampleFromLogoImage = () => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (disposedRef.current) return;
          const rect = box.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;

          const off = document.createElement("canvas");
          off.width = vw;
          off.height = vh;
          const octx = off.getContext("2d");
          if (!octx) return;

          octx.drawImage(img, rect.left, rect.top, rect.width, rect.height);
          const pixels = octx.getImageData(0, 0, vw, vh).data;

          const pts: Array<{ x: number; y: number }> = [];
          const stride = vw < INTRO_CONFIG.particles.mobileBreakpoint ? 3 : 2;
          const threshold = INTRO_CONFIG.particles.alphaSampleThreshold;

          for (let y = Math.max(0, Math.floor(rect.top)); y < Math.min(vh, Math.ceil(rect.bottom)); y += stride) {
            const row = y * vw * 4;
            for (let x = Math.max(0, Math.floor(rect.left)); x < Math.min(vw, Math.ceil(rect.right)); x += stride) {
              if (pixels[row + x * 4 + 3] > threshold) {
                pts.push({ x, y });
              }
            }
          }

          if (pts.length === 0) return;

          const step = Math.max(1, pts.length / maxParticles);
          count = Math.min(maxParticles, pts.length);

          for (let i = 0; i < count; i++) {
            const p = pts[Math.min(pts.length - 1, Math.floor(i * step))];
            tx[i] = p.x;
            ty[i] = p.y;

            // Scatter across the sheet from edges/orbit with slight spread
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.max(vw, vh) * (0.35 + Math.random() * 0.45);
            px[i] = vw * 0.5 + Math.cos(angle) * radius;
            py[i] = vh * 0.5 + Math.sin(angle) * radius;

            vx[i] = (Math.random() - 0.5) * 2.2;
            vy[i] = (Math.random() - 0.5) * 2.2;
            sz[i] = 1 + Math.random() * 1.4;
            seed[i] = Math.random() * Math.PI * 2;
          }
        };
        img.src = INTRO_CONFIG.logoUrl;
      };

      sampleFromLogoImage();

      let globalAlpha = 0;
      let time = 0;

      const tick = () => {
        if (disposedRef.current) return;
        if (document.hidden) {
          rafRef.current = null;
          return;
        }

        const phase = phaseRef.current;
        ctx.clearRect(0, 0, vw, vh);

        if (phase === "blank") {
          globalAlpha = Math.max(0, globalAlpha - 0.08);
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        if (phase === "assemble") {
          globalAlpha = Math.min(0.92, globalAlpha + 0.055);
        } else if (phase === "locked") {
          globalAlpha += (0.24 - globalAlpha) * 0.06;
        } else if (phase === "fade") {
          globalAlpha = Math.max(0, globalAlpha - 0.045);
        }

        if (globalAlpha <= 0.005) {
          if (phase === "fade") {
            stopLoop();
            return;
          }
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        time += 0.035;
        const spring = INTRO_CONFIG.particles.convergeSpring;
        const damping = INTRO_CONFIG.particles.damping;
        const turb = phase === "assemble" ? INTRO_CONFIG.particles.turbulence : 0.16;

        for (let cIdx = 0; cIdx < PALETTE.length; cIdx++) {
          ctx.fillStyle = PALETTE[cIdx];
          ctx.globalAlpha = globalAlpha;
          ctx.beginPath();

          for (let i = cIdx; i < count; i += PALETTE.length) {
            const dx = tx[i] - px[i];
            const dy = ty[i] - py[i];
            const swirlX = Math.cos(time + seed[i]) * turb;
            const swirlY = Math.sin(time * 1.15 + seed[i]) * turb;
            vx[i] = (vx[i] + dx * spring + swirlX) * damping;
            vy[i] = (vy[i] + dy * spring + swirlY) * damping;
            px[i] += vx[i];
            py[i] += vy[i];

            const s = sz[i];
            ctx.rect(px[i] - s * 0.5, py[i] - s * 0.5, s, s);
          }

          ctx.fill();
        }

        ctx.globalAlpha = 1;
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);

      const onVisibility = () => {
        if (!document.hidden && !disposedRef.current && rafRef.current === null) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };

      const onResize = () => {
        resizeCanvas();
        sampleFromLogoImage();
      };

      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("resize", onResize);

      return () => {
        disposedRef.current = true;
        stopLoop();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("resize", onResize);
      };
    }, [isPrimary, logoData]);

    return (
      <div className="intro-stage-center">
        {isPrimary && (
          <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[15]"
            aria-hidden="true"
          />
        )}

        <div className="intro-logo-stage">
          <div ref={boxRef} data-intro-logo-tilt className="intro-logo-box">
            <div data-intro-logo-pulse className="intro-logo-pulse" aria-hidden="true" />
            <div data-intro-logo-spotlight className="intro-logo-spotlight" aria-hidden="true" />

            {logoData?.kind === "svg" ? (
              <svg
                className="intro-logo-svg"
                viewBox={logoData.viewBox}
                fill="none"
                role="img"
                aria-label="The Ruins AI logo"
              >
                <defs>
                  <linearGradient id={`metal-${gradId}`} x1="0%" y1="0%" x2="100%" y2="80%">
                    <stop offset="0%" stopColor="var(--intro-gold-bright)" />
                    <stop offset="32%" stopColor="var(--intro-gold)" />
                    <stop offset="52%" stopColor="var(--intro-gold-antique)" />
                    <stop offset="78%" stopColor="var(--intro-silver-light)" />
                    <stop offset="100%" stopColor="var(--intro-silver-dark)" />
                  </linearGradient>
                </defs>
                {logoData.paths.map((p, idx) => (
                  <path
                    key={idx}
                    data-intro-logo-piece={idx}
                    className="intro-logo-piece"
                    d={p.d}
                    fill={`url(#metal-${gradId})`}
                  />
                ))}
              </svg>
            ) : logoData?.kind === "raster" ? (
              <img
                src={logoData.src}
                alt="The Ruins AI logo"
                data-intro-logo-piece={0}
                className="intro-logo-piece w-full h-auto"
              />
            ) : null}

            <div data-intro-logo-shimmer className="intro-logo-shimmer" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  },
);

export default LogoReconstruct;
