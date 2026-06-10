"use client";

import { ReactNode, useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ServicesNetworkExperienceProps {
  children: ReactNode;
}

interface NodePoint {
  x: number;
  y: number;
  el: HTMLElement;
}

export function ServicesNetworkExperience({ children }: ServicesNetworkExperienceProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pulseRef = useRef<SVGCircleElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !gridRef.current || !svgRef.current) return;

    registerGsap();
    let nodes: NodePoint[] = [];
    let lines: { x1: number; y1: number; x2: number; y2: number; el: SVGLineElement }[] = [];

    const measure = () => {
      const sectionRect = sectionRef.current!.getBoundingClientRect();
      const cards = gridRef.current!.querySelectorAll<HTMLElement>("[data-system-node]");
      nodes = Array.from(cards).map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - sectionRect.left,
          y: r.top + r.height / 2 - sectionRect.top,
          el,
        };
      });

      const svg = svgRef.current!;
      svg.setAttribute("width", String(sectionRect.width));
      svg.setAttribute("height", String(sectionRect.height));

      lines = [];
      svg.querySelectorAll("line[data-system-line]").forEach((l) => l.remove());

      for (let i = 0; i < nodes.length - 1; i++) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("data-system-line", "true");
        line.setAttribute("x1", String(nodes[i].x));
        line.setAttribute("y1", String(nodes[i].y));
        line.setAttribute("x2", String(nodes[i + 1].x));
        line.setAttribute("y2", String(nodes[i + 1].y));
        line.setAttribute("stroke", "#695AF2");
        line.setAttribute("stroke-width", "1.5");
        line.setAttribute("stroke-opacity", "0.35");
        svg.appendChild(line);
        lines.push({
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[i + 1].x,
          y2: nodes[i + 1].y,
          el: line,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!nodes.length || !pulseRef.current) return;
      const rect = sectionRef.current!.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let closest = 0;
      let minDist = Infinity;
      nodes.forEach((n, i) => {
        const d = Math.hypot(mx - n.x, my - n.y);
        if (d < minDist) {
          minDist = d;
          closest = i;
        }
      });

      const influence = Math.max(0, 1 - minDist / 220);

      lines.forEach((line, i) => {
        const active = i === closest || i === closest - 1;
        gsap.to(line.el, {
          strokeOpacity: active ? 0.35 + influence * 0.45 : 0.2,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      if (closest < nodes.length - 1) {
        const from = nodes[closest];
        const to = nodes[closest + 1];
        const t = influence;
        gsap.set(pulseRef.current, {
          attr: {
            cx: from.x + (to.x - from.x) * t,
            cy: from.y + (to.y - from.y) * t,
          },
          opacity: 0.35 + influence * 0.65,
        });
      }
    };

    const onPointerLeave = () => {
      lines.forEach((line) => {
        gsap.to(line.el, { strokeOpacity: 0.35, duration: 0.5, ease: "power2.inOut" });
      });
      if (pulseRef.current) gsap.to(pulseRef.current, { opacity: 0, duration: 0.4 });
    };

    const ctx = gsap.context(() => {
      const setup = () => {
        measure();

        lines.forEach((line) => {
          const len = Math.hypot(line.x2 - line.x1, line.y2 - line.y1);
          gsap.set(line.el, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(line.el, {
            strokeDashoffset: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          });
        });
      };

      requestAnimationFrame(() => requestAnimationFrame(setup));

      const onResize = () => requestAnimationFrame(setup);

      sectionRef.current!.addEventListener("pointermove", onPointerMove);
      sectionRef.current!.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("resize", onResize);

      return () => {
        sectionRef.current?.removeEventListener("pointermove", onPointerMove);
        sectionRef.current?.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", onResize);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={sectionRef} className="relative">
      <svg
        ref={svgRef}
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      >
        <circle ref={pulseRef} r="5" fill="#695AF2" opacity="0" />
      </svg>
      <div ref={gridRef} className="relative z-10">
        {children}
      </div>
    </div>
  );
}
