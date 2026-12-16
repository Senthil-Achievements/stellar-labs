/**
 * The Ruins AI brand marks — generated from the supplied logo artwork
 * (photo_2026-12-11_00-22-53.jpg / download.png).
 *
 * The PNGs in /public/brand are white-on-transparent alpha masks derived from
 * the attached logo. Rendering them as CSS masks over a metallic gradient keeps
 * the real artwork crisp at every size and lets it sit on the dark UI (and tint
 * for the light theme) without a rectangular background.
 */

const EMBLEM_SRC = "/brand/theruins-emblem.png";
const LOCKUP_SRC = "/brand/theruins-lockup.png";

type BrandMarkProps = {
  className?: string;
  /** Adds the slow metallic sheen sweep. */
  animated?: boolean;
};

/** Emblem-only mark (the winged ruin symbol from the supplied logo). */
export function BrandEmblem({ className = "", animated = false }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`brand-mask brand-mask--emblem${animated ? " brand-mask--animated" : ""} ${className}`}
      style={{
        WebkitMaskImage: `url(${EMBLEM_SRC})`,
        maskImage: `url(${EMBLEM_SRC})`,
      }}
    />
  );
}

/** Full stacked lockup: emblem + THERUINS + AI + tagline. */
export function BrandLockup({
  className = "",
  animated = false,
  label,
}: BrandMarkProps & { label?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`brand-mask brand-mask--lockup${animated ? " brand-mask--animated" : ""} ${className}`}
      style={{
        WebkitMaskImage: `url(${LOCKUP_SRC})`,
        maskImage: `url(${LOCKUP_SRC})`,
      }}
    />
  );
}

export default BrandEmblem;
