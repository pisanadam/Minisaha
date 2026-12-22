// Development page: contact sheets of looks and actions (not shipped).
import * as THREE from 'three';
import {loadAssets} from './assets.js';
import {Human, alignments} from './human.js';
import {Animator} from './anim.js';
import {kitTexture, decalTexture, shirtName} from './kit.js';
import {lookFor} from './looks.js';
import {homeKit, ink} from './teams.js';
window.viewer = async (spec) => {
  const assets = await loadAssets(window.MINISAHA_PLAYERS3D), align = alignments(assets);
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(spec.bg || '#6f8f78');
  scene.add(new THREE.HemisphereLight('#dfeaff', '#5d7a55', 1.5));
  const sun = new THREE.DirectionalLight('#fff3dd', 3); sun.position.set(3, 7, 5); sun.castShadow = true; Object.assign(sun.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9}); sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .03; sun.shadow.bias = -.0004; scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: '#4d8a4a'})); ground.receiveShadow = true; scene.add(ground);
  const tex = kitTexture(spec.kit || {main: '#c8102e', trim: '#fdb913', pattern: 'halves', shorts: '#c8102e', socks: '#c8102e'}, assets.trims);
  const cols = spec.cols, dx = spec.dx, dy = spec.dy;
  const w = innerWidth / cols, rows = Math.ceil(spec.items.length / cols), h = innerHeight / rows;
  r.setScissorTest(true);
  spec.items.forEach((it, i) => {
    const look = {tint: [1, 1, 1], hairColor: '#2a1a10', buzz: 0, beard: 0, eye: 0, morphs: {}, height: 1.82, boots: '#f4f4f4', ...it.look};
    if (it.player) Object.assign(look, lookFor(it.player));
    const kit = it.team && homeKit({name: it.team, key: it.team}, {main: '#888', trim: '#fff'}), paint = kit ? ink(kit) : {color: '#ffffff', outline: '#301010'};
    const human = new Human(assets, align, look, {texture: kit ? kitTexture(kit, assets.trims) : tex, decal: decalTexture(it.player ? shirtName(it.player.name) : it.name || 'PLAYER', it.num || 10, paint.color, paint.outline), main: kit?.main || '#c8102e', gloves: it.gloves, sleeve: it.sleeve});
    const a = new Animator(.13); a.yaw = 0; const inp = {vx: 0, vz: 0, face: 0, lookYaw: 0, ...it.inp};
    for (let k = 0; k < 90; k++) a.update(1 / 60, inp);
    if (it.phase !== undefined) { a.phase = it.phase; a.update(0.0001, inp); }
    if (it.action) { a.play(it.action, {mirror: it.mirror}); const n = Math.round(it.t * 60); for (let k = 0; k <= n; k++) a.update(1 / 60, inp); }
    human.apply(a.pose); human.group.rotation.y = (it.yaw || 0) * Math.PI / 180; human.setLod(it.lod || 0); scene.add(human.group);
    const cam = new THREE.PerspectiveCamera(it.fov || 24, w / h, .1, 100), t = it.target || [0, .95, 0], d = it.dist || 5.4;
    cam.position.set(t[0] + (it.cx || 0), t[1] + (it.cy ?? .5), t[2] + d); cam.lookAt(...t);
    const x = (i % cols) * w, y = innerHeight - (Math.floor(i / cols) + 1) * h; r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.render(scene, cam);
    scene.remove(human.group);
  });
  return r.info.render.triangles;
};
