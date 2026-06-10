import { cn } from "@/lib/utils";
import { IllustrationProps } from "./types";

const NODES = [
  { cx: 200, cy: 56, label: "Strategy" },
  { cx: 325, cy: 128, label: "Design" },
  { cx: 325, cy: 272, label: "Marketing" },
  { cx: 200, cy: 344, label: "SEO" },
  { cx: 75, cy: 272, label: "Apps" },
  { cx: 75, cy: 128, label: "Web" },
];

export function GrowthConstellation({ className, title = "Integrated growth system" }: IllustrationProps) {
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
        <radialGradient id="gc-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#695AF2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#695AF2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gc-line" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#695AF2" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#695AF2" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="168" fill="url(#gc-glow)" />

      <circle cx="200" cy="200" r="132" stroke="#E2E2E2" strokeWidth="1" strokeDasharray="4 8" />

      {NODES.map((node) => (
        <line
          key={`link-${node.label}`}
          x1="200"
          y1="200"
          x2={node.cx}
          y2={node.cy}
          stroke="url(#gc-line)"
          strokeWidth="1.5"
        />
      ))}

      {NODES.map((node, i) => {
        const next = NODES[(i + 1) % NODES.length];
        return (
          <path
            key={`ring-${node.label}`}
            d={`M ${node.cx} ${node.cy} A 132 132 0 0 1 ${next.cx} ${next.cy}`}
            stroke="#E2E2E2"
            strokeWidth="1"
            fill="none"
          />
        );
      })}

      <circle cx="200" cy="200" r="34" fill="#695AF2" fillOpacity="0.12" />
      <circle cx="200" cy="200" r="22" fill="#695AF2" />
      <circle cx="200" cy="200" r="8" fill="#FFFFFF" fillOpacity="0.9" />

      {NODES.map((node) => (
        <g key={node.label}>
          <circle cx={node.cx} cy={node.cy} r="18" fill="#F9F9FB" stroke="#E2E2E2" strokeWidth="1.5" />
          <circle cx={node.cx} cy={node.cy} r="7" fill="#695AF2" />
        </g>
      ))}

      <circle cx="248" cy="88" r="3" fill="#695AF2" fillOpacity="0.35" />
      <circle cx="118" cy="310" r="2.5" fill="#695AF2" fillOpacity="0.25" />
      <circle cx="330" cy="210" r="2" fill="#1A1C1D" fillOpacity="0.15" />
    </svg>
  );
}
