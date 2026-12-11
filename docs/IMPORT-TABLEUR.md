# Importer des données depuis un tableur

Pour les ligues dont la fédération ne publie pas de pages exploitables, ou pour démarrer vite, l'application importe le calendrier, les résultats, les effectifs et les équipes depuis un tableur : Excel, LibreOffice, Google Sheets ou un fichier CSV.

Réservé au staff connecté.

## Où le trouver

- **Tableau de bord** : carte « Importer depuis un tableur » (en bas de page).
- **Fiche d'une équipe** : bouton « Importer un tableur » des onglets **Effectif** et **Matchs**. L'équipe est alors présélectionnée.

## Comment faire

1. Téléchargez un modèle (boutons « Modèle matchs » / « Modèle effectif » dans l'application, ou fichiers `modele-*.csv` du dossier [`exemples/`](../exemples)) et remplissez-le. Vous pouvez aussi garder votre propre tableau : seuls les noms de colonnes comptent.
2. Dans votre tableur, sélectionnez le tableau **avec sa ligne d'en-têtes** et copiez-le.
3. Dans l'application, ouvrez l'import et collez dans la zone **Données**. Vous pouvez aussi choisir un fichier `.csv`.
4. Lisez l'aperçu : nombre de lignes reconnues, nouveautés, mises à jour, lignes ignorées et pourquoi, équipes qui seront créées.
5. Cliquez sur **Enregistrer**.

Un fichier Excel (`.xlsx`) ne peut pas être choisi directement : copiez-collez ses cellules, ou enregistrez-le d'abord en CSV (Fichier › Enregistrer sous › CSV).

Le type de tableau (matchs, effectif ou équipes) est détecté d'après les colonnes. Vous pouvez aussi le choisir dans la liste **Contenu**.

## Matchs (calendrier et résultats)

Une ligne par match.

| Colonne | Obligatoire | Exemples |
|---|---|---|
| `date` | oui | `2026-10-03`, `03/10/2026`, `3/10/26`, `3 octobre 2026`, `sam. 3 oct. 2026` |
| `domicile` | oui | nom de l'équipe, comme dans `club.config.js` |
| `exterieur` | oui | idem |
| `buts domicile` et `buts exterieur` | non (vide = match à venir) | `4` et `2` |
| ou `score` | non | `4-2`, `3-2 prol.`, `2-1 t.a.b.` |
| `decision` | non | vide, `prolongation`, `tirs au but` (ou `OT`, `SO`) |
| `heure` | non | `20:30`, `20h30` |
| `patinoire` | non | texte libre |
| `division` | non | nom ou identifiant d'une division de `club.config.js` |
| `video` | non | lien `https://…` |
| `notes`, `score par tiers`, `tirs domicile`, `tirs exterieur` | non | |

Les noms de colonnes ne tiennent pas compte des majuscules ni des accents (`Extérieur` = `exterieur`). Les équivalents anglais sont reconnus (`home`, `away`, `home score`…).

Un match déjà présent (même date, même domicile, même extérieur) est **mis à jour** : seules les cellules remplies remplacent les valeurs existantes. Les notes, tirs, scores par tiers et saisies de match ne sont pas effacés. Vous pouvez donc réimporter le même tableau chaque semaine avec les nouveaux scores.

Un match nul (`2-2` sans prolongation) compte selon le barème `points.tie` de `club.config.js`.

## Effectif

Une ligne par joueur ou joueuse.

| Colonne | Obligatoire | Exemples |
|---|---|---|
| `nom` | oui | `Exemple`, ou nom complet `Camille Exemple` |
| `prenom` | non | `Camille` (assemblé avec `nom`) |
| `equipe` | non | sinon, l'équipe choisie dans la liste de la fenêtre |
| `numero` | non | `12` |
| `poste` | non | `Att`, `Déf`, `Gard` (ou `A`, `D`, `G`, `F`, `C`, `Attaquant`, `Défenseur`, `Gardien`…) |
| `annee de naissance` | non | `2009`, ou une date complète (seule l'année est gardée) |
| `tir` | non | `G` / `D` (ou `Gauche`, `Droite`, `L`, `R`) |
| `MJ`, `B`, `A`, `Pen`, `+/-` | non | statistiques |

L'import **remplace l'effectif** de chaque équipe présente dans le tableau. Les observations, niveaux de surveillance et fiches « à surveiller » sont conservés.

## Équipes

Une ligne par équipe : `nom`, et si besoin `division` et `poule`. Utile pour un tournoi ou des matchs amicaux. Les équipes déjà déclarées dans `club.config.js` ne sont pas modifiées.

Lors d'un import de matchs ou d'effectif, une équipe inconnue est créée automatiquement. Vérifiez l'aperçu : une faute de frappe créerait une seconde équipe. Pour qu'une équipe soit reconnue, écrivez son nom comme dans `club.config.js`.

## Confidentialité

Un effectif contient souvent des **mineurs** (noms, années de naissance). Gardez vos fichiers sur votre ordinateur, ne les publiez pas sur GitHub ni sur le site Netlify.
