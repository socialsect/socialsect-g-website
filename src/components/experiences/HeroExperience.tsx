import { ReactNode } from "react";

interface HeroExperienceProps {
  children: ReactNode;
}

export function HeroExperience({ children }: HeroExperienceProps) {
  return (
    <section className="bg-white">
      <div className="container-editorial section-padding">
        {children}
      </div>
    </section>
  );
}
