import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { GALLERY } from "@/data/gallery";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useT } from "@/i18n/LanguageContext";

export function Gallery() {
  const t = useT();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i === null ? 0 : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  const open = lightboxIndex !== null;
  const current = open ? GALLERY[lightboxIndex!] : null;

  return (
    <Section id="galerie" eyebrow={t.gallery.eyebrow} title={t.gallery.title}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY.map((g, i) => (
          <Reveal key={g.alt} delay={i * 0.05}>
            <button
              onClick={() => setLightboxIndex(i)}
              className={`relative block w-full overflow-hidden rounded-sm aspect-square ${
                g.featured ? "sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
              aria-label={`${t.gallery.expandLabel}${g.alt}`}
            >
              <Picture
                fallbackSrc={g.src}
                alt={g.alt}
                width={1280}
                height={1280}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
              <div
                className="absolute inset-0 bg-background/0 transition hover:bg-background/30"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog
        open={open}
        onOpenChange={(o) => {
          if (!o) setLightboxIndex(null);
        }}
      >
        <DialogContent
          className="max-w-[95vw] max-h-[95vh] w-auto h-auto border-0 bg-transparent p-0 shadow-none sm:rounded-none"
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          {current && (
            <>
              <DialogTitle className="sr-only">{current.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                {t.gallery.lightboxPosition(lightboxIndex! + 1, GALLERY.length)}
              </DialogDescription>
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-2 right-0 z-10 -translate-y-full text-white transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label={t.gallery.closeLightbox}
              >
                <X size={32} aria-hidden="true" />
              </button>
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={current.src}
                alt={current.alt}
                role="img"
                className="max-h-[90vh] max-w-[90vw] rounded-sm object-contain"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
