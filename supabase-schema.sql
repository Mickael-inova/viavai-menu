-- =============================================
-- SCHEMA SUPABASE pour le Menu Digital Via Vai
-- =============================================

-- Table des catégories
create table categories (
  id text primary key,
  name_fr text not null,
  name_en text,
  sort_order int default 0,
  image_url text
);

-- Table des plats
create table dishes (
  id uuid primary key default gen_random_uuid(),
  category_id text references categories(id) on delete cascade,
  name_fr text not null,
  name_en text,
  description_fr text,
  description_en text,
  price numeric(6,2) not null,
  image_url text,
  allergens text[] default '{}',  -- ex: ['gluten','lactose','oeuf']
  available boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- Politiques RLS (lecture publique)
alter table categories enable row level security;
alter table dishes enable row level security;

create policy "Public read categories" on categories for select using (true);
create policy "Public read dishes" on dishes for select using (true);

-- =============================================
-- DONNÉES : Catégories
-- =============================================
insert into categories (id, name_fr, name_en, sort_order) values
('salades', 'Salades', 'Salads', 1),
('antipasti', 'Antipasti', 'Antipasti', 2),
('pates', 'Pâtes', 'Pasta', 3),
('pates-gratinees', 'Pâtes gratinées maison', 'Baked Pasta', 4),
('stuzzicheria', 'Stuzzicheria', 'Stuzzicheria', 5),
('pizzas', 'Pizzas', 'Pizzas', 6);

-- =============================================
-- DONNÉES : Plats (extrait réel de Via Vai)
-- =============================================
insert into dishes (category_id, name_fr, description_fr, price, allergens, sort_order) values
-- Salades
('salades', 'Parma', 'Jambon de Parme, tomates cerises, roquette, mozzarella di bufala', 16.00, array['lactose'], 1),
('salades', 'Caprese', 'Tomates, mozzarella, basilic', 13.00, array['lactose'], 2),
('salades', 'Caprese gourmet', 'Tomates, mozzarella di bufala, olives noires taggiasche, pistaches hachées', 15.50, array['lactose','fruits-coque'], 3),
('salades', 'Vegetariana', 'Salade, aubergines, courgettes, poivrons, tomates, concombres, maïs, roquette, carottes, pommes de terre, olives taggiasche', 14.00, array[]::text[], 4),
('salades', 'Grand-mère', 'Salade, tomates, maïs, lardons, croûtons, pommes de terre, roquette, carottes, œuf', 14.00, array['gluten','oeuf'], 5),
('salades', 'César', 'Salade, poulet, parmesan, pommes de terre, tomates, maïs, roquette, carottes', 15.50, array['lactose'], 6),
('salades', 'Norvégienne', 'Salade, tomates, concombre, roquette, carottes, saumon fumé, avocat, crevettes, sauce cocktail', 15.50, array['poisson','lactose'], 7),
('salades', 'Chèvre royal', 'Salade, tomates, maïs, concombre, carottes, roquette, toast au fromage de chèvre avec miel à la truffe, noix de pécan', 15.50, array['gluten','lactose','fruits-coque'], 8),

-- Antipasti
('antipasti', 'Fiore di zucca pastellato', 'Fleurs de courgette enrobées de pâte à frire', 8.00, array['gluten','crustaces','oeuf','lactose'], 1),
('antipasti', 'Panzerottini pomodoro mozzarella', 'Petits chaussons frits à la tomate et à la mozzarella', 7.50, array['gluten','crustaces','oeuf','lactose'], 2),
('antipasti', 'Arancini spinaci e provola', 'Petites boules de riz panées farcies aux épinards et au fromage', 8.00, array['gluten','crustaces','oeuf','lactose'], 3),
('antipasti', 'Carciofi panati', 'Artichauts panés', 7.50, array['gluten','crustaces','oeuf','lactose'], 4),
('antipasti', 'Olive all''Ascolana', 'Olives farcies à la viande et panées', 7.50, array['gluten','crustaces','oeuf','lactose'], 5),
('antipasti', 'Peperoncini cremosi', 'Poivrons panés farcis au fromage', 7.50, array['gluten','crustaces','oeuf','lactose'], 6),
('antipasti', 'Mozzarelle panate', 'Petites mozzarelles panées', 7.00, array[]::text[], 7),
('antipasti', 'Code di gambero in pastella', 'Scampis enrobés de pâte à frire', 8.00, array['gluten','crustaces','oeuf','lactose','mollusques'], 8),
('antipasti', 'Fritto misto di pesce', 'Friture mixte de poisson', 15.00, array['gluten','crustaces','poisson'], 9),
('antipasti', 'Ali di pollo arrosto', 'Ailes de poulet rôties', 8.50, array['gluten'], 10),
('antipasti', 'Pepite di pollo panate', 'Nuggets de poulet', 7.50, array['gluten','oeuf','lactose'], 11),

-- Pâtes (extrait)
('pates', 'Gnocchi sorrentina', 'Sauce tomate, mozzarella, basilic', 15.50, array['gluten','oeuf','lactose'], 1),
('pates', 'Gnocchi ai 4 formaggi', 'Crème, gorgonzola, taleggio, parmesan, pecorino', 15.50, array['gluten','oeuf','lactose'], 2),
('pates', 'Spaghetti alla carbonara', 'Lardons, jaune d''œuf, parmesan, pecorino', 16.00, array['gluten','oeuf','lactose'], 3),
('pates', 'Spaghetti al ragù bolognese', 'Ragoût de viande', 15.50, array['gluten','oeuf','celeri'], 4),
('pates', 'Penne amatriciana', 'Lardons, oignons, sauce tomate, pecorino', 16.00, array['gluten','oeuf','lactose'], 5),

-- Pâtes gratinées
('pates-gratinees', 'Cannelloni di carne', 'Farce à la viande, tomate, crème', 17.00, array['gluten','oeuf','lactose','celeri'], 1),
('pates-gratinees', 'Cannelloni ricotta e spinaci', 'Ricotta, épinards, sauce tomate, crème', 16.50, array['gluten','oeuf','lactose'], 2),
('pates-gratinees', 'Lasagne tradizionali', 'Ragoût de viande, béchamel, parmesan, mozzarella', 17.00, array['gluten','oeuf','lactose','celeri'], 3),

-- Stuzzicheria
('stuzzicheria', 'Puccia', 'Boule de pâte à pizza avec jambon et mozzarella', 7.00, array['gluten','lactose'], 1),
('stuzzicheria', 'Puccia burger', 'Boule de pâte à pizza avec salade, tomate, hamburger et œuf', 10.00, array['gluten','oeuf','lactose'], 2),
('stuzzicheria', 'Panzerotto (frit ou au four)', 'Chausson frit ou au four, avec tomate et mozzarella', 7.00, array['gluten','lactose'], 3),
('stuzzicheria', 'Arancino', 'Boule de riz panée farcie au ragoût, mozzarella et petits pois', 8.00, array['gluten','oeuf','lactose'], 4),
('stuzzicheria', 'Mozzarella in carrozza', 'Mozzarella panée', 7.00, array['gluten','oeuf','lactose'], 5),

-- Pizzas (extrait)
('pizzas', 'Margherita', 'Tomate, mozzarella, basilic, origan, huile d''olive', 13.00, array['gluten','lactose'], 1),
('pizzas', 'Margherita di bufala', 'Tomate, mozzarella di bufala, basilic, origan, huile d''olive', 16.00, array['gluten','lactose'], 2),
('pizzas', 'Diavola', 'Tomate, mozzarella, salami piquant, origan', 15.50, array['gluten','lactose'], 3),
('pizzas', '4 formaggi', 'Tomate, mozzarella, quatre fromages', 16.50, array['gluten','lactose'], 4),
('pizzas', 'Via vai', 'Mozzarella, mortadella, pistaches, stracciatella', 20.00, array['gluten','lactose','fruits-coque'], 5);
