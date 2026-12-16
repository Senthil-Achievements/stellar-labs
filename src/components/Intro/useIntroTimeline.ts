import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { EAGLE_DUST_POINTS, INVISIBLE_PATH_D, INTRO_CONFIG } from "./introConfig";
import { setIntroPlaying } from "./introState";
import type { Logo3DHandle } from "./Logo3DIntro";
import { buildTornCurvePoints, updateTearVisuals, type TornPoint } from "./TearSheet";

gsap.registerPlugin(MotionPathPlugin);

export { EAGLE_DUST_POINTS, INVISIBLE_PATH_D, INTRO_CONFIG } from "./introConfig";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Module-level flag: resets on every real page load/reload (F5, Ctrl+R),
// persists only across client-side route transitions inside the app.
let hasPlayedThisDocumentLoad = false;

// Intro profiling entries are useful while tuning the sequence but allocate
// every frame during the tear, so they never ship to production.
const PROFILE_INTRO = import.meta.env.DEV;

function purgeLegacyStorageKeys() {
  for (const key of INTRO_CONFIG.legacyStorageKeys) {
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* storage unavailable */
    }
    try {
      localStorage.removeItem(key);
    } catch {
      /* storage unavailable */
    }
  }
}

export function useIntroTimeline() {
  const [active, setActive] = useState(() => !hasPlayedThisDocumentLoad);
  const [runId, setRunId] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const upperWrapRef = useRef<HTMLDivElement>(null);
  const lowerWrapRef = useRef<HTMLDivElement>(null);
  const upperClipRef = useRef<HTMLDivElement>(null);
  const lowerClipRef = useRef<HTMLDivElement>(null);
  const upperCorePolyRef = useRef<SVGPolygonElement>(null);
  const lowerCorePolyRef = useRef<SVGPolygonElement>(null);
  const upperShadowPolyRef = useRef<SVGPolygonElement>(null);
  const lowerShadowPolyRef = useRef<SVGPolygonElement>(null);
  const geometryPathRef = useRef<SVGPathElement>(null);
  const eagleRef = useRef<HTMLDivElement>(null);
  const airWakeRef = useRef<HTMLDivElement>(null);
  const logo3dRef = useRef<Logo3DHandle>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const tearStateRef = useRef({ progress: 0 });
  const tornPtsRef = useRef<TornPoint[]>([]);

  const skip = useCallback(() => {
    hasPlayedThisDocumentLoad = true;
    if (tlRef.current) {
      tlRef.current.progress(1);
    } else {
      setActive(false);
    }
  }, []);

  // Manual replay + bfcache (pageshow.persisted) restart
  useEffect(() => {
    const restart = () => {
      hasPlayedThisDocumentLoad = false;
      setActive(true);
      setRunId((n) => n + 1);
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) restart();
    };
    window.addEventListener("theruins:replay-intro", restart);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("theruins:replay-intro", restart);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;

    purgeLegacyStorageKeys();

    const ua = navigator.userAgent || "";
    const isBot = /Lighthouse|PageSpeed|HeadlessChrome|Googlebot|Chrome-Lighthouse/i.test(ua);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isBot || reducedMotion || hasPlayedThisDocumentLoad) {
      setActive(false);
      return;
    }

    const root = rootRef.current;
    const stage = stageRef.current;
    const upperWrap = upperWrapRef.current;
    const lowerWrap = lowerWrapRef.current;
    const upperClipEl = upperClipRef.current;
    const lowerClipEl = lowerClipRef.current;
    const geomPath = geometryPathRef.current;
    const eagle = eagleRef.current;
    const airWake = airWakeRef.current;
    const logo3dWrap = root?.querySelector<HTMLElement>("[data-intro-3d]") ?? null;

    if (
      !root ||
      !stage ||
      !upperWrap ||
      !lowerWrap ||
      !upperClipEl ||
      !lowerClipEl ||
      !geomPath ||
      !eagle ||
      !logo3dWrap
    ) {
      return;
    }

    tearStateRef.current.progress = 0;

    // Tell the rest of the page to hold its decorative canvas/WebGL loops:
    // they would otherwise animate at full rate behind an opaque overlay.
    setIntroPlaying(true);

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const unlockScroll = () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };

    const syncTearGeometry = () => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      tornPtsRef.current = buildTornCurvePoints(geomPath, vw, vh);
      updateTearVisuals(
        tornPtsRef.current,
        tearStateRef.current.progress,
        vw,
        vh,
        upperClipEl,
        lowerClipEl,
        upperCorePolyRef.current,
        lowerCorePolyRef.current,
        upperShadowPolyRef.current,
        lowerShadowPolyRef.current,
      );
    };
    syncTearGeometry();
    window.addEventListener("resize", syncTearGeometry);

    // Page hydration and the first paint of the portfolio routinely block the
    // main thread for close to a second right after load. Starting the intro
    // inside that stall freezes the assembly mid-flight, which reads as lag.
    // Hold the timeline until the browser actually delivers consecutive
    // smooth frames (or a hard cap passes), then start from frame 0.
    let startRafId: number | null = null;
    const startWhenSmooth = (tl: gsap.core.Timeline) => {
      // Draw the exploded emblem immediately. Hydration may block the timeline
      // for a second or two, and a slowly drifting wireframe reads as loading;
      // a pure black screen reads as broken.
      logo3dRef.current?.start();
      const t0 = performance.now();
      let prev = t0;
      let smooth = 0;
      const tick = (now: number) => {
        const dt = now - prev;
        prev = now;
        // 40ms tolerates 30Hz displays and still rejects the ~1s stalls the
        // page's hydration and first paint cause right after load.
        smooth = dt < 40 ? smooth + 1 : 0;
        if (smooth >= 3 || now - t0 > 2800) {
          startRafId = requestAnimationFrame(() => {
            startRafId = null;
            if (PROFILE_INTRO) performance.mark("intro:start");
            tl.play();
          });
          return;
        }
        startRafId = requestAnimationFrame(tick);
      };
      startRafId = requestAnimationFrame(tick);
    };

    const ctx = gsap.context(() => {
      const foils = root.querySelectorAll<HTMLElement>("[data-intro-foil]");
      const sweeps = root.querySelectorAll<HTMLElement>("[data-intro-sweep]");
      const dustNodes = root.querySelectorAll<HTMLElement>("[data-intro-dust]");
      const seamGroup = root.querySelector<SVGGElement>("[data-intro-seam-group]");
      const seamStrokes = root.querySelectorAll<SVGPathElement>("[data-intro-seam]");
      const cutPiecesWrap = root.querySelector<HTMLElement>("[data-intro-cut-pieces]");
      const cutPieceEls = root.querySelectorAll<HTMLElement>("[data-intro-cut-piece]");
      const cutCanvasEls = root.querySelectorAll<HTMLCanvasElement>("[data-intro-cut-canvas]");
      const upperCutPiece = cutPieceEls[0] ?? null;
      const lowerCutPiece = cutPieceEls[1] ?? null;

      const heroStage = document.querySelector<HTMLElement>("[data-hero-stage]");
      const navEl = document.querySelector<HTMLElement>("[data-intro-nav]");
      const heroItems = document.querySelectorAll<HTMLElement>("[data-hero-stagger]");
      const brandToken = root.querySelector<HTMLElement>("[data-intro-brand-token]");
      const tokenRing = root.querySelector<HTMLElement>("[data-intro-token-ring]");
      const dockRing = root.querySelector<HTMLElement>("[data-intro-dock-ring]");
      const logoSlot = document.querySelector<HTMLElement>("[data-intro-logo-slot]");

      const pathLen = geomPath.getTotalLength();
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;

      // The foil sheet waits fully dressed beneath the 3D stage so the eagle cut
      // can reveal it instantly with zero flash.
      // Keep the page behind painted from the start: the foil halves cover the
      // viewport anyway, and paying the page's first raster during the intro's
      // idle wait avoids a 200ms stall when the tear opens.
      gsap.set(root, { backgroundColor: "transparent", pointerEvents: "auto", visibility: "visible" });
      gsap.set(stage, { perspective: INTRO_CONFIG.paperCurl.perspective });
      gsap.set(foils, { opacity: 1 });
      gsap.set(sweeps, { xPercent: -55, opacity: 0 });
      gsap.set(logo3dWrap, { autoAlpha: 1 });
      gsap.set(cutPiecesWrap, { autoAlpha: 0 });
      if (seamGroup) gsap.set(seamGroup, { opacity: 0 });
      seamStrokes.forEach((stroke) => {
        const len = stroke.getTotalLength();
        gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len });
      });
      if (seamGroup && seamStrokes.length) {
        // The first visible frame of this full-screen glowing stroke used to
        // cost >150ms of raster work right as the eagle appeared. Paint it
        // once at ~1% opacity during the invisible loading beat so the layer
        // texture already exists when the flight starts.
        gsap.set(seamGroup, { opacity: 0.01 });
        seamStrokes.forEach((stroke) => gsap.set(stroke, { strokeDashoffset: 0 }));
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!seamGroup) return;
            gsap.set(seamGroup, { opacity: 0 });
            seamStrokes.forEach((stroke) => {
              gsap.set(stroke, { strokeDashoffset: parseFloat(stroke.style.strokeDasharray) || 0 });
            });
          });
        });
      }
      gsap.set(eagle, { opacity: 0 });
      // The eagle's first opaque frame (a gradient-filled SVG promoted to its
      // own layer) used to cost ~100ms of raster work at the exact moment the
      // flight began. Paint it once at ~1% opacity during the loading beat so
      // its layer texture already exists, then hide it before takeoff.
      gsap.set(eagle, { opacity: 0.01 });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gsap.set(eagle, { opacity: 0 });
        });
      });
      if (airWake) gsap.set(airWake, { opacity: 0 });

      dustNodes.forEach((node, i) => {
        const pt = geomPath.getPointAtLength(pathLen * (EAGLE_DUST_POINTS[i] ?? 0.5));
        const px = (pt.x / INTRO_CONFIG.path.viewWidth) * vw;
        const py = (pt.y / INTRO_CONFIG.path.viewHeight) * vh;
        gsap.set(node, {
          x: px,
          y: py + ((i % 3) - 1) * 7,
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
          scale: 0.7,
        });
      });

      if (heroStage) {
        gsap.set(heroStage, {
          scale: INTRO_CONFIG.timing.heroScaleFrom,
          opacity: 0,
          transformOrigin: "50% 42%",
        });
      }
      if (navEl) gsap.set(navEl, { y: -INTRO_CONFIG.timing.navDropFrom, opacity: 0 });
      if (heroItems.length) gsap.set(heroItems, { y: 18, opacity: 0 });

      // The nav's own logo mark stays dormant until the brand seal lands in it.
      if (logoSlot) {
        gsap.set(logoSlot, {
          autoAlpha: 0,
          scale: 0.35,
          rotate: -24,
          transformOrigin: "50% 50%",
        });
      }
      if (brandToken) {
        gsap.set(brandToken, {
          autoAlpha: 0,
          x: 0,
          y: 0,
          scale: 0.55,
          rotate: -12,
          transformOrigin: "50% 50%",
        });
      }
      if (tokenRing) gsap.set(tokenRing, { autoAlpha: 0 });
      if (dockRing) gsap.set(dockRing, { autoAlpha: 0 });

      const { timing, paperCurl } = INTRO_CONFIG;
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          if (PROFILE_INTRO) performance.mark("intro:end");
          hasPlayedThisDocumentLoad = true;
          logo3dRef.current?.stop();
          unlockScroll();
          setIntroPlaying(false);
          if (heroStage) {
            gsap.set(heroStage, { clearProps: "transform,opacity,transformOrigin" });
          }
          if (navEl) {
            gsap.set(navEl, { clearProps: "transform,opacity" });
          }
          if (heroItems.length) {
            gsap.set(heroItems, { clearProps: "transform,opacity" });
          }
          if (logoSlot) {
            gsap.set(logoSlot, { clearProps: "transform,opacity,visibility,transformOrigin" });
          }
          if (brandToken) {
            gsap.set(brandToken, { clearProps: "transform,opacity,visibility,transformOrigin" });
          }
          if (tokenRing) gsap.set(tokenRing, { clearProps: "transform,opacity,visibility" });
          if (dockRing) gsap.set(dockRing, { clearProps: "transform,opacity,visibility" });
          // The reveal is finished. Hide the whole overlay instead of
          // unmounting it: removing several full-screen layers and a WebGL
          // canvas in the same second the page appears costs the compositor a
          // ~300ms stall. `visibility: hidden` stops all painting and hit
          // testing without that teardown.
          gsap.set(root, { pointerEvents: "none", visibility: "hidden" });
        },
      });
      tlRef.current = tl;
      // Dev-only handle so the perf probe can align frames with timeline time.
      if (import.meta.env.DEV) {
        (window as Window & { __introTl?: gsap.core.Timeline }).__introTl = tl;
      }

      /**
       * Freeze the assembled emblem into two full-screen snapshots, each clipped
       * along the same torn curve the foil uses. Showing these lets the two halves
       * physically recoil apart at the cut without touching the WebGL scene.
       * The capture waits one frame so the renderer has drawn progress = 1.
       */
      const snapshotLogoForCut = () => {
        requestAnimationFrame(async () => {
          if (!cutPiecesWrap || !upperCutPiece || !lowerCutPiece) return;
          const snapStart = performance.now();
          const source = Array.from(logo3dWrap.querySelectorAll("canvas")).find(
            (c) => c.style.display !== "none" && c.offsetWidth > 0 && c.width > 0,
          );
          if (source) {
            // Freeze the settle turntable first, then draw the exact frame that
            // will be on screen at the cut.
            logo3dRef.current?.freezeCamera();
            const tRender = performance.now();
            logo3dRef.current?.renderOnce();
            if (PROFILE_INTRO) performance.measure("intro:snap-render", { start: tRender });

            // Snapshot off the main thread. Drawing a freshly rendered WebGL
            // canvas straight into a 2D canvas forces a synchronous readback
            // that can stall a frame by >100ms; createImageBitmap copies it
            // asynchronously and keeps that stall off the intro's timeline.
            const tBitmap = performance.now();
            const bitmap = await createImageBitmap(source).catch(() => null);
            if (PROFILE_INTRO) performance.measure("intro:snap-bitmap", { start: tBitmap });
            if (!bitmap) return;

            const { width, height } = source;
            if (width && height) {
              // The halves only live for ~0.7s of fast recoil, so half-res
              // snapshots are visually identical and much cheaper to clip
              // and composite at full screen.
              const capW = Math.max(2, Math.round(width * 0.5));
              const capH = Math.max(2, Math.round(height * 0.5));
              const curVw = window.innerWidth || 1280;
              const curVh = window.innerHeight || 800;
              const sx = capW / curVw;
              const sy = capH / curVh;

              // Bake the split into the bitmaps. A DOM clip-path with 112
              // vertices on a full-screen layer forces a full-screen mask
              // raster twice at the cut; a pre-clipped bitmap composites free.
              const tClip = performance.now();
              const pts = tornPtsRef.current;
              const n = pts.length - 1;
              const buildHalfPath = (side: "upper" | "lower") => {
                const path = new Path2D();
                if (side === "upper") {
                  path.moveTo(0, 0);
                  path.lineTo(capW, 0);
                  for (let i = n; i >= 0; i--) path.lineTo(pts[i].x * sx, pts[i].y * sy);
                } else {
                  path.moveTo(0, capH);
                  for (let i = 0; i <= n; i++) path.lineTo(pts[i].x * sx, pts[i].y * sy);
                  path.lineTo(capW, capH);
                }
                path.closePath();
                return path;
              };
              const halfPaths = n > 0 ? [buildHalfPath("upper"), buildHalfPath("lower")] : null;
              if (PROFILE_INTRO) performance.measure("intro:snap-clip", { start: tClip });

              const tSize = performance.now();
              [cutCanvasEls[0], cutCanvasEls[1]].forEach((target) => {
                if (!target) return;
                target.width = capW;
                target.height = capH;
              });
              if (PROFILE_INTRO) performance.measure("intro:snap-size", { start: tSize });
              const tCopy = performance.now();
              [cutCanvasEls[0], cutCanvasEls[1]].forEach((target, i) => {
                if (!target) return;
                const c2d = target.getContext("2d");
                if (!c2d) return;
                c2d.clearRect(0, 0, capW, capH);
                const halfPath = halfPaths?.[i] ?? null;
                if (halfPath) {
                  c2d.save();
                  c2d.clip(halfPath);
                }
                c2d.drawImage(bitmap, 0, 0, capW, capH);
                if (halfPath) c2d.restore();
              });
              if (PROFILE_INTRO) performance.measure("intro:snap-copy", { start: tCopy });
              bitmap.close();

              // Show the pre-painted halves now, while the opaque WebGL canvas
              // still covers them (z-110 under z-120). The compositor gets the
              // full 0.35s hold to upload/composite both textures, so the actual
              // cut swap is only an opacity change on the live scene.
              if (cutPiecesWrap) gsap.set(cutPiecesWrap, { autoAlpha: 1 });
              if (upperCutPiece && lowerCutPiece) {
                gsap.set([upperCutPiece, lowerCutPiece], { autoAlpha: 1, y: 0 });
              }
            }
          }

          if (PROFILE_INTRO) performance.measure("intro:snap-total", { start: snapStart });
        });
      };

      /** Swap the live scene for the pre-painted severed halves. */
      const hideLogoForCut = () => {
        gsap.set(logo3dWrap, { autoAlpha: 0 });
        logo3dRef.current?.stop();
      };

      // ---------------------------------------------------------
      // STAGE 1: THE 3D EMBLEM ASSEMBLES (0 - 2.65s)
      //          37 chiseled parts spin in from depth and lock together.
      // ---------------------------------------------------------
      logo3dRef.current?.reset();
      const assembly = { progress: 0 };
      tl.to(
        assembly,
        {
          progress: 1,
          duration: timing.logo3dDuration,
          ease: "none",
          onUpdate: () => logo3dRef.current?.setProgress(assembly.progress),
        },
        timing.logo3dStart,
      );

      // The skip button is visible from the first painted frame (it is not
      // part of the choreography) so the intro can always be dismissed, even
      // if the main thread is still busy hydrating the page underneath.

      // ---------------------------------------------------------
      // STAGE 2: THE EAGLE CUTS THROUGH THE EMBLEM (3.05 - 4.45s)
      //          It etches a white-hot seam across the assembled logo; when the
      //          flight crosses the emblem's core the logo is severed and the
      //          already-tearing foil sheet takes over underneath.
      // ---------------------------------------------------------
      const CUT_SNAPSHOT_LEAD = 0.35;
      tl.call(
        snapshotLogoForCut,
        undefined,
        Math.max(0, timing.logoCutStart - CUT_SNAPSHOT_LEAD),
      )
        .call(hideLogoForCut, undefined, timing.logoCutStart)
        .to(sweeps, { opacity: 0.85, duration: 0.3, ease: "power1.out" }, timing.logoCutStart)
        .to(
          sweeps,
          {
            xPercent: 55,
            opacity: 0,
            duration: timing.sheetSweepDuration,
            ease: "power1.inOut",
          },
          timing.logoCutStart + 0.18,
        )
        .to(
          eagle,
          {
            motionPath: {
              path: geomPath,
              align: geomPath,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: timing.eagleDuration,
            // Accelerates smoothly through the middle of the swoosh
            ease: "power2.inOut",
          },
          timing.eagleStart,
        )
        .to(eagle, { opacity: 1, duration: 0.14 }, timing.eagleStart)
        .to(eagle, { opacity: 0, duration: 0.16 }, timing.eagleStart + timing.eagleDuration - 0.16);

      // The severed emblem halves recoil off the cut line and dissolve.
      if (upperCutPiece && lowerCutPiece) {
        tl.to(upperCutPiece, { y: -46, duration: 0.7, ease: "power2.out" }, timing.logoCutStart)
          .to(lowerCutPiece, { y: 50, duration: 0.7, ease: "power2.out" }, timing.logoCutStart)
          .to(
            [upperCutPiece, lowerCutPiece],
            { autoAlpha: 0, duration: 0.36, ease: "power1.in" },
            timing.logoCutStart + 0.3,
          );
      }

      if (seamStrokes.length) {
        tl.set(seamGroup, { opacity: 1 }, timing.eagleStart)
          .to(
            seamStrokes,
            {
              strokeDashoffset: 0,
              duration: timing.eagleDuration,
              ease: "power2.inOut",
            },
            timing.eagleStart,
          )
          .to(
            seamGroup,
            { opacity: 0, duration: 0.62, ease: "power1.out" },
            timing.logoCutStart + 0.12,
          );
      }

      if (airWake) {
        tl.to(
          airWake,
          {
            motionPath: {
              path: geomPath,
              align: geomPath,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
              start: 0,
              end: 0.96,
            },
            duration: timing.eagleDuration,
            ease: "power2.inOut",
          },
          timing.eagleStart + 0.04,
        )
          .to(airWake, { opacity: 0.45, duration: 0.22 }, timing.eagleStart + 0.08)
          .to(
            airWake,
            { opacity: 0, duration: 0.26 },
            timing.eagleStart + timing.eagleDuration - 0.24,
          );
      }

      // Tiny gold dust specks fading off the eagle's wings
      dustNodes.forEach((node, i) => {
        const dustAt = timing.eagleStart + timing.eagleDuration * (EAGLE_DUST_POINTS[i] ?? 0.5);
        tl.to(node, { opacity: 0.72, scale: 1.1, duration: 0.1, ease: "power2.out" }, dustAt).to(
          node,
          {
            opacity: 0,
            scale: 0.25,
            x: `-=${8 + (i % 3) * 4}`,
            y: `+=${12 + (i % 2) * 7}`,
            duration: 0.45,
            ease: "power1.out",
          },
          dustAt + 0.1,
        );
      });

      // ---------------------------------------------------------
      // STAGE 3: THE SHEET TEARS (3.05 - 4.45s)
      //          tearProgress follows the eagle, ripping the jagged edge & flaps peel
      // ---------------------------------------------------------
      tl.to(
        tearStateRef.current,
        {
          progress: 1,
          duration: timing.tearRipDuration,
          ease: "power2.inOut",
          onUpdate: () => {
            const curVw = window.innerWidth || 1280;
            const curVh = window.innerHeight || 800;
            const tTear = PROFILE_INTRO ? performance.now() : 0;
            updateTearVisuals(
              tornPtsRef.current,
              tearStateRef.current.progress,
              curVw,
              curVh,
              upperClipEl,
              lowerClipEl,
              upperCorePolyRef.current,
              lowerCorePolyRef.current,
              upperShadowPolyRef.current,
              lowerShadowPolyRef.current,
            );
            if (PROFILE_INTRO) performance.measure("intro:tear", { start: tTear });
          },
        },
        timing.tearStart,
      )
        // The backdrop is already transparent, so the Hero shows beneath the
        // flaps as soon as the tear opens.
        .call(
          () => {
            upperWrap.classList.add("is-peeling");
            lowerWrap.classList.add("is-peeling");
          },
          undefined,
          timing.tearStart + 0.08,
        )
        .set(upperWrap, { transformOrigin: paperCurl.upperOrigin }, timing.peelStart)
        .set(lowerWrap, { transformOrigin: paperCurl.lowerOrigin }, timing.peelStart)
        .to(
          upperWrap,
          {
            xPercent: paperCurl.upperTranslateX,
            yPercent: paperCurl.upperTranslateY,
            rotateZ: paperCurl.upperRotateZ,
            rotateX: paperCurl.upperRotateX,
            duration: timing.peelDuration,
            ease: "power3.inOut",
          },
          timing.peelStart + paperCurl.upperDelayOffset,
        )
        .to(
          lowerWrap,
          {
            xPercent: paperCurl.lowerTranslateX,
            yPercent: paperCurl.lowerTranslateY,
            rotateZ: paperCurl.lowerRotateZ,
            rotateX: paperCurl.lowerRotateX,
            duration: timing.peelDuration,
            ease: "power3.inOut",
          },
          timing.peelStart + paperCurl.lowerDelayOffset,
        )
        .to(
          [upperWrap, lowerWrap],
          {
            opacity: 0,
            duration: timing.peelFadeDuration,
            ease: "power2.inOut",
          },
          timing.peelStart + timing.peelFadeDelay,
        );

      // ---------------------------------------------------------
      // STAGE 4: INTRO PAGE REVEAL (5.25 - ~6.9s)
      // ---------------------------------------------------------
      if (heroStage) {
        tl.to(
          heroStage,
          {
            scale: 1,
            opacity: 1,
            duration: timing.heroDuration,
            ease: "power3.out",
          },
          timing.heroStart,
        );
      }
      if (navEl) {
        tl.to(
          navEl,
          {
            y: 0,
            opacity: 1,
            duration: timing.navDropDuration,
            ease: "power3.out",
          },
          timing.navDropStart,
        );
      }
      if (heroItems.length) {
        tl.to(
          heroItems,
          {
            y: 0,
            opacity: 1,
            duration: timing.heroItemDuration,
            stagger: timing.heroStaggerEach,
            ease: "power3.out",
          },
          timing.heroStaggerStart,
        );
      }

      // ---------------------------------------------------------
      // STAGE 5: BRAND HANDOFF (5.78 - ~7.44s)
      //          The assembled emblem re-forms as a luminous seal at centre
      //          stage, then arcs up and docks into the navigation logo slot,
      //          handing off to the live nav mark with a landing pulse.
      // ---------------------------------------------------------
      if (brandToken) {
        const tokenSize = brandToken.offsetWidth || 96;
        const startLeft = vw / 2 - tokenSize / 2;
        const startTop = vh / 2 - tokenSize / 2;
        const flyStart = timing.brandTokenFlyStart;
        const dockAt = flyStart + timing.brandTokenFlyDuration;

        tl.set(brandToken, { x: startLeft, y: startTop }, 0)
          .to(
            brandToken,
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              duration: timing.brandTokenPop,
              ease: "back.out(1.8)",
            },
            timing.brandTokenStart,
          );

        if (tokenRing) {
          tl.fromTo(
            tokenRing,
            { autoAlpha: 0.85, scale: 0.5 },
            { autoAlpha: 0, scale: 1.75, duration: 0.85, ease: "power2.out" },
            timing.brandTokenStart + 0.04,
          );
        }

        if (logoSlot) {
          // The nav is still offset by navDropFrom when this runs, so add it
          // back to land on the slot's final resting position.
          const slotRect = logoSlot.getBoundingClientRect();
          const targetX = slotRect.left + slotRect.width / 2;
          const targetY = slotRect.top + slotRect.height / 2 + timing.navDropFrom;
          // offsetWidth is the untransformed mark size (the slot is scaled
          // down to 0.35 until it docks). The emblem occupies 70% of the token
          // box; match the nav mark's visual size so the handoff has no jump.
          const slotSize = logoSlot.offsetWidth || 32;
          const targetScale = Math.max(
            0.2,
            (slotSize * 0.86) / (0.7 * Math.max(1, tokenSize)),
          );

          // Swooping arc: lifts slightly right of centre before cutting back
          // to the top-left slot, echoing the eagle's flight curve.
          const ctrlX = (vw / 2 + targetX) / 2 + 56;
          const ctrlY = Math.max(28, (vh / 2 + targetY) / 2 - 122);
          const flightPath = `M ${startLeft} ${startTop} Q ${ctrlX - tokenSize / 2} ${ctrlY - tokenSize / 2} ${targetX - tokenSize / 2} ${targetY - tokenSize / 2}`;

          tl.to(
            brandToken,
            {
              motionPath: { path: flightPath },
              scale: targetScale,
              duration: timing.brandTokenFlyDuration,
              ease: "power3.inOut",
            },
            flyStart,
          )
            .set(brandToken, { autoAlpha: 0 }, dockAt - 0.02)
            .to(
              logoSlot,
              {
                autoAlpha: 1,
                scale: 1,
                rotate: 0,
                duration: timing.brandDockSettle,
                ease: "back.out(2.4)",
              },
              dockAt - 0.04,
            );

          if (dockRing) {
            tl.set(dockRing, { x: targetX, y: targetY, xPercent: -50, yPercent: -50 }, dockAt - 0.08)
              .fromTo(
                dockRing,
                { autoAlpha: 0.9, scale: 0.4 },
                { autoAlpha: 0, scale: 2.8, duration: 0.78, ease: "power2.out" },
                dockAt - 0.03,
              );
          }
        } else {
          // No nav logo slot found — dissolve the seal gracefully after the reveal.
          tl.to(
            brandToken,
            { autoAlpha: 0, scale: 0.72, duration: 0.34, ease: "power2.in" },
            flyStart,
          );
        }
      }

      startWhenSmooth(tl);
    }, root);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (startRafId !== null) cancelAnimationFrame(startRafId);
      logo3dRef.current?.stop();
      setIntroPlaying(false);
      window.removeEventListener("resize", syncTearGeometry);
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
      ctx.revert();
      // The nav logo slot lives outside the overlay root, so make sure it is
      // never left hidden if the intro is unmounted mid-flight.
      const slotAfter = document.querySelector<HTMLElement>("[data-intro-logo-slot]");
      if (slotAfter) {
        gsap.set(slotAfter, { clearProps: "transform,opacity,visibility,transformOrigin" });
      }
      tlRef.current = null;
    };
  }, [runId, skip]);

  return {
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
  };
}
