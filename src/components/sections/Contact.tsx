import { MapPin, Phone, Clock } from "lucide-react";
import { CONTACT, MAPS_EMBED_URL } from "@/config/site";
import { Section } from "@/components/ui/Section";

const INFO = [
  {
    icon: MapPin,
    title: "Adresse",
    lines: [CONTACT.address.line1, CONTACT.address.line2],
  },
  { icon: Phone, title: "Téléphone", lines: [CONTACT.phone] },
  { icon: Clock, title: "Horaires", lines: [CONTACT.hours.label, CONTACT.hours.detail] },
];

export function Contact() {
  return (
    <Section id="contact" eyebrow="Informations" title="Nous trouver">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          {INFO.map((info) => (
            <div key={info.title} className="rounded-sm border border-border bg-card p-6">
              <info.icon
                className="mb-3 text-gold"
                size={24}
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3 className="text-lg">{info.title}</h3>
              {info.lines.map((l) => (
                <p key={l} className="text-sm text-muted-foreground">
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-sm border border-border lg:col-span-2">
          <iframe
            title="Emplacement Restaurant Atmosphere — Boulevard de Marseille, Abidjan"
            src={MAPS_EMBED_URL}
            className="h-full min-h-[460px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </Section>
  );
}
