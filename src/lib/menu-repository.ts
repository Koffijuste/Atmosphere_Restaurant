/**
 * Repository du menu — Supabase Postgres.
 * Source de vérité pour :
 *  - la page publique /menu
 *  - le PDF téléchargeable
 *  - la nav (compte de plats par catégorie)
 *
 * Le contenu est éditable depuis /admin/menu (UI admin).
 * Les libellés multilingues sont stockés en colonnes (name_fr, name_en, name_ja).
 */
import { getSupabase } from "./supabase-server";
import type { Locale } from "@/i18n/translations";

const TABLE_CATEGORIES = "atmosphere_menu_categories";
const TABLE_DISHES = "atmosphere_dishes";

export type MenuCategory = {
  id: string;
  label: string;
  labelEn: string | null;
  labelJa: string | null;
  position: number;
};

export type DishRow = {
  id: string;
  categoryId: string;
  position: number;
  nameFr: string;
  nameEn: string;
  nameJa: string;
  descFr: string;
  descEn: string;
  descJa: string;
  price: string;
  imagePath: string | null;
};

type CategoryDbRow = {
  id: string;
  label: string;
  label_en: string | null;
  label_ja: string | null;
  position: number;
};

type DishDbRow = {
  id: string;
  category_id: string;
  position: number;
  name_fr: string;
  name_en: string;
  name_ja: string;
  desc_fr: string;
  desc_en: string;
  desc_ja: string;
  price: string;
  image_path: string | null;
};

function rowToCategory(r: CategoryDbRow): MenuCategory {
  return {
    id: r.id,
    label: r.label,
    labelEn: r.label_en,
    labelJa: r.label_ja,
    position: r.position,
  };
}

function rowToDish(r: DishDbRow): DishRow {
  return {
    id: r.id,
    categoryId: r.category_id,
    position: r.position,
    nameFr: r.name_fr,
    nameEn: r.name_en,
    nameJa: r.name_ja,
    descFr: r.desc_fr,
    descEn: r.desc_en,
    descJa: r.desc_ja,
    price: r.price,
    imagePath: r.image_path,
  };
}

/** Retourne le libellé localisé d'une catégorie. */
export function categoryLabel(c: MenuCategory, locale: Locale): string {
  if (locale === "en" && c.labelEn) return c.labelEn;
  if (locale === "ja" && c.labelJa) return c.labelJa;
  return c.label;
}

/** Retourne le nom/desc localisés d'un plat. */
export function dishLocalized(d: DishRow, locale: Locale): { name: string; desc: string } {
  if (locale === "en") return { name: d.nameEn, desc: d.descEn };
  if (locale === "ja") return { name: d.nameJa, desc: d.descJa };
  return { name: d.nameFr, desc: d.descFr };
}

export async function listMenu(): Promise<{
  categories: MenuCategory[];
  dishes: DishRow[];
}> {
  const sb = getSupabase();
  const [{ data: catData, error: catErr }, { data: dishData, error: dishErr }] = await Promise.all([
    sb.from(TABLE_CATEGORIES).select("*").order("position", { ascending: true }),
    sb.from(TABLE_DISHES).select("*").order("position", { ascending: true }),
  ]);
  if (catErr) throw catErr;
  if (dishErr) throw dishErr;
  return {
    categories: (catData ?? []).map(rowToCategory),
    dishes: (dishData ?? []).map(rowToDish),
  };
}

/**
 * Version "safe" de listMenu qui ne throw jamais : renvoie
 * `{ categories, dishes, error }`. À utiliser côté serveur pour
 * qu'une erreur Supabase (table absente, RLS, etc.) ne fasse pas
 * crasher la page /menu ou la home — on rend un état vide avec
 * un message clair au lieu d'un 500.
 */
export async function listMenuSafe(): Promise<{
  categories: MenuCategory[];
  dishes: DishRow[];
  error: string | null;
}> {
  try {
    const data = await listMenu();
    return { ...data, error: null };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[menu-repository] listMenuSafe error:", msg);
    return { categories: [], dishes: [], error: msg };
  }
}

// ============================================================
// Mutations (admin uniquement)
// ============================================================

export async function createCategory(input: {
  id: string;
  label: string;
  labelEn?: string | null;
  labelJa?: string | null;
  position?: number;
}): Promise<MenuCategory> {
  const { data, error } = await getSupabase()
    .from(TABLE_CATEGORIES)
    .insert({
      id: input.id,
      label: input.label,
      label_en: input.labelEn ?? null,
      label_ja: input.labelJa ?? null,
      position: input.position ?? 0,
    })
    .select("*")
    .single();
  if (error) throw error;
  return rowToCategory(data as CategoryDbRow);
}

export async function updateCategory(
  id: string,
  patch: Partial<{
    label: string;
    labelEn: string | null;
    labelJa: string | null;
    position: number;
  }>,
): Promise<MenuCategory | null> {
  const dbPatch: Record<string, unknown> = {};
  if (patch.label !== undefined) dbPatch.label = patch.label;
  if (patch.labelEn !== undefined) dbPatch.label_en = patch.labelEn;
  if (patch.labelJa !== undefined) dbPatch.label_ja = patch.labelJa;
  if (patch.position !== undefined) dbPatch.position = patch.position;
  const { data, error } = await getSupabase()
    .from(TABLE_CATEGORIES)
    .update(dbPatch)
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data ? rowToCategory(data as CategoryDbRow) : null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  const { error, count } = await getSupabase()
    .from(TABLE_CATEGORIES)
    .delete({ count: "exact" })
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}

export async function createDish(input: Omit<DishRow, "id"> & { id?: string }): Promise<DishRow> {
  const { data, error } = await getSupabase()
    .from(TABLE_DISHES)
    .insert({
      id: input.id,
      category_id: input.categoryId,
      position: input.position,
      name_fr: input.nameFr,
      name_en: input.nameEn,
      name_ja: input.nameJa,
      desc_fr: input.descFr,
      desc_en: input.descEn,
      desc_ja: input.descJa,
      price: input.price,
      image_path: input.imagePath,
    })
    .select("*")
    .single();
  if (error) throw error;
  return rowToDish(data as DishDbRow);
}

export async function updateDish(
  id: string,
  patch: Partial<Omit<DishRow, "id">>,
): Promise<DishRow | null> {
  const dbPatch: Record<string, unknown> = {};
  if (patch.categoryId !== undefined) dbPatch.category_id = patch.categoryId;
  if (patch.position !== undefined) dbPatch.position = patch.position;
  if (patch.nameFr !== undefined) dbPatch.name_fr = patch.nameFr;
  if (patch.nameEn !== undefined) dbPatch.name_en = patch.nameEn;
  if (patch.nameJa !== undefined) dbPatch.name_ja = patch.nameJa;
  if (patch.descFr !== undefined) dbPatch.desc_fr = patch.descFr;
  if (patch.descEn !== undefined) dbPatch.desc_en = patch.descEn;
  if (patch.descJa !== undefined) dbPatch.desc_ja = patch.descJa;
  if (patch.price !== undefined) dbPatch.price = patch.price;
  if (patch.imagePath !== undefined) dbPatch.image_path = patch.imagePath;
  const { data, error } = await getSupabase()
    .from(TABLE_DISHES)
    .update(dbPatch)
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data ? rowToDish(data as DishDbRow) : null;
}

export async function deleteDish(id: string): Promise<boolean> {
  const { error, count } = await getSupabase()
    .from(TABLE_DISHES)
    .delete({ count: "exact" })
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}
