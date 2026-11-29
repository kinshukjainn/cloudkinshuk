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
      className={`group/pen shrink-0 select-none overflow-visible ${className}`}
    >
      <defs>
        {/* Metallic violet and blue barrel */}
        <linearGradient id={`${id}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="18%" stopColor="#a5b4fc" />
          <stop offset="36%" stopColor="#6366f1" />
          <stop offset="58%" stopColor="#4338ca" />
          <stop offset="82%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#17153b" />
        </linearGradient>

        {/* Polished champagne gold */}
        <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="22%" stopColor="#f5d99b" />
          <stop offset="45%" stopColor="#d4a45f" />
          <stop offset="72%" stopColor="#a66e30" />
          <stop offset="100%" stopColor="#69451d" />
        </linearGradient>

        {/* Dark metallic grip */}
        <linearGradient id={`${id}-grip`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#646b80" />
          <stop offset="30%" stopColor="#383b50" />
          <stop offset="65%" stopColor="#232538" />
          <stop offset="100%" stopColor="#10111b" />
        </linearGradient>

        {/* Barrel reflection */}
        <linearGradient id={`${id}-reflection`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="75%" stopColor="#c4b5fd" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Colourful ink stroke */}
        <linearGradient id={`${id}-ink`}>
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.1" />
          <stop offset="40%" stopColor="#818cf8" />
          <stop offset="75%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>

        {/* Soft ambient lighting */}
        <radialGradient id={`${id}-ambient`}>
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>

        {/* Realistic outer depth */}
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
            stdDeviation="7"
            floodColor="#000000"
            floodOpacity="0.75"
          />
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="1.5"
            floodColor="#000000"
            floodOpacity="0.4"
          />
        </filter>

        <filter id={`${id}-floor-blur`}>
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Restrained ambient colour */}
      <ellipse cx="110" cy="100" rx="90" ry="85" fill={`url(#${id}-ambient)`} />

      {/* Ground shadow */}
      <ellipse
        cx="110"
        cy="172"
        rx="62"
        ry="8"
        fill="#000000"
        opacity="0.45"
        filter={`url(#${id}-floor-blur)`}
      />

      {/* Handwritten ink stroke */}
      <path
        d="M24 163 C43 154 49 168 66 160 S86 147 99 153"
        fill="none"
        stroke={`url(#${id}-ink)`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Subtle pen movement, only on hover */}
      <g
        className="motion-safe:transition-transform
        motion-safe:duration-500
        motion-safe:ease-out
        motion-safe:group-hover/pen:-translate-y-1"
      >
        <g transform="rotate(-43 110 100)" filter={`url(#${id}-shadow)`}>
          {/* Main cylindrical barrel */}
          <rect
            x="77"
            y="83"
            width="108"
            height="34"
            rx="17"
            fill={`url(#${id}-body)`}
            stroke="#a5b4fc"
            strokeOpacity="0.35"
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
            strokeOpacity="0.5"
            strokeLinecap="round"
          />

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
            strokeOpacity="0.5"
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
            strokeOpacity="0.2"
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
            opacity="0.18"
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

          {/* Decorative nib engraving */}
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

          {/* Nib collar */}
          <rect
            x="54"
            y="89"
            width="3"
            height="22"
            rx="1.5"
            fill={`url(#${id}-gold)`}
          />

          {/* Raised pocket clip */}
          <path
            d="M171 88 H133 Q128 88 128 94"
            fill="none"
            stroke="#000000"
            strokeOpacity="0.35"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <path
            d="M171 87 H133 Q128 87 128 93"
            fill="none"
            stroke={`url(#${id}-gold)`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Clip highlight */}
          <path
            d="M135 85.5 H169"
            stroke="#fff2bc"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Small decorative reflections */}
      <g strokeLinecap="round">
        <path
          d="M157 39 V51 M151 45 H163"
          stroke="#c4b5fd"
          strokeWidth="1.8"
          opacity="0.7"
        />

        <path
          d="M65 52 V60 M61 56 H69"
          stroke="#e9c68a"
          strokeWidth="1.3"
          opacity="0.6"
        />

        <circle cx="179" cy="78" r="2" fill="#67e8f9" opacity="0.65" />
      </g>
    </svg>
  );
}
