import EagleSvg from "./EagleSvg";
import BrandToken from "./BrandToken";
import Logo3DIntro from "./Logo3DIntro";
import TearSheet from "./TearSheet";
import {
  EAGLE_DUST_POINTS,
  INVISIBLE_PATH_D,
  INTRO_CONFIG,
  useIntroTimeline,
} from "./useIntroTimeline";

export default function IntroSheet() {
  const {
    active,
    skip,
    rootRef,
    stageRef,
    upperWrapRef,
    lowerWrapRef,
    upperClipRef,
    lowerClipRef,
    upperCorePolyRef,
    lowerCorePolyRef,
    upperShadowPolyRef,
    lowerShadowPolyRef,
    geometryPathRef,
    eagleRef,
    airWakeRef,
    logo3dRef,
  } = useIntroTimeline();

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className="intro-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        backgroundColor: INTRO_CONFIG.colors.bgDeep,
      }}
      role="region"
      aria-label="The Ruins AI intro sequence"
    >
      {/* Purely invisible path geometry for MotionPathPlugin & torn-edge sampling */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox={`0 0 ${INTRO_CONFIG.path.viewWidth} ${INTRO_CONFIG.path.viewHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={geometryPathRef} d={INVISIBLE_PATH_D} fill="none" stroke="none" />
      </svg>

      {/* 3D perspective stage holding both torn foil paper flaps */}
      <div ref={stageRef} className="intro-paper-stage">
        <TearSheet
          ref={upperWrapRef}
          side="upper"
          clipRef={upperClipRef}
          corePolyRef={upperCorePolyRef}
          shadowPolyRef={upperShadowPolyRef}
        />
        <TearSheet
          ref={lowerWrapRef}
          side="lower"
          clipRef={lowerClipRef}
          corePolyRef={lowerCorePolyRef}
          shadowPolyRef={lowerShadowPolyRef}
        />
      </div>

      {/* 3D emblem assembles on its own dark studio stage, then the eagle cuts through it */}
      <Logo3DIntro ref={logo3dRef} />

      {/* Frozen snapshots of the assembled emblem, clipped along the eagle's seam.
          They split apart at the cut so the logo is visibly severed in two. */}
      <div
        data-intro-cut-pieces
        className="pointer-events-none absolute inset-0 z-[110]"
        aria-hidden="true"
      >
        <div data-intro-cut-piece className="absolute inset-0 will-change-transform">
          <canvas data-intro-cut-canvas className="absolute inset-0 block h-full w-full" />
        </div>
        <div data-intro-cut-piece className="absolute inset-0 will-change-transform">
          <canvas data-intro-cut-canvas className="absolute inset-0 block h-full w-full" />
        </div>
      </div>

      {/* White-hot seam the eagle's flight leaves across the emblem.
          Stacked strokes instead of blur filters: same glow, no per-frame
          full-screen filter rasterisation. */}
      <svg
        className="pointer-events-none absolute inset-0 z-[210] h-full w-full"
        viewBox={`0 0 ${INTRO_CONFIG.path.viewWidth} ${INTRO_CONFIG.path.viewHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="intro-seam-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(150, 195, 245, 0)" />
            <stop offset="24%" stopColor="#cfe6ff" />
            <stop offset="70%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <g data-intro-seam-group style={{ opacity: 0 }}>
          <path
            data-intro-seam
            d={INVISIBLE_PATH_D}
            fill="none"
            stroke="#f2f8ff"
            strokeOpacity="0.2"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            data-intro-seam
            d={INVISIBLE_PATH_D}
            fill="none"
            stroke="#e8f4ff"
            strokeOpacity="0.5"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            data-intro-seam
            d={INVISIBLE_PATH_D}
            fill="none"
            stroke="url(#intro-seam-gradient)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Faint air distortion & tiny gold dust specks off the eagle's wings */}
      <div ref={airWakeRef} className="intro-air-wake" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 z-[212]" aria-hidden="true">
        {EAGLE_DUST_POINTS.map((_, idx) => (
          <span key={idx} data-intro-dust className="intro-dust" />
        ))}
      </div>

      {/* Small sleek gold eagle with silver leading-edge highlight */}
      <EagleSvg ref={eagleRef} />

      {/* Brand seal that carries the emblem into the navbar logo slot */}
      <BrandToken />

      {/* Bottom-right Skip intro button */}
      <button
        type="button"
        data-intro-skip
        onClick={skip}
        className="intro-skip-btn"
      >
        Skip intro
      </button>
    </div>
  );
}
