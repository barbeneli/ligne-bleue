// Exemple : ligue mineure masculine U17, une seule division, matchs nuls possibles,
// tiers de 15 minutes, sans site fédéral. Copiez-le en club.config.js puis adaptez-le.
window.CLUB = {
  me: 'aigles',
  name: 'Les Aigles',
  season: '2026-2027',
  gender: 'm',
  divisions: [ { id: 'U17', name: 'U17 Ligue régionale' } ],
  points: { win: 2, otWin: 2, otLoss: 1, loss: 0, tie: 1 },
  periods: { count: 3, minutes: 15 },
  teams: [
    { id: 'aigles',  name: 'Les Aigles',  lg: 'U17' },
    { id: 'castors', name: 'Les Castors', lg: 'U17' },
    { id: 'lynx',    name: 'Les Lynx',    lg: 'U17' },
    { id: 'ours',    name: 'Les Ours',    lg: 'U17' },
    { id: 'renards', name: 'Les Renards', lg: 'U17' },
    { id: 'loups',   name: 'Les Loups',   lg: 'U17' }
  ],
  federation: 'de la ligue',     // s'insère après « stats », « feuilles de match »… : « FFHG » ou « de la ligue »
  videoSite: 'YouTube',
  videoListUrl: '',
  standingsUrl: '',
  phases: {},
  // Coupe (facultatif) : par exemple { name: 'Coupe régionale', short: 'Coupe', rounds: ['Quarts', 'Demies', 'Finale'] }
  cup: null,
  // Joueurs proposés en premier, surlignés, à l'engagement (saisie de match) : noms comme dans l'effectif.
  faceoffPriority: [],
  ffhg: {}
};
