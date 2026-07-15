import { IMG } from "@/config/images";
import { Phone } from "lucide-react";
import { CONTACT } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ReservationForm } from "@/components/ui/ReservationForm";

export function Reservation() {
  return (
    <Section id="reservation" eyebrow="Réservation" title="Réservez votre table">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <ReservationForm />
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative h-full overflow-hidden rounded-sm">
            <img
              src={IMG.gallery.terrace}
              alt="Terrasse du restaurant"
              loading="lazy"
              decoding="async"
              width={1280}
              height={1280}
              className="h-full min-h-[400px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="mb-3 text-xs uppercase tracking-widest text-gold">Une question ?</p>
              <h3 className="text-2xl">Contactez-nous directement</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CONTACT.social.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  WhatsApp
                </a>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="btn-ghost">
                  <Phone size={16} className="mr-2" aria-hidden="true" /> Appeler
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
