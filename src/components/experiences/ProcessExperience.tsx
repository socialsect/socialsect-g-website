"use client";

import { useEffect, useId, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface ProcessExperienceProps {
  steps: ProcessStep[];
}

export function ProcessExperience({ steps }: ProcessExperienceProps) {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const detailRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  const pathD = "M 48 32 L 280 32 L 512 32 L 744 32";

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    registerGsap();
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.set(glowPathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to([path, glowPathRef.current], {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }

      stageRefs.current.forEach((stage, i) => {
        if (!stage) return;
        gsap.fromTo(
          stage,
          { opacity: 0.6, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, steps]);

  const activateStage = (index: number) => {
    if (reducedMotion) return;

    stageRefs.current.forEach((stage, i) => {
      if (!stage) return;
      const dist = Math.abs(i - index);
      const strength = dist === 0 ? 1 : dist === 1 ? 0.55 : 0.15;

      gsap.to(stage, {
        opacity: 0.55 + strength * 0.45,
        y: dist === 0 ? -6 : dist === 1 ? -3 : 0,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });

      const detail = detailRefs.current[i];
      if (detail) {
        gsap.to(detail, {
          opacity: dist <= 1 ? 1 : 0.55,
          y: dist === 0 ? 0 : 2,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    });

    const path = pathRef.current;
    if (path) {
      const progress = index / (steps.length - 1);
      const length = path.getTotalLength();
      gsap.to(glowPathRef.current, {
        strokeDashoffset: length * (1 - progress),
        duration: 0.55,
        ease: "power2.out",
      });
    }
  };

  const deactivateStages = () => {
    if (reducedMotion) return;
    stageRefs.current.forEach((stage, i) => {
      if (!stage) return;
      gsap.to(stage, { opacity: 1, y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
      const detail = detailRefs.current[i];
      if (detail) gsap.to(detail, { opacity: 1, y: 0, duration: 0.4 });
    });
    if (glowPathRef.current && pathRef.current) {
      gsap.to(glowPathRef.current, {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: "power2.inOut",
      });
    }
  };

  return (
    <div ref={sectionRef} className="relative">
      <svg
        className="absolute left-0 right-0 top-6 hidden lg:block pointer-events-none"
        viewBox="0 0 792 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`process-glow-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          ref={glowPathRef}
          d={pathD}
          stroke={`url(#process-glow-${uid})`}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <path
          ref={pathRef}
          d={pathD}
          stroke="#695AF2"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          strokeOpacity="0.45"
        />
        {steps.map((_, i) => (
          <circle
            key={i}
            cx={48 + i * 232}
            cy="32"
            r="6"
            fill="#695AF2"
            fillOpacity="0.35"
          />
        ))}
      </svg>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <div
            key={step.step}
            ref={(el) => { stageRefs.current[i] = el; }}
            data-process-stage={i}
            className="relative cursor-default"
            onPointerEnter={() => activateStage(i)}
            onPointerLeave={deactivateStages}
          >
            <span className="label-caps text-primary mb-4 block">{step.step}</span>
            <h3 className="headline-display text-heading-lg text-white mb-3">{step.title}</h3>
            <p
              ref={(el) => { detailRefs.current[i] = el; }}
              className="text-body-sm text-gray leading-relaxed"
            >
              {step.description}
            </p>
            <span
              className="pointer-events-none absolute -left-2 top-0 h-full w-px bg-primary/0 transition-none"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
