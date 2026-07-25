import { IMG } from "@/config/images";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { useT } from "@/i18n/LanguageContext";

export function About() {
  const t = useT();
  return (
    <Section id="apropos" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <Reveal>
          <Picture
            fallbackSrc={IMG.gallery.dining}
            alt={`Salle élégante du ${t.site.name} à ${t.site.city}`}
            width={1280}
            height={1280}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="rounded-sm shadow-[var(--shadow-deep)]"
          />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.about.p1}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t.about.p2}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {t.about.highlights.map((label) => (
              <li key={label} className="flex items-center gap-2 text-sm">
                <span className="h-1 w-6 bg-gold" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
