import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/Badge";
import { dishLocalized, type DishRow, type MenuCategory } from "@/lib/menu-repository";

type MenuResponse = {
  categories: MenuCategory[];
  dishes: DishRow[];
  error: string | null;
};

async function fetchMenu(): Promise<MenuResponse> {
  const res = await fetch("/api/menu");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const Route = createFileRoute("/admin/menu")({
  component: AdminMenu,
});

const EMPTY_DISH = {
  categoryId: "",
  position: 0,
  nameFr: "",
  nameEn: "",
  nameJa: "",
  descFr: "",
  descEn: "",
  descJa: "",
  price: "",
  imagePath: "",
};

function AdminMenu() {
  const t = useT();
  const router = useRouter();
  const queryClient = useQueryClient();

  // Auth check
  const [authChecked, setAuthChecked] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/login", { credentials: "include" });
        const data = (await res.json()) as { authenticated?: boolean };
        if (cancelled) return;
        if (!data.authenticated) {
          router.navigate({ to: "/admin/login" });
          return;
        }
        setAuthChecked(true);
      } catch {
        router.navigate({ to: "/admin/login" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const { data, isLoading, error } = useQuery<MenuResponse>({
    queryKey: ["menu", "admin"],
    queryFn: fetchMenu,
    enabled: authChecked,
  });

  // ============ CATEGORY EDIT STATE ============
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryDraft, setCategoryDraft] = useState<{
    label: string;
    labelEn: string;
    labelJa: string;
    position: number;
  }>({ label: "", labelEn: "", labelJa: "", position: 0 });

  const startEditCategory = (c: MenuCategory) => {
    setEditingCategoryId(c.id);
    setCategoryDraft({
      label: c.label,
      labelEn: c.labelEn ?? "",
      labelJa: c.labelJa ?? "",
      position: c.position,
    });
  };

  const saveCategory = async (id: string) => {
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          label: categoryDraft.label,
          labelEn: categoryDraft.labelEn || null,
          labelJa: categoryDraft.labelJa || null,
          position: categoryDraft.position,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      toast.success("Catégorie mise à jour");
      setEditingCategoryId(null);
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch {
      toast.error("Erreur réseau");
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm(`Supprimer la catégorie "${id}" et tous ses plats ?`)) return;
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("delete failed");
      toast.success("Catégorie supprimée");
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch {
      toast.error("Erreur réseau");
    }
  };

  // ============ DISH EDIT STATE ============
  const [editingDishId, setEditingDishId] = useState<string | null>(null);
  const [dishDraft, setDishDraft] = useState<typeof EMPTY_DISH>(EMPTY_DISH);

  const startEditDish = (d: DishRow) => {
    setEditingDishId(d.id);
    setDishDraft({
      categoryId: d.categoryId,
      position: d.position,
      nameFr: d.nameFr,
      nameEn: d.nameEn,
      nameJa: d.nameJa,
      descFr: d.descFr,
      descEn: d.descEn,
      descJa: d.descJa,
      price: d.price,
      imagePath: d.imagePath ?? "",
    });
  };

  const saveDish = async (id: string) => {
    try {
      const res = await fetch(`/api/menu/dish/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          categoryId: dishDraft.categoryId,
          position: dishDraft.position,
          nameFr: dishDraft.nameFr,
          nameEn: dishDraft.nameEn,
          nameJa: dishDraft.nameJa,
          descFr: dishDraft.descFr,
          descEn: dishDraft.descEn,
          descJa: dishDraft.descJa,
          price: dishDraft.price,
          imagePath: dishDraft.imagePath || null,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      toast.success("Plat mis à jour");
      setEditingDishId(null);
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch {
      toast.error("Erreur réseau");
    }
  };

  const deleteDish = async (id: string) => {
    if (!confirm("Supprimer ce plat ?")) return;
    try {
      const res = await fetch(`/api/menu/dish/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("delete failed");
      toast.success("Plat supprimé");
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch {
      toast.error("Erreur réseau");
    }
  };

  // ============ NEW DISH ============
  const [newDishOpen, setNewDishOpen] = useState(false);
  const [newDish, setNewDish] = useState<typeof EMPTY_DISH>(EMPTY_DISH);

  const onCreateDish = useCallback(async () => {
    if (!newDish.categoryId || !newDish.nameFr) {
      toast.error("ID catégorie et nom FR requis");
      return;
    }
    try {
      const res = await fetch("/api/menu/dish", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          categoryId: newDish.categoryId,
          position: newDish.position,
          nameFr: newDish.nameFr,
          nameEn: newDish.nameEn || newDish.nameFr,
          nameJa: newDish.nameJa || newDish.nameFr,
          descFr: newDish.descFr,
          descEn: newDish.descEn || newDish.descFr,
          descJa: newDish.descJa || newDish.descFr,
          price: newDish.price,
          imagePath: newDish.imagePath || null,
        }),
      });
      if (!res.ok) throw new Error("create failed");
      toast.success("Plat créé");
      setNewDish(EMPTY_DISH);
      setNewDishOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch {
      toast.error("Erreur réseau");
    }
  }, [newDish, queryClient]);

  // ============ NEW CATEGORY ============
  const [newCatOpen, setNewCatOpen] = useState(false);
  const [newCat, setNewCat] = useState({
    id: "",
    label: "",
    labelEn: "",
    labelJa: "",
    position: 0,
  });

  const onCreateCategory = useCallback(async () => {
    if (!newCat.id || !newCat.label) {
      toast.error("ID et label FR requis");
      return;
    }
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          id: newCat.id,
          label: newCat.label,
          labelEn: newCat.labelEn || null,
          labelJa: newCat.labelJa || null,
          position: newCat.position,
        }),
      });
      if (!res.ok) {
        const detail = await res.json().catch(() => ({}));
        throw new Error(detail?.error ?? "create failed");
      }
      toast.success("Catégorie créée");
      setNewCat({ id: "", label: "", labelEn: "", labelJa: "", position: 0 });
      setNewCatOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["menu"] });
    } catch (e) {
      toast.error(`Erreur : ${(e as Error).message}`);
    }
  }, [newCat, queryClient]);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        …
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {t.admin.dashboard}
            </Link>
            <span className="hidden h-4 w-px bg-border sm:inline" aria-hidden="true" />
            <h1 className="text-lg tracking-widest gold-gradient-text">Menu</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              to="/menu"
              target="_blank"
              className="text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
            >
              ↗ {t.menu.eyebrow}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Catégories et plats sont stockés dans Supabase et utilisés par la page{" "}
            <Link to="/menu" className="text-gold underline">
              /menu
            </Link>{" "}
            et le PDF téléchargeable.
          </p>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setNewCatOpen((o) => !o)}
            >
              {newCatOpen ? <X size={14} className="mr-1" /> : <Plus size={14} className="mr-1" />}
              Catégorie
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setNewDishOpen((o) => !o)}
              className="bg-gold text-primary-foreground hover:bg-gold/90"
            >
              {newDishOpen ? <X size={14} className="mr-1" /> : <Plus size={14} className="mr-1" />}
              Plat
            </Button>
          </div>
        </div>

        {/* NEW CATEGORY */}
        {newCatOpen && (
          <div className="mb-6 rounded-sm border border-gold/30 bg-gold/5 p-5">
            <h2 className="mb-3 text-sm uppercase tracking-widest text-gold">Nouvelle catégorie</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="id (kebab-case, ex: poke-bowls)"
                value={newCat.id}
                onChange={(e) => setNewCat((c) => ({ ...c, id: e.target.value }))}
              />
              <Input
                placeholder="Label FR"
                value={newCat.label}
                onChange={(e) => setNewCat((c) => ({ ...c, label: e.target.value }))}
              />
              <Input
                placeholder="Label EN (optionnel)"
                value={newCat.labelEn}
                onChange={(e) => setNewCat((c) => ({ ...c, labelEn: e.target.value }))}
              />
              <Input
                placeholder="Label JA (optionnel)"
                value={newCat.labelJa}
                onChange={(e) => setNewCat((c) => ({ ...c, labelJa: e.target.value }))}
              />
              <Input
                type="number"
                placeholder="Position"
                value={newCat.position}
                onChange={(e) =>
                  setNewCat((c) => ({ ...c, position: Number(e.target.value) || 0 }))
                }
              />
            </div>
            <div className="mt-3 flex justify-end">
              <Button type="button" size="sm" onClick={onCreateCategory}>
                <Check size={14} className="mr-1" />
                Créer
              </Button>
            </div>
          </div>
        )}

        {/* NEW DISH */}
        {newDishOpen && data && (
          <div className="mb-6 rounded-sm border border-gold/30 bg-gold/5 p-5">
            <h2 className="mb-3 text-sm uppercase tracking-widest text-gold">Nouveau plat</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                className="h-9 rounded-sm border border-border bg-transparent px-3 text-sm"
                value={newDish.categoryId}
                onChange={(e) => setNewDish((d) => ({ ...d, categoryId: e.target.value }))}
              >
                <option value="">— Catégorie —</option>
                {data.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <Input
                placeholder="Prix (ex: 6 500 F)"
                value={newDish.price}
                onChange={(e) => setNewDish((d) => ({ ...d, price: e.target.value }))}
              />
              <Input
                placeholder="Nom FR"
                value={newDish.nameFr}
                onChange={(e) => setNewDish((d) => ({ ...d, nameFr: e.target.value }))}
              />
              <Input
                placeholder="Nom EN"
                value={newDish.nameEn}
                onChange={(e) => setNewDish((d) => ({ ...d, nameEn: e.target.value }))}
              />
              <Input
                placeholder="Nom JA"
                value={newDish.nameJa}
                onChange={(e) => setNewDish((d) => ({ ...d, nameJa: e.target.value }))}
              />
              <Input
                placeholder="Image path (optionnel, ex: /images/dish-sushi.jpg)"
                value={newDish.imagePath}
                onChange={(e) => setNewDish((d) => ({ ...d, imagePath: e.target.value }))}
              />
              <Textarea
                rows={2}
                placeholder="Description FR"
                value={newDish.descFr}
                onChange={(e) => setNewDish((d) => ({ ...d, descFr: e.target.value }))}
              />
              <Textarea
                rows={2}
                placeholder="Description EN"
                value={newDish.descEn}
                onChange={(e) => setNewDish((d) => ({ ...d, descEn: e.target.value }))}
              />
              <Textarea
                rows={2}
                placeholder="Description JA"
                value={newDish.descJa}
                onChange={(e) => setNewDish((d) => ({ ...d, descJa: e.target.value }))}
              />
            </div>
            <div className="mt-3 flex justify-end">
              <Button type="button" size="sm" onClick={onCreateDish}>
                <Check size={14} className="mr-1" />
                Créer
              </Button>
            </div>
          </div>
        )}

        {isLoading && <p className="text-sm text-muted-foreground">…</p>}

        {/* Erreur Supabase — table absente / clé manquante / RLS */}
        {data?.error && (
          <div className="mb-6 rounded-sm border border-amber-500/30 bg-amber-500/5 p-5">
            <h2 className="mb-2 text-sm font-semibold text-amber-300">
              ⚠️ Connexion Supabase impossible
            </h2>
            <p className="mb-3 text-sm text-amber-200/80">
              <code className="rounded bg-amber-500/10 px-1 py-0.5 text-xs">{data.error}</code>
            </p>
            <div className="text-xs text-amber-200/70">
              <p className="mb-2">Causes probables :</p>
              <ul className="ml-4 list-disc space-y-1">
                <li>
                  Les tables <code>atmosphere_menu_categories</code> et{" "}
                  <code>atmosphere_dishes</code> n'existent pas encore dans Supabase.
                </li>
                <li>
                  Les variables d'env <code>SUPABASE_URL</code> et{" "}
                  <code>SUPABASE_SERVICE_ROLE_KEY</code> sont absentes ou incorrectes dans{" "}
                  <code>.env.local</code>.
                </li>
              </ul>
              <p className="mt-3">
                → Exécute le fichier{" "}
                <code className="rounded bg-amber-500/10 px-1 py-0.5 text-xs">
                  docs/menu-schema.sql
                </code>{" "}
                dans l'éditeur SQL de Supabase, puis recharge la page.
              </p>
            </div>
          </div>
        )}

        {error && !data?.error && (
          <p className="mb-6 rounded-sm border border-rose-500/30 bg-rose-500/5 px-3 py-2 text-sm text-rose-300">
            {String((error as Error).message)}
          </p>
        )}

        {data && (
          <div className="space-y-8">
            {data.categories.map((cat) => {
              const dishes = data.dishes.filter((d) => d.categoryId === cat.id);
              const isEditing = editingCategoryId === cat.id;

              return (
                <div key={cat.id} className="rounded-sm border border-border bg-card p-5">
                  {/* HEADER CATÉGORIE */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                    <div className="flex-1 min-w-0">
                      {isEditing ? (
                        <div className="grid gap-2 sm:grid-cols-4">
                          <Input
                            value={categoryDraft.label}
                            onChange={(e) =>
                              setCategoryDraft((d) => ({ ...d, label: e.target.value }))
                            }
                            placeholder="Label FR"
                          />
                          <Input
                            value={categoryDraft.labelEn}
                            onChange={(e) =>
                              setCategoryDraft((d) => ({ ...d, labelEn: e.target.value }))
                            }
                            placeholder="Label EN"
                          />
                          <Input
                            value={categoryDraft.labelJa}
                            onChange={(e) =>
                              setCategoryDraft((d) => ({ ...d, labelJa: e.target.value }))
                            }
                            placeholder="Label JA"
                          />
                          <Input
                            type="number"
                            value={categoryDraft.position}
                            onChange={(e) =>
                              setCategoryDraft((d) => ({
                                ...d,
                                position: Number(e.target.value) || 0,
                              }))
                            }
                            placeholder="Position"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl font-medium">{cat.label}</h2>
                          {cat.labelEn && <Badge variant="outline">{cat.labelEn}</Badge>}
                          {cat.labelJa && <Badge variant="outline">{cat.labelJa}</Badge>}
                          <Badge variant="gold" className="ml-2">
                            #{cat.position}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            · {dishes.length} plat{dishes.length > 1 ? "s" : ""}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {isEditing ? (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => saveCategory(cat.id)}
                            className="h-8 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                          >
                            <Check size={14} />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingCategoryId(null)}
                            className="h-8"
                          >
                            <X size={14} />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => startEditCategory(cat)}
                            className="h-8"
                          >
                            <Pencil size={14} />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => deleteCategory(cat.id)}
                            className="h-8 border-rose-500/40 text-rose-300 hover:bg-rose-500/10"
                          >
                            <Trash2 size={14} />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* PLATS */}
                  <ul className="space-y-3">
                    {dishes.map((d) => {
                      const isDishEditing = editingDishId === d.id;
                      const { name } = dishLocalized(d, t.locale);
                      return (
                        <li
                          key={d.id}
                          className="rounded-sm border border-border bg-background/40 p-4"
                        >
                          {isDishEditing ? (
                            <div className="grid gap-2">
                              <div className="grid gap-2 sm:grid-cols-3">
                                <Input
                                  value={dishDraft.nameFr}
                                  onChange={(e) =>
                                    setDishDraft((x) => ({ ...x, nameFr: e.target.value }))
                                  }
                                  placeholder="Nom FR"
                                />
                                <Input
                                  value={dishDraft.nameEn}
                                  onChange={(e) =>
                                    setDishDraft((x) => ({ ...x, nameEn: e.target.value }))
                                  }
                                  placeholder="Nom EN"
                                />
                                <Input
                                  value={dishDraft.nameJa}
                                  onChange={(e) =>
                                    setDishDraft((x) => ({ ...x, nameJa: e.target.value }))
                                  }
                                  placeholder="Nom JA"
                                />
                              </div>
                              <div className="grid gap-2 sm:grid-cols-2">
                                <Input
                                  value={dishDraft.price}
                                  onChange={(e) =>
                                    setDishDraft((x) => ({ ...x, price: e.target.value }))
                                  }
                                  placeholder="Prix"
                                />
                                <Input
                                  value={dishDraft.imagePath}
                                  onChange={(e) =>
                                    setDishDraft((x) => ({ ...x, imagePath: e.target.value }))
                                  }
                                  placeholder="Image path"
                                />
                              </div>
                              <Textarea
                                rows={2}
                                value={dishDraft.descFr}
                                onChange={(e) =>
                                  setDishDraft((x) => ({ ...x, descFr: e.target.value }))
                                }
                                placeholder="Description FR"
                              />
                              <Textarea
                                rows={2}
                                value={dishDraft.descEn}
                                onChange={(e) =>
                                  setDishDraft((x) => ({ ...x, descEn: e.target.value }))
                                }
                                placeholder="Description EN"
                              />
                              <Textarea
                                rows={2}
                                value={dishDraft.descJa}
                                onChange={(e) =>
                                  setDishDraft((x) => ({ ...x, descJa: e.target.value }))
                                }
                                placeholder="Description JA"
                              />
                              <div className="flex justify-end gap-2">
                                <Button
                                  type="button"
                                  size="sm"
                                  onClick={() => saveDish(d.id)}
                                  className="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                                >
                                  <Check size={14} className="mr-1" />
                                  Enregistrer
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setEditingDishId(null)}
                                >
                                  <X size={14} className="mr-1" />
                                  Annuler
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-baseline gap-3">
                                  <h3 className="font-serif text-lg font-semibold">{name}</h3>
                                  <span className="text-sm text-gold">{d.price}</span>
                                </div>
                                <p className="mt-1 text-xs italic text-muted-foreground">
                                  {d.descFr}
                                </p>
                                {d.imagePath && (
                                  <p className="mt-1 text-[10px] text-muted-foreground">
                                    {d.imagePath}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => startEditDish(d)}
                                  className="h-8"
                                >
                                  <Pencil size={14} />
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => deleteDish(d.id)}
                                  className="h-8 border-rose-500/40 text-rose-300 hover:bg-rose-500/10"
                                >
                                  <Trash2 size={14} />
                                </Button>
                              </div>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
