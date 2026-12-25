// Public face of the 3D match view: window.MINISAHA_3D. The game works without it.
import {Match3D} from './match.js';
import {portrait} from './poster.js';
import {homeKit, kitsFor, distance} from './teams.js';

let view = null, loading = null, failed = '', options = {};
function supported() {
  if (failed || !window.MINISAHA_PLAYERS3D || typeof DecompressionStream === 'undefined') return false;
  try { const c = document.createElement('canvas'), gl = c.getContext('webgl2'); gl?.getExtension('WEBGL_lose_context')?.loseContext(); if (!gl) failed = 'webgl'; return !!gl; } catch { failed = 'webgl'; return false; }
}
let ok; const can = () => ok ??= supported();
window.MINISAHA_3D = {
  supported: can,
  get failed() { return failed; },
  get active() { return !!view?.assets && !failed && !view.lost; },
  // Decodes the models and compiles the stadium; safe to call more than once.
  load(host) {
    if (!can()) return Promise.resolve(false);
    loading ||= (async () => { const v = new Match3D(host, options); await v.load(); view = v; return true; })().catch(e => { failed = String(e?.message || e); console.error(e); document.getElementById('game3d')?.remove(); document.getElementById('game3dInfo')?.remove(); return false; });
    return loading;
  },
  setOptions(o) { options = {...options, ...o}; view?.setOptions(o); },
  matchStart(intro) { view?.matchStart(intro); },
  holding() { return !!view && !failed && view.holding(); },
  skip() { view?.skip(); },
  pick(x, y, players) { return view?.pick(x, y, players) || null; },
  render(now, state) { try { view.render(now, state); return true; } catch (e) { if (view.renderer.getContext().isContextLost()) { view.lost = true; return false; } failed = String(e?.message || e); console.error(e); return false; } },
  // Shirt colours for the interface: what each side wears in this fixture.
  kit(team) { return homeKit(team, team.kit); },
  kits(blue, red) { return kitsFor(homeKit(blue, blue.kit), homeKit(red, red.kit)); },
  distance,
  // A transparent canvas with one player, or null while the models are not ready.
  portrait(spec) { try { return view && !failed && !view.lost ? portrait(view, spec) : null; } catch (e) { console.error(e); return null; } },
  get view() { return view; },
};
