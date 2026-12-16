import * as React from "react";
import { useEffect, useRef } from "react";
import { isIntroPlaying } from "./Intro/introState";

type Props = {
  className?: string;
  particles?: number;
  color?: string;
  riseSpeed?: number;
  opacity?: number;
  scale?: number;
  showHorizon?: boolean;
  horizonColor?: string;
  horizonOpacity?: number;
  style?: React.CSSProperties;
};

const COMPONENT_DEFAULTS: Required<Omit<Props, "className" | "style">> = {
  particles: 338,
  color: "#5E4017",
  riseSpeed: 10,
  opacity: 100,
  scale: 8,
  showHorizon: true,
  horizonColor: "#C918F8",
  horizonOpacity: 85,
};

export default function RisingLines(userProps: Props) {
  const props = { ...COMPONENT_DEFAULTS, ...userProps };
  const {
    className,
    particles,
    color,
    showHorizon,
    horizonColor,
    riseSpeed: riseSpeedRaw,
    opacity: opacityRaw,
    horizonOpacity: horizonOpacityRaw,
    scale: scaleRaw,
    style,
  } = props;

  const riseSpeed = riseSpeedRaw / 100;
  const opacity = opacityRaw / 100;
  const horizonOpacity = horizonOpacityRaw / 100;
  const scale = scaleRaw / 2;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  const parseColor = (input: string): [number, number, number] => {
    if (!input) return [255, 255, 255];
    const s = input.trim();
    if (s.startsWith("#")) {
      let hex = s.slice(1);
      if (hex.length === 3)
        hex = hex
          .split("")
          .map((c) => c + c)
          .join("");
      const num = parseInt(hex, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }
    const m = s.match(/rgba?\(([^)]+)\)/i);
    if (m) {
      const parts = m[1].split(",").map((p) => parseFloat(p.trim()));
      return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
    }
    return [255, 255, 255];
  };

  const themeRef = useRef<"light" | "dark">("dark");

  useEffect(() => {
    const update = () => {
      themeRef.current = document.documentElement.classList.contains("light") ? "light" : "dark";
    };
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cParticleDark = parseColor(color);
    // In light mode, use a darker warm gold so gold particles register on ivory.
    const cParticleLight: [number, number, number] = [110, 74, 20];
    const cHorizon = parseColor(horizonColor);
    const defaultScale = 3.5;
    const worldScale = Math.max(0.1, scale) / defaultScale;

    const makeRng = (seed: number) => {
      let s = seed >>> 0;
      return () => {
        s = (s + 0x6d2b79f5) >>> 0;
        let t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };
    const rng = makeRng(0xc0ffee);

    let particleCount = 0;
    let pX = new Float32Array(0);
    let pY = new Float32Array(0);
    let pVY = new Float32Array(0);
    let pHeight = new Float32Array(0);

    let blobCount = 0;
    let bX = new Float32Array(0);
    let bY = new Float32Array(0);
    let bVY = new Float32Array(0);
    let bR = new Float32Array(0);

    const sampleCenterX = (w: number) => {
      const r = (rng() + rng() + rng()) / 3;
      return r * w;
    };

    const sampleSparkHeight = () => {
      let tall: number;
      if (rng() < 0.12) tall = 70 + rng() * 30;
      else tall = 20 + Math.pow(rng(), 0.7) * 35;
      return Math.max(1, Math.floor(tall * worldScale));
    };

    const getHorizonY = (h: number) => h - 1;

    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Pre-render blob glow sprite to eliminate ctx.createRadialGradient allocations inside loop
    const blobSprite = document.createElement("canvas");
    blobSprite.width = 64;
    blobSprite.height = 64;
    const bCtx = blobSprite.getContext("2d");
    const updateBlobSprite = (cp: [number, number, number]) => {
      if (!bCtx) return;
      bCtx.clearRect(0, 0, 64, 64);
      const g = bCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, `rgba(${cp[0]},${cp[1]},${cp[2]},1)`);
      g.addColorStop(0.4, `rgba(${cp[0]},${cp[1]},${cp[2]},0.45)`);
      g.addColorStop(1, `rgba(${cp[0]},${cp[1]},${cp[2]},0)`);
      bCtx.fillStyle = g;
      bCtx.fillRect(0, 0, 64, 64);
    };
    updateBlobSprite(cParticleDark);

    const initParticles = () => {
      const { w, h } = sizeRef.current;
      const area = w * h;
      const refArea = 800 * 400;
      const target = Math.max(0, Math.floor((particles * area) / refArea));
      particleCount = isMobile ? Math.min(target, 45) : Math.min(target, 4000);
      pX = new Float32Array(particleCount);
      pY = new Float32Array(particleCount);
      pVY = new Float32Array(particleCount);
      pHeight = new Float32Array(particleCount);

      const horizonY = getHorizonY(h);
      for (let i = 0; i < particleCount; i++) {
        pX[i] = sampleCenterX(w);
        pY[i] = horizonY - rng() * horizonY * 0.95;
        pVY[i] = 10 + rng() * 40;
        pHeight[i] = sampleSparkHeight();
      }

      const blobTarget = Math.max(0, Math.floor(target * 0.3));
      blobCount = isMobile ? Math.min(blobTarget, 20) : Math.min(blobTarget, 1200);
      bX = new Float32Array(blobCount);
      bY = new Float32Array(blobCount);
      bVY = new Float32Array(blobCount);
      bR = new Float32Array(blobCount);

      for (let i = 0; i < blobCount; i++) {
        bX[i] = sampleCenterX(w);
        bY[i] = horizonY - rng() * horizonY * 0.95;
        bVY[i] = 8 + rng() * 28;
        bR[i] = (1.5 + Math.pow(rng(), 1.8) * 3.5) * worldScale;
      }
    };

    const resize = (entry?: ResizeObserverEntry) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cr = entry?.contentRect;
      const rectW = cr?.width || container.clientWidth || container.getBoundingClientRect().width;
      const rectH =
        cr?.height || container.clientHeight || container.getBoundingClientRect().height;
      const w = Math.max(1, Math.floor(rectW) || 800);
      const h = Math.max(1, Math.floor(rectH) || 400);
      sizeRef.current = { w, h, dpr };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    const ro = new ResizeObserver((entries) => resize(entries[0]));
    ro.observe(container);

    let lastTheme = themeRef.current;

    const drawFrame = (deltaSec: number) => {
      const { w, h } = sizeRef.current;
      const dt = Math.max(0.001, Math.min(0.05, deltaSec));
      const horizonY = getHorizonY(h);
      const isLight = themeRef.current === "light";
      const cParticle = isLight ? cParticleLight : cParticleDark;

      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        updateBlobSprite(cParticle);
      }

      ctx.globalCompositeOperation = "source-over";
      if (isLight) {
        ctx.clearRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "rgb(0,0,0)";
        ctx.fillRect(0, 0, w, h);
      }

      ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";

      const horizonAlpha = Math.max(0, Math.min(1, horizonOpacity));
      if (showHorizon && horizonAlpha > 0.001) {
        const rx = w * 0.5;
        const ry = 40 * worldScale;
        ctx.save();
        ctx.translate(w / 2, horizonY);
        ctx.scale(rx / ry, 1);
        const hGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, ry);
        hGrad.addColorStop(0, `rgba(${cHorizon[0]},${cHorizon[1]},${cHorizon[2]},${horizonAlpha})`);
        hGrad.addColorStop(
          0.35,
          `rgba(${cHorizon[0]},${cHorizon[1]},${cHorizon[2]},${horizonAlpha * 0.65})`,
        );
        hGrad.addColorStop(
          0.7,
          `rgba(${cHorizon[0]},${cHorizon[1]},${cHorizon[2]},${horizonAlpha * 0.2})`,
        );
        hGrad.addColorStop(1, `rgba(${cHorizon[0]},${cHorizon[1]},${cHorizon[2]},0)`);
        ctx.fillStyle = hGrad;
        ctx.fillRect(-ry - 2, -ry - 2, (ry + 2) * 2, (ry + 2) * 2);
        ctx.restore();
      }

      const riseSpeedMul = Math.max(0, riseSpeed) * 10;
      const denom = Math.max(1, horizonY);

      for (let i = 0; i < blobCount; i++) {
        const effVy = bVY[i] * (1.0 + riseSpeedMul);
        bY[i] -= effVy * dt;
        if (bY[i] < -bR[i] * 2) {
          bX[i] = sampleCenterX(w);
          bY[i] = horizonY - rng() * 10;
          bVY[i] = 8 + rng() * 28;
          bR[i] = (1.5 + Math.pow(rng(), 1.8) * 3.5) * worldScale;
        }
        const t = Math.max(0, Math.min(1, (horizonY - bY[i]) / denom));
        const fade = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
        const a = fade * opacity;
        if (a < 0.01) continue;
        const cx = bX[i];
        const cy = bY[i];
        const r = bR[i];
        const aClamped = Math.min(1, a);

        ctx.globalAlpha = aClamped;
        ctx.drawImage(blobSprite, cx - r, cy - r, r * 2, r * 2);

        if (r > 2.5) {
          ctx.fillStyle = `rgba(255,255,255,${aClamped})`;
          ctx.fillRect(Math.floor(cx), Math.floor(cy), 1, 1);
        }
      }

      ctx.fillStyle = `rgb(${cParticle[0]},${cParticle[1]},${cParticle[2]})`;
      for (let i = 0; i < particleCount; i++) {
        const effVy = pVY[i] * (1.0 + riseSpeedMul);
        pY[i] -= effVy * dt;
        if (pY[i] < -pHeight[i]) {
          pX[i] = sampleCenterX(w);
          pY[i] = horizonY - rng() * 10;
          pVY[i] = 10 + rng() * 40;
          pHeight[i] = sampleSparkHeight();
        }
        const t = Math.max(0, Math.min(1, (horizonY - pY[i]) / denom));
        const fade = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);
        const a = fade * opacity;
        if (a < 0.01) continue;
        const px = Math.floor(pX[i]);
        const py = Math.floor(pY[i]);
        const lineHeight = pHeight[i];
        const aClamped = Math.min(1, a);

        ctx.globalAlpha = aClamped * 0.85;
        ctx.fillRect(px, py, 1, lineHeight);
      }
      ctx.globalAlpha = 1;
    };

    const TARGET_FPS = isMobile ? 30 : 60;
    const FRAME_MS = 1000 / TARGET_FPS;

    // Pause expensive draw when container is scrolled off-screen or tab hidden
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0 },
    );
    io.observe(container);

    const onVisChange = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisChange);

    let lastT = performance.now();
    const loop = (t: number) => {
      // The intro overlay covers this field; skip the draw entirely so it does
      // not compete with the intro for main-thread and compositor time.
      if (isIntroPlaying()) {
        lastT = t;
        rafRef.current = requestAnimationFrame(loop);
        return;
      }
      const delta = t - lastT;
      if (delta >= FRAME_MS && visible) {
        lastT = t - (delta % FRAME_MS);
        drawFrame(delta / 1000);
      } else if (delta >= FRAME_MS) {
        lastT = t; // Keep timer synced while paused
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [particles, color, showHorizon, horizonColor, riseSpeed, opacity, horizonOpacity, scale]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      style={style}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
