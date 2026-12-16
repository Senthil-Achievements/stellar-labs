/**
 * Single configuration object for all intro timings, colors, particle counts,
 * logo interaction limits, jagged tear noise amplitude, curl physics, and path data.
 */
export const INTRO_CONFIG = {
  logoUrl: "/brand/theruins-lockup.png",
  legacyStorageKeys: [
    "theruins:welcome-seen",
    "theruins:intro-seen",
    "theruins:intro-seen-v2",
    "theruins:intro-seen-v3",
  ],
  colors: {
    bg: "#08090B",
    bgDeep: "#050506",
    gold: "#C8A45D",
    goldBright: "#F3D58A",
    goldAntique: "#8C6A30",
    silverLight: "#C9CCD1",
    silverDark: "#8E9298",
    warmWhite: "#F3F1EA",
    paperCoreLight: "#EFE8D6",
    paperCoreGold: "#8C6A30",
    paperInnerShadow: "rgba(5, 5, 6, 0.72)",
  },
  particles: {
    desktopCount: 2000,
    mobileCount: 800,
    mobileBreakpoint: 768,
    turbulence: 0.45,
    convergeSpring: 0.09,
    damping: 0.84,
    alphaSampleThreshold: 80,
  },
  interaction: {
    tiltMaxDeg: 5,
    tiltDuration: 0.42,
    spotlightDuration: 0.28,
  },
  tear: {
    samples: 112,
    noiseAmplitudePx: 7.5,
    fiberAmplitudePx: 3.2,
    coreWidthPx: 3.2,
    overlapPx: 0.75,
    liveOpenGapPx: 26,
  },
  paperCurl: {
    perspective: 1200,
    upperOrigin: "54% 58%",
    lowerOrigin: "46% 42%",
    upperDelayOffset: 0,
    lowerDelayOffset: 0.14,
    upperRotateZ: -4.2,
    upperRotateX: 17,
    upperTranslateY: -86,
    upperTranslateX: 8,
    lowerRotateZ: 3.8,
    lowerRotateX: -15,
    lowerTranslateY: 88,
    lowerTranslateX: -8,
  },
  timing: {
    // Stage 1: 3D emblem assembles on the dark studio stage (0 - ~2.7s)
    logo3dStart: 0.1,
    logo3dDuration: 2.55,
    logo3dHold: 0.4,
    // Stage 2: The eagle flies over the assembled emblem (3.05 - 4.45s)
    eagleStart: 3.05,
    eagleDuration: 1.4,
    // The eagle's cut lands as it crosses the emblem's core
    logoCutStart: 3.75,
    // Stage 3: The tear tracks the eagle beneath the emblem (3.05 - 4.45s)
    tearStart: 3.05,
    tearRipDuration: 1.4,
    peelStart: 4.02,
    peelDuration: 1.9,
    peelFadeDelay: 0.8,
    peelFadeDuration: 1.1,
    // Stage 4: Intro page reveal (5.25 - ~6.9s)
    heroStart: 5.25,
    heroScaleFrom: 1.02,
    heroDuration: 0.95,
    navDropStart: 5.45,
    navDropDuration: 0.55,
    navDropFrom: 22,
    heroStaggerStart: 5.73,
    heroStaggerEach: 0.09,
    heroItemDuration: 0.62,
    // Stage 5: The brand seal pops in at centre, then flies to the nav logo slot
    brandTokenStart: 5.78,
    brandTokenPop: 0.44,
    brandTokenFlyStart: 6.3,
    brandTokenFlyDuration: 0.62,
    brandDockSettle: 0.52,
    // Foil sweep that greets the eagle cut
    sheetSweepDuration: 0.9,
  },
  path: {
    viewWidth: 1000,
    viewHeight: 625,
    // Original swoosh-shaped curve (low-left -> dip -> sweep up to top-right)
    p0: { x: -0.06, y: 0.72 },
    p1: { x: 0.24, y: 0.96 },
    p2: { x: 0.56, y: 0.44 },
    p3: { x: 1.08, y: 0.08 },
  },
} as const;

const fmt = (n: number, scale: number) => +(n * scale).toFixed(2);
const { p0, p1, p2, p3, viewWidth, viewHeight } = INTRO_CONFIG.path;

export const INVISIBLE_PATH_D = `M ${fmt(p0.x, viewWidth)} ${fmt(p0.y, viewHeight)} C ${fmt(p1.x, viewWidth)} ${fmt(p1.y, viewHeight)}, ${fmt(p2.x, viewWidth)} ${fmt(p2.y, viewHeight)}, ${fmt(p3.x, viewWidth)} ${fmt(p3.y, viewHeight)}`;

export const EAGLE_DUST_POINTS = [0.16, 0.26, 0.36, 0.46, 0.56, 0.66, 0.76, 0.86];
