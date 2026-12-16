import { forwardRef } from "react";
import { BrandEmblem } from "../BrandMark";

/**
 * The brand seal that carries the assembled emblem from the centre of the
 * intro stage into the navigation logo slot. A separate dock ring flashes at
 * the slot the moment the seal lands.
 */
const BrandToken = forwardRef<HTMLDivElement>(function BrandToken(_, ref) {
  return (
    <>
      <div ref={ref} data-intro-brand-token className="intro-brand-token" aria-hidden="true">
        <span data-intro-token-ring className="intro-token-ring" />
        <span data-intro-token-halo className="intro-token-halo" />
        <BrandEmblem animated className="intro-token-emblem" />
      </div>
      <span data-intro-dock-ring className="intro-dock-ring" aria-hidden="true" />
    </>
  );
});

export default BrandToken;
