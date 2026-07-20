-- ÉGLISE+ — Schéma de base de données (Postgres / Supabase)
-- Exécuter dans l'éditeur SQL de Supabase, dans l'ordre.

create extension if not exists "uuid-ossp";

-- 1. ÉGLISES (multi-tenant : chaque église a ses propres données)
create table churches (
  id uuid primary key default uuid_generate_v4(),
  nom text not null,
  logo_url text,
  theme text default 'default',
  created_at timestamptz default now()
);

-- 2. PROFILS UTILISATEURS (lié à auth.users de Supabase)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  church_id uuid references churches(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('administrateur','secretaire','pasteur')),
  photo_url text,
  created_at timestamptz default now()
);

-- 3. CULTES (services dominicaux)
create table cultes (
  id uuid primary key default uuid_generate_v4(),
  church_id uuid references churches(id) on delete cascade,
  date date not null,
  titre text not null,
  theme text,
  verset text,
  predicateur text,
  moderateur text,
  priere_ouverture text,
  priere_fermeture text,
  statut text default 'brouillon' check (statut in ('brouillon','archive')),
  created_by uuid references profiles(id),
  created_at timestamptz default now()
);

-- 4. PRÉSENCES
create table presences (
  id uuid primary key default uuid_generate_v4(),
  culte_id uuid references cultes(id) on delete cascade,
  hommes int default 0,
  femmes int default 0,
  jeunes_hommes int default 0,
  jeunes_femmes int default 0,
  garcons int default 0,
  filles int default 0,
  visiteurs_hommes int default 0,
  visiteurs_femmes int default 0
);

-- 5. FINANCES
create table finances (
  id uuid primary key default uuid_generate_v4(),
  culte_id uuid references cultes(id) on delete cascade,
  offrande numeric(12,2) default 0,
  dime numeric(12,2) default 0,
  offrande_action_grace numeric(12,2) default 0,
  offrande_speciale numeric(12,2) default 0,
  autres numeric(12,2) default 0
);

-- 6. ÉQUIPE DE CULTE (participants)
create table equipe_culte (
  id uuid primary key default uuid_generate_v4(),
  culte_id uuid references cultes(id) on delete cascade,
  role text not null, -- moderateur, choeur, musiciens, huissiers, media...
  nom text not null
);

-- 7. SERMONS
create table sermons (
  id uuid primary key default uuid_generate_v4(),
  church_id uuid references churches(id) on delete cascade,
  culte_id uuid references cultes(id) on delete set null,
  titre text not null,
  theme text,
  reference_biblique text,
  predicateur text,
  notes text,
  lecons_principales text,
  created_at timestamptz default now()
);

-- 8. MEMBRES
create table membres (
  id uuid primary key default uuid_generate_v4(),
  church_id uuid references churches(id) on delete cascade,
  nom_complet text not null,
  genre text check (genre in ('M','F')),
  date_naissance date,
  telephone text,
  adresse text,
  ministere text,
  baptise boolean default false,
  date_adhesion date,
  photo_url text,
  notes text,
  created_at timestamptz default now()
);

-- 9. VISITEURS
create table visiteurs (
  id uuid primary key default uuid_generate_v4(),
  church_id uuid references churches(id) on delete cascade,
  nom_complet text not null,
  genre text check (genre in ('M','F')),
  telephone text,
  adresse text,
  invite_par text,
  premiere_visite boolean default true,
  commentaires text,
  demandes_priere text,
  created_at timestamptz default now()
);

-- ============ SÉCURITÉ (Row Level Security) ============
alter table churches enable row level security;
alter table profiles enable row level security;
alter table cultes enable row level security;
alter table presences enable row level security;
alter table finances enable row level security;
alter table equipe_culte enable row level security;
alter table sermons enable row level security;
alter table membres enable row level security;
alter table visiteurs enable row level security;

-- Fonction utilitaire : l'église de l'utilisateur connecté
create or replace function auth_church_id() returns uuid as $$
  select church_id from profiles where id = auth.uid();
$$ language sql stable;

create or replace function auth_role() returns text as $$
  select role from profiles where id = auth.uid();
$$ language sql stable;

-- Isolation multi-tenant : chacun ne voit que les données de son église
create policy "lecture_membres_meme_eglise" on membres for select
  using (church_id = auth_church_id());
create policy "ecriture_membres_secretaire_admin" on membres for insert
  with check (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "modif_membres_secretaire_admin" on membres for update
  using (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "suppression_membres_admin" on membres for delete
  using (church_id = auth_church_id() and auth_role() = 'administrateur');

-- (Le même schéma de politique — lecture par l'église, écriture secrétaire/admin,
-- suppression admin seul — s'applique à visiteurs, cultes, presences, finances, sermons, equipe_culte.)
create policy "lecture_visiteurs" on visiteurs for select using (church_id = auth_church_id());
create policy "ecriture_visiteurs" on visiteurs for insert with check (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "modif_visiteurs" on visiteurs for update using (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "suppression_visiteurs" on visiteurs for delete using (church_id = auth_church_id() and auth_role() = 'administrateur');

create policy "lecture_cultes" on cultes for select using (church_id = auth_church_id());
create policy "ecriture_cultes" on cultes for insert with check (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "modif_cultes" on cultes for update using (church_id = auth_church_id() and auth_role() in ('administrateur','secretaire'));
create policy "suppression_cultes" on cultes for delete using (church_id = auth_church_id() and auth_role() = 'administrateur');

create policy "lecture_profiles" on profiles for select using (church_id = auth_church_id());
