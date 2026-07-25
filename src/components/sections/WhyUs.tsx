import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useT } from "@/i18n/LanguageContext";
import { FEATURES_ICONS } from "@/data/features";

export function WhyUs() {
  const t = useT();
  const features = t.whyUsFeatures;
  return (
    <Section id="pourquoi" eyebrow={t.why.eyebrow} title={t.why.title}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = FEATURES_ICONS[i] ?? FEATURES_ICONS[0];
          return (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="h-full rounded-sm border border-border bg-card p-8 transition hover:border-gold">
                <Icon className="mb-4 text-gold" size={32} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="text-xl">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
