[MISE-A-JOUR-FFHG.md](https://github.com/user-attachments/files/36241158/MISE-A-JOUR-FFHG.md)
# Mettre à jour les données depuis le site de la FFHG

Ligne Bleue ne récupère pas les données toute seule : le site est statique et n'a pas de serveur. Les données officielles (calendrier, résultats, classements, effectifs, statistiques, feuilles de match) sont importées dans la base Supabase sous forme d'un fichier SQL que le staff lance dans **SQL Editor**.

Deux façons de produire ce fichier :

1. **Avec un assistant IA capable de naviguer** (c'est ainsi que l'application a été conçue) : une tâche programmée chaque semaine lit les pages publiques de hockeyfrance.com et produit un fichier `maj.sql`. Le modèle d'instructions est ci-dessous.
2. **Avec votre propre script** (Python, Node…) qui lit les mêmes pages et écrit les mêmes documents. Le format attendu est décrit plus bas.

Dans les deux cas, le fichier généré contient des données personnelles : ne le publiez pas.

## Modèle d'instructions pour une mise à jour hebdomadaire

Adaptez les éléments entre crochets, puis collez ce texte dans une tâche programmée (par exemple le lundi soir).

> Tu prépares la mise à jour hebdomadaire de l'application de scouting « Ligne Bleue » (table Supabase `public.docs(collection, id, data jsonb)`). Tu ne te connectes jamais à Supabase : tu produis UN fichier `maj.sql` que le staff lancera lui-même. Réponds en français.
>
> Équipes suivies : celles du fichier `club.config.js` [collez ici la liste `teams` et la table `ffhg` (club_e, equipe_id) de votre club].
>
> A. Calendrier et résultats : pour chaque équipe, page club FFHG `https://www.hockeyfrance.com/competitions/championnats-seniors/feminines/elite/clubs-engages/club/?club_e=<club_e>&id_compet=<saison>&equipe_id=<equipe_id>` ; relève date, domicile, extérieur, score (et « PRL » / « TAB »), heure, patinoire et l'identifiant de chaque rencontre jouée.
>
> B. Feuilles de match : pour chaque rencontre jouée, la page `/competitions/rencontre/<id>/` contient un élément `live-rencontre-container` dont l'attribut `:data` est du JSON (événements BUT, SANCTION, REMPLACANT avec leur temps en secondes).
>
> C. Classements officiels : page `classement-feminin-elite/?phase=<phase>`.
>
> D. Effectifs et statistiques individuelles : pages club et `statistiques-individuelles-feminin-elite/?phase=<phase>&page_p=<n>`.
>
> E. Écris `maj.sql` : upserts dans `public.docs` pour les collections `games`, `standings`, `roster`, `links` et `matchev` (format ci-dessous), relançable sans risque (`on conflict (collection,id) do update`).
>
> F. Envoie le fichier avec un résumé : nouveaux résultats, prochain match, ce qui n'a pas pu être relevé.

## Format des données (collection → document)

Toutes les données sont dans une seule table : `public.docs(collection text, id text, data jsonb, updated_at timestamptz)`, clé primaire `(collection, id)`.

| Collection | id | Contenu de `data` |
|---|---|---|
| `games` | libre (ex. `ff_2026-12-05_chambery_marseille`) | `{date:'AAAA-MM-JJ', home, away, lg:'A'/'B', hs, as (texte, vide si non joué), dec:''/'prl'/'tab', time, place, video, periods, note, src}` |
| `standings` | `A-Nord`, `A-Sud`, `B` | `{updated, rows:[{team, pts, gp, w, otw, otl, l, gf, ga, pen}]}` (ordre du classement) |
| `roster` | id d'équipe | `{updated, coach, pp:'buts/occasions', pk:'buts encaissés/occasions', note, players:[{num, name:'Prénom Nom', pos:'Att'/'Déf'/'Gard', born, shoots, gp, g, a, pim, pm, ppg, gaa, svp}]}` |
| `links` | id d'équipe | `{updated, goals:[{d, o (adversaire), t:'EG'/'SUP1'/'INF1'…, s (buteuse), n, a:[passeuses]}]}` |
| `matchev` | id de rencontre FFHG | `{date, lg, h, v, hs, vs, goals:[{t, s:'h'/'v', sit, p}], pens:[{t, s, m, p, ty}], en:[{k:'V'/'R', t, s}], src}` |

Les collections remplies depuis l'application (`players`, `notes`, `shots`, `netgoals`, `boards`, `scout`, `liveev`, `livesum`, `meta`…) ne doivent pas être écrasées par la mise à jour.

Exemple d'upsert :

```sql
insert into public.docs (collection, id, data) values
  ('standings', 'B', '{"updated":"2026-12-07","rows":[{"team":"montpellier","pts":15,"gp":5,"w":5,"otw":0,"otl":0,"l":0,"gf":75,"ga":2,"pen":6}]}'::jsonb)
on conflict (collection, id) do update set data = excluded.data, updated_at = now();
```

Respectez les conditions d'utilisation de hockeyfrance.com : espacez les requêtes et ne redistribuez pas les données récupérées.
