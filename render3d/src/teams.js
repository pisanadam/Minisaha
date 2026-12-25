// Shirt colours and patterns per team. Colours and cuts only: no crests,
// sponsors or manufacturer marks.
import * as THREE from 'three';
import {plain} from './looks.js';
import {contrast, luminance} from './kit.js';

// name: pattern main trim shorts socks [accent]
const KITS = `
arsenal: sleeves e01a22 fff fff e01a22 fff|aston villa: sleeves 6b1238 95bfe5 fff 95bfe5 95bfe5|afc bournemouth: stripes d7141a 111 111 111 111|brentford: stripes e30613 fff 111 111 111|brighton & hove albion: stripes 0057b8 fff 0057b8 fff fff|chelsea: plain 034694 fff 034694 fff fff|coventry city: plain 6ab5e6 fff 6ab5e6 6ab5e6 fff|crystal palace: halves 1b458f c4122e 1b458f 1b458f f5c84b|everton: plain 00369c fff fff fff fff|fulham: plain fff 111 111 fff 111|hull city: stripes f5971d 111 111 f5971d 111|ipswich town: sleeves 3764a4 fff fff 3764a4 fff|leeds united: plain fff 1d428a fff fff ffcd00|liverpool: plain c8102e f6eb61 c8102e c8102e f6eb61|manchester city: plain 6cabdd fff fff 6cabdd fff|manchester united: plain da291c fbe122 fff 111 111|newcastle united: stripes 111 fff 111 111 fff|nottingham forest: plain dd0000 fff fff dd0000 fff|sunderland: stripes eb172b fff 111 111 fff|tottenham hotspur: plain fff 132257 132257 fff 132257
athletic club: stripes ee2523 fff 111 111 fff|atletico de madrid: stripes cb3524 fff 1b3d8f cb3524 1b3d8f|ca osasuna: plain c8102e 0a2342 0a2342 0a2342 0a2342|deportivo alaves: stripes 0a49a5 fff 0a49a5 0a49a5 fff|elche cf: chestband fff 05642c fff fff 05642c|fc barcelona: stripes 1d3a8a a50044 1d3a8a 1d3a8a edbb00|getafe cf: plain 005999 fff 005999 005999 fff|levante ud: stripes 2a4b9b b4053f 2a4b9b 2a4b9b fff|malaga cf: stripes 5fa8dc fff fff 5fa8dc fff|r. racing club: plain fff 0a8a42 111 fff 0a8a42|rayo vallecano: sash fff e53027 fff fff e53027|rc celta: plain 8ac3ee fff fff 8ac3ee fff|rc deportivo: stripes 2a6db5 fff 2a6db5 2a6db5 fff|rcd espanyol: stripes 1a7fd0 fff 1a7fd0 1a7fd0 fff|real betis: stripes 0bb363 fff fff 0bb363 fff|real madrid: plain fff c9a227 fff fff c9a227|real sociedad: stripes 0067b1 fff fff 0067b1 fff|sevilla fc: plain fff d4021d fff 111 d4021d|valencia cf: plain fff 111 111 fff ee7f1d|villarreal cf: plain ffe667 005187 ffe667 ffe667 005187
atalanta: stripes 1e71b8 111 111 111 fff|bologna: stripes a21c26 1a2f48 fff 1a2f48 fff|como: plain 1d4f9c fff 1d4f9c 1d4f9c fff|fiorentina: plain 5a2d91 fff 5a2d91 5a2d91 fff|frosinone: plain ffd800 004292 004292 ffd800 004292|genoa: halves a51e2c 14284b 14284b 14284b fff|inter milan: stripes 0068a8 111 111 111 fff|juventus: stripes fff 111 fff fff 111|lazio: plain 8bbfe6 fff fff fff 0b2a4a|ac milan: stripes d1121f 111 fff 111 fff|napoli: plain 12a0d7 fff fff 12a0d7 fff|parma: plain fff ffd200 fff fff 1b4094|roma: plain 8e1f2f f0bc42 8e1f2f 111 f0bc42|sassuolo: stripes 00a752 111 111 111 fff|torino: plain 8a1e03 fff fff 8a1e03 fff|udinese: stripes fff 111 111 fff 111|venezia: plain 111 f28c28 111 111 0a7a3b|cagliari: halves a5162b 0b2348 0b2348 0b2348 fff|lecce: stripes ffd100 d8232a 1f3f8f 1f3f8f fff|hellas verona: plain 003c80 ffe500 003c80 003c80 ffe500
bayern munich: plain dc052d fff dc052d dc052d fff|borussia dortmund: plain fde100 111 111 fde100 111|bayer leverkusen: plain e32221 111 e32221 e32221 111|rb leipzig: plain fff dd0741 dd0741 fff dd0741|vfb stuttgart: chestband fff e32219 fff fff e32219|eintracht frankfurt: plain 141414 e1000f 141414 141414 fff|tsg hoffenheim: plain 1c63b7 fff 1c63b7 1c63b7 fff|sc freiburg: plain d0111b 111 111 d0111b fff|mainz 05: plain c3141e fff fff c3141e fff|fc augsburg: plain fff ba3733 fff fff 46714d|werder bremen: plain 1d9053 fff fff 1d9053 fff|borussia monchengladbach: plain fff 111 fff fff 00a24f|1. fc koln: plain fff ed1c24 ed1c24 fff ed1c24|union berlin: plain d4011d ffe600 fff d4011d ffe600|hamburger sv: plain fff 0a3f86 dc1f26 0a3f86 0a3f86|schalke 04: plain 004d9d fff fff 004d9d fff|sv elversberg: plain fff 111 111 fff 111|sc paderborn 07: plain 005ca8 111 111 005ca8 fff
paris saint-germain: band 0a1f44 da291c 0a1f44 0a1f44 fff|olympique marseille: plain fff 2faee0 fff fff 2faee0|olympique lyonnais: plain fff 14387f fff fff da291c|as monaco: sash e63031 fff e63031 e63031 fff|losc lille: plain e01e13 fff 20325f e01e13 20325f|ogc nice: stripes e00a16 111 111 111 fff|stade rennais: plain e13327 111 111 111 111|rc lens: stripes fff200 e2001a 111 e2001a 111|rc strasbourg: plain 009fe3 fff fff 009fe3 fff|fc nantes: plain fcd405 00854a fcd405 fcd405 00854a|montpellier hsc: plain 1c3f7d ee7623 1c3f7d 1c3f7d ee7623|toulouse fc: plain 5d2e8c fff 5d2e8c 5d2e8c fff|stade brestois: plain ed1c24 fff fff ed1c24 fff|stade de reims: sleeves ed1c24 fff fff ed1c24 fff|fc lorient: plain f58113 111 111 f58113 111|fc metz: plain 6e0f12 fff fff 6e0f12 fff|angers sco: stripes fff 111 111 111 111|aj auxerre: plain fff 0056a5 fff fff 0056a5
galatasaray: halves a90432 fdb912 a90432 a90432 fdb912|fenerbahce: stripes 002d72 ffed00 fff 002d72 ffed00|besiktas: stripes fff 111 111 fff 111|trabzonspor: stripes 811a3c 4aa7de 811a3c 811a3c 4aa7de|basaksehir: plain f26a21 14305d f26a21 f26a21 14305d|goztepe: stripes fcd20f e2231a e2231a fcd20f e2231a|samsunspor: plain e4032e fff e4032e e4032e fff|konyaspor: plain 0a8f3c fff 0a8f3c 0a8f3c fff|caykur rizespor: stripes 0a7a3b 1277c4 0a7a3b 0a7a3b fff|kocaelispor: stripes 0b7f3a 111 111 0b7f3a fff|gaziantep fk: stripes d8141c 111 111 111 fff|alanyaspor: halves f47b20 00853f f47b20 f47b20 00853f|kasimpasa: plain 0f3e8c fff 0f3e8c 0f3e8c fff|eyupspor: stripes 5a2a82 ffdd00 5a2a82 5a2a82 ffdd00|genclerbirligi: halves d6001c 111 111 d6001c 111|erzurumspor fk: plain 1f5fae fff fff 1f5fae fff|amed sk: stripes d3161e 0c8b3f d3161e d3161e fff|corum fk: stripes d5121c 111 111 d5121c fff
canada: plain d80621 fff d80621 d80621 fff|mexico: plain 006847 ce1126 fff ce1126 fff|usa: plain fff b22234 1f2f5c fff 1f2f5c|argentina: stripes fff 75aadb 111 fff 111|bolivia: plain 0a7a36 fff fff 0a7a36 fde100|brazil: plain fedd00 009b3a 0a4da2 fff 009b3a|colombia: plain fcd116 003087 003087 ce1126 003087|ecuador: plain ffdd00 0b3a8d 0b3a8d d52b1e 0b3a8d|paraguay: stripes d52b1e fff 0038a8 0038a8 0038a8|uruguay: plain 5cbfeb 111 111 111 fff|australia: plain ffcd00 00843d 00843d fff 00843d|iran: plain fff da0000 fff fff 239f40|iraq: plain 0b8a43 fff 0b8a43 0b8a43 fff|japan: plain 0b1f6b fff 0b1f6b 0b1f6b e60012|jordan: plain fff ce1126 fff fff ce1126|qatar: plain 7a1537 fff 7a1537 7a1537 fff|saudi: plain 006c35 fff 006c35 006c35 fff|southkorea: plain e2231a 111 111 e2231a 111|uzbekistan: plain fff 0099b5 fff fff 0099b5|algeria: plain fff 006233 fff fff 006233|capeverde: plain 003893 cf2027 003893 003893 fff|egypt: plain ce1126 111 111 ce1126 fff|ghana: plain fff 111 fff fff fcd116|ivorycoast: plain ff8200 009a44 ff8200 ff8200 fff|morocco: plain c1272d 006233 006233 c1272d 006233|nigeria: plain 078a45 fff fff 078a45 fff|senegal: plain fff 00853f fff fff fdef42|southafrica: plain ffb81c 007749 007749 ffb81c 007749|tunisia: plain e70013 fff e70013 e70013 fff|cameroon: plain 007a5e ce1126 ce1126 fcd116 fcd116|costarica: plain ce1126 fff 002b7f fff 002b7f|curacao: plain 002b7f f9e814 002b7f 002b7f f9e814|haiti: plain 00209f d21034 00209f 00209f fff|honduras: plain fff 0073cf fff fff 0073cf|jamaica: plain fed100 009b3a 111 fed100 111|panama: plain da121a fff da121a da121a fff|england: plain fff 0a1f44 0a1f44 fff cf081f|france: plain 1a2a5e fff fff ed2939 ed2939|germany: plain fff 111 111 fff dd0000|netherlands: plain f36c21 111 fff f36c21 111|norway: plain ba0c2f 00205b fff 00205b 00205b|portugal: plain c4142b 046a38 046a38 c4142b 046a38|scotland: plain 0b1f4b fff fff 0b1f4b fff|spain: plain c60b1e ffc400 1a2c57 1a2c57 ffc400|sweden: plain fecc02 006aa7 006aa7 fecc02 006aa7|switzerland: plain d52b1e fff fff d52b1e fff|turkiye: plain e30a17 fff e30a17 e30a17 fff|belgium: plain c8102e 111 c8102e c8102e fdda24|italy: plain 0f52a5 fff fff 0f52a5 fff
`;
const hex = h => '#' + (h.length === 3 ? [...h].map(c => c + c).join('') : h);
const table = new Map();
for (const e of KITS.trim().split(/[|\n]/)) {
  const [name, spec] = e.split(/: /), [pattern, main, trim, shorts, socks, accent] = spec.split(' ');
  table.set(name, {pattern, main: hex(main), trim: hex(trim), shorts: hex(shorts), socks: hex(socks), accent: hex(accent || trim)});
}
export function distance(a, b) { // perceptual-ish distance between two colours, 0..~1.7
  const x = new THREE.Color(a).convertLinearToSRGB(), y = new THREE.Color(b).convertLinearToSRGB();
  return Math.hypot((x.r - y.r) * 1.0, (x.g - y.g) * 1.2, (x.b - y.b) * .8);
}
export function homeKit(country, fallback) {
  return table.get(plain(country.name)) || table.get(country.key) || {pattern: 'plain', main: fallback.main, trim: fallback.trim, shorts: fallback.main, socks: fallback.main, accent: fallback.trim};
}
const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
function away(k) {
  const light = luminance(k.main) > .45, trim = contrast(k.trim, light ? '#1b2437' : '#fff') > 1.6 ? k.trim : k.main;
  return light ? {pattern: 'plain', main: '#1b2437', trim, shorts: '#1b2437', socks: '#1b2437', accent: trim} : {pattern: 'plain', main: '#f4f5f2', trim: k.main, shorts: '#f4f5f2', socks: '#f4f5f2', accent: k.main};
}
const average = k => ['stripes', 'halves', 'hoops', 'checks'].includes(k.pattern) ? mix(k.main, k.trim, .5) : k.main;
export function kitsFor(blue, red) { // the opponent changes when shirts clash
  const clash = (a, b) => distance(average(a), average(b)) < .42 || distance(a.main, b.main) < .30;
  let r = red;
  if (clash(blue, r)) { r = away(red); if (clash(blue, r)) r = {pattern: 'plain', main: '#ffe14d', trim: '#1b2437', shorts: '#1b2437', socks: '#ffe14d', accent: '#1b2437'}; }
  const taken = [average(blue), blue.main, average(r), r.main, '#3f8f45'], keepers = ['#c7f23c', '#ff8a1f', '#23c7d9', '#8a4fd8', '#2b2e35', '#ff5fa2'];
  const score = c => Math.min(...taken.map(t => distance(c, t))), order = keepers.sort((a, b) => score(b) - score(a));
  const gk = main => ({pattern: 'plain', main, trim: luminance(main) > .25 ? '#14181f' : '#f2f4ee', shorts: main, socks: main, accent: main, keeper: true});
  return {blue, red: r, blueGk: gk(order[0]), redGk: gk(order[1])};
}
// Lettering on a flat block of the main colour: the kit's own second colour if it reads well, else white or ink.
export function label(k) {
  const [a, b, w, d] = [k.trim, k.accent, '#ffffff', '#11151b'].map(c => [contrast(c, k.main), c]);
  return (a[0] > 3 ? a : b[0] > 3 ? b : w[0] > 2.6 ? w : d)[1];
}
export function ink(k) { // readable colour for names and numbers
  const halves = k.pattern === 'halves', back = halves ? [k.main, k.trim] : [k.main];
  const options = [k.accent, k.trim, '#ffffff', '#10131a'].map(c => [Math.min(...back.map(b => contrast(b, c))), c]);
  const [value, color] = options.find(([v]) => v > (halves ? 2.6 : 3.4)) || options.sort((a, b) => b[0] - a[0])[0];
  // Only shirts of one colour can do without an outline: the chest number sits on the pattern.
  return {color, outline: ['plain', 'sleeves', 'fade'].includes(k.pattern) && value > 3 ? '' : luminance(color) > .3 ? '#10131a' : '#ffffff'};
}
