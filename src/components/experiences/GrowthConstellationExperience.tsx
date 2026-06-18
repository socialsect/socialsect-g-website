"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { IllustrationProps } from "@/components/illustrations/types";

const NODES = [
  { cx: 200, cy: 56, label: "Strategy" },
  { cx: 325, cy: 128, label: "Design" },
  { cx: 325, cy: 272, label: "Marketing" },
  { cx: 200, cy: 344, label: "SEO" },
  { cx: 75, cy: 272, label: "Apps" },
  { cx: 75, cy: 128, label: "Web" },
];

const CENTER = { x: 200, y: 200 };

export function GrowthConstellationExperience({
  className,
  title = "Integrated growth system",
}: IllustrationProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const hubRef = useRef<SVGCircleElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  const fieldRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);
  const nodeState = useRef(NODES.map((n) => ({ ...n, ox: 0, oy: 0 })));
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !svgRef.current) return;

    registerGsap();
    const ctx = gsap.context(() => {
      const container = containerRef.current!;
      const svg = svgRef.current!;

      const pointer = { x: CENTER.x, y: CENTER.y };

      const syncLines = () => {
        nodeState.current.forEach((node, i) => {
          const line = lineRefs.current[i];
          if (!line) return;
          line.setAttribute("x2", String(node.cx + node.ox));
          line.setAttribute("y2", String(node.cy + node.oy));
        });
      };

      const hubPulse = gsap.timeline({ repeat: -1 });
      hubPulse
        .to(hubRef.current, { attr: { r: 26 }, duration: 1.8, ease: "sine.inOut" })
        .to(hubRef.current, { attr: { r: 22 }, duration: 1.8, ease: "sine.inOut" });

      NODES.forEach((node, i) => {
        const pulse = pulseRefs.current[i];
        if (!pulse) return;

        gsap.timeline({ repeat: -1, delay: i * 0.4 })
          .set(pulse, { opacity: 0 })
          .to(pulse, {
            motionPath: {
              path: `M${CENTER.x},${CENTER.y} L${node.cx},${node.cy}`,
              alignOrigin: [0.5, 0.5],
            },
            opacity: 1,
            duration: 2.2,
            ease: "power1.in",
          })
          .to(pulse, { opacity: 0, duration: 0.25 }, "-=0.2");
      });

      const ticker = () => syncLines();
      gsap.ticker.add(ticker);

      const onPointerMove = (e: PointerEvent) => {
        const rect = svg.getBoundingClientRect();
        const scaleX = 400 / rect.width;
        const scaleY = 400 / rect.height;
        pointer.x = (e.clientX - rect.left) * scaleX;
        pointer.y = (e.clientY - rect.top) * scaleY;

        const parallaxX = ((pointer.x - CENTER.x) / 400) * 14;
        const parallaxY = ((pointer.y - CENTER.y) / 400) * 14;

        gsap.to(ringRef.current, { x: parallaxX * 0.35, y: parallaxY * 0.35, duration: 0.9, ease: "power3.out" });
        gsap.to(fieldRef.current, { x: parallaxX * 0.65, y: parallaxY * 0.65, duration: 0.9, ease: "power3.out" });

        nodeState.current.forEach((node, i) => {
          const el = nodeRefs.current[i];
          if (!el) return;

          const nx = node.cx + node.ox;
          const ny = node.cy + node.oy;
          const dx = pointer.x - nx;
          const dy = pointer.y - ny;
          const dist = Math.hypot(dx, dy);
          const pull = Math.max(0, 1 - dist / 130);

          node.ox = dx * pull * 0.14;
          node.oy = dy * pull * 0.14;

          gsap.to(el, {
            x: node.ox,
            y: node.oy,
            duration: 0.75,
            ease: "elastic.out(1, 0.55)",
            overwrite: "auto",
          });
        });

        const hubDist = Math.hypot(pointer.x - CENTER.x, pointer.y - CENTER.y);
        hubPulse.timeScale(Math.max(0.6, 1.2 - hubDist / 320));
      };

      const onPointerLeave = () => {
        nodeState.current.forEach((node, i) => {
          node.ox = 0;
          node.oy = 0;
          gsap.to(nodeRefs.current[i], { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.6)" });
        });
        gsap.to(ringRef.current, { x: 0, y: 0, duration: 1, ease: "power2.out" });
        gsap.to(fieldRef.current, { x: 0, y: 0, duration: 1, ease: "power2.out" });
        hubPulse.timeScale(1);
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      gsap.fromTo(
        hubRef.current,
        { attr: { r: 8 } },
        {
          attr: { r: 22 },
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      return () => {
        gsap.ticker.remove(ticker);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      };
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className={cn("relative touch-none", className)}>
      <svg
        ref={svgRef}
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label={title}
      >
        <defs>
          <radialGradient id={`gc-glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`gc-line-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#695AF2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#695AF2" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="200" r="168" fill={`url(#gc-glow-${uid})`} />

        <g ref={ringRef}>
          <circle cx="200" cy="200" r="132" stroke="#E2E2E2" strokeWidth="1" strokeDasharray="4 8" />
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
        </g>

        {NODES.map((node, i) => (
          <line
            key={`link-${node.label}`}
            ref={(el) => { lineRefs.current[i] = el; }}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={node.cx}
            y2={node.cy}
            stroke={`url(#gc-line-${uid})`}
            strokeWidth="1.5"
          />
        ))}

        {NODES.map((node, i) => (
          <circle
            key={`pulse-${node.label}`}
            ref={(el) => { pulseRefs.current[i] = el; }}
            r="4"
            fill="#695AF2"
            opacity="0"
          />
        ))}

        <circle cx="200" cy="200" r="34" fill="#695AF2" fillOpacity="0.12" />
        <circle ref={hubRef} cx="200" cy="200" r="22" fill="#695AF2" />
        <circle cx="200" cy="200" r="8" fill="#FFFFFF" fillOpacity="0.9" />

        <g ref={fieldRef}>
          {NODES.map((node, i) => (
            <g
              key={node.label}
              ref={(el) => { nodeRefs.current[i] = el; }}
            >
              <circle cx={node.cx} cy={node.cy} r="18" fill="#F9F9FB" stroke="#E2E2E2" strokeWidth="1.5" />
              <circle cx={node.cx} cy={node.cy} r="7" fill="#695AF2" />
            </g>
          ))}
        </g>
      </svg>
      <p className="sr-only">Move pointer to energize nodes. Signals flow from the core , building an integrated system.</p>
    </div>
  );
}
