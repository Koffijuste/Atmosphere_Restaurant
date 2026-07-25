import { IMG } from "@/config/images";

/**
 * Composant <Picture> qui :
 * 1. Génère un <picture> avec <source type="image/avif"> et <source type="image/webp">
 *    utilisant srcset responsive.
 * 2. Fallback automatique vers le JPG d'origine.
 * 3. Respecte `loading`, `fetchPriority`, `decoding`, `width`, `height`, `className`.
 *
 * Les images doivent avoir été générées au préalable via
 * `npm run optimize:images` (script `scripts/optimize-images.py`).
 *
 * Convention de nommage des fichiers générés :
 *   {baseName}-{width}.{format}  ex.  hero-restaurant-1024.webp
 *
 * Si `fallbackSrc` n'est pas reconnu dans le mapping (image externe ou
 * placeholder), on rend simplement un <img> basique sans <picture>.
 */
type PictureProps = {
  fallbackSrc: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  /** Override des tailles à inclure dans srcset. */
  widths?: number[];
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
};

const DEFAULT_WIDTHS_HERO = [640, 960, 1280, 1920];
const DEFAULT_WIDTHS = [640, 1024];

function buildSrcSet(baseName: string, format: "avif" | "webp", widths: number[]) {
  return widths
    .filter((w) => IMG.hasSize(baseName, w, format))
    .map((w) => `${IMG.url(baseName, w, format)} ${w}w`)
    .join(", ");
}

export function Picture({
  fallbackSrc,
  alt,
  width,
  height,
  sizes,
  widths,
  loading = "lazy",
  decoding = "async",
  fetchPriority = "auto",
  className,
}: PictureProps) {
  const baseName = IMG.baseNameOf(fallbackSrc);
  if (!baseName) {
    // Image non gérée par l'optimizer : on retombe sur un <img> simple.
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
      />
    );
  }

  const effectiveWidths =
    widths ?? (baseName.startsWith("hero-") ? DEFAULT_WIDTHS_HERO : DEFAULT_WIDTHS);

  const avifSet = buildSrcSet(baseName, "avif", effectiveWidths);
  const webpSet = buildSrcSet(baseName, "webp", effectiveWidths);

  return (
    <picture>
      {avifSet && <source type="image/avif" srcSet={avifSet} sizes={sizes} />}
      {webpSet && <source type="image/webp" srcSet={webpSet} sizes={sizes} />}
      <img
        src={fallbackSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
