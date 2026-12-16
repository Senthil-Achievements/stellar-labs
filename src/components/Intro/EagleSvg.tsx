import { forwardRef } from "react";

type EagleSvgProps = {
  className?: string;
};

/**
 * Gold eagle silhouette (~210px wide on desktop) with a silver leading-edge
 * highlight, oriented along +X so GSAP MotionPathPlugin autoRotate matches
 * flight direction.
 */
const EagleSvg = forwardRef<HTMLDivElement, EagleSvgProps>(function EagleSvg(
  { className = "" },
  ref,
) {
  return (
    <div
      ref={ref}
      data-intro-eagle
      className={`pointer-events-none fixed left-0 top-0 z-[215] will-change-transform ${className}`}
      style={{ opacity: 0 }}
      aria-hidden="true"
    >
      <svg
        width="76"
        height="56"
        viewBox="0 0 180 130"
        fill="none"
        className="h-[104px] w-[144px] sm:h-[152px] sm:w-[210px]"
      >
        <defs>
          <linearGradient id="eagle-gold-fill" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="var(--intro-gold-bright)" />
            <stop offset="52%" stopColor="var(--intro-gold)" />
            <stop offset="100%" stopColor="var(--intro-gold-antique)" />
          </linearGradient>
          <linearGradient id="eagle-silver-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--intro-silver-dark)" />
            <stop offset="55%" stopColor="var(--intro-silver-light)" />
            <stop offset="100%" stopColor="var(--intro-warm-white)" />
          </linearGradient>
        </defs>

        <path
          d="M42 66L8 51L18 62L6 68L20 72L13 80L45 70Z"
          fill="url(#eagle-gold-fill)"
          stroke="url(#eagle-silver-rim)"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        <path
          d="M84 59C68 35 45 14 18 4C28 17 35 27 38 34C27 27 17 20 8 16C21 30 33 41 44 49C35 45 26 42 17 40C32 51 52 60 72 64Z"
          fill="url(#eagle-gold-fill)"
        />
        <path
          d="M18 4C44 16 66 36 82 58"
          stroke="url(#eagle-silver-rim)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M84 69C73 89 55 108 32 121C41 108 48 98 52 91C42 98 33 104 24 107C38 95 51 84 64 74Z"
          fill="url(#eagle-gold-fill)"
          fillOpacity="0.92"
        />

        <path
          d="M40 65C63 58 98 55 129 58C140 59 149 62 154 65C145 70 129 73 109 73C84 73 59 70 40 65Z"
          fill="url(#eagle-gold-fill)"
          stroke="url(#eagle-silver-rim)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        <path
          d="M132 57C143 52 155 54 164 59C170 62 174 66 176 71C169 68 163 67 156 67C149 67 141 66 132 63Z"
          fill="var(--intro-gold-bright)"
          stroke="url(#eagle-silver-rim)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="151" cy="60" r="1.7" fill="var(--intro-bg-deep)" />

        <path
          d="M88 71L79 81L85 79L88 85L93 78"
          stroke="url(#eagle-silver-rim)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
});

export default EagleSvg;
