import { Star } from "lucide-react";
import { RATING, TESTIMONIAL_STARS } from "@/data/testimonials";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useT } from "@/i18n/LanguageContext";

export function Testimonials() {
  const t = useT();
  const fullStars = Math.floor(RATING.value);
  return (
    <Section eyebrow={t.testimonials.eyebrow} title={t.testimonials.title}>
      <Reveal>
        <div className="mb-12 flex flex-col items-center gap-3">
          <div
            className="flex items-center gap-1 text-gold"
            aria-label={t.testimonials.ratingAria(RATING.value)}
          >
            {Array.from({ length: 5 }).map((_, n) => (
              <Star
                key={n}
                size={22}
                fill="currentColor"
                strokeWidth={0}
                className={n >= fullStars ? "opacity-60" : ""}
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="text-4xl gold-gradient-text">{RATING.value} / 5</p>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            {t.testimonials.basedOn.replace("{count}", String(RATING.count))}
          </p>
        </div>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {t.testimonialsList.map((tt, i) => (
          <Reveal key={`${i}-${tt.name}`} delay={i * 0.08}>
            <blockquote className="h-full rounded-sm border border-border bg-card p-8">
              <div
                className="mb-4 flex text-gold"
                aria-label={t.testimonials.starsAria(TESTIMONIAL_STARS[i] ?? tt.stars)}
              >
                {Array.from({ length: TESTIMONIAL_STARS[i] ?? tt.stars }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
              </div>
              <p className="italic leading-relaxed text-muted-foreground">« {tt.text} »</p>
              <footer className="mt-6 text-sm uppercase tracking-widest text-gold">
                — {tt.name}
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
