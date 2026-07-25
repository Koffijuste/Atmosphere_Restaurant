/**
 * Document PDF du menu — généré côté client via @react-pdf/renderer.
 *
 * Structure :
 *  - Page 1 : COVER pleine page (fond noir, brand, gold accent, tag bilingue)
 *  - Page 2 : INTERIOR COVER (logo, tagline, adresse)
 *  - Pages suivantes : une section par catégorie
 *  - Page finale : COLOPHON (adresse, horaires, contact)
 *
 * NOTE sur les fonts : on utilise les fonts **embarquées** de @react-pdf
 * (Helvetica, Times-Roman). Les fichiers .woff2 de /public/fonts sont
 * subset Latin (U+0000-00FF) pour le web et ne sont pas parsables par
 * @react-pdf qui a besoin de fonts complètes. Les fonts PDF par défaut
 * sont vectorielles et rendent très proprement.
 */
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { DishRow, MenuCategory } from "@/lib/menu-repository";
import type { Locale } from "@/i18n/translations";

// ============================================================
// Palette — cohérente avec le site (gold + dark)
// ============================================================
const COLOR = {
  bg: "#0a0a0a",
  bgAlt: "#111111",
  paper: "#faf6ef",
  paperEdge: "#e8dfcf",
  ink: "#1a1612",
  inkSoft: "#5b5249",
  gold: "#c8a86a",
  goldDeep: "#9c7e3f",
  goldLine: "#d8c08a",
  white: "#ffffff",
  muted: "#9c958a",
};

// ============================================================
// Styles — 2 polices : Times-Roman (serif, type "luxe") + Helvetica (sans-serif)
// On alterne entre les deux pour hiérarchie visuelle.
// ============================================================
const FONT_SERIF = "Times-Roman"; // pour titres, noms de plats, descriptions
const FONT_SANS = "Helvetica"; // pour les labels UPPERCASE, prix, contact

const styles = StyleSheet.create({
  // COVER
  cover: {
    backgroundColor: COLOR.bg,
    color: COLOR.white,
    padding: 60,
    justifyContent: "space-between",
    fontFamily: FONT_SANS,
  },
  coverTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  coverBrand: {
    fontFamily: FONT_SERIF,
    fontSize: 11,
    letterSpacing: 6,
    color: COLOR.gold,
  },
  coverYear: {
    fontFamily: FONT_SANS,
    fontSize: 9,
    letterSpacing: 4,
    color: COLOR.muted,
  },
  coverCenter: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  coverEyebrow: {
    fontFamily: FONT_SANS,
    fontSize: 9,
    letterSpacing: 8,
    color: COLOR.gold,
    marginBottom: 28,
  },
  coverTitle: {
    fontFamily: FONT_SERIF,
    fontSize: 84,
    color: COLOR.white,
    letterSpacing: 4,
    textAlign: "center",
  },
  coverSubtitle: {
    fontFamily: FONT_SERIF,
    fontSize: 22,
    color: COLOR.gold,
    marginTop: 18,
    letterSpacing: 1,
  },
  coverDivider: {
    width: 1,
    height: 60,
    backgroundColor: COLOR.gold,
    marginTop: 36,
    marginBottom: 24,
  },
  coverLabel: {
    fontFamily: FONT_SANS,
    fontSize: 11,
    letterSpacing: 6,
    color: COLOR.white,
  },
  coverBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  coverFooterText: {
    fontFamily: FONT_SANS,
    fontSize: 8,
    letterSpacing: 3,
    color: COLOR.muted,
  },

  // INTERIOR COVER
  interior: {
    backgroundColor: COLOR.paper,
    color: COLOR.ink,
    padding: 60,
    fontFamily: FONT_SANS,
  },
  interiorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  interiorBrand: {
    fontFamily: FONT_SERIF,
    fontSize: 12,
    letterSpacing: 5,
    color: COLOR.goldDeep,
  },
  interiorPage: {
    fontFamily: FONT_SANS,
    fontSize: 9,
    letterSpacing: 3,
    color: COLOR.muted,
  },
  interiorTitle: {
    fontFamily: FONT_SERIF,
    fontSize: 38,
    color: COLOR.ink,
    textAlign: "center",
    marginTop: 80,
    marginBottom: 16,
  },
  interiorSubtitle: {
    fontFamily: FONT_SERIF,
    fontSize: 16,
    color: COLOR.inkSoft,
    textAlign: "center",
    marginBottom: 50,
  },
  interiorBody: {
    fontFamily: FONT_SERIF,
    fontSize: 14,
    lineHeight: 1.8,
    color: COLOR.ink,
    textAlign: "center",
    paddingHorizontal: 60,
  },
  interiorDeco: {
    width: 40,
    height: 1,
    backgroundColor: COLOR.gold,
    alignSelf: "center",
    marginTop: 40,
    marginBottom: 40,
  },
  interiorContact: {
    fontFamily: FONT_SANS,
    fontSize: 9,
    letterSpacing: 2,
    color: COLOR.inkSoft,
    textAlign: "center",
    marginTop: 6,
  },

  // SECTION
  section: {
    backgroundColor: COLOR.paper,
    color: COLOR.ink,
    padding: 60,
    fontFamily: FONT_SANS,
  },
  sectionHeader: {
    alignItems: "center",
    marginBottom: 36,
  },
  sectionEyebrow: {
    fontFamily: FONT_SANS,
    fontSize: 8,
    letterSpacing: 6,
    color: COLOR.goldDeep,
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: FONT_SERIF,
    fontSize: 36,
    color: COLOR.ink,
    letterSpacing: 1,
  },
  sectionRule: {
    width: 40,
    height: 1,
    backgroundColor: COLOR.gold,
    marginTop: 12,
  },

  // DISH
  dish: {
    marginBottom: 22,
  },
  dishRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 4,
  },
  dishName: {
    fontFamily: FONT_SERIF,
    fontSize: 15,
    color: COLOR.ink,
    flexShrink: 1,
  },
  dishDots: {
    flex: 1,
    borderBottom: `1px dotted ${COLOR.paperEdge}`,
    marginHorizontal: 6,
    marginBottom: 4,
  },
  dishPrice: {
    fontFamily: FONT_SERIF,
    fontSize: 14,
    color: COLOR.goldDeep,
    letterSpacing: 0.5,
  },
  dishDesc: {
    fontFamily: FONT_SERIF,
    fontSize: 11.5,
    color: COLOR.inkSoft,
    lineHeight: 1.5,
    marginTop: 2,
  },

  // FOOTER (page number)
  pageFooter: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: "center",
  },
  pageNumber: {
    fontFamily: FONT_SANS,
    fontSize: 8,
    letterSpacing: 3,
    color: COLOR.muted,
  },

  // COLOPHON
  colophon: {
    backgroundColor: COLOR.bg,
    color: COLOR.white,
    padding: 60,
    fontFamily: FONT_SANS,
    justifyContent: "center",
  },
  colophonBrand: {
    fontFamily: FONT_SERIF,
    fontSize: 28,
    letterSpacing: 4,
    color: COLOR.gold,
    textAlign: "center",
  },
  colophonDivider: {
    width: 1,
    height: 50,
    backgroundColor: COLOR.gold,
    alignSelf: "center",
    marginVertical: 30,
  },
  colophonLabel: {
    fontFamily: FONT_SANS,
    fontSize: 8,
    letterSpacing: 4,
    color: COLOR.muted,
    textAlign: "center",
    marginBottom: 6,
  },
  colophonValue: {
    fontFamily: FONT_SERIF,
    fontSize: 13,
    color: COLOR.white,
    textAlign: "center",
    marginBottom: 18,
  },
});

// ============================================================
// Helpers de rendu
// ============================================================
function getLocalized(d: DishRow, locale: Locale): { name: string; desc: string } {
  if (locale === "en") return { name: d.nameEn, desc: d.descEn };
  if (locale === "ja") return { name: d.nameJa, desc: d.descJa };
  return { name: d.nameFr, desc: d.descFr };
}

function getCategoryLabel(c: MenuCategory, locale: Locale): string {
  if (locale === "en" && c.labelEn) return c.labelEn;
  if (locale === "ja" && c.labelJa) return c.labelJa;
  return c.label;
}

type DishSectionProps = {
  category: MenuCategory;
  dishes: DishRow[];
  locale: Locale;
};

function DishSection({ category, dishes, locale }: DishSectionProps) {
  if (dishes.length === 0) return null;
  return (
    <Page size="A4" style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionEyebrow}>— ATMOSPHERE —</Text>
        <Text style={styles.sectionTitle}>{getCategoryLabel(category, locale)}</Text>
        <View style={styles.sectionRule} />
      </View>
      {dishes.map((d) => {
        const { name, desc } = getLocalized(d, locale);
        return (
          <View key={d.id} style={styles.dish} wrap={false}>
            <View style={styles.dishRow}>
              <Text style={styles.dishName}>{name}</Text>
              <View style={styles.dishDots} />
              <Text style={styles.dishPrice}>{d.price}</Text>
            </View>
            <Text style={styles.dishDesc}>{desc}</Text>
          </View>
        );
      })}
      <View style={styles.pageFooter} fixed>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages: tp }) => `${pageNumber} / ${tp}`}
        />
      </View>
    </Page>
  );
}

// ============================================================
// Document
// ============================================================
export type MenuPDFProps = {
  categories: MenuCategory[];
  dishes: DishRow[];
  locale: Locale;
  siteName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  hours: string;
  year: number;
};

export function MenuPDF({
  categories,
  dishes,
  locale,
  siteName,
  tagline,
  addressLine1,
  addressLine2,
  phone,
  hours,
  year,
}: MenuPDFProps) {
  const dishesByCategory = new Map<string, DishRow[]>();
  for (const c of categories) dishesByCategory.set(c.id, []);
  for (const d of dishes) {
    const list = dishesByCategory.get(d.categoryId);
    if (list) list.push(d);
  }

  const coverLabel =
    locale === "en" ? "THE MENU" : locale === "ja" ? "お品書き" : "LA CARTE";
  const colophonAddressLabel =
    locale === "en" ? "ADDRESS" : locale === "ja" ? "住所" : "ADRESSE";
  const colophonHoursLabel =
    locale === "en" ? "OPENING HOURS" : locale === "ja" ? "営業時間" : "HORAIRES";
  const colophonContactLabel =
    locale === "en" ? "RESERVATION" : locale === "ja" ? "ご予約" : "RÉSERVATION";
  const welcomeText =
    locale === "en"
      ? "A journey through Asia, reimagined by our chef. Every dish is a dialogue between Japan, Thailand and China, crafted with produce sourced daily in Abidjan."
      : locale === "ja"
        ? "日本、タイ、中国の伝統を紡ぐ、当店シェフによるアジアンフュージョン。アビジャンで毎日厳選された食材で織りなす一皿一皿をどうぞ。"
        : "Un voyage à travers l'Asie, réimaginé par notre chef. Chaque plat est un dialogue entre le Japon, la Thaïlande et la Chine, travaillé à partir de produits sélectionnés chaque jour à Abidjan.";

  return (
    <Document
      title={`${siteName} — ${coverLabel} ${year}`}
      author={siteName}
      subject="Restaurant Atmosphere Abidjan — Menu"
    >
      {/* ========== COVER ========== */}
      <Page size="A4" style={styles.cover}>
        <View style={styles.coverTop}>
          <Text style={styles.coverBrand}>ATMOSPHERE</Text>
          <Text style={styles.coverYear}>EST. {year}</Text>
        </View>

        <View style={styles.coverCenter}>
          <Text style={styles.coverEyebrow}>— {tagline.toUpperCase()} —</Text>
          <Text style={styles.coverTitle}>ATMOSPHERE</Text>
          <Text style={styles.coverSubtitle}>{coverLabel}</Text>
          <View style={styles.coverDivider} />
          <Text style={styles.coverLabel}>ABIDJAN · CÔTE D'IVOIRE</Text>
        </View>

        <View style={styles.coverBottom}>
          <Text style={styles.coverFooterText}>ASIAN FUSION</Text>
          <Text style={styles.coverFooterText}>FINE DINING</Text>
        </View>
      </Page>

      {/* ========== INTERIOR COVER ========== */}
      <Page size="A4" style={styles.interior}>
        <View style={styles.interiorHeader}>
          <Text style={styles.interiorBrand}>ATMOSPHERE</Text>
          <Text style={styles.interiorPage}>MENU {year}</Text>
        </View>

        <Text style={styles.interiorTitle}>{siteName}</Text>
        <Text style={styles.interiorSubtitle}>{tagline}</Text>
        <View style={styles.interiorDeco} />
        <Text style={styles.interiorBody}>{welcomeText}</Text>

        <View style={styles.interiorDeco} />
        <Text style={styles.interiorContact}>{addressLine1}</Text>
        <Text style={styles.interiorContact}>{addressLine2}</Text>
        <Text style={styles.interiorContact}>{phone}</Text>
        <Text style={styles.interiorContact}>{hours}</Text>
      </Page>

      {/* ========== SECTIONS ========== */}
      {categories.map((c) => (
        <DishSection
          key={c.id}
          category={c}
          dishes={dishesByCategory.get(c.id) ?? []}
          locale={locale}
        />
      ))}

      {/* ========== COLOPHON ========== */}
      <Page size="A4" style={styles.colophon}>
        <Text style={styles.colophonBrand}>ATMOSPHERE</Text>
        <View style={styles.colophonDivider} />

        <Text style={styles.colophonLabel}>{colophonAddressLabel}</Text>
        <Text style={styles.colophonValue}>{addressLine1}</Text>
        <Text style={styles.colophonValue}>{addressLine2}</Text>

        <View style={{ height: 18 }} />

        <Text style={styles.colophonLabel}>{colophonHoursLabel}</Text>
        <Text style={styles.colophonValue}>{hours}</Text>

        <View style={{ height: 18 }} />

        <Text style={styles.colophonLabel}>{colophonContactLabel}</Text>
        <Text style={styles.colophonValue}>{phone}</Text>

        <View style={styles.colophonDivider} />

        <Text
          style={{
            fontFamily: FONT_SANS,
            fontSize: 7,
            letterSpacing: 3,
            color: COLOR.muted,
            textAlign: "center",
          }}
        >
          © {year} {siteName.toUpperCase()} — {tagline.toUpperCase()}
        </Text>
      </Page>
    </Document>
  );
}
