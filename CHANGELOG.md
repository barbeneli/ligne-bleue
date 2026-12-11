# Historique des versions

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
