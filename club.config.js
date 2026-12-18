// =====================================================================
// Ligne Bleue – paramètres de votre club et de votre championnat
// C'est le seul fichier à modifier pour adapter l'application.
// Exemple fourni : équipe féminine de Chambéry, championnat Élite féminin
// de la FFHG (France), saison 2026-2027. Un autre exemple, pour une ligue
// mineure masculine, est dans exemples/club.config.ligue-mineure.js.
// =====================================================================
window.CLUB = {

  // --- Votre équipe -------------------------------------------------
  me: 'chambery',            // identifiant (id) de VOTRE équipe dans « teams » ci-dessous
  name: 'Chambéry',          // nom affiché dans l'application
  season: '2026-2027',       // saison affichée dans l'en-tête

  // 'f' = textes au féminin (joueuses, gardienne…), 'm' = au masculin (joueurs, gardien…)
  gender: 'f',

  // --- Structure du championnat --------------------------------------
  // Une entrée par division. « pools » est facultatif (poules ou conférences).
  // Une ligue à une seule division : divisions: [{ id: 'A', name: 'U17 Ligue Rhône-Alpes' }]
  divisions: [
    { id: 'A', name: 'Élite A', pools: ['Nord', 'Sud'] },
    { id: 'B', name: 'Élite B' }
  ],

  // Barème de points du classement.
  // tie : points d'un match nul, si votre ligue en autorise (sinon laissez null).
  points: { win: 3, otWin: 2, otLoss: 1, loss: 0, tie: null },

  // Nombre et durée des tiers (en minutes), sans la prolongation.
  periods: { count: 3, minutes: 20 },

  // --- Équipes ---------------------------------------------------------
  // id : minuscules, sans espace ni accent · name : nom affiché
  // lg : id de la division · pool : poule (si la division en a)
  teams: [
 {id:'amiens',name:'Amiens',lg:'A',pool:'Nord'},{id:'cergy',name:'Cergy-Pontoise',lg:'A',pool:'Nord'},
 {id:'evry',name:'Évry-Viry',lg:'A',pool:'Nord'},{id:'tours',name:'Tours',lg:'A',pool:'Nord'},
 {id:'toulouse',name:'Toulouse',lg:'A',pool:'Sud'},{id:'marseille',name:'Marseille-PACA',lg:'A',pool:'Sud'},
 {id:'chambery',name:'Chambéry',lg:'A',pool:'Sud'},{id:'grenoble',name:'Grenoble',lg:'A',pool:'Sud'},
 {id:'amiens2',name:'Amiens 2',lg:'B'},{id:'anglet',name:'Anglet',lg:'B'},{id:'bordeaux',name:'Bordeaux',lg:'B'},
 {id:'brest',name:'Brest',lg:'B'},{id:'colmar',name:'Colmar',lg:'B'},{id:'dunkerque',name:'Dunkerque',lg:'B'},
 {id:'lyon',name:'Lyon',lg:'B'},{id:'marseille2',name:'Marseille 2',lg:'B'},{id:'metz',name:'Metz',lg:'B'},
 {id:'meudon',name:'Meudon',lg:'B'},{id:'montpellier',name:'Montpellier',lg:'B'},{id:'mulhouse',name:'Mulhouse',lg:'B'},
 {id:'nantes',name:'Nantes',lg:'B'},{id:'neuilly',name:'Neuilly-sur-Marne',lg:'B'},
 {id:'villard',name:'Villard-de-Lans (4 Montagnes)',lg:'B'}],

  // --- Fédération et liens (facultatif) ---------------------------------
  federation: 'FFHG',                       // nom affiché (« stats FFHG », « Officiel FFHG »…)
  videoSite: 'HockeyFrance.TV',             // nom du site des vidéos de match
  videoListUrl: 'https://www.hockeyfrance.tv/fr/content/feminin',   // page listant les vidéos (ou '')
  // lien vers le classement officiel ; {phase} est remplacé par la valeur de « phases » de la division
  standingsUrl: 'https://www.hockeyfrance.com/competitions/championnats-seniors/feminines/elite/saison-reguliere/classement-feminin-elite/?phase={phase}',
  phases: { A: 726, B: 736 },
  // FFHG uniquement : pour chaque id, [club_e, equipe_id] de la page club (aide à l'import par copier-coller)
  // Coupe (facultatif) : retirez ce bloc si votre équipe ne joue pas de coupe.
  // rounds : noms des tours, dans l'ordre (facultatif).
  cup: { name: 'Coupe de France', short: 'CDF', rounds: ['1er tour', 'Quarts de finale', 'Demi-finales', 'Finale'] },
  // Joueuses proposées en premier, surlignées, à l'engagement (saisie de match).
  // Écrivez les noms comme dans l'effectif (« Prénom Nom »). Liste vide = pas de ligne prioritaire.
  faceoffPriority: [],
  ffhg: {villard:[82008,3459],amiens:[22001,110],amiens2:[22001,3417],anglet:[72001,1922],bordeaux:[72003,1666],brest:[53001,2683],cergy:[11013,500],chambery:[82004,1781],colmar:[42001,3094],dunkerque:[31002,1647],evry:[11025,228],grenoble:[82007,328],lyon:[82015,1588],marseille2:[93019,1565],marseille:[93019,1545],metz:[41008,3145],meudon:[11019,2868],montpellier:[91003,1663],mulhouse:[42002,3099],nantes:[52005,1586],neuilly:[11015,583],toulouse:[73002,3531],tours:[24007,1595]}
};
