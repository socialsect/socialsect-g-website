"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Stat {
  value: string;
  label: string;
}

interface ResultsExperienceProps {
  stats: Stat[];
}

function parseStatValue(value: string) {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return { num: 0, suffix: value, decimals: 0 };
  const numStr = match[1];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return { num: parseFloat(numStr), suffix: match[2], decimals };
}

export function ResultsExperience({ stats }: ResultsExperienceProps) {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const flowRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pulseRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const valueRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  const curvePath =
    "M 24 140 C 80 132, 120 118, 180 100 S 300 52, 420 28 S 560 8, 696 4";

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    registerGsap();
    const ctx = gsap.context(() => {
      const curve = curveRef.current;
      if (curve) {
        const length = curve.getTotalLength();
        gsap.set(curve, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(curve, {
          strokeDashoffset: 0,
          ease: "power2.inOut",
          duration: 1.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }

      flowRefs.current.forEach((dot, i) => {
        if (!dot) return;
        gsap.to(dot, {
          motionPath: {
            path: curvePath,
            alignOrigin: [0.5, 0.5],
          },
          duration: 4 + i * 0.6,
          ease: "none",
          repeat: -1,
          delay: i * 0.9,
        });
      });

      pulseRefs.current.forEach((pulse, i) => {
        if (!pulse) return;
        gsap.timeline({ repeat: -1, delay: i * 0.35 })
          .to(pulse, { scale: 1.35, opacity: 0.35, duration: 1.2, ease: "sine.out" })
          .to(pulse, { scale: 1, opacity: 0.12, duration: 1.2, ease: "sine.in" });
      });

      stats.forEach((stat, i) => {
        const el = valueRefs.current[i];
        if (!el) return;

        const { num, suffix, decimals } = parseStatValue(stat.value);
        const counter = { val: 0 };

        gsap.to(counter, {
          val: num,
          duration: 1.6,
          ease: "power3.out",
          delay: i * 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? counter.val.toFixed(decimals)
                : Math.round(counter.val).toString();
            el.textContent = `${formatted}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        sectionRef.current,
        { "--momentum": 0 },
        {
          "--momentum": 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, stats]);

  return (
    <section
      ref={sectionRef}
      className="bg-white border-t border-gray relative overflow-hidden"
      style={{ "--momentum": 0 } as CSSProperties}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[calc(0.08+var(--momentum)*0.12)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 720 160"
          preserveAspectRatio="none"
          className="w-full h-full"
          fill="none"
        >
          <defs>
            <linearGradient id={`results-curve-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#695AF2" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#695AF2" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            ref={curveRef}
            d={curvePath}
            stroke={`url(#results-curve-${uid})`}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              ref={(el) => { flowRefs.current[i] = el; }}
              r="3"
              fill="#695AF2"
              opacity="0.7"
            />
          ))}
        </svg>
      </div>

      <div className="container-editorial section-padding relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center relative">
              <span
                ref={(el) => { pulseRefs.current[i] = el; }}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-primary/10 opacity-0"
                aria-hidden="true"
              />
              <p
                ref={(el) => { valueRefs.current[i] = el; }}
                className="headline-display text-display-sm md:text-display-md text-primary mb-2 tabular-nums relative z-10"
              >
                {reducedMotion ? stat.value : "0"}
              </p>
              <p className="text-body-sm text-gray-dark relative z-10">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
