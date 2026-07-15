import { motion } from "framer-motion";
import { IMG } from "@/config/images";
import { SITE } from "@/config/site";

export function Hero() {
  return (
    <section id="accueil" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMG.hero}
          alt="Salle du Restaurant Atmosphere Abidjan"
          width={1920}
          height={1280}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold"
        >
          <span className="gold-divider" aria-hidden="true" />
          {SITE.tagline}
          <span className="gold-divider" aria-hidden="true" />
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-4xl text-4xl font-light leading-[1.05] sm:text-5xl md:text-7xl"
        >
          Une expérience culinaire <span className="italic gold-gradient-text">d'exception</span> à
          Abidjan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          Découvrez une cuisine fusion asiatique raffinée dans une ambiance élégante et conviviale.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#reservation" className="btn-primary">
            Réserver une table
          </a>
          <a href="#menu" className="btn-ghost">
            Découvrir le menu
          </a>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-widest text-muted-foreground"
        aria-hidden="true"
      >
        Défiler
      </motion.div>
    </section>
  );
}
