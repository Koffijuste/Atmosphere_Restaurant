-- ============================================================
-- Schema : Atmosphere Resto — menu éditable
-- À exécuter dans l'éditeur SQL Supabase (rhacrknagjigthdjpkud)
-- Idempotent : on peut le relancer sans casser.
-- ============================================================

create table if not exists atmosphere_menu_categories (
  id text primary key,                -- slug stable : "entrees", "sushis"...
  label text not null,                -- libellé FR
  label_en text,                      -- libellé EN
  label_ja text,                      -- libellé JA
  position int not null default 0,    -- ordre d'affichage
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists atmosphere_dishes (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references atmosphere_menu_categories(id) on delete cascade,
  position int not null default 0,
  -- Libellés multilingues
  name_fr text not null,
  name_en text not null,
  name_ja text not null,
  desc_fr text not null,
  desc_en text not null,
  desc_ja text not null,
  price text not null,                 -- "6 500 F" — on garde en string pour supporter plusieurs devises
  image_path text,                     -- ex "/images/dish-sushi.jpg"
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists atmosphere_dishes_category_idx
  on atmosphere_dishes (category_id, position);

-- Trigger : updated_at auto
create or replace function atmosphere_set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists atmosphere_menu_categories_set_updated_at on atmosphere_menu_categories;
create trigger atmosphere_menu_categories_set_updated_at
  before update on atmosphere_menu_categories
  for each row execute function atmosphere_set_updated_at();

drop trigger if exists atmosphere_dishes_set_updated_at on atmosphere_dishes;
create trigger atmosphere_dishes_set_updated_at
  before update on atmosphere_dishes
  for each row execute function atmosphere_set_updated_at();

-- ============================================================
-- Seed : données actuelles (recopiées du fichier translations.ts)
-- Tu peux les éditer ensuite depuis /admin/menu.
-- ============================================================

insert into atmosphere_menu_categories (id, label, label_en, label_ja, position) values
  ('entrees',   'Entrées',   'Starters', '前菜',     1),
  ('sushis',    'Sushis',    'Sushi',    '寿司',     2),
  ('plats',     'Plats',     'Mains',    'メイン',   3),
  ('risottos',  'Risottos',  'Risottos', 'リゾット', 4),
  ('grillades', 'Grillades', 'Grills',   'グリル',   5),
  ('desserts',  'Desserts',  'Desserts', 'デザート', 6),
  ('cocktails', 'Cocktails', 'Cocktails','カクテル', 7),
  ('boissons',  'Boissons',  'Drinks',   'ドリンク', 8)
on conflict (id) do update set
  label = excluded.label,
  label_en = excluded.label_en,
  label_ja = excluded.label_ja,
  position = excluded.position;

insert into atmosphere_dishes (category_id, position, name_fr, name_en, name_ja, desc_fr, desc_en, desc_ja, price, image_path) values
  ('entrees', 1, 'Gyoza Signature', 'Signature Gyoza', 'シグネチャー ギョーザ',
    'Raviolis japonais croustillants, sauce ponzu maison',
    'Crispy Japanese dumplings, homemade ponzu sauce',
    '香ばしい日本の餃子、自家製ポン酢',
    '6 500 F', '/images/dish-entree.jpg'),
  ('entrees', 2, 'Tataki de Thon', 'Tuna Tataki', '鰹のタタキ',
    'Thon rouge saisi, sésame, wasabi frais',
    'Seared bluefin tuna, sesame, fresh wasabi',
    '炙りマグロ、芝麻、生わさび',
    '9 500 F', '/images/dish-sushi.jpg'),
  ('entrees', 3, 'Rouleaux de Printemps', 'Spring Rolls', '生春巻き',
    'Crevettes, mangue, herbes fraîches',
    'Shrimp, mango, fresh herbs',
    '海老、マンゴー、フレッシュハーブ',
    '5 000 F', '/images/dish-entree.jpg'),
  ('sushis', 1, 'Plateau Atmosphere', 'Atmosphere Platter', 'アトモスフィア盛合せ',
    '16 pièces : nigiri, maki, sashimi',
    '16 pieces: nigiri, maki, sashimi',
    '16 貫: 握り、巻物、刺身',
    '22 000 F', '/images/dish-sushi.jpg'),
  ('sushis', 2, 'Dragon Roll', 'Dragon Roll', 'ドラゴンロール',
    'Anguille, avocat, tobiko, sauce unagi',
    'Eel, avocado, tobiko, unagi sauce',
    '鰻、アボカド、とびこ、うなぎ sauce',
    '12 500 F', '/images/dish-sushi.jpg'),
  ('sushis', 3, 'California Deluxe', 'California Deluxe', 'カリフォルニア・デラックス',
    'Saumon, avocat, crabe, tobiko d''or',
    'Salmon, avocado, crab, golden tobiko',
    'サーモン、アボカド、蟹、金のとびこ',
    '9 800 F', '/images/dish-sushi.jpg'),
  ('plats', 1, 'Pad Thaï Royal', 'Royal Pad Thai', 'ロイヤル パッタイ',
    'Nouilles de riz sautées, crevettes, poulet',
    'Stir-fried rice noodles, shrimp, chicken',
    '焼きビーフン、海老、鶏肉',
    '11 500 F', '/images/dish-grill.jpg'),
  ('plats', 2, 'Curry Massaman', 'Massaman Curry', 'マッサマンカレー',
    'Bœuf mijoté, lait de coco, cacahuètes',
    'Slow-cooked beef, coconut milk, peanuts',
    'じっくり煮込んだ牛肉、ココナッツミルク、ピーナッツ',
    '13 000 F', '/images/dish-grill.jpg'),
  ('risottos', 1, 'Risotto Truffe & Or', 'Truffle & Gold Risotto', 'トリュフ&金箔リゾット',
    'Riz arborio, crème de truffe, feuilles d''or',
    'Arborio rice, truffle cream, gold leaf',
    'アルボリオ米、トリュフクリーム、金箔',
    '16 500 F', '/images/dish-risotto.jpg'),
  ('risottos', 2, 'Risotto aux Fruits de Mer', 'Seafood Risotto', 'シーフードリゾット',
    'Crevettes, calamars, safran de Kashmir',
    'Shrimp, calamari, Kashmir saffron',
    '海老、イカ、カシミールサフラン',
    '14 500 F', '/images/dish-risotto.jpg'),
  ('grillades', 1, 'Wagyu A5 Teppanyaki', 'A5 Wagyu Teppanyaki', 'A5 黒毛和牛 鉄板焼',
    'Bœuf wagyu grillé, sauce yakiniku',
    'Grilled wagyu beef, yakiniku sauce',
    '和牛グリル、焼き肉 sauce',
    '38 000 F', '/images/dish-grill.jpg'),
  ('grillades', 2, 'Black Cod Miso', 'Miso Black Cod', '味噌 黒鱈',
    'Cabillaud noir mariné 48h au miso',
    'Black cod marinated 48h in miso',
    '48 時間味噌漬けの黒鱈',
    '22 000 F', '/images/dish-grill.jpg'),
  ('desserts', 1, 'Moelleux au Chocolat', 'Chocolate Lava Cake', 'フォンダン ショコラ',
    'Cœur coulant, glace vanille de Madagascar',
    'Molten centre, Madagascar vanilla ice cream',
    'とろける中心、マダガスカル バニラ冰淇淋',
    '5 500 F', '/images/dish-dessert.jpg'),
  ('desserts', 2, 'Cookie Fait Maison', 'Homemade Cookie', '自家製クッキー',
    'Cookie tiède, pépites de chocolat noir 70%',
    'Warm cookie, 70% dark chocolate chips',
    '温かいクッキー、カカオ 70% チョコチップ',
    '3 500 F', '/images/dish-cookie.jpg'),
  ('desserts', 3, 'Matcha Cheesecake', 'Matcha Cheesecake', '抹茶チーズケーキ',
    'Thé matcha bio, biscuit sablé',
    'Organic matcha tea, shortbread crust',
    'オーガニック抹茶、サブレ',
    '4 500 F', '/images/dish-dessert.jpg'),
  ('cocktails', 1, 'Atmosphere Signature', 'Atmosphere Signature', 'アトモスフィア シグネチャー',
    'Gin, yuzu, fumée de bois de cerisier',
    'Gin, yuzu, cherry wood smoke',
    'ジン、柚子、桜の燻製',
    '6 500 F', '/images/dish-cocktail.jpg'),
  ('cocktails', 2, 'Golden Sakura', 'Golden Sakura', 'ゴールデン 桜',
    'Champagne, saké, feuille d''or',
    'Champagne, sake, gold leaf',
    'シャンパン、日本酒、金箔',
    '8 500 F', '/images/dish-cocktail.jpg'),
  ('cocktails', 3, 'Marseille Sunset', 'Marseille Sunset', 'マルセイユ サンセット',
    'Rhum, passion, gingembre, lime',
    'Rum, passion fruit, ginger, lime',
    'ラム、パッションフルーツ、生姜、ライム',
    '5 500 F', '/images/dish-cocktail.jpg'),
  ('boissons', 1, 'Thé Matcha Cérémonie', 'Ceremonial Matcha', ' ceremonial 抹茶',
    'Matcha bio d''Uji, préparation traditionnelle',
    'Organic Uji matcha, traditional preparation',
    '宇治オーガニック抹茶',
    '3 500 F', '/images/dish-cookie.jpg'),
  ('boissons', 2, 'Saké Junmai Premium', 'Junmai Premium Sake', '純米大吟醸プレミアム',
    'Saké japonais servi frais, 30cl',
    'Japanese sake, served chilled, 30cl',
    '冷酒 30cl',
    '12 000 F', '/images/dish-cocktail.jpg')
on conflict do nothing;
