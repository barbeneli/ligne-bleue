# Ligne Bleue

**Application de scouting pour le hockey sur glace**, pensée pour le staff d'une équipe : connaître rapidement les équipes adverses, préparer les matchs et partager l'essentiel avec les joueurs et joueuses.

Conçue pour le championnat Élite féminin de la Fédération française de hockey sur glace (FFHG), elle s'adapte à **toute ligue mineure** (féminine ou masculine, jeunes ou seniors, une ou plusieurs divisions, avec ou sans matchs nuls, tiers de 15 ou 20 minutes…) en modifiant un seul fichier : `club.config.js`.

> *English summary below.*

## Ce que fait l'application

- **Tableau de bord** : prochain adversaire, classements, derniers résultats (filtre par division), joueurs et joueuses adverses à surveiller avec suggestions automatiques.
- **Fiche de chaque équipe** :
  - **Aperçu** : chiffres clés, moyenne d'âge, face-à-face avec votre équipe ;
  - **Effectif**, **Lignes probables** (déduites des buts et passes), **Matchs** (avec liens vidéo) ;
  - **Analyse** : **Carte des tirs** et **Gardien(ne)** (zones de la cage où il ou elle encaisse), filtrables par match et par tiers ;
  - **Moments clés** (buts par tiers, fins de tiers, gardien(ne) sorti(e)), **Discipline** (pénalités par type et par joueur ou joueuse) et **Engagements** (par joueur ou joueuse, match, tiers et zone) ;
  - **Tactique** : fiche tactique, tableau tactique (symboles de coaching, rôles F1-F3 / D1-D2 / G, X et O, situations PP / PK / EV / SH / EN), notes privées du staff ;
  - **Fiche de match** : texte à copier ou fiche A4 à imprimer / enregistrer en PDF.
- **Accès privé** : les joueurs et joueuses se connectent avec leur nom de famille et un mot de passe d'équipe (lecture seule) ; le staff avec son e-mail. Sans connexion, la base ne renvoie aucune donnée.
- **Saisie de match** en direct ou sur replay, même sans réseau : tirs et buts placés sur la patinoire (avec le tireur ou la tireuse, facultatif), buts dans la cage, engagements (joueur ou joueuse, zone), validation tiers par tiers, transfert automatique en fin de match.
- **Coupe** (facultatif) : suivie à part, sans fausser les classements.
- **Import depuis un tableur** (Excel, LibreOffice, Google Sheets ou CSV) : calendrier, résultats, effectifs et équipes, avec aperçu avant enregistrement. Aucune fédération particulière n'est nécessaire.
- **Changement de saison** en un clic, saisons précédentes consultables.
- Sauvegarde / restauration, présence en temps réel, interface mobile.

## Captures d'écran

*Données de démonstration : équipes et joueuses fictives (configuration au féminin ; avec `gender: 'm'`, tous les textes passent au masculin).*

| Tableau de bord | Fiche d'une équipe adverse |
|---|---|
| ![Tableau de bord](docs/Captures/tableau-de-bord.png) | ![Fiche équipe](docs/Captures/fiche-equipe.png) |
| **Carte des tirs** | **Gardien(ne) : où il ou elle encaisse** |
| ![Carte des tirs](docs/Captures/carte-des-tirs.png) | ![Gardien(ne)](docs/Captures/gardienne.png) |
| **Moments clés** | **Tableau tactique** |
| ![Moments clés](docs/Captures/moments-cles.png) | ![Tableau tactique](docs/Captures/tableau-tactique.png) |

<p align="center"><img src="docs/Captures/saisie-de-match-mobile.png" alt="Saisie de match sur téléphone" width="300"><br><b>Saisie de match sur téléphone</b></p>

## Technique

- Une seule page HTML (`index.html`), sans compilation : HTML, CSS et JavaScript.
- Base de données et connexions : [Supabase](https://supabase.com) (offre gratuite suffisante), avec règles d'accès au niveau de la base (Row Level Security).
- Hébergement statique : [Netlify](https://www.netlify.com), GitHub Pages ou tout hébergeur de fichiers.

## Installation

Comptez environ 30 minutes, sans connaissances techniques particulières. Suivez **[docs/INSTALLATION.md](docs/INSTALLATION.md)**.

En résumé :
1. créer un projet Supabase et y lancer `schema.sql` (après y avoir mis vos e-mails staff et les noms des joueurs et joueuses) ;
2. créer le compte d'équipe (lecture seule) ;
3. copier `config.example.js` en `config.js` et y mettre l'adresse et la clé publique de votre projet ;
4. adapter `club.config.js` à votre club et à votre championnat (exemple de ligue mineure dans `exemples/`) ;
5. déposer `index.html`, `config.js` et `club.config.js` sur Netlify.

## Données

Le dépôt **ne contient aucune donnée** de joueur, de joueuse ou de club. Chaque club alimente sa propre base :
- **depuis un tableur**, pour n'importe quelle ligue : collez un tableau ou choisissez un fichier CSV (voir [docs/IMPORT-TABLEUR.md](docs/IMPORT-TABLEUR.md) et les modèles dans `exemples/`) ;
- à la main, avec les boutons « Modifier » et « + Ajouter » de l'application ;
- pour la FFHG : boutons « Mettre à jour » (coller une page FFHG) ou mise à jour automatique chaque semaine à partir de ses pages publiques (voir [docs/MISE-A-JOUR-FFHG.md](docs/MISE-A-JOUR-FFHG.md)).

Les données publiées par la FFHG restent la propriété de leurs auteurs : ne les ajoutez pas à ce dépôt. Les effectifs comprennent souvent des **mineurs** : gardez votre site privé et ne publiez jamais vos fichiers `.sql` de données ou vos sauvegardes.

## Licence

[GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0).

Vous pouvez utiliser, modifier et redistribuer l'application. Si vous mettez en ligne une version modifiée, vous devez en publier le code source sous la même licence.

Copyright (C) 2026 Barbara Ridel et les contributrices et contributeurs de Ligne Bleue.

## Contribuer

Les propositions sont les bienvenues : ouvrez une *issue* pour signaler un problème ou proposer une idée, ou une *pull request* avec vos modifications. Pensez à mettre à jour `CHANGELOG.md` et le numéro `APP_VERSION` dans `index.html`.

---

## English summary

**Ligne Bleue** is an ice hockey scouting web app for coaching staff: opponent profiles, standings, players to watch, shot maps, goalie scoring zones, key moments, discipline, a tactical whiteboard, printable match sheets, and live or replay game tracking (shots, goals, penalties, face-offs).

It is a single static HTML page backed by Supabase (database, authentication, row-level security, realtime). It was built for the French women's Élite league (FFHG) and can be adapted to any minor league (women's or men's, youth or senior, divisions/pools, points system and ties, period length) by editing `club.config.js`. Schedules, results, rosters and teams can be imported from any spreadsheet (Excel, LibreOffice, Google Sheets or CSV), so no specific federation is required. See `docs/INSTALLATION.md` (in French).

The repository contains no player or club data. Licensed under **AGPL-3.0**.
