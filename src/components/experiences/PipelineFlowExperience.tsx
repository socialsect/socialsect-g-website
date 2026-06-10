"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { IllustrationProps } from "@/components/illustrations/types";

const STAGES = [
  { x: 70, label: "Discovery" },
  { x: 250, label: "Strategy" },
  { x: 430, label: "Execution" },
  { x: 610, label: "Growth" },
];

const FLOW_PATH =
  "M 150 90 C 190 90, 200 62, 240 62 C 280 62, 290 90, 330 90 C 370 90, 380 62, 420 62 C 460 62, 470 90, 510 90 C 550 90, 560 118, 600 118";

export function PipelineFlowExperience({
  className,
  title = "Discovery to growth pipeline",
  variant = "light",
}: IllustrationProps) {
  const uid = useId().replace(/:/g, "");
  const isDark = variant === "dark";
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const stageRefs = useRef<(SVGCircleElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !pathRef.current) return;

    registerGsap();
    const ctx = gsap.context(() => {
      const path = pathRef.current!;
      const length = path.getTotalLength();

      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      if (glowPathRef.current) {
        gsap.set(glowPathRef.current, { strokeDasharray: length, strokeDashoffset: length });
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 35%",
          scrub: 0.6,
        },
      });

      scrollTl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 });
      if (glowPathRef.current) {
        scrollTl.to(glowPathRef.current, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      }

      STAGES.forEach((_, i) => {
        const stage = stageRefs.current[i];
        if (!stage) return;
        scrollTl.fromTo(
          stage,
          { attr: { r: 10 } },
          { attr: { r: 18 }, duration: 0.15, ease: "back.out(2)" },
          0.15 + i * 0.2
        );
      });

      particleRefs.current.forEach((particle, i) => {
        if (!particle) return;
        gsap.to(particle, {
          motionPath: {
            path: FLOW_PATH,
            alignOrigin: [0.5, 0.5],
          },
          duration: 3.5,
          ease: "none",
          repeat: -1,
          delay: i * 1.1,
        });
      });

      const momentum = gsap.timeline({ repeat: -1 });
      particleRefs.current.forEach((particle, i) => {
        if (!particle) return;
        momentum.to(
          particle,
          { opacity: 0.95, duration: 0.1 },
          i * 0.4
        );
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom center",
        onEnter: () => momentum.timeScale(1.4),
        onLeave: () => momentum.timeScale(0.6),
        onEnterBack: () => momentum.timeScale(1.4),
        onLeaveBack: () => momentum.timeScale(0.6),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={sectionRef} className={cn("relative", className)}>
      <svg
        viewBox="0 0 720 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id={`pf-flow-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#695AF2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#503DD8" />
          </linearGradient>
          <marker id={`pf-arrow-${uid}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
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
          ref={glowPathRef}
          d={FLOW_PATH}
          stroke="#695AF2"
          strokeWidth="8"
          strokeLinecap="round"
          strokeOpacity="0.12"
          fill="none"
        />

        <path
          ref={pathRef}
          d={FLOW_PATH}
          stroke={`url(#pf-flow-${uid})`}
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd={`url(#pf-arrow-${uid})`}
          fill="none"
        />

        {[0, 1, 2].map((i) => (
          <circle
            key={`particle-${i}`}
            ref={(el) => { particleRefs.current[i] = el; }}
            r="5"
            fill="#695AF2"
            opacity="0.85"
          />
        ))}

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
                ref={(el) => { stageRefs.current[i] = el; }}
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
      </svg>
    </div>
  );
}
