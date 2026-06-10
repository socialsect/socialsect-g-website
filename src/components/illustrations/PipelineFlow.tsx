import { cn } from "@/lib/utils";
import { IllustrationProps } from "./types";

const STAGES = [
  { x: 70, label: "Discovery" },
  { x: 250, label: "Strategy" },
  { x: 430, label: "Execution" },
  { x: 610, label: "Growth" },
];

export function PipelineFlow({
  className,
  title = "Discovery to growth pipeline",
  variant = "light",
}: IllustrationProps) {
  const isDark = variant === "dark";

  return (
    <svg
      viewBox="0 0 720 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-auto", className)}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="pf-flow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#695AF2" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#695AF2" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#503DD8" />
        </linearGradient>
        <marker id="pf-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#695AF2" />
        </marker>
      </defs>

      <rect
        x="16"
        y="24"
        width="688"
        height="132"
        rx="12"
        fill={isDark ? "#1A1C1D" : "#F9F9FB"}
        stroke={isDark ? "rgba(255,255,255,0.12)" : "#E2E2E2"}
      />

      <path
        d="M 150 90 C 190 90, 200 62, 240 62 C 280 62, 290 90, 330 90 C 370 90, 380 62, 420 62 C 460 62, 470 90, 510 90 C 550 90, 560 118, 600 118"
        stroke="url(#pf-flow)"
        strokeWidth="3"
        strokeLinecap="round"
        markerEnd="url(#pf-arrow)"
      />

      {STAGES.map((stage, i) => {
        const isLast = i === STAGES.length - 1;
        return (
          <g key={stage.label}>
            <rect
              x={stage.x - 56}
              y="68"
              width="112"
              height="44"
              rx="8"
              fill={isDark ? "#252729" : "#FFFFFF"}
              stroke={isLast ? "#695AF2" : isDark ? "rgba(255,255,255,0.15)" : "#E2E2E2"}
              strokeWidth={isLast ? 1.5 : 1}
            />
            <text
              x={stage.x}
              y="95"
              textAnchor="middle"
              fill={isDark ? "#FFFFFF" : "#1A1C1D"}
              fontSize="13"
              fontFamily="var(--font-inter), system-ui, sans-serif"
              fontWeight="500"
            >
              {stage.label}
            </text>
            <circle
              cx={stage.x}
              cy="44"
              r="14"
              fill={isLast ? "#695AF2" : isDark ? "#252729" : "#F9F9FB"}
              stroke={isLast ? "#695AF2" : isDark ? "rgba(255,255,255,0.15)" : "#E2E2E2"}
              strokeWidth="1.5"
            />
            <text
              x={stage.x}
              y="48"
              textAnchor="middle"
              fill={isLast ? "#FFFFFF" : "#695AF2"}
              fontSize="10"
              fontFamily="var(--font-inter), system-ui, sans-serif"
              fontWeight="600"
            >
              {`0${i + 1}`}
            </text>
          </g>
        );
      })}

      <circle cx="640" cy="118" r="5" fill="#695AF2" fillOpacity="0.35" />
      <circle cx="656" cy="108" r="3" fill="#695AF2" fillOpacity="0.2" />
    </svg>
  );
}
