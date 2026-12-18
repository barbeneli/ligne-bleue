-- Ligne Bleue · structure de la base Supabase (site privé)
-- À exécuter dans Supabase > SQL Editor > New query > Run.
-- Peut être relancé sans risque (par exemple après avoir modifié les listes en bas).

-- 1. Une table unique pour toutes les données de l'app
create table if not exists public.docs (
  collection text not null,          -- games, players, scout, standings, roster, notes, shots, meta, custom
  id         text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);

-- 2. Qui a accès
create table if not exists public.staff    (email text primary key);  -- peut tout modifier
create table if not exists public.lecteurs (email text primary key);  -- compte d'équipe partagé (lecture seule)
create table if not exists public.joueuses (nom   text primary key);  -- noms de famille autorisés à se connecter (joueurs et joueuses ; nom de table historique)

alter table public.docs     enable row level security;
alter table public.staff    enable row level security;
alter table public.lecteurs enable row level security;
alter table public.joueuses enable row level security;   -- aucune règle : illisible depuis le site

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff
                 where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.is_lecteur() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.lecteurs
                 where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- Vérifie un nom de famille saisi à la connexion (répond seulement oui / non)
create or replace function public.verifier_joueuse(p_nom text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.joueuses where nom = lower(p_nom));
$$;
revoke all on function public.verifier_joueuse(text) from public;
grant execute on function public.verifier_joueuse(text) to authenticated;  -- vérifié après le mot de passe de l'équipe

-- Rôle de la personne connectée : 'staff', 'lecteur' ou null
create or replace function public.mon_role() returns text
language sql stable security definer set search_path = public as $$
  select case when public.is_staff() then 'staff'
              when public.is_lecteur() then 'lecteur' end;
$$;
revoke all on function public.mon_role() from public;
grant execute on function public.mon_role() to authenticated;

-- Droits d'accès explicites (les règles ci-dessous filtrent ensuite ligne par ligne)
grant usage on schema public to anon, authenticated;
revoke all on public.docs, public.staff, public.lecteurs, public.joueuses from anon;
grant select, insert, update, delete on public.docs to authenticated;
grant select on public.staff, public.lecteurs to authenticated;

-- 3. Règles d'accès aux données
-- Lecture : uniquement les personnes connectées (compte d'équipe ou staff).
-- Les notes internes : staff uniquement.
drop policy if exists "lecture publique" on public.docs;
drop policy if exists "lecture connectee" on public.docs;
create policy "lecture connectee" on public.docs
  for select to authenticated
  using ((public.is_staff() or public.is_lecteur())
         and (collection <> 'notes' or public.is_staff()));

-- Écriture (ajout, modification, suppression) : staff uniquement
drop policy if exists "ecriture staff" on public.docs;
create policy "ecriture staff" on public.docs
  for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

-- Chaque personne connectée peut vérifier son propre rôle
drop policy if exists "voir sa ligne staff" on public.staff;
create policy "voir sa ligne staff" on public.staff
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
drop policy if exists "voir sa ligne lecteur" on public.lecteurs;
create policy "voir sa ligne lecteur" on public.lecteurs
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 4. Mises à jour en direct
do $$
begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null;
end $$;

-- 5. VOS LISTES (à adapter, puis Run)

-- E-mails du staff (une ligne par personne)
insert into public.staff (email) values
  ('prenom.nom@exemple.fr')          -- remplacez par les adresses du staff
on conflict do nothing;

-- Compte d'équipe partagé par les joueurs et joueuses (créé dans Authentication > Users, voir docs/INSTALLATION.md)
insert into public.lecteurs (email) values
  ('equipe@exemple.fr')            -- même adresse que teamEmail dans config.js
on conflict do nothing;

-- Noms de famille des joueurs et joueuses autorisés à se connecter (en minuscules, sans accents ni espaces)
-- Exemple : ('dupont'), ('martin')
insert into public.joueuses (nom) values
  ('dupont'), ('martin')
on conflict do nothing;

-- Pour retirer un joueur ou une joueuse : delete from public.joueuses where nom = 'nom';
