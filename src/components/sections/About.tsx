import { IMG } from "@/config/images";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const HIGHLIGHTS = [
  "Cuisine fusion",
  "Produits frais",
  "Chef expérimenté",
  "Cadre raffiné",
  "Service premium",
  "Cocktails d'auteur",
];

export function About() {
  return (
    <Section id="apropos" eyebrow="Notre histoire" title="L'art de la fusion asiatique">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <Reveal>
          <img
            src={IMG.gallery.dining}
            alt="Salle élégante du restaurant"
            width={1280}
            height={1280}
            loading="lazy"
            decoding="async"
            className="rounded-sm shadow-[var(--shadow-deep)]"
          />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Niché sur le prestigieux Boulevard de Marseille,{" "}
            <span className="text-gold">Restaurant Atmosphere</span> est une adresse incontournable
            de la scène gastronomique d'Abidjan.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Notre chef expérimenté marie avec audace les traditions culinaires du Japon, de la
            Thaïlande et de la Chine pour créer des plats signature aux saveurs surprenantes. Chaque
            assiette est le fruit d'un savoir-faire minutieux et de produits soigneusement
            sélectionnés.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm">
                <span className="h-1 w-6 bg-gold" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
