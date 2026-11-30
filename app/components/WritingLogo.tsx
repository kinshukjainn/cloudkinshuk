import { useId } from "react";

type WritingLogoProps = {
  className?: string;
  label?: string;
};

export default function WritingLogo({
  className = "size-32 sm:size-40 lg:size-44",
  label,
}: WritingLogoProps) {
  const id = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 200"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`shrink-0 select-none overflow-visible ${className}`}
    >
      <style>{`
        /* ── PEN MOVEMENT ───────────────────────── */

        @keyframes writing-logo-pen {
          0% {
            opacity: 0;
            transform: translate(-17px, 12px) scale(0.94);
          }

          14% {
            opacity: 1;
            transform: translate(-17px, 1px) scale(1);
          }

          27% {
            opacity: 1;
            transform: translate(-4px, -3px) scale(1);
          }

          42% {
            opacity: 1;
            transform: translate(12px, 0px) scale(1);
          }

          56% {
            opacity: 1;
            transform: translate(7px, -9px) rotate(-3deg);
          }

          72% {
            opacity: 1;
            transform: translate(2px, -5px) rotate(2deg);
          }

          86% {
            opacity: 1;
            transform: translate(0px, -8px) rotate(0deg);
          }

          100% {
            opacity: 0;
            transform: translate(-17px, 12px) scale(0.94);
          }
        }

        /* ── WRITING STROKE ─────────────────────── */

        @keyframes writing-logo-ink {
          0%, 14% {
            stroke-dashoffset: 1;
            opacity: 0;
          }

          18% {
            opacity: 1;
          }

          42%, 84% {
            stroke-dashoffset: 0;
            opacity: 1;
          }

          94% {
            stroke-dashoffset: 0;
            opacity: 0;
          }

          100% {
            stroke-dashoffset: 1;
            opacity: 0;
          }
        }

        /* ── METALLIC REFLECTION ────────────────── */

        @keyframes writing-logo-shine {
          0%, 32% {
            transform: translateX(-100px);
            opacity: 0;
          }

          40% {
            opacity: 0.7;
          }

          62% {
            transform: translateX(150px);
            opacity: 0.85;
          }

          70%, 100% {
            transform: translateX(150px);
            opacity: 0;
          }
        }

        /* ── SPARKLES ───────────────────────────── */

        @keyframes writing-logo-sparkle {
          0%, 15% {
            opacity: 0;
            transform: scale(0.3) rotate(-20deg);
          }

          30% {
            opacity: 0.9;
            transform: scale(1) rotate(0deg);
          }

          45% {
            opacity: 0.25;
            transform: scale(0.65) rotate(15deg);
          }

          65% {
            opacity: 0.85;
            transform: scale(1.1) rotate(25deg);
          }

          85%, 100% {
            opacity: 0;
            transform: scale(0.3) rotate(40deg);
          }
        }

        /* ── AMBIENT LIGHT ──────────────────────── */

        @keyframes writing-logo-ambient {
          0%, 100% {
            opacity: 0.25;
            transform: scale(0.9);
          }

          50% {
            opacity: 0.9;
            transform: scale(1.08);
          }
        }

        /* ── GROUND SHADOW ──────────────────────── */

        @keyframes writing-logo-shadow {
          0%, 100% {
            opacity: 0.15;
            transform: scaleX(0.85);
          }

          42% {
            opacity: 0.55;
            transform: scaleX(1);
          }

          65% {
            opacity: 0.3;
            transform: scaleX(0.9);
          }
        }

        /* ── ANIMATION ASSIGNMENTS ──────────────── */

        .writing-logo-pen {
          transform-box: view-box;
          transform-origin: 110px 100px;
          animation: writing-logo-pen 8s
            cubic-bezier(0.45, 0, 0.55, 1) infinite;
          will-change: transform, opacity;
        }

        .writing-logo-ink {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: writing-logo-ink 8s ease-in-out infinite;
        }

        .writing-logo-shine {
          animation: writing-logo-shine 8s ease-in-out infinite;
        }

        .writing-logo-sparkle {
          transform-box: fill-box;
          transform-origin: center;
          animation: writing-logo-sparkle 8s ease-in-out infinite;
        }

        .writing-logo-sparkle-two {
          animation-delay: -1.5s;
        }

        .writing-logo-sparkle-three {
          animation-delay: -3s;
        }

        .writing-logo-ambient {
          transform-box: fill-box;
          transform-origin: center;
          animation: writing-logo-ambient 8s ease-in-out infinite;
        }

        .writing-logo-shadow {
          transform-box: fill-box;
          transform-origin: center;
          animation: writing-logo-shadow 8s ease-in-out infinite;
        }

        /* ── ACCESSIBILITY ──────────────────────── */

        @media (prefers-reduced-motion: reduce) {
          .writing-logo-pen,
          .writing-logo-ink,
          .writing-logo-shine,
          .writing-logo-sparkle,
          .writing-logo-ambient,
          .writing-logo-shadow {
            animation: none;
          }

          .writing-logo-pen {
            opacity: 1;
            transform: none;
            will-change: auto;
          }

          .writing-logo-ink {
            stroke-dashoffset: 0;
            opacity: 1;
          }

          .writing-logo-shine {
            opacity: 0;
          }

          .writing-logo-sparkle {
            opacity: 0.6;
          }
        }
      `}</style>

      <defs>
        {/* Premium metallic violet barrel */}
        <linearGradient id={`${id}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="12%" stopColor="#a5b4fc" />
          <stop offset="28%" stopColor="#818cf8" />
          <stop offset="46%" stopColor="#6366f1" />
          <stop offset="65%" stopColor="#4338ca" />
          <stop offset="84%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#17152f" />
        </linearGradient>

        {/* Polished champagne gold */}
        <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffbed" />
          <stop offset="16%" stopColor="#fff0bd" />
          <stop offset="34%" stopColor="#edcb85" />
          <stop offset="50%" stopColor="#d4a45f" />
          <stop offset="72%" stopColor="#a66e30" />
          <stop offset="100%" stopColor="#69451d" />
        </linearGradient>

        {/* Dark metallic grip */}
        <linearGradient id={`${id}-grip`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#858b9e" />
          <stop offset="25%" stopColor="#50546b" />
          <stop offset="55%" stopColor="#303246" />
          <stop offset="85%" stopColor="#171824" />
          <stop offset="100%" stopColor="#0c0d14" />
        </linearGradient>

        {/* Static barrel reflection */}
        <linearGradient id={`${id}-reflection`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="75%" stopColor="#c4b5fd" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Moving metallic light */}
        <linearGradient id={`${id}-shine`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Colourful ink */}
        <linearGradient id={`${id}-ink`}>
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="25%" stopColor="#818cf8" />
          <stop offset="65%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>

        {/* Ambient violet lighting */}
        <radialGradient id={`${id}-ambient`}>
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.19" />
          <stop offset="50%" stopColor="#818cf8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>

        {/* Three-dimensional depth */}
        <filter
          id={`${id}-shadow`}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feDropShadow
            dx="0"
            dy="9"
            stdDeviation="6"
            floodColor="#000000"
            floodOpacity="0.7"
          />

          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="1.5"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>

        {/* Soft shadows */}
        <filter id={`${id}-floor-blur`}>
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Restricts the moving reflection to the barrel */}
        <clipPath id={`${id}-barrel-clip`}>
          <rect x="77" y="83" width="108" height="34" rx="17" />
        </clipPath>
      </defs>

      {/* ── AMBIENT LIGHTING ───────────────────── */}

      <ellipse
        cx="110"
        cy="100"
        rx="100"
        ry="90"
        fill={`url(#${id}-ambient)`}
        className="writing-logo-ambient"
      />

      {/* ── ANIMATED GROUND SHADOW ─────────────── */}

      <ellipse
        cx="110"
        cy="174"
        rx="65"
        ry="8"
        fill="#000000"
        filter={`url(#${id}-floor-blur)`}
        className="writing-logo-shadow"
      />

      {/* ── ANIMATED INK STROKE ────────────────── */}

      <path
        d="M25 164
           C30 163 33 159 39 160
           S48 165 55 163"
        pathLength="1"
        fill="none"
        stroke={`url(#${id}-ink)`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="writing-logo-ink"
      />

      {/* ── ANIMATED FOUNTAIN PEN ──────────────── */}

      <g className="writing-logo-pen">
        <g transform="rotate(-43 110 100)" filter={`url(#${id}-shadow)`}>
          {/* Main cylindrical barrel */}
          <rect
            x="77"
            y="83"
            width="108"
            height="34"
            rx="17"
            fill={`url(#${id}-body)`}
            stroke="#c4b5fd"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />

          {/* Upper metallic reflection */}
          <path
            d="M91 88 H164 Q178 88 180 96"
            fill="none"
            stroke={`url(#${id}-reflection)`}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Lower barrel curvature */}
          <path
            d="M92 113 H163 Q174 113 179 106"
            fill="none"
            stroke="#0f102b"
            strokeWidth="2"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />

          {/* Fine secondary highlight */}
          <path
            d="M91 91 H161"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.13"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Moving metallic reflection */}
          <g clipPath={`url(#${id}-barrel-clip)`}>
            <g className="writing-logo-shine">
              <rect
                x="30"
                y="65"
                width="44"
                height="70"
                transform="rotate(25 52 100)"
                fill={`url(#${id}-shine)`}
              />
            </g>
          </g>

          {/* Front gold ring */}
          <rect
            x="78"
            y="82"
            width="8"
            height="36"
            rx="3"
            fill={`url(#${id}-gold)`}
          />

          <path
            d="M80 85 V114"
            stroke="#fff1c5"
            strokeOpacity="0.65"
            strokeWidth="0.8"
          />

          {/* Rear gold ring */}
          <rect
            x="166"
            y="83"
            width="9"
            height="34"
            rx="3"
            fill={`url(#${id}-gold)`}
          />

          <path
            d="M168 86 V114"
            stroke="#fff8db"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />

          {/* Pen grip */}
          <path
            d="M51 89 L78 83 V117 L51 111 Z"
            fill={`url(#${id}-grip)`}
            stroke="#ffffff"
            strokeOpacity="0.1"
          />

          <path
            d="M58 91 L74 87"
            stroke="#ffffff"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Sculpted fountain pen nib */}
          <path
            d="M52 89
               Q38 89 31 94
               L18 100
               L31 106
               Q38 111 52 111
               L60 100 Z"
            fill={`url(#${id}-gold)`}
            stroke="#f2d397"
            strokeWidth="0.7"
          />

          {/* Nib bevel */}
          <path
            d="M18 100 L34 105 Q43 109 52 111 L60 100Z"
            fill="#70451d"
            opacity="0.25"
          />

          {/* Nib upper reflection */}
          <path
            d="M20 100 L33 95 Q42 91 49 92"
            fill="none"
            stroke="#fff9df"
            strokeOpacity="0.7"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Nib slit */}
          <path
            d="M18 100 H44"
            stroke="#694722"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Breather hole */}
          <circle
            cx="44"
            cy="100"
            r="3.1"
            fill="#29211c"
            stroke="#e4bc7d"
            strokeWidth="0.7"
          />

          {/* Decorative engraving */}
          <path
            d="M29 96 Q40 90 48 94"
            fill="none"
            stroke="#fff2c4"
            strokeOpacity="0.9"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          <path
            d="M34 104 Q42 109 49 105"
            fill="none"
            stroke="#805524"
            strokeWidth="0.8"
            strokeLinecap="round"
          />

          {/* Gold nib collar */}
          <rect
            x="54"
            y="89"
            width="3"
            height="22"
            rx="1.5"
            fill={`url(#${id}-gold)`}
          />

          {/* Raised pocket clip shadow */}
          <path
            d="M171 88 H133 Q128 88 128 94"
            fill="none"
            stroke="#000000"
            strokeOpacity="0.45"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Gold pocket clip */}
          <path
            d="M171 87 H133 Q128 87 128 93"
            fill="none"
            stroke={`url(#${id}-gold)`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Pocket clip reflection */}
          <path
            d="M135 85.5 H169"
            stroke="#fff2bc"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* ── ANIMATED DECORATIVE SPARKLES ───────── */}

      <g className="writing-logo-sparkle">
        <path
          d="M158 34
             Q158 44 168 44
             Q158 44 158 54
             Q158 44 148 44
             Q158 44 158 34Z"
          fill="#c4b5fd"
        />
      </g>

      <g className="writing-logo-sparkle writing-logo-sparkle-two">
        <path
          d="M65 49
             Q65 56 72 56
             Q65 56 65 63
             Q65 56 58 56
             Q65 56 65 49Z"
          fill="#f5d99b"
        />
      </g>

      <g className="writing-logo-sparkle writing-logo-sparkle-three">
        <path
          d="M182 77
             Q182 82 187 82
             Q182 82 182 87
             Q182 82 177 82
             Q182 82 182 77Z"
          fill="#67e8f9"
        />
      </g>

      <circle
        cx="45"
        cy="112"
        r="1.8"
        fill="#a5b4fc"
        className="writing-logo-sparkle writing-logo-sparkle-two"
      />

      <circle
        cx="151"
        cy="139"
        r="1.5"
        fill="#f5d99b"
        className="writing-logo-sparkle writing-logo-sparkle-three"
      />
    </svg>
  );
}
