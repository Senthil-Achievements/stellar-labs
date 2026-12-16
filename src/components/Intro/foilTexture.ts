type FoilCache = {
  key: string;
  source: HTMLCanvasElement;
};

let cache: FoilCache | null = null;
let noiseTile: HTMLCanvasElement | null = null;

function readVar(name: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

/** Small deterministic grain tile, generated once and repeated. */
function getNoiseTile(): HTMLCanvasElement | null {
  if (noiseTile) return noiseTile;
  if (typeof document === "undefined") return null;
  const size = 128;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const ctx = tile.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(size, size);
  let seed = 0x9e3779b9;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = 96 + ((seed >>> 24) % 64);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  noiseTile = tile;
  return tile;
}

/**
 * Pre-composite the foil's static look (metallic gradients, grain, hairline
 * frame) into one bitmap. The tear/clip animation then masks a single texture
 * instead of re-rasterising several full-screen gradient layers, an
 * `feTurbulence` image with `mix-blend-mode: overlay`, and an SVG border on
 * every frame.
 */
function getFoilSource(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 800;
  // Soft, dark texture behind a fast-moving mask: 1x is visually identical and
  // keeps the two clipped full-screen layers cheap.
  const dpr = 1;
  const w = Math.max(2, Math.round(vw * dpr));
  const h = Math.max(2, Math.round(vh * dpr));
  const key = `${w}x${h}`;
  if (cache && cache.key === key) return cache.source;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(dpr, dpr);

  const bg = readVar("--intro-bg", "#0b0c0f");
  const bgDeep = readVar("--intro-bg-deep", "#08090b");
  const frame = readVar("--intro-frame", "rgba(201, 204, 209, 0.22)");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, vw, vh);

  // 125deg metallic wash, stretched like the old 200% 200% background.
  const wash = ctx.createLinearGradient(-vw * 0.35, -vh * 0.2, vw * 1.65, vh * 1.2);
  wash.addColorStop(0, "rgba(140, 106, 48, 0.08)");
  wash.addColorStop(0.24, "rgba(200, 164, 93, 0.12)");
  wash.addColorStop(0.5, "rgba(8, 9, 11, 0.96)");
  wash.addColorStop(0.76, "rgba(201, 204, 209, 0.09)");
  wash.addColorStop(1, "rgba(142, 146, 152, 0.07)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, vw, vh);

  // Central spotlight, elliptical like the CSS radial-gradient.
  ctx.save();
  ctx.translate(vw * 0.5, vh * 0.48);
  ctx.scale(vw * 0.56, vh * 0.48);
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  glow.addColorStop(0, "rgba(200, 164, 93, 0.14)");
  glow.addColorStop(0.56, "rgba(8, 9, 11, 0.9)");
  glow.addColorStop(1, bgDeep);
  ctx.fillStyle = glow;
  ctx.fillRect(-1e4, -1e4, 2e4, 2e4);
  ctx.restore();

  const tile = getNoiseTile();
  const pattern = tile ? ctx.createPattern(tile, "repeat") : null;
  if (pattern) {
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.042;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, vw, vh);
    ctx.restore();
  }

  const inset = Math.min(24, Math.max(12, vw * 0.025));
  ctx.strokeStyle = frame;
  ctx.lineWidth = 1;
  ctx.strokeRect(inset + 0.5, inset + 0.5, vw - inset * 2 - 1, vh - inset * 2 - 1);

  cache = { key, source: canvas };
  return canvas;
}

/** Copy the shared baked foil into a visible full-screen canvas. */
export function paintFoilCanvas(target: HTMLCanvasElement): void {
  const source = getFoilSource();
  if (!source) return;
  if (target.width !== source.width || target.height !== source.height) {
    target.width = source.width;
    target.height = source.height;
  }
  const ctx = target.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, target.width, target.height);
  ctx.drawImage(source, 0, 0);
}

/** Force the next paint to rebuild at the new viewport size. */
export function invalidateFoilTexture(): void {
  cache = null;
}
