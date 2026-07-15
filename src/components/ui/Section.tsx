import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-gold">{eyebrow}</p>
            <h2 className="text-4xl font-light md:text-5xl">{title}</h2>
            <span className="mt-4 inline-block gold-divider" />
          </Reveal>
        </div>
        {children}
      </div>
    </section>
  );
}
