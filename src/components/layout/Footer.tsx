import { Instagram, Phone } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "@/config/site";
import { useT } from "@/i18n/LanguageContext";
import { navLinksForT } from "@/lib/nav-links";

export function Footer() {
  const t = useT();
  const navLinks = navLinksForT(t);

  const onNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!email) return;
    try {
      window.localStorage.setItem("atmosphere-newsletter-pending", email);
    } catch {
      // noop
    }
    toast.success(t.footer.newsletterSuccess, { description: email });
    form.reset();
  };

  return (
    <footer className="border-t border-border bg-card px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div>
          <h3 className="text-xl tracking-widest gold-gradient-text">{t.site.shortName}</h3>
          <p className="mt-3 text-sm text-muted-foreground">{t.footer.about}</p>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">{t.footer.nav}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {navLinks.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">{t.footer.contact}</h4>
          <address className="space-y-2 text-sm not-italic text-muted-foreground">
            <div>{t.site.address.line1}</div>
            <div>{t.site.address.line2}</div>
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
              aria-label={t.footer.instagramAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
            >
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a
              href={CONTACT.social.whatsappLink}
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.whatsappAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-gold hover:text-gold"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-xs uppercase tracking-widest text-gold">
            {t.footer.newsletterTitle}
          </h4>
          <p className="text-sm text-muted-foreground">{t.footer.newsletterDesc}</p>
          <form
            onSubmit={onNewsletterSubmit}
            className="mt-3 flex"
            aria-label={t.footer.newsletterAria}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              {t.footer.newsletterPlaceholder}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder={t.footer.newsletterPlaceholder}
              className="w-full rounded-l-sm border border-border bg-transparent px-3 py-2 text-sm focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-sm bg-gold px-4 text-primary-foreground transition hover:brightness-110"
            >
              {t.footer.newsletterCta}
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {t.site.name} {t.site.city}. {t.footer.rights}
        </p>
        <p className="tracking-widest uppercase">
          {t.site.address.line1} · {t.site.city}
        </p>
      </div>
    </footer>
  );
}
