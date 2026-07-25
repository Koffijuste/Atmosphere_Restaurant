import { useEffect, useState } from "react";

/**
 * Renvoie l'id de la section dont l'élément est le plus visible dans le
 * viewport. Utilise IntersectionObserver avec un seuil large pour suivre
 * le défilement en temps réel sans saccades.
 *
 * @param ids    Liste des ids à observer (ex. ['accueil', 'apropos', ...])
 * @param options.rootMargin Permet de décaler la zone "active" (ex. '-40% 0px -55% 0px'
 *               signifie qu'une section est considérée active quand son
 *               milieu atteint le milieu de l'écran).
 */
export function useScrollSpy(ids: string[], rootMargin = "-40% 0px -55% 0px"): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // On parcourt les entries pour trouver la première qui intersecte
        // (avec le rootMargin, cela correspond à "l'écran est sur cette section").
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return activeId;
}
