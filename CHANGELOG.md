# Historique des versions

## 3.8 – 18 décembre 2026
Audit de sécurité et d'accessibilité :
- le nom de famille n'est vérifié qu'après le mot de passe d'équipe : impossible de tester des noms sans ce mot de passe (`schema.sql` ne donne plus l'accès à la vérification sans connexion) ;
- le lien de connexion staff ne crée plus de compte pour une adresse inconnue ; le guide conseille de désactiver les inscriptions dans Supabase ;
- la bibliothèque Supabase est vérifiée par empreinte (SRI) ;
- nouveau fichier `_headers` pour Netlify : protection contre l'affichage dans une autre page, politique de sécurité du contenu (CSP), etc. ;
- contrastes et libellés corrigés pour les lecteurs d'écran.

## 3.7 – 18 décembre 2026
- **Changement de saison** (carte « Saisons » du tableau de bord, staff) : sauvegarde téléchargée automatiquement, puis archivage des matchs, tirs, cages, saisies, feuilles de match, classements et effectifs ; la nouvelle saison repart à vide. Notes du staff, tactique, joueurs et joueuses à surveiller, équipes ajoutées et ligne prioritaire sont conservés. Option pour effacer les numéros corrigés à la main.
- **Saisons archivées** consultables en lecture seule, avec retour en un clic à la saison en cours.

## 3.6 – 18 décembre 2026
- **Saisie hors connexion** : sans réseau (patinoire mal couverte), les actions sont gardées sur le téléphone et envoyées automatiquement au retour du réseau. Un indicateur « en attente » s'affiche en haut de l'écran. Ne fermez pas la page tant qu'il reste des actions en attente.
- **Tireur ou tireuse** (facultatif) sur les tirs et buts de votre équipe pendant la saisie ; Analyse › Carte des tirs : tableau par tireur ou tireuse (tirs, buts, réussite, part depuis l'enclave) et filtre.
- **Ligne prioritaire des engagements** modifiable depuis la saisie de match (« Modifier la ligne prioritaire »), pour tout le staff ; `faceoffPriority` sert de valeur de départ.
- **Mobile** : le bouton « Compte » ouvre une fenêtre (thème, connectés, nouveautés, déconnexion avec confirmation) ; une même personne connectée sur plusieurs appareils n'est comptée qu'une fois.

## 3.5 – 18 décembre 2026
- **Coupe** (facultatif, réglage `cup` de `club.config.js`) : carte au tableau de bord (tours, résultats, parcours de votre équipe), filtre « Coupe » dans les résultats et la saisie de match, badge dans les matchs et les face-à-face, compétition et tour dans le formulaire de match. Les matchs de coupe ne comptent ni dans les classements ni dans les statistiques de championnat.
- **Saisie de match** : tirs et buts des deux équipes placés sur la patinoire ; chaque but se place ensuite dans la cage (gardien ou gardienne de l'équipe qui encaisse) ; les cartes ne montrent que le tiers en cours, avec un bouton « Valider le tiers » ; plus de saisie des pénalités (les pénalités officielles viennent des feuilles de match).
- **Engagements** : ligne prioritaire de joueurs ou joueuses, surlignée (réglage `faceoffPriority`) ; nouvel onglet Analyse › Engagements (par joueur ou joueuse, par match, par tiers et par zone).
- **Analyse** : filtre par match et par tiers sur la carte des tirs et l'onglet gardien(ne).
- **Tableau de bord** : suggestions visibles seulement en mode « Mettre à jour » ; colonnes rééquilibrées.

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
