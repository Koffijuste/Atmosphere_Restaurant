import { Instagram, Phone } from "lucide-react";
import { CONTACT, NAV_LINKS, SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div>
          <h3 className="text-xl tracking-widest gold-gradient-text">{SITE.shortName}</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Restaurant gastronomique fusion asiatique au cœur d'Abidjan.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {NAV_LINKS.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">Contact</h4>
          <address className="space-y-2 text-sm not-italic text-muted-foreground">
            <div>{CONTACT.address.line1}</div>
            <div>{CONTACT.address.line2}</div>
            <div>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {CONTACT.phone}
              </a>
            </div>
          </address>
          <div className="mt-4 flex gap-3">
            <a
              href={CONTACT.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a
              href={CONTACT.social.whatsappLink}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">Newsletter</h4>
          <p className="text-sm text-muted-foreground">
            Recevez nos actualités et offres exclusives.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex" aria-label="Newsletter">
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Votre email"
              className="w-full rounded-l-sm border border-border bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-sm bg-gold px-4 text-primary-foreground transition hover:brightness-110"
            >
              OK
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE.name} Abidjan. Tous droits réservés.
        </p>
        <p className="tracking-widest uppercase">
          {CONTACT.address.line1} · {CONTACT.address.line2.split(",")[0]}
        </p>
      </div>
    </footer>
  );
}
