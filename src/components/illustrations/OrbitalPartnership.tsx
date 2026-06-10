import { cn } from "@/lib/utils";
import { IllustrationProps } from "./types";

export function OrbitalPartnership({ className, title = "Partnership orbit" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-auto", className)}
      role="img"
      aria-label={title}
    >
      <defs>
        <radialGradient id="op-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#695AF2" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#695AF2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="op-orbit-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#695AF2" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#695AF2" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="op-orbit-b" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A1C1D" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#695AF2" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="170" fill="url(#op-core)" />

      <ellipse
        cx="200"
        cy="200"
        rx="148"
        ry="72"
        stroke="url(#op-orbit-a)"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        transform="rotate(-24 200 200)"
      />
      <ellipse
        cx="200"
        cy="200"
        rx="118"
        ry="58"
        stroke="url(#op-orbit-b)"
        strokeWidth="1.5"
        strokeDasharray="4 8"
        transform="rotate(32 200 200)"
      />

      <circle cx="200" cy="200" r="36" fill="#F9F9FB" stroke="#E2E2E2" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="20" fill="#695AF2" />
      <path
        d="M200 192 L200 208 M192 200 L208 200"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <g transform="rotate(-24 200 200)">
        <circle cx="348" cy="200" r="22" fill="#FFFFFF" stroke="#695AF2" strokeWidth="2" />
        <circle cx="348" cy="200" r="8" fill="#695AF2" />
        <text
          x="348"
          y="238"
          textAnchor="middle"
          fill="#4A4A4E"
          fontSize="11"
          fontFamily="var(--font-inter), system-ui, sans-serif"
          fontWeight="500"
        >
          You
        </text>
      </g>

      <g transform="rotate(32 200 200)">
        <circle cx="82" cy="200" r="22" fill="#FFFFFF" stroke="#1A1C1D" strokeWidth="1.5" />
        <circle cx="82" cy="200" r="8" fill="#1A1C1D" />
        <text
          x="82"
          y="238"
          textAnchor="middle"
          fill="#4A4A4E"
          fontSize="11"
          fontFamily="var(--font-inter), system-ui, sans-serif"
          fontWeight="500"
        >
          SocialSect
        </text>
      </g>

      <path
        d="M 248 148 Q 200 120 152 148"
        stroke="#695AF2"
        strokeWidth="1"
        strokeOpacity="0.25"
        strokeDasharray="3 6"
        fill="none"
      />
      <path
        d="M 152 252 Q 200 280 248 252"
        stroke="#695AF2"
        strokeWidth="1"
        strokeOpacity="0.25"
        strokeDasharray="3 6"
        fill="none"
      />

      <circle cx="200" cy="118" r="3" fill="#695AF2" fillOpacity="0.3" />
      <circle cx="286" cy="286" r="2.5" fill="#695AF2" fillOpacity="0.2" />
    </svg>
  );
}
