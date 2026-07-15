import { FEATURES } from "@/data/features";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <Section id="pourquoi" eyebrow="Pourquoi nous choisir" title="L'excellence au quotidien">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06}>
            <div className="h-full rounded-sm border border-border bg-card p-8 transition hover:border-gold">
              <f.icon className="mb-4 text-gold" size={32} strokeWidth={1.4} aria-hidden="true" />
              <h3 className="text-xl">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
