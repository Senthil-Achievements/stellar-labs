/**
 * Ambient golden haze behind the hero.
 *
 * This used to be a WebGL "waterPlane" shader. Compiling it blocks the main
 * thread for ~300ms on the first rendered frame, which landed a few seconds
 * after the intro and froze the freshly revealed page. At the 30% opacity +
 * radial mask used here the CSS gradients below are visually equivalent, so
 * the WebGL scene (and its continuous render loop) is gone for good.
 *
 * The layers now drift slowly on transform/opacity only, so the aurora stays
 * on the compositor without per-frame paint.
 */
export default function ShaderBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden contain-strict ${className}`}
    >
      <div className="shader-aurora shader-aurora--gold" />
      <div className="shader-aurora shader-aurora--sapphire" />
      <div className="shader-aurora shader-aurora--ember" />
      <div className="shader-aurora shader-aurora--top" />
    </div>
  );
}
