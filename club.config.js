// Ligne Bleue – paramètres du club suivi.
// Modifiez ce fichier pour adapter l'application à votre club et à votre championnat.
// Exemple fourni : équipe féminine de Chambéry, championnat Élite féminin FFHG 2026-2027.
window.CLUB = {
  // identifiant (id) de VOTRE équipe dans la liste « teams » ci-dessous
  me: 'chambery',
  // nom affiché dans l'application
  name: 'Chambéry',
  // saison affichée dans l'en-tête
  season: '2026-2027',
  // identifiants des phases du championnat sur hockeyfrance.com (liens vers les classements officiels)
  phases: { A: 726, B: 736 },
  // toutes les équipes du championnat : id (minuscules, sans espace), nom affiché,
  // lg = division ('A' ou 'B'), pool = poule ('Nord' / 'Sud') le cas échéant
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
  // pour chaque id : [club_e, equipe_id] de la page club FFHG
  // (https://www.hockeyfrance.com/.../clubs-engages/club/?club_e=…&equipe_id=…)
  ffhg: {villard:[82008,3459],amiens:[22001,110],amiens2:[22001,3417],anglet:[72001,1922],bordeaux:[72003,1666],brest:[53001,2683],cergy:[11013,500],chambery:[82004,1781],colmar:[42001,3094],dunkerque:[31002,1647],evry:[11025,228],grenoble:[82007,328],lyon:[82015,1588],marseille2:[93019,1565],marseille:[93019,1545],metz:[41008,3145],meudon:[11019,2868],montpellier:[91003,1663],mulhouse:[42002,3099],nantes:[52005,1586],neuilly:[11015,583],toulouse:[73002,3531],tours:[24007,1595]}
};
