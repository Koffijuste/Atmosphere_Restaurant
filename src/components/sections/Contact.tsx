import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { CONTACT } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { useT } from "@/i18n/LanguageContext";

// Coordonnées extraites de l'URL embed officielle Google Maps
// (place ID + lat/lng précises). L'utilisateur tombe pile sur le
// restaurant, pas sur une recherche texte approximative.
const MAPS_DIRECT_URL =
  "https://www.google.com/maps/search/?api=1&query=5.284597462704077,-3.985133944392217&query_place_id=ChIJezR0aW5xRBERhqBJDTJqd0Q";
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!4v1784975889430!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRGF3NExCNlFF!2m2!1d5.284597462704077!2d-3.985133944392217!3f61.29053219454474!4f-5.638078688705619!5f0.7820865974627469";

export function Contact() {
  const t = useT();
  const INFO = [
    {
      icon: MapPin,
      title: t.contact.address,
      lines: [t.site.address.line1, t.site.address.line2],
    },
    { icon: Phone, title: t.contact.telephone, lines: [CONTACT.phone] },
    { icon: Clock, title: t.contact.hours, lines: [t.site.hours.label, t.site.hours.detail] },
  ];

  return (
    <Section id="contact" eyebrow={t.contact.eyebrow} title={t.contact.title}>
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
          <a
            href={MAPS_DIRECT_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost w-full text-sm"
          >
            <ExternalLink size={16} className="mr-2" aria-hidden="true" />
            {t.contact.openMaps}
          </a>
        </div>
        <div className="overflow-hidden rounded-sm border border-border lg:col-span-2">
          <iframe
            title={`${t.site.name} — ${t.site.address.line1}, ${t.site.city}`}
            src={MAPS_EMBED_URL}
            className="h-full min-h-[460px] w-full"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </Section>
  );
}
