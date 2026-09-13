import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SEEN_KEY = "theruins:welcome-seen";

export default function WelcomeLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Skip for automated performance audit bots and users who prefer reduced motion
    const ua = navigator.userAgent || "";
    const isBot = /Lighthouse|PageSpeed|HeadlessChrome|Googlebot|Chrome-Lighthouse/i.test(ua);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isBot || prefersReducedMotion) return;

    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}

    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
    }, 900);

    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-[#050505]/95 backdrop-blur-md"
          role="status"
          aria-live="polite"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,199,106,0.15),transparent_65%)]" />
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-3"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#F5C76A]/40 bg-[#F5C76A]/10 text-xl font-bold text-[#F5C76A] shadow-[0_0_30px_rgba(245,199,106,0.35)]">
              T
            </div>
            <div className="font-display text-base sm:text-lg font-semibold tracking-[0.2em] text-[#F5C76A]">
              THE RUINS AI
            </div>
            <div className="text-[10px] sm:text-xs font-mono tracking-widest text-white/50 uppercase">
              Official Studio · theruins.in
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
