# 🍣 Atmosphere Resto — Guide du menu

Ce document explique comment fonctionne le menu du site, où sont stockées les
données, et comment les modifier.

---

## 📍 Les 3 endroits où apparaît le menu

| Emplacement                      | Source des données                                        |
| -------------------------------- | --------------------------------------------------------- |
| `/#menu` (home page, tabs)       | Supabase **OU** fallback statique (i18n + `data/menu.ts`) |
| `/menu` (page complète)          | Supabase **OU** fallback statique                         |
| PDF téléchargeable (sur `/menu`) | Supabase (généré côté client via `@react-pdf/renderer`)   |

**Comportement** : si Supabase n'est pas encore configuré (table absente, clé
manquante), le site retombe automatiquement sur les 20 plats prédéfinis
(images + descriptions) qui sont dans le code. Comme ça, le visiteur voit
toujours un menu — même avant que tu aies exécuté le SQL.

---

## 🗄️ Étape 1 — Créer la DB (une seule fois)

Ouvre ton dashboard Supabase du projet `rhacrknagjigthdjpkud` :

```
https://supabase.com/dashboard/project/rhacrknagjigthdjpkud/sql/new
```

Copie-colle le contenu de `docs/menu-schema.sql` et exécute. Ça crée :

- La table `atmosphere_menu_categories` (8 catégories : Entrées, Sushis…)
- La table `atmosphere_dishes` (20 plats pré-remplis, multilingues)
- Les index + triggers
- Un seed de données initiales (équivalent à ce qui était en dur)

**Après ça**, le site passe automatiquement sur la DB et l'admin `/admin/menu`
devient fonctionnel.

---

## 🛠️ Étape 2 — Modifier un plat

### Option A — Via l'admin (recommandé)

URL : `http://localhost:8080/admin/menu`

1. Login : `atmosphere2024` (par défaut — changeable via `ADMIN_PASSWORD`)
2. Pour chaque plat, tu as 3 boutons :
   - **✏️ Crayon** → édition inline des 3 noms (FR/EN/JA), 3 descriptions, prix, image
   - **🗑️ Poubelle** → suppression
3. Bouton **+ Plat** en haut à droite → crée un nouveau plat (catégorie obligatoire)
4. Bouton **+ Catégorie** → crée une nouvelle catégorie

Les modifs sont **instantanées** : tu édites → clique Enregistrer → c'est en base
→ la page /#menu, /menu et le PDF reflètent tout de suite.

### Option B — Via SQL direct (bulk edits)

Si tu veux importer 50 plats d'un coup, va dans l'éditeur SQL Supabase :

```sql
-- Exemple : renommer "Gyoza Signature" partout
update atmosphere_dishes
set
  name_fr = 'Gyoza Signature Truffe',
  name_en = 'Truffle Signature Gyoza',
  price  = '7 500 F'
where name_fr = 'Gyoza Signature';

-- Changer la position d'un plat (affecte l'ordre)
update atmosphere_dishes
set position = 1
where id = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';

-- Déplacer un plat dans une autre catégorie
update atmosphere_dishes
set category_id = 'plats'
where name_fr = 'Pad Thaï Royal';

-- Supprimer tous les desserts (attention !)
delete from atmosphere_dishes
where category_id = 'desserts';
```

---

## 🖼️ Images des plats

Aujourd'hui, les images viennent de 4 fichiers JPG de base, optimisés en
`.webp` et `.avif` dans `public/images/`. Si tu ajoutes un nouveau plat, tu as
3 options :

### Option 1 — Réutiliser une image existante

Le champ `image_path` accepte n'importe quel chemin de `public/images/`. Les
plus courants :

- `/images/dish-entree.jpg`
- `/images/dish-sushi.jpg`
- `/images/dish-grill.jpg`
- `/images/dish-risotto.jpg`
- `/images/dish-dessert.jpg`
- `/images/dish-cocktail.jpg`
- `/images/dish-cookie.jpg`

### Option 2 — Ajouter une nouvelle image

1. Pose ton fichier dans `public/images/mon-plat.jpg`
2. (Recommandé) Génère les variantes WebP/AVIF responsive :
   ```bash
   npm run optimize:images
   ```
3. Renseigne `/images/mon-plat.jpg` dans le champ `image_path`

### Option 3 — Pas d'image

Laisse le champ vide → une image par défaut (`dish-sushi.jpg`) sera utilisée.

---

## 🌐 Multilingue (FR / EN / JA)

Chaque plat a **3 noms** et **3 descriptions** distincts (un par langue).
Tu peux tous les éditer depuis l'admin. Le site choisit automatiquement la
bonne traduction selon la langue active de l'utilisateur.

Pour ajouter une 4ᵉ langue, il faut :

1. Ajouter une colonne dans la table (ex: `name_de`, `desc_de`)
2. Ajouter une locale dans `src/i18n/translations.ts`
3. Ajouter le libellé dans `LOCALES`

---

## 📥 PDF téléchargeable

Le PDF est généré **côté client** dans le navigateur, à partir des données
actuelles. Pas de cache serveur : si tu modifies un plat, le PDF reflétera
les changements au prochain download.

Caractéristiques du PDF :

- Format A4
- 3 langues au choix (filename : `atmosphere-menu-fr.pdf` / `-en.pdf` / `-ja.pdf`)
- Cover luxueuse (fond noir, marque, gold) + page d'intro + 8 pages de
  sections + colophon final
- Fonts chargées depuis `/public/fonts/` pour matcher la typo du site
  (Cormorant Garamond + Inter)

Tu peux tester la génération sans aller sur le site :

1. Va sur `/menu`
2. Clique "Télécharger le menu (PDF)"
3. Le PDF se télécharge après ~1-2 secondes

---

## 🔧 Dépannage

### "⚠️ Connexion Supabase impossible" sur /admin/menu

Causes possibles :

1. Le SQL n'a pas été exécuté → lance `docs/menu-schema.sql`
2. `.env.local` est manquant → vérifie `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY`
3. La service_role key est incorrecte → régénère-la dans Supabase
   Settings → API

### Le site affiche les plats statiques, pas ceux de la DB

C'est normal **tant que tu n'as pas exécuté le SQL**. Dès que la table existe,
le site bascule automatiquement.

### Le PDF ne se télécharge pas

Ouvre la console navigateur (F12) et regarde l'erreur. Causes courantes :

- Une image référencée dans `image_path` n'existe pas → ajoute-la ou vide le champ
- Le navigateur bloque les téléchargements → autorise-les pour le site

---

## 📁 Fichiers liés au menu

| Fichier                                      | Rôle                                                 |
| -------------------------------------------- | ---------------------------------------------------- |
| `docs/menu-schema.sql`                       | SQL à exécuter une fois pour créer les tables + seed |
| `src/lib/menu-repository.ts`                 | Lecture / écriture (CRUD) Supabase                   |
| `src/routes/api/menu.ts`                     | API publique GET + admin POST catégories             |
| `src/routes/api/menu/$id.ts`                 | Admin PATCH/DELETE catégorie                         |
| `src/routes/api/menu/dish/index.ts`          | Admin POST plat                                      |
| `src/routes/api/menu/dish/$id.ts`            | Admin PATCH/DELETE plat                              |
| `src/routes/menu.tsx`                        | Page `/menu` (publique, avec fallback)               |
| `src/routes/admin/menu.tsx`                  | Page `/admin/menu` (éditeur CRUD)                    |
| `src/components/sections/MenuSection.tsx`    | Section `/#menu` de la home (avec fallback)          |
| `src/components/menu/MenuPDF.tsx`            | Document PDF (cover + sections + colophon)           |
| `src/components/menu/DownloadMenuButton.tsx` | Bouton de download du PDF                            |
| `src/data/menu.ts`                           | Données statiques (catégories, images — fallback)    |
| `src/i18n/translations.ts`                   | Libellés FR/EN/JA des catégories + plats statiques   |

---

## 🚀 Workflow résumé

1. **Une fois** : exécuter `docs/menu-schema.sql` dans Supabase
2. **À chaque modif** : aller sur `/admin/menu` → éditer → Enregistrer
3. **Vérifier** : ouvrir `/#menu` (home) ou `/menu` (page complète) → recharger
4. **Partager** : sur `/menu`, cliquer "Télécharger le menu (PDF)"
