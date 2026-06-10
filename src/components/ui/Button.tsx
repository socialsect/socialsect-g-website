"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode, useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMagneticElement } from "@/hooks/useMagneticElement";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: ReactNode;
  className?: string;
}

const baseStyles =
  "relative inline-flex items-center justify-center font-body font-medium rounded overflow-hidden";

const variants: Record<ButtonVariant, { shell: string; fill: string; label: string }> = {
  primary: {
    shell: "border border-primary text-white",
    fill: "bg-primary-dark",
    label: "text-white",
  },
  secondary: {
    shell: "border border-charcoal text-white",
    fill: "bg-charcoal/90",
    label: "text-white",
  },
  outline: {
    shell: "border border-charcoal text-charcoal bg-transparent",
    fill: "bg-primary",
    label: "group-hover/btn:text-white text-charcoal",
  },
  "outline-light": {
    shell: "border border-white/70 text-white bg-transparent",
    fill: "bg-white",
    label: "group-hover/btn:text-charcoal text-white",
  },
  ghost: {
    shell: "border border-transparent text-charcoal",
    fill: "bg-surface",
    label: "text-charcoal",
  },
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-body-sm",
  md: "px-6 py-3 text-body-md",
  lg: "px-8 py-4 text-body-md",
};

function InteractiveButton({
  variant = "primary",
  size = "md",
  children,
  className,
  href,
  ...props
}: ButtonProps) {
  const shellRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const styles = variants[variant];

  useMagneticElement(shellRef, { strength: 0.22, maxDistance: 100 });

  useEffect(() => {
    const shell = shellRef.current;
    const fill = fillRef.current;
    if (!shell || !fill || reducedMotion) return;

    registerGsap();
    const isOutline = variant === "outline" || variant === "outline-light";

    gsap.set(fill, isOutline ? { scaleX: 0, scaleY: 1 } : { scaleX: 0, scaleY: 0 });

    const onEnter = (e: PointerEvent) => {
      const rect = shell.getBoundingClientRect();
      const fromLeft = e.clientX - rect.left < rect.width / 2;

      if (isOutline) {
        gsap.set(fill, {
          transformOrigin: fromLeft ? "0% 50%" : "100% 50%",
          scaleX: 0,
          scaleY: 1,
        });
        gsap.to(fill, {
          scaleX: 1,
          duration: 0.42,
          ease: "power2.out",
        });
        gsap.to(shell, {
          borderColor: variant === "outline-light" ? "rgba(255,255,255,0)" : "rgba(105,90,242,0)",
          duration: 0.35,
          ease: "power2.out",
        });
      } else {
        const fromTop = e.clientY - rect.top < rect.height / 2;
        gsap.set(fill, {
          transformOrigin: `${fromLeft ? "0%" : "100%"} ${fromTop ? "0%" : "100%"}`,
          scaleX: 0,
          scaleY: 0,
        });
        gsap.to(fill, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.55,
          ease: "power3.out",
        });
      }
      gsap.to(labelRef.current, { y: -1, duration: 0.35, ease: "power2.out" });
    };

    const onLeave = () => {
      if (isOutline) {
        gsap.to(fill, { scaleX: 0, duration: 0.38, ease: "power2.inOut" });
        gsap.to(shell, {
          borderColor: variant === "outline-light" ? "rgba(255,255,255,0.7)" : "",
          duration: 0.35,
          ease: "power2.inOut",
          clearProps: variant === "outline" ? "borderColor" : undefined,
        });
      } else {
        gsap.to(fill, { scaleX: 0, scaleY: 0, duration: 0.45, ease: "power2.inOut" });
      }
      gsap.to(labelRef.current, { y: 0, duration: 0.5, ease: "elastic.out(1, 0.65)" });
    };

    const onMove = (e: PointerEvent) => {
      const rect = shell.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      gsap.to(labelRef.current, {
        x: px * 6,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    shell.addEventListener("pointerenter", onEnter);
    shell.addEventListener("pointerleave", onLeave);
    shell.addEventListener("pointermove", onMove);

    return () => {
      shell.removeEventListener("pointerenter", onEnter);
      shell.removeEventListener("pointerleave", onLeave);
      shell.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion, variant]);

  const shellClasses = cn(
    baseStyles,
    "group/btn",
    styles.shell,
    variant === "primary" && "bg-primary",
    sizes[size],
    className
  );

  const inner = (
    <span ref={shellRef} className={shellClasses}>
      <span
        ref={fillRef}
        className={cn(
          "pointer-events-none absolute inset-0",
          styles.fill,
          variant === "outline" || variant === "outline-light" ? "scale-x-0" : "scale-0"
        )}
        aria-hidden="true"
      />
      <span ref={labelRef} className={cn("relative z-10 inline-flex items-center gap-2", styles.label)}>
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} prefetch className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button className="inline-flex" {...props}>
      {inner}
    </button>
  );
}

export function Button(props: ButtonProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    const { variant = "primary", size = "md", href, children, className, ...rest } = props;
    const fallbackVariants: Record<ButtonVariant, string> = {
      primary: "bg-primary text-white border border-primary",
      secondary: "bg-charcoal text-white border border-charcoal",
      outline: "bg-transparent text-charcoal border border-charcoal hover:bg-primary hover:text-white hover:border-primary",
      "outline-light": "bg-transparent text-white border border-white/70 hover:bg-white hover:text-charcoal hover:border-white",
      ghost: "bg-transparent text-charcoal border border-transparent",
    };

    const classes = cn(baseStyles, fallbackVariants[variant], sizes[size], className);

    if (href) {
      return (
        <Link href={href} prefetch className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button className={classes} {...rest}>
        {children}
      </button>
    );
  }

  return <InteractiveButton {...props} />;
}
