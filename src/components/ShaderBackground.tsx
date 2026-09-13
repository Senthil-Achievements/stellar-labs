import { useEffect, useState, useRef, lazy, Suspense } from "react";

const ShaderGradientCanvas = lazy(() =>
  import("@shadergradient/react").then((m) => ({ default: m.ShaderGradientCanvas })),
);
const ShaderGradient = lazy(() =>
  import("@shadergradient/react").then((m) => ({ default: m.ShaderGradient })),
);

export default function ShaderBackground({ className = "" }: { className?: string }) {
  const [loadShader, setLoadShader] = useState(false);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Strictly disable on mobile screens (< 768px) or when reduced motion is preferred
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isMobile || prefersReducedMotion) {
      return;
    }

    // On desktop, defer until main thread is idle (post-hydration)
    let idleId: number | undefined;
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = (window as unknown as { requestIdleCallback: (cb: () => void, opts: { timeout: number }) => number }).requestIdleCallback(
          () => setLoadShader(true),
          { timeout: 3000 },
        );
      } else {
        setLoadShader(true);
      }
    }, 1200);

    return () => {
      clearTimeout(timer);
      if (idleId && "cancelIdleCallback" in window) {
        (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
    };
  }, []);

  // Pause WebGL scene when scrolled off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0, rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden contain-strict ${className}`}
    >
      {/* High-performance CSS ambient golden glow for mobile and initial paint */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(245,199,106,0.14),transparent_65%)]" />

      {loadShader && visible && (
        <Suspense fallback={null}>
          <ShaderGradientCanvas style={{ width: "100%", height: "100%" }} pixelDensity={1} fov={45}>
            <ShaderGradient
              animate="on"
              type="waterPlane"
              color1="#F5C76A"
              color2="#111111"
              color3="#F5C76A"
              brightness={1.2}
              cAzimuthAngle={180}
              cDistance={3.6}
              cPolarAngle={90}
              cameraZoom={1}
              envPreset="city"
              grain="off"
              lightType="3d"
              positionX={-1.4}
              positionY={0}
              positionZ={0}
              reflection={0.1}
              rotationX={0}
              rotationY={10}
              rotationZ={50}
              uAmplitude={5.8}
              uDensity={0.1}
              uFrequency={5.5}
              uSpeed={0.15}
              uStrength={1.3}
              uTime={0}
            />
          </ShaderGradientCanvas>
        </Suspense>
      )}
    </div>
  );
}
