# Historique des versions

## 3.4 – 18 décembre 2026
Interface revue :
- cartes et chiffres clés en clair, tableaux plus lisibles, noms d'équipes sans soulignement ;
- fiche équipe : onglets regroupés sur une seule ligne (Aperçu, Effectif, Matchs, Analyse, Tactique, Fiche de match), avec sous-onglets ;
- téléphone et tablette : en-tête compact et barre de navigation en bas (Accueil, Équipes, Saisie, Compte) ;
- thème clair, sombre ou automatique ;
- légende des niveaux de menace en haut de la liste des équipes.

## 3.3 – 11 décembre 2026
Import depuis un tableur, pour les ligues sans site fédéral exploitable :
- calendrier et résultats, effectifs, équipes ;
- copier-coller depuis Excel, LibreOffice ou Google Sheets, ou fichier CSV (séparateur `;`, `,` ou tabulation, encodage UTF-8 ou Windows) ;
- en-têtes reconnus en français ou en anglais, dates au format `2026-10-03`, `03/10/2026` ou `3 octobre 2026`, scores `4-2`, `3-2 prol.`, `2-1 t.a.b.` ;
- aperçu avant enregistrement, lignes ignorées expliquées, équipes inconnues créées automatiquement ;
- les matchs déjà présents sont mis à jour sans perdre notes, tirs ni scores par tiers ;
- modèles CSV téléchargeables dans l'application et dans `exemples/`.

Aussi : bandeau d'alerte si `club.config.js` est absent ou contient une erreur de frappe ; guide d'installation détaillé pour les débutants (téléchargement, éditeur de texte, mise à jour sur Netlify, dépannage).

## 3.2 – 11 décembre 2026
L'application s'adapte à toute ligue mineure, uniquement par `club.config.js` :
- textes au féminin ou au masculin (`gender`) ;
- divisions, poules ou conférences (`divisions`) ;
- barème de points, matchs nuls compris (`points`) ;
- nombre et durée des tiers (`periods`) : Moments clés, saisie de match et fiche s'adaptent ;
- nom de la fédération ou de la ligue, site vidéo et liens officiels facultatifs.

Un exemple de ligue mineure masculine est fourni dans `exemples/`.

## 3.1 – 11 décembre 2026
Première publication open source (licence AGPL-3.0).

Fonctionnalités incluses :
- tableau de bord : prochain adversaire, classements, joueurs et joueuses à surveiller, derniers résultats ;
- fiche équipe : Aperçu (chiffres clés, moyenne d'âge, face-à-face), Effectif, Lignes probables, Matchs, Carte des tirs, Gardien(ne) (buts encaissés par zone), Moments clés, Discipline, Tactique (fiche tactique, tableau tactique, notes du staff), Fiche de match (texte, PDF / impression) ;
- saisie de match en direct ou en replay : tirs, buts, pénalités, engagements, fin de match avec transfert vers le calendrier ;
- connexion des joueurs et joueuses (nom de famille + mot de passe d'équipe) et du staff (e-mail + mot de passe ou lien) ;
- sauvegarde / restauration, présence en temps réel, historique des versions.
