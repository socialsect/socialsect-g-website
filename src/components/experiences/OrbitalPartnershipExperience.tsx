"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { IllustrationProps } from "@/components/illustrations/types";

export function OrbitalPartnershipExperience({
  className,
  title = "Partnership orbit",
}: IllustrationProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const youArmRef = useRef<SVGGElement>(null);
  const sectArmRef = useRef<SVGGElement>(null);
  const coreRef = useRef<SVGCircleElement>(null);
  const orbitARef = useRef<SVGEllipseElement>(null);
  const orbitBRef = useRef<SVGEllipseElement>(null);
  const tetherRef = useRef<SVGPathElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    registerGsap();
    const ctx = gsap.context(() => {
      const container = containerRef.current!;

      const orbitA = gsap.to(youArmRef.current, {
        rotation: 360,
        duration: 16,
        repeat: -1,
        ease: "none",
        svgOrigin: "0 0",
      });

      const orbitB = gsap.to(sectArmRef.current, {
        rotation: -360,
        duration: 12,
        repeat: -1,
        ease: "none",
        svgOrigin: "0 0",
      });

      gsap.to(tetherRef.current, {
        strokeDashoffset: -48,
        duration: 2.5,
        repeat: -1,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: container,
        start: "top 70%",
        end: "bottom 30%",
        scrub: 1,
        onUpdate: (self) => {
          const scale = 1 + self.progress * 0.2;
          gsap.set(orbitARef.current, { attr: { rx: 148 * scale, ry: 72 * scale } });
          gsap.set(orbitBRef.current, { attr: { rx: 118 * scale, ry: 58 * scale } });
        },
      });

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        const proximity = 1 - Math.min(1, Math.hypot(px, py) * 0.85);
        orbitA.timeScale(1 + proximity * 1.4);
        orbitB.timeScale(1 + proximity * 1.4);
        gsap.to(coreRef.current, {
          attr: { r: 20 + proximity * 12 },
          duration: 0.45,
          ease: "power2.out",
        });
      };

      const onPointerLeave = () => {
        orbitA.timeScale(1);
        orbitB.timeScale(1);
        gsap.to(coreRef.current, { attr: { r: 20 }, duration: 0.9, ease: "elastic.out(1, 0.5)" });
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      return () => {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      };
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className={cn("relative touch-none", className)}>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={title}
      >
        <defs>
          <radialGradient id={`op-core-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`op-orbit-a-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={`op-orbit-b-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A1C1D" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="200" r="170" fill={`url(#op-core-${uid})`} />

        <ellipse
          ref={orbitARef}
          cx="200"
          cy="200"
          rx="148"
          ry="72"
          stroke={`url(#op-orbit-a-${uid})`}
          strokeWidth="1.5"
          strokeDasharray="6 10"
          transform="rotate(-24 200 200)"
        />
        <ellipse
          ref={orbitBRef}
          cx="200"
          cy="200"
          rx="118"
          ry="58"
          stroke={`url(#op-orbit-b-${uid})`}
          strokeWidth="1.5"
          strokeDasharray="4 8"
          transform="rotate(32 200 200)"
        />

        <path
          ref={tetherRef}
          d="M 200 200 Q 260 160 320 200 Q 260 240 200 200 Q 140 240 80 200 Q 140 160 200 200"
          stroke="#695AF2"
          strokeWidth="1"
          strokeOpacity="0.35"
          strokeDasharray="8 12"
          fill="none"
        />

        <circle cx="200" cy="200" r="36" fill="#F9F9FB" stroke="#E2E2E2" strokeWidth="1.5" />
        <circle ref={coreRef} cx="200" cy="200" r="20" fill="#695AF2" />
        <path
          d="M200 192 L200 208 M192 200 L208 200"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <g transform="translate(200 200)">
          <g ref={youArmRef} transform="rotate(-24)">
            <g transform="translate(148 0)">
              <circle r="22" fill="#FFFFFF" stroke="#695AF2" strokeWidth="2" />
              <circle r="8" fill="#695AF2" />
              <text
                y="38"
                textAnchor="middle"
                fill="#4A4A4E"
                fontSize="11"
                fontFamily="var(--font-inter), system-ui, sans-serif"
                fontWeight="500"
              >
                You
              </text>
            </g>
          </g>

          <g ref={sectArmRef} transform="rotate(148)">
            <g transform="translate(118 0)">
              <circle r="22" fill="#FFFFFF" stroke="#1A1C1D" strokeWidth="1.5" />
              <circle r="8" fill="#1A1C1D" />
              <text
                y="38"
                textAnchor="middle"
                fill="#4A4A4E"
                fontSize="11"
                fontFamily="var(--font-inter), system-ui, sans-serif"
                fontWeight="500"
              >
                SocialSect
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
