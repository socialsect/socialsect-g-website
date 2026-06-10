import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn(align === "center" && "text-center mx-auto max-w-prose", className)}>
      {label && <p className="label-caps mb-4">{label}</p>}
      <h2 className="headline-display text-display-sm md:text-display-md mb-4">{title}</h2>
      {description && <p className="prose-editorial text-body-lg max-w-prose">{description}</p>}
    </Reveal>
  );
}
