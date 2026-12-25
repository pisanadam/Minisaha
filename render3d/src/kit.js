// Team kits painted in the shirt/shorts/sock layout, plus name and number decals.
import * as THREE from 'three';

const S = 1024;
// Panels in the kit texture as x, y, w, h fractions with y down.
const PANEL = {front: [.02, .06, .31, .36], back: [.42, .06, .235, .36], legL: [.02, .43, .29, .30], legR: [.48, .43, .27, .30], sock: [.80, .64, .16, .34]};
export function luminance(hex) { const c = new THREE.Color(hex); return .2126 * c.r + .7152 * c.g + .0722 * c.b; }
export function contrast(a, b) { const x = luminance(a) + .05, y = luminance(b) + .05; return Math.max(x, y) / Math.min(x, y); }

export function kitTexture({main, trim, pattern = 'plain', shorts, socks, accent}, trims, anisotropy = 4) {
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'); shorts ||= main; socks ||= main; accent ||= trim;
  const rect = (p, color) => { g.fillStyle = color; g.fillRect(p[0] * S, p[1] * S, p[2] * S, p[3] * S); };
  g.fillStyle = main; g.fillRect(0, 0, S, S * .43);
  for (const key of ['front', 'back']) {
    const [x, y, w, h] = PANEL[key].map(v => v * S);
    g.save(); g.beginPath(); g.rect(x - 8, y - 20, w + 16, h + 30); g.clip(); g.fillStyle = trim;
    if (pattern === 'stripes' || pattern === 'pinstripes') {
      const n = pattern === 'stripes' ? 7 : 15, sw = w / n; // keep one stripe centred
      for (let i = 1; i < n; i += 2) g.fillRect(x + i * sw + (pattern === 'pinstripes' ? sw * .38 : 0), y - 20, pattern === 'pinstripes' ? sw * .24 : sw, h + 30);
    } else if (pattern === 'halves') g.fillRect(key === 'front' ? x + w / 2 : x - 8, y - 20, w / 2 + 8, h + 30);
    else if (pattern === 'hoops') for (let i = 0; i < 7; i += 2) g.fillRect(x - 8, y + (i + .4) * h / 7, w + 16, h / 7);
    else if (pattern === 'sash') { g.beginPath(); const f = key === 'front'; const a = f ? x : x + w, b = f ? x + w : x; g.moveTo(a - 10, y + h * .06); g.lineTo(a + (b - a) * .24, y - 10); g.lineTo(b, y + h * .78); g.lineTo(b, y + h * 1.02); g.closePath(); g.fill(); }
    else if (pattern === 'band') g.fillRect(x + w * .33, y - 20, w * .34, h + 30);
    else if (pattern === 'chestband') g.fillRect(x - 8, y + h * .30, w + 16, h * .13);
    else if (pattern === 'checks') for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) g.fillRect(x + i * w / 8, y + j * h / 9, w / 8, h / 9);
    // Striped shirts carry the number on a plain panel, as the rules ask.
    if (key === 'back' && PANELED.includes(pattern)) { g.fillStyle = main; g.beginPath(); g.roundRect?.(S * .474, S * .128, S * .126, S * .20, 8); g.fill(); }
    if (pattern === 'fade') { const l = g.createLinearGradient(0, y, 0, y + h); l.addColorStop(.25, main); l.addColorStop(1, trim); g.fillStyle = l; g.fillRect(x - 8, y - 20, w + 16, h + 30); }
    g.restore();
  }
  // Sleeves: the left one sits above the right one in the layout.
  rect([.66, 0, .34, .285], pattern === 'halves' || pattern === 'sleeves' ? trim : main);
  rect([.66, .285, .34, .145], pattern === 'sleeves' ? trim : main);
  // Collar, cuffs and hem follow the open edges of the shirt mesh.
  g.lineCap = 'round'; g.strokeStyle = accent;
  for (const [kind, width] of [['collar', 26], ['cuff', 30], ['hem', 12]]) {
    g.lineWidth = width; g.beginPath();
    for (const [u, v, u1, v1] of trims?.[kind] || []) { g.moveTo(u * S, (1 - v) * S); g.lineTo(u1 * S, (1 - v1) * S); }
    g.stroke();
  }
  // Shorts with a side stripe near the outer seams.
  g.fillStyle = shorts; g.fillRect(0, S * .43, S * .78, S * .36);
  const stripe = contrast(shorts, accent) > 1.3 ? accent : main;
  g.fillStyle = stripe; for (const u of SIDE_SEAM) g.fillRect((u - .008) * S, S * .44, .016 * S, S * .32);
  rect([.78, .62, .22, .38], socks);
  const band = contrast(socks, accent) > 1.3 ? accent : main;
  rect([.78, .655, .22, .014], band); rect([.78, .682, .22, .014], band);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy; return t;
}
export const PANELED = ['stripes', 'hoops', 'checks'];
const SIDE_SEAM = [.213, .562];

export function decalTexture(name, number, color, outline) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.fillStyle = color; g.strokeStyle = outline || 'transparent';
  const text = (t, x, y, size, max, lw, font = '900') => {
    g.font = `${font} condensed ${size}px Anybody,"Arial Narrow",Arial,sans-serif`; const w = g.measureText(t).width, k = Math.min(1, max / w);
    g.save(); g.translate(x, y); g.scale(k, 1); g.lineWidth = lw; if (outline) g.strokeText(t, 0, 0); g.fillText(t, 0, 0); g.restore();
  };
  text(name, 128, 34, 46, 244, 5, '800'); text(String(number), 128, 200, 272, 236, 14);
  text(String(number), 64, 438, 128, 110, 7); text(String(number), 192, 438, 128, 110, 7);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function shirtName(full) {
  const parts = String(full).replace(/\s+(Jr\.?|Júnior)$/i, ' Jr').split(/\s+/);
  if (parts.length === 1) return parts[0].toLocaleUpperCase('en').slice(0, 14);
  const from = parts.findIndex((p, i) => i && /^(van|von|de|der|den|di|da|dos|del|el|al|ter|la|le|ten|mac|st\.?)$/i.test(p));
  const last = parts.slice(from > 0 ? from : -1).join(' ');
  return (last === 'Jr' ? parts.join(' ') : last).toLocaleUpperCase('en').slice(0, 15);
}
