// Cut-out portraits for the menu poster: one player, studio light, no ground.
// Uses the match renderer, so the menu needs no second WebGL context.
import * as THREE from 'three';
import {Human} from './human.js';
import {Animator} from './anim.js';
import {kitTexture, decalTexture, shirtName} from './kit.js';
import {lookFor, random} from './looks.js';
import {ink} from './teams.js';

function studio() {
  const scene = new THREE.Scene(), light = (color, power, x, y, z) => { const l = new THREE.DirectionalLight(color, power); l.position.set(x, y, z); scene.add(l, l.target); return l; };
  scene.add(new THREE.HemisphereLight('#f4f7ff', '#8b8f96', 1.15));
  const key = light('#fff4e2', 3.1, -2.2, 3.6, 3.4); light('#dfeaff', 1.5, 3, 2.2, -2.6); light('#ffffff', .55, 2.4, 1.2, 3);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0005; key.shadow.normalBias = .012;
  Object.assign(key.shadow.camera, {left: -1.3, right: 1.3, top: 2.2, bottom: -.6, near: .5, far: 9});
  return {scene, camera: new THREE.PerspectiveCamera(17, 1, .5, 20), key};
}
// spec: {player, team, kit, pose, yaw, width, height, head}. head: where the crown sits, as a share of the height.
export function portrait(view, spec) {
  const {player: p, kit, width, height} = spec, s = view.studio ||= studio(), r = view.renderer;
  let age = p.dateOfBirth ? (Date.now() - Date.parse(p.dateOfBirth)) / 31557600000 : 27; if (age > 42) age = 28;
  const look = lookFor({name: p.name, id: p.id, nationalityId: p.nationalityId, teamKey: p.nation || spec.team, age, role: 'mid'}), paint = ink(kit);
  const texture = kitTexture(kit, view.assets.trims, 8), decal = decalTexture(shirtName(p.name), p.jersey || '', paint.color, paint.outline);
  const human = new Human(view.assets, view.align, look, {texture, decal, main: kit.main, sleeve: spec.sleeve}), anim = new Animator(random('poster' + p.id)());
  const state = {vx: 0, vz: 0, face: 0, lookYaw: -(spec.yaw || 0) * .85, lookPitch: 0, crouch: 0, poses: {[spec.pose || 'folded']: 1}};
  for (let i = 0; i < 90; i++) anim.update(1 / 60, state);
  human.apply(anim.pose); human.setLod(0); human.group.rotation.y = spec.yaw || 0; s.scene.add(human.group);
  // The body width sets the scale; the crop then falls at the hips, thighs or below.
  const c = s.camera, span = Math.max(spec.span || .92, 1.15 * width / height), tall = span * height / width, crown = look.height + .02, middle = crown + tall * (spec.head ?? .04) - tall / 2;
  const d = tall / 2 / Math.tan(c.fov * Math.PI / 360); c.aspect = width / height; c.position.set(0, middle + .12, d); c.lookAt(0, middle, 0); c.updateProjectionMatrix();
  s.key.target.position.set(0, 1.1, 0); s.key.target.updateMatrixWorld();
  const keep = {exposure: r.toneMappingExposure, ratio: r.getPixelRatio(), color: r.getClearColor(new THREE.Color()), alpha: r.getClearAlpha()};
  r.setPixelRatio(1); r.setSize(width, height, false); r.toneMappingExposure = 1.02;
  const shots = [0, 1].map(v => {
    r.setClearColor(v ? '#ffffff' : '#000000', 1); r.render(s.scene, c);
    const o = document.createElement('canvas'); o.width = width; o.height = height; const g = o.getContext('2d', {willReadFrequently: true}); g.drawImage(r.domElement, 0, 0); return {o, g, px: g.getImageData(0, 0, width, height)};
  });
  // Black and white grounds give the exact coverage of every pixel, hair included.
  const a = shots[0].px.data, b = shots[1].px.data;
  for (let i = 0; i < a.length; i += 4) {
    const alpha = 255 - Math.max(0, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 3);
    if (alpha < 3) { a[i + 3] = 0; continue; } const k = 255 / alpha; a[i] *= k; a[i + 1] *= k; a[i + 2] *= k; a[i + 3] = alpha;
  }
  shots[0].g.putImageData(shots[0].px, 0, 0);
  s.scene.remove(human.group); human.dispose(); texture.dispose(); decal.dispose();
  r.setClearColor(keep.color, keep.alpha); r.toneMappingExposure = keep.exposure; r.setPixelRatio(keep.ratio); view.sized = '';
  return shots[0].o;
}
