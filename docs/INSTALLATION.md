# Installer Ligne Bleue pour votre club

Comptez environ 30 minutes. Deux comptes gratuits sont nécessaires : **Supabase** (base de données et connexions) et **Netlify** (hébergement du site).

Une fois en ligne :
- **les joueurs et joueuses** se connectent avec **leur nom de famille** et **le mot de passe de l'équipe**. Ils et elles consultent tout, sans rien modifier ;
- **le staff** se connecte avec son e-mail (mot de passe ou lien reçu par e-mail) et peut tout modifier ;
- **sans connexion, on ne voit rien** : la protection est assurée par la base elle-même (Row Level Security) ;
- les notes du staff restent invisibles pour l'équipe.

## Étape 0 – Télécharger les fichiers

1. Sur la page GitHub du projet, cliquez sur le bouton vert **Code**, puis **Download ZIP**.
2. Décompressez le fichier téléchargé (double-clic sur Mac, clic droit → *Extraire tout* sur Windows). Vous obtenez un dossier `ligne-bleue-main`.

### Modifier un fichier : avec quel logiciel ?

Les fichiers `.js` et `.sql` sont du texte brut. Ouvrez-les avec un **éditeur de texte**, jamais avec Word :
- **Windows** : clic droit sur le fichier → *Ouvrir avec* → **Bloc-notes** ;
- **Mac** : clic droit → *Ouvrir avec* → **TextEdit**, puis menu *Format* → **Convertir au format texte** si la barre de mise en forme apparaît ;
- ou, plus confortable, **Visual Studio Code** (gratuit), qui colore le texte et signale les erreurs de frappe.

Pour que les noms de fichiers soient exacts, affichez les extensions : sur Windows, dans l'Explorateur, menu *Affichage* → cochez **Extensions de noms de fichiers**. Sinon un fichier peut s'appeler en réalité `config.js.txt` et l'application ne le trouvera pas.

## Fichiers à préparer

| Fichier | Rôle | Va sur Netlify ? |
|---|---|---|
| `index.html` | l'application | oui |
| `club.config.js` | votre club, votre saison, la liste des équipes | oui |
| `config.js` | l'adresse et la clé publique de votre projet Supabase (à créer à partir de `config.example.js`) | oui |
| `_headers` | en-têtes de sécurité du site (à ne pas modifier) | oui |
| `schema.sql` | la structure de la base et les accès | **non** : à lancer dans Supabase |

> Tout fichier déposé sur Netlify est téléchargeable par n'importe qui. N'y déposez jamais de fichier `.sql`, de sauvegarde `.json` ni de liste de noms.

## Étape 1 – Créer le projet Supabase

1. Allez sur **supabase.com**, créez un compte, puis *New project*.
2. Choisissez un nom (par exemple `ligne-bleue`), un mot de passe de base de données (notez-le), et une région proche de chez vous (par exemple *West EU (Paris)*).
3. Attendez 1 à 2 minutes que le projet soit prêt.

## Étape 2 – Créer le compte d'équipe (accès en lecture seule)

1. Dans Supabase : **Authentication** → **Users** → **Add user** → **Create new user**.
2. **Email** : une adresse qui servira seulement d'identifiant, par exemple `equipe@monclub.fr` (aucun e-mail n'y est envoyé).
3. **Password** : le mot de passe que vous donnerez à l'équipe (au moins 10 caractères).
4. Cochez **Auto Confirm User**, puis *Create user*.

## Étape 3 – Installer la base

1. Ouvrez `schema.sql` avec un éditeur de texte. Tout en bas :
   - remplacez `prenom.nom@exemple.fr` par **les e-mails du staff** (une ligne par personne) ;
   - remplacez `equipe@exemple.fr` par l'e-mail du compte d'équipe de l'étape 2 ;
   - remplacez la liste d'exemple par **les noms de famille des joueurs et joueuses**, en minuscules, sans accents, espaces ni tirets (« Le Guen » devient `leguen`).
2. Dans Supabase : **SQL Editor** → *New query* → collez tout `schema.sql` → **Run**. Message attendu : « Success ».

Ne publiez pas votre version modifiée de `schema.sql` : elle contient des noms et des adresses.

## Étape 4 – Relier l'application à la base

1. Dans Supabase : **Project Settings** → **Data API** → copiez la **Project URL** (`https://xxxx.supabase.co`).
2. **Project Settings** → **API Keys** → copiez la **Publishable key** (elle commence par `sb_publishable_`).
3. Faites une copie de `config.example.js` (copier-coller dans le même dossier), renommez la copie exactement `config.js`, et ouvrez-la avec votre éditeur de texte.
4. Remplacez les trois valeurs **entre les guillemets**, sans effacer les guillemets ni les virgules :
   ```js
   url: "https://abcdefgh.supabase.co",
   anonKey: "sb_publishable_…",
   teamEmail: "equipe@monclub.fr"
   ```
   `teamEmail` est l'e-mail du compte d'équipe de l'étape 2. Enregistrez.

La clé *publishable* peut être publique : sans connexion, elle ne donne accès à rien. Ne copiez **jamais** la clé secrète (`sb_secret_…`) dans un fichier du site.

## Étape 5 – Adapter `club.config.js`

C'est le seul fichier à modifier pour votre club. Chaque réglage y est commenté.

| Réglage | Rôle | Exemple |
|---|---|---|
| `me` | identifiant de votre équipe dans `teams` | `'aigles'` |
| `name`, `season` | nom affiché et saison | `'Les Aigles'`, `'2026-2027'` |
| `gender` | `'f'` : joueuses, gardienne… · `'m'` : joueurs, gardien… | `'m'` |
| `divisions` | divisions, avec poules ou conférences facultatives | `[{ id: 'U17', name: 'U17 Ligue régionale' }]` |
| `points` | barème du classement ; `tie` pour les matchs nuls (sinon `null`) | `{ win: 2, otWin: 2, otLoss: 1, loss: 0, tie: 1 }` |
| `periods` | nombre et durée des tiers, en minutes | `{ count: 3, minutes: 15 }` |
| `teams` | toutes les équipes : `id`, `name`, `lg` (division), `pool` (facultatif) | |
| `federation` | nom inséré dans « stats … », « Officiel … » | `'FFHG'` ou `'de la ligue'` |
| `videoSite`, `videoListUrl` | site des vidéos de match (facultatif) | `'YouTube'`, `''` |
| `standingsUrl`, `phases` | lien vers le classement officiel (facultatif) | `''` |
| `cup` | une coupe à suivre à part (facultatif) : nom, abréviation, tours | `{ name: 'Coupe régionale', short: 'Coupe' }` ou `null` |
| `faceoffPriority` | joueurs ou joueuses proposés en premier à l'engagement (valeur de départ, modifiable ensuite dans la saisie de match) | `['Camille Exemple']` |
| `ffhg` | FFHG uniquement : identifiants des pages club | `{}` |

Deux exemples complets :
- `club.config.js` : championnat Élite féminin FFHG, deux divisions dont une avec deux poules ;
- `exemples/club.config.ligue-mineure.js` : ligue U17 masculine, une division, matchs nuls, tiers de 15 minutes. Copiez-le en `club.config.js` pour partir de là.

Les identifiants (`id`) servent de clés dans la base : choisissez-les une fois pour toutes en début de saison. Écrivez les noms d'équipes (`name`) tels qu'ils apparaîtront dans vos tableurs : l'import les reconnaît par leur nom.

**Attention à la ponctuation.** Chaque valeur texte est entre apostrophes (`'Les Aigles'`), chaque ligne se termine par une virgule, et chaque accolade `{` a sa fermeture `}`. Pour un nom qui contient une apostrophe, mettez des guillemets : `name: "L'Isle-d'Abeau"`. Une erreur de frappe affiche un bandeau rouge en haut du site : relisez alors le fichier, ou ouvrez-le dans Visual Studio Code, qui souligne l'erreur.

## Étape 6 – Mettre en ligne avec Netlify

1. Allez sur **app.netlify.com/drop** et créez un compte.
2. Mettez dans un dossier **uniquement** `index.html`, `config.js`, `club.config.js` et `_headers` (en-têtes de sécurité : protection contre l'affichage du site dans une autre page et contre les scripts étrangers), puis glissez-déposez **ce dossier** dans la zone indiquée.
3. Netlify vous donne une adresse du type `https://nom-au-hasard.netlify.app`. Personnalisez-la : *Site configuration* → *Change site name*.

Pour **remplacer** des fichiers plus tard, ne repassez pas par app.netlify.com/drop, qui créerait un second site. Ouvrez votre site dans Netlify → onglet **Deploys**, puis glissez le dossier dans la zone en bas de la page.

## Étape 7 – Autoriser la connexion du staff

Dans Supabase : **Authentication** → **Sign In / Providers** → désactivez **Allow new users to sign up**. Ainsi, personne ne peut se créer de compte : seuls le compte d'équipe et les comptes staff que vous ajoutez existent.


Dans Supabase : **Authentication** → **URL Configuration** :
- **Site URL** : l'adresse de votre site Netlify ;
- **Redirect URLs** : ajoutez la même adresse.

## Étape 8 – Vérifier

1. Ouvrez le site en navigation privée : seul l'écran de connexion s'affiche.
2. Connectez-vous avec un nom de famille de la liste et le mot de passe d'équipe : l'application s'ouvre en lecture seule.
3. Déconnectez-vous, puis « Connexion staff » : saisissez votre e-mail, laissez le mot de passe vide, et cliquez sur le lien reçu par e-mail (pensez aux courriers indésirables). Les boutons « Modifier » et « Importer » apparaissent. Pour vous connecter ensuite avec un mot de passe plutôt qu'un lien, voir « Au quotidien » ci-dessous.

### Si quelque chose ne marche pas

| Ce que vous voyez | Cause probable |
|---|---|
| Bandeau rouge « club.config.js… » | erreur de frappe dans `club.config.js`, ou fichier absent du dossier déposé sur Netlify |
| « Base de données indisponible : vérifiez config.js » | `config.js` absent, mal nommé (`config.js.txt`) ou valeurs mal recopiées |
| « Impossible de charger les données » | projet Supabase en pause (voir « Bon à savoir ») ou `schema.sql` non lancé |
| Nom de famille refusé | le nom n'est pas dans la liste de l'étape 3, ou y est écrit avec un accent ou un espace |
| Le lien staff mène à une page d'erreur | étape 7 oubliée, ou adresse du site mal recopiée |
| « Mot de passe accepté, mais le compte … n'est ni dans la liste… » | l'e-mail n'est pas écrit à l'identique dans `schema.sql` (étape 3) : corrigez-le et relancez `schema.sql` |

## Remplir les données

La base est vide au départ. Pour la remplir :
- **depuis un tableur** (toutes ligues) : carte « Importer depuis un tableur » du tableau de bord, ou bouton « Importer un tableur » des onglets Effectif et Matchs. Voir [IMPORT-TABLEUR.md](IMPORT-TABLEUR.md) ;
- **dans l'application** (staff) : « + Ajouter » et « Modifier » sur les matchs, les équipes et les effectifs, « Corriger » sur les classements, fiche tactique, joueurs et joueuses à surveiller, saisie de match… ;
- **FFHG uniquement** : boutons « Mettre à jour » des onglets Effectif et Matchs (copier-coller depuis les pages FFHG), ou mise à jour automatique chaque semaine : voir [MISE-A-JOUR-FFHG.md](MISE-A-JOUR-FFHG.md).

## Au quotidien (Supabase → SQL Editor → New query → Run)

- Ajouter un joueur ou une joueuse : `insert into public.joueuses (nom) values ('dupont');` (la table s'appelle `joueuses` pour des raisons historiques, elle vaut pour tous)
- Retirer un joueur ou une joueuse : `delete from public.joueuses where nom = 'dupont';`
- Ajouter un membre du staff : `insert into public.staff (email) values ('prenom.nom@exemple.fr');`
- Retirer un membre du staff : `delete from public.staff where email = 'prenom.nom@exemple.fr';`
- Donner un mot de passe à un membre du staff (évite les liens par e-mail, limités à quelques envois par heure) : créez-le dans **Authentication → Users → Add user** avec **Auto Confirm User**, ou s'il existe déjà :
  ```sql
  update auth.users
  set encrypted_password = extensions.crypt('SonMotDePasse', extensions.gen_salt('bf'))
  where email = 'prenom.nom@exemple.fr';
  ```
- Changer le mot de passe de l'équipe : même requête avec l'e-mail du compte d'équipe. Pour déconnecter tout le monde : `delete from auth.sessions where user_id = (select id from auth.users where email = 'equipe@monclub.fr');`

## Bon à savoir

- **Sécurité** : la vraie protection, c'est le mot de passe de l'équipe (les noms d'un effectif sont faciles à deviner). Changez-le en début de saison ou si quelqu'un quitte le club.
- **Mise en pause** : sur l'offre gratuite, Supabase peut mettre en pause un projet inactif pendant une semaine. Si le site affiche « Impossible de charger les données », ouvrez Supabase et cliquez sur *Restore project*.
- **Sauvegarde** : en bas du tableau de bord (staff), « Télécharger une sauvegarde ». Le fichier contient des données personnelles : gardez-le en privé.
- **Changement de saison** : en fin de saison, carte « Saisons » du tableau de bord → « Passer à la saison … ». Une sauvegarde est téléchargée, la saison est archivée (consultable ensuite en lecture seule) et la nouvelle repart à vide. Pensez ensuite à mettre à jour `season`, `divisions` et `teams` dans `club.config.js` si la ligue change.
- **Mettre à jour l'application** : téléchargez la nouvelle version sur GitHub, remplacez seulement `index.html` dans votre dossier, et redéposez le dossier dans l'onglet **Deploys** de votre site Netlify. Gardez votre `config.js` et votre `club.config.js`.
