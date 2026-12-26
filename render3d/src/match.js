// Draws the running match in 3D. The game engine stays the single source of
// truth: this file only reads its state, animates people and moves the camera.
import * as THREE from 'three';
import {loadAssets} from './assets.js';
import {Human, alignments, BONE} from './human.js';
import {Animator, actionInfo} from './anim.js';
import {kitTexture, decalTexture, shirtName, contrast} from './kit.js';
import {lookFor, random} from './looks.js';
import {homeKit, kitsFor, ink, label, distance} from './teams.js';
import {Stadium, M, ZS, toX, toZ, HALF, usePitch, GOAL} from './stadium.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, damp = (rate, dt) => 1 - Math.exp(-rate * dt);
const other = t => t === 'blue' ? 'red' : 'blue';
const LEVELS = {
  low: {ratio: 1, shadow: 0, lod: [2, 2, 1], referee: false, crowd: true, aa: false},
  medium: {ratio: 1.5, shadow: 1024, lod: [2, 1, 1], referee: true, crowd: true, aa: true},
  high: {ratio: 2, shadow: 2048, lod: [1, 1, 0], referee: true, crowd: true, aa: true},
};
// Half width of the view in metres, elevation in degrees, lens.
const CAMERAS = {tv: {reach: 19.5, up: 28, fov: 26, follow: .62}, close: {reach: 14.5, up: 20, fov: 30, follow: .8}, wide: {reach: 28.5, up: 36, fov: 27, follow: .45}};
// Critically damped spring: starts and stops gently, never overshoots.
const spring = (c, key, target, time, dt) => { const w = 2 / time, x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x), v = c['v' + key] || 0, d = c[key] - target, t = (v + w * d) * dt; c['v' + key] = (v - w * t) * e; c[key] = target + (d + t) * e; };
const TRAIL = 12, FRAMES = 170, STEP = 1 / 30, POSE = 72, REC = POSE + 4;
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion();

class Actor {
  constructor(view, key, team, role, look, kit, index) {
    this.key = key; this.team = team; this.role = role; this.look = look; this.seed = random('move' + key)(); this.index = index;
    this.human = new Human(view.assets, view.align, look, kit); this.anim = new Animator(this.seed);
    this.group = this.human.group; this.group.visible = false; view.scene.add(this.group);
    this.x = this.z = 0; this.vx = this.vz = 0; this.fresh = true; this.left = this.seed < .24; this.decal = kit.decal; this.lockT = 0; this.lockYaw = 0;
    this.ring = null; this.temp = new Float32Array(POSE); this.setback = 0; this.known = look.known;
  }
  place(x, z, yaw) { this.x = x; this.z = z; this.vx = this.vz = 0; if (yaw !== undefined) { this.anim.yaw = yaw; this.lockT = 0; } this.fresh = false; }
  play(name, opt = {}) { this.anim.play(name, opt); }
  face(yaw, time) { this.lockYaw = yaw; this.lockT = time; }
  // x, z: where to be; yaw: where to look with the body; ball: point to watch.
  step(dt, S, x, z, inp) {
    if (this.fresh) this.place(x, z, inp.yaw);
    const jump = Math.hypot(x - this.x, z - this.z) > 2.4 + dt * 26; let cut = 0;
    if (jump && !inp.free) { this.place(x, z, inp.yaw); this.anim.action = null; cut = 1; }
    if (dt > 0) {
      const k = inp.free ? 1 : damp(30, dt), nx = lerp(this.x, x, k), nz = lerp(this.z, z, k), kv = damp(16, dt);
      this.vx = lerp(this.vx, (nx - this.x) / dt, kv); this.vz = lerp(this.vz, (nz - this.z) / dt, kv); this.x = nx; this.z = nz;
    }
    this.lockT = Math.max(0, this.lockT - dt);
    const face = this.lockT > 0 ? this.lockYaw : inp.yaw, b = inp.ball;
    let lookYaw = face, lookPitch = 0;
    if (b) { const dx = b.x - this.x, dz = b.z - this.z, d = Math.hypot(dx, dz); if (d > .3) lookYaw = Math.atan2(dx, dz); lookPitch = clamp(Math.atan2(1.6 * S - b.y, d + .4) * .75, -.5, .6); }
    const pose = this.anim.update(dt, {vx: this.vx / S, vz: this.vz / S, face, turnRate: this.lockT > 0 ? 20 : inp.turnRate || 12, lookYaw, lookPitch, crouch: inp.crouch, poses: inp.poses, mirrorPose: inp.mirrorPose});
    this.human.apply(pose); this.sync(S); return cut;
  }
  sync(S) { this.group.position.set(this.x - Math.sin(this.anim.yaw) * this.setback, 0, this.z - Math.cos(this.anim.yaw) * this.setback); this.group.rotation.y = this.anim.yaw; this.group.scale.setScalar(S); }
  hands(out) { this.group.updateWorldMatrix(true, true); this.human.bones[BONE.handL].getWorldPosition(out); this.human.bones[BONE.handR].getWorldPosition(v2); return out.add(v2).multiplyScalar(.5); }
  dispose(scene) { scene.remove(this.group); this.human.dispose(); this.decal?.dispose(); }
}

export class Match3D {
  constructor(host, options = {}) {
    this.host = host; this.options = {quality: 'auto', camera: 'tv', cinema: true, ...options};
    this.canvas = document.createElement('canvas'); this.canvas.id = 'game3d'; this.canvas.setAttribute('aria-hidden', 'true');
    this.overlay = document.createElement('canvas'); this.overlay.id = 'game3dInfo'; this.overlay.setAttribute('aria-label', 'Üç boyutlu futbol sahası');
    host.append(this.canvas, this.overlay); this.g = this.overlay.getContext('2d');
    const coarse = matchMedia('(pointer:coarse)').matches;
    this.level = this.options.quality === 'auto' ? coarse || (navigator.hardwareConcurrency || 4) < 6 ? 'medium' : 'high' : this.options.quality;
    this.renderer = new THREE.WebGLRenderer({canvas: this.canvas, antialias: LEVELS[this.level].aa, powerPreference: 'high-performance'});
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap; this.renderer.info.autoReset = true;
    this.lost = false; this.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); this.canvas.addEventListener('webglcontextrestored', () => { this.lost = false; });
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(26, 16 / 9, .3, 700); this.stadiums = {}; this.stadium = this.stadiums['86x50'] = new Stadium(this.scene); this.ground = '86x50';
    this.actors = new Map(); this.queue = []; this.S = 1.45; this.last = 0; this.prev = {}; this.cam = {x: 0, z: 0, reach: 20, shake: 0}; this.fade = 0; this.ratio = 1; this.slow = 0; this.samples = [];
    this.ball = {x: 0, y: 0, z: 0, spin: 0}; this.history = []; this.lag = 0; this.excite = {blue: .12, red: .12}; this.cine = null; this.mood = null;
    this.ring = {head: 0, size: 0, t: 0, actors: [], ball: new Float32Array(FRAMES * 7)};
    this.marks(); this.applyLevel(); this.eye = new THREE.Vector3(0, 22, 42); this.aim = new THREE.Vector3();
  }
  async load() {
    // Shirt numbers and captions are drawn on canvases, which do not wait for fonts.
    await Promise.all(['800 condensed 20px Anybody', '600 16px Archivo'].map(f => document.fonts?.load(f, 'Şğ 0–9').catch(() => 0)));
    this.assets = await loadAssets(window.MINISAHA_PLAYERS3D); this.align = alignments(this.assets); this.stadium.setPeople(this.assets.textures.crowd); return this; }
  // Each pitch size has a stadium of its own, built when first needed.
  settle(p) {
    const key = p.w + 'x' + p.h; if (key === this.ground) return; this.ground = key; usePitch(p); const old = this.stadium, s = old.sun.shadow; s.map?.dispose(); s.map = null;
    this.stadium = this.stadiums[key] ||= new Stadium(this.scene); for (const v of Object.values(this.stadiums)) v.root.visible = v === this.stadium;
    old.env?.dispose(); old.env = null; old.mirror = undefined; if (this.assets) this.stadium.setPeople(this.assets.textures.crowd);
    this.offside.scale.z = HALF.z / 25; this.matchup = ''; this.path.length = 0; this.applyLevel();
  }
  applyLevel() {
    const l = LEVELS[this.level]; this.renderer.shadowMap.enabled = !!l.shadow; this.ratio = 1; this.samples = [];
    const s = this.stadium.sun.shadow; if (l.shadow && s.mapSize.x !== l.shadow) { s.mapSize.set(l.shadow, l.shadow); s.map?.dispose(); s.map = null; }
    this.stadium.sun.castShadow = !!l.shadow; this.scene.traverse(o => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; });
  }
  setOptions(o) {
    Object.assign(this.options, o);
    if (o.quality) { const next = o.quality === 'auto' ? this.level : o.quality; if (next !== this.level) { this.level = next; this.applyLevel(); } }
  }
  marks() { // things painted on the grass: selection, targets, offside line
    const ring = (r0, r1, color, opacity) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color, transparent: true, opacity, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2})); m.position.y = .03; m.visible = false; m.renderOrder = 1; this.scene.add(m); return m; };
    this.selectRing = ring(.78, .95, '#ffffff', 1); this.pressRing = ring(.7, .84, '#ffffff', .55); this.targetRing = ring(.95, 1.2, '#ffd400', 1);
    this.dropRing = ring(.62, .8, '#ffd400', 1); this.dropDot = ring(0, .16, '#ffd400', 1);
    this.ballShade = new THREE.Mesh(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: .4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2})); this.ballShade.renderOrder = 1; this.scene.add(this.ballShade);
    // A short white streak behind a fast ball, so the eye can follow it.
    const tg = new THREE.BufferGeometry(), index = []; for (let i = 0; i < TRAIL - 1; i++) { const k = i * 2; index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRAIL * 6), 3)); tg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(TRAIL * 8), 4)); tg.setIndex(index);
    this.streak = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({color: '#ffffff', vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false})); this.streak.frustumCulled = false; this.streak.visible = false; this.streak.renderOrder = 2; this.scene.add(this.streak); this.path = [];
    this.offside = new THREE.Mesh(new THREE.PlaneGeometry(.35, 50).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: '#ffd34d', transparent: true, depthWrite: false, toneMapped: false})); this.offside.position.y = .04; this.offside.visible = false; this.scene.add(this.offside);
    // Contact shadow; under floodlights also the faint shadows of the other masts.
    const shade = rays => {
      const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
      if (rays) for (const a of [.5, 2.2, 3.7, 5.3]) { g.save(); g.translate(S / 2, S / 2); g.rotate(a); const l = g.createLinearGradient(0, 0, S * .47, 0); l.addColorStop(0, 'rgba(0,0,0,.34)'); l.addColorStop(.7, 'rgba(0,0,0,.18)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.filter = 'blur(3px)'; g.beginPath(); g.moveTo(0, -5); g.quadraticCurveTo(S * .2, -15, S * .36, -9); g.arc(S * .42, 0, 8, -1.6, 1.6); g.quadraticCurveTo(S * .2, 15, 0, 5); g.fill(); g.restore(); }
      const l = g.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S * .13); l.addColorStop(0, 'rgba(0,0,0,.6)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, S, S); return new THREE.CanvasTexture(c);
    };
    this.shades = [shade(false), shade(true)];
    this.blobs = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({map: this.shades[1], transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1}), 26); this.blobs.renderOrder = 1; this.blobs.frustumCulled = false; this.scene.add(this.blobs);
    // Confetti for goals and the final whistle.
    const n = 420, pg = new THREE.BufferGeometry(); this.paper = {n, p: new Float32Array(n * 3), v: new Float32Array(n * 3), life: 0};
    pg.setAttribute('position', new THREE.BufferAttribute(this.paper.p, 3)); this.paper.color = new THREE.BufferAttribute(new Float32Array(n * 3), 3); pg.setAttribute('color', this.paper.color);
    this.paper.mesh = new THREE.Points(pg, new THREE.PointsMaterial({size: .2, vertexColors: true, toneMapped: false})); this.paper.mesh.frustumCulled = false; this.paper.mesh.visible = false; this.scene.add(this.paper.mesh);
  }
  burst(x, z, team) {
    const p = this.paper, a = new THREE.Color(this.kits[team].main), b = new THREE.Color(this.kits[team].trim), w = new THREE.Color('#fff'); p.life = 6; p.mesh.visible = true;
    for (let i = 0; i < p.n; i++) { p.p.set([x + (Math.random() - .5) * 26, 5 + Math.random() * 12, z + (Math.random() - .5) * 26], i * 3); p.v.set([(Math.random() - .5) * 3, 1 + Math.random() * 3, (Math.random() - .5) * 3], i * 3); const c = i % 3 ? i % 3 > 1 ? a : b : w; p.color.setXYZ(i, c.r, c.g, c.b); }
    p.color.needsUpdate = true;
  }
  // ---- Squads ------------------------------------------------------------
  keyOf(p) { return p.team + ':' + (p.roster?.id ?? p.num); }
  sync(s) {
    this.settle(s.pitch);
    const id = [s.teams.blue.key, s.teams.red.key].join('|');
    if (id !== this.matchup) {
      this.matchup = id; this.kits = kitsFor(homeKit(s.teams.blue, s.teams.blue.kit), homeKit(s.teams.red, s.teams.red.kit));
      for (const t of Object.values(this.textures || {})) t.dispose(); this.textures = {}; this.inks = {}; this.labels = {};
      const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      for (const k of ['blue', 'red', 'blueGk', 'redGk']) { this.textures[k] = kitTexture(this.kits[k], this.assets.trims, aniso); this.inks[k] = ink(this.kits[k]); this.labels[k] = label(this.kits[k]); }
      this.stadium.setTeams(this.kits, [s.teams.blue.name, s.teams.red.name], [this.labels.blue, this.labels.red]);
      const roll = random('sky' + id)(); this.stadium.setTime(this.options.time || (roll < .62 ? 'night' : roll < .84 ? 'day' : 'dusk')); this.renderer.toneMappingExposure = this.stadium.preset.exposure;
      this.clear();
    }
    this.S = s.matchSize === 5 ? 1.6 : 1.45;
    const alive = new Set();
    for (const p of s.players) { const k = this.keyOf(p); alive.add(k); const a = this.actors.get(k); if (a) a.p = p; else if (!this.queue.some(q => q.key === k)) this.queue.push({key: k, p}); }
    for (const [k, a] of this.actors) if (!alive.has(k) && k !== 'referee') { a.dispose(this.scene); this.actors.delete(k); this.ring.size = 0; }
    this.queue = this.queue.filter(q => alive.has(q.key));
    if (LEVELS[this.level].referee && !this.referee && !this.queue.length) this.buildReferee();
  }
  clear() { for (const a of this.actors.values()) a.dispose(this.scene); this.actors.clear(); this.queue = []; this.referee = null; this.ring.size = 0; }
  build(budget) {
    const until = performance.now() + budget;
    do {
      const job = this.queue.shift(); if (!job) return;
      const p = job.p, r = p.roster || {}, gk = p.role === 'gk', slot = p.team + (gk ? 'Gk' : ''), kit = this.kits[slot], paint = this.inks[slot];
      let age = r.dateOfBirth ? (Date.now() - Date.parse(r.dateOfBirth)) / 31557600000 : 27; if (age > 42) age = 28;
      const look = lookFor({name: r.name, id: r.id ?? p.num, nationalityId: r.nationalityId, teamKey: r.nation || this.teamKey(p.team), age, role: p.role});
      const decal = decalTexture(shirtName(r.name || String(p.num)), r.jersey || p.num, paint.color, paint.outline);
      const a = new Actor(this, job.key, p.team, p.role, look, {texture: this.textures[slot], decal, main: kit.main, sleeve: gk, gloves: gk ? distance(kit.main, '#f4f6ee') > .5 ? '#f4f6ee' : '#1f2937' : ''}, this.actors.size);
      a.p = p; a.number = r.jersey || p.num; a.name = r.name || '#' + p.num; this.actors.set(job.key, a);
    } while (performance.now() < until);
  }
  teamKey(team) { return this.matchup.split('|')[team === 'blue' ? 0 : 1]; }
  buildReferee() {
    const taken = [this.kits.blue.main, this.kits.red.main, this.kits.blueGk.main, this.kits.redGk.main], main = ['#101216', '#ffe14d', '#19c4d8', '#ff7a2f'].sort((a, b) => Math.min(...taken.map(t => distance(b, t))) - Math.min(...taken.map(t => distance(a, t))))[0];
    const kit = {pattern: 'plain', main, trim: '#101216', shorts: '#101216', socks: '#101216', accent: '#101216'}, look = lookFor({name: 'hakem', id: 'ref' + this.matchup, nationalityId: 45, age: 36});
    this.textures.referee = kitTexture(kit, this.assets.trims); const a = new Actor(this, 'referee', 'referee', 'ref', {...look, boots: '#101216'}, {texture: this.textures.referee, decal: decalTexture('', '', '#fff', ''), main}, 99);
    a.place(3, 6, 0); this.referee = a; this.actors.set('referee', a);
  }
  get ready() { return !!this.assets && this.actors.size > 0 && !this.queue.length; }
  // ---- Public control ----------------------------------------------------
  // True while the engine should wait: people are still being built, or an
  // intro / celebration / replay is on screen.
  holding() { return this.building || !!this.cine; }
  matchStart(intro) { this.wantIntro = intro && this.options.cinema; this.cine = null; this.mood = null; this.prev = {}; this.ring.size = 0; this.excite = {blue: .2, red: .2}; for (const a of this.actors.values()) { a.fresh = true; a.anim.action = null; } }
  skip() { if (this.building) this.wantIntro = false; else if (this.cine) this.cine.skip = true; }
  endCine() { const c = this.cine; this.cine = null; if (!c) return; this.fade = 1; this.stadium.showNear(false); this.camSnap = true; if (c.kind === 'goal') this.mood = {team: c.team, t: 0, scorer: c.scorer}; for (const a of this.actors.values()) { a.anim.action = null; a.fresh = true; } }
  pick(clientX, clientY, candidates) {
    const r = this.overlay.getBoundingClientRect(); let best = null, near = Math.max(44, r.width * .06);
    for (const p of candidates) {
      const a = this.actors.get(this.keyOf(p)); if (!a) continue;
      for (const h of [.3, 1.1, 1.8]) { const s = this.project(a.group.position.x, h * this.S, a.group.position.z); if (!s) continue; const d = Math.hypot(s.x - (clientX - r.left), s.y - (clientY - r.top)); if (d < near) { near = d; best = p; } }
    }
    return best;
  }
  project(x, y, z) { v1.set(x, y, z).project(this.camera); return v1.z > 1 ? null : {x: (v1.x * .5 + .5) * this.w, y: (-v1.y * .5 + .5) * this.h}; }
  resize() {
    const w = this.host.clientWidth && this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return false;
    const ratio = Math.min(window.devicePixelRatio || 1, LEVELS[this.level].ratio) * this.ratio, dpr = Math.min(window.devicePixelRatio || 1, 2), key = [w, h, ratio, dpr].join();
    if (key !== this.sized) { this.sized = key; this.w = w; this.h = h; this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h, false); this.overlay.width = Math.round(w * dpr); this.overlay.height = Math.round(h * dpr); this.dpr = dpr; this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    return true;
  }
  // ---- Frame -------------------------------------------------------------
  render(now, s) {
    const real = clamp((now - (this.last || now)) / 1000, 0, .1); this.last = now; this.s = s;
    if (!this.resize()) return;
    this.sync(s);
    this.building = this.queue.length > 0;
    if (this.building) { this.build(document.hidden ? 60 : 14); this.fade = 1; this.camSnap = true; return this.loading(s); }
    if (this.wantIntro) { this.wantIntro = false; this.startIntro(s); }
    this.stadium.reflect(this.renderer, this.level !== 'low'); const dt = s.paused ? 0 : real; this.adapt(real, s);
    if (this.cine) this.runCine(dt, s); else if (s.penalties) this.runPenalties(dt, s); else this.runLive(dt, s);
    this.stadium.update(dt); this.stadium.screen.show(s); this.updateMood(dt, s); this.fly(dt);
    this.fade = Math.max(0, this.fade - real * 3.2);
    this.lods(); this.renderer.render(this.scene, this.camera); this.info(s);
  }
  adapt(dt, s) { // hold a playable frame rate on slow devices
    if (this.options.quality !== 'auto' || s.paused || document.hidden || dt <= 0) return;
    this.samples.push(dt); if (this.samples.length < 75) return;
    const mid = this.samples.sort((a, b) => a - b)[37]; this.samples = [];
    if (mid > .0245) { if (this.ratio > .72) this.ratio *= .84; else if (this.level !== 'low') { this.level = this.level === 'high' ? 'medium' : 'low'; this.applyLevel(); } }
  }
  lods() {
    const l = LEVELS[this.level].lod, k = this.h * Math.min(window.devicePixelRatio || 1, 2) / (2 * Math.tan(this.camera.fov * Math.PI / 360)); let i = 0; const m = this.mat ||= new THREE.Matrix4(), lit = this.stadium.preset.lamps > 0; this.blobs.material.map = this.shades[lit ? 1 : 0];
    for (const a of this.actors.values()) {
      a.group.visible = !a.hidden; if (a.hidden) continue;
      const px = 1.85 * this.S / this.camera.position.distanceTo(a.group.position) * k; a.human.setLod(px > 330 ? l[2] : px > 150 ? l[1] : l[0]);
      if (i < 26) { const y = Math.max(0, a.anim.pose[67]), z = this.S * 3.9 * (1 + y * .5); m.makeScale(z, 1, z).setPosition(a.group.position.x, .02, a.group.position.z); this.blobs.setMatrixAt(i++, m); }
    }
    this.blobs.count = i; this.blobs.instanceMatrix.needsUpdate = true;
  }
  kitOf(a) { return this.kits[a.team + (a.role === 'gk' ? 'Gk' : '')]; }
  actor(p) { return p ? this.actors.get(this.keyOf(p)) : null; }
  // ---- Live play ---------------------------------------------------------
  runLive(dt, s) {
    const S = this.S, b = s.ball, prev = this.prev, sp = s.setPiece, owner = this.actor(b.owner), R = .2 * S / 1.45;
    if (dt > 0 || !prev.seen) this.events(s, owner);
    const ballAt = {x: this.ball.x, y: this.ball.y, z: this.ball.z}; let cuts = 0;
    const taker = sp && this.actor(sp.taker), dead = sp && !['kickoff', 'throw'].includes(sp.kind);
    for (const a of this.actors.values()) {
      if (a === this.referee) continue; a.hidden = false;
      const p = a.p, gk = a.role === 'gk', x = toX(p.x), z = toZ(p.y), inp = {ball: ballAt, poses: {}, crouch: 0, yaw: Math.atan2(p.faceX || 0, p.faceY || (p.faceX ? 0 : 1))};
      const v = Math.hypot(a.vx, a.vz) / S, d = Math.hypot(ballAt.x - x, ballAt.z - z), toBall = Math.atan2(ballAt.x - x, ballAt.z - z);
      if (gk) {
        const mine = b.owner === p && b.held; if (mine) inp.poses.hold = 1;
        else if (b.owner !== p) { inp.yaw = toBall; const near = clamp(1.5 - d / 26, 0, 1); inp.crouch = near; inp.poses.ready = near * clamp(1.4 - v / 3, 0, 1); inp.turnRate = 9; }
      } else if (!b.owner || b.owner !== p) {
        // Stand and jog facing the play; sprint facing the run.
        if (v < 1.1) inp.yaw = toBall; else if (v > 1.4) { const run = Math.atan2(a.vx, a.vz), off = wrap(toBall - run); inp.yaw = v < 3.4 && Math.abs(off) < 2.4 ? run + off * .55 : run; }
        const marks = b.owner && b.owner.team !== p.team && d < 5.5; if (marks) inp.crouch = .55;
      }
      if (sp && a === taker) {
        const t = sp.previewTarget || sp.target || sp.defaultTarget, ty = t ? Math.atan2(toX(t.x) - x, toZ(t.y) - z) : inp.yaw;
        inp.yaw = sp.kind === 'throw' && !t ? (z > 0 ? Math.PI : 0) : sp.kind === 'penalty' || !t ? inp.yaw : ty; if (sp.kind === 'throw') inp.poses.overhead = 1; else if (dead) inp.poses.hips = clamp((sp.age ?? 1.7) - .7, 0, 1);
      }
      a.setback = lerp(a.setback, a === taker && dead ? 1.05 * S : 0, damp(dead ? 30 : 9, dt || .016));
      if (s.goalPause > 0 || this.mood) this.react(a, inp, s);
      if (p.slideTime > 0) { inp.yaw = Math.atan2(p.tackleX, p.tackleY); a.face(inp.yaw, .3); }
      cuts += a.step(dt, S, x, z, inp);
    }
    if (cuts > 3 && !this.camSnap) { this.fade = .92; this.camSnap = true; this.ring.size = 0; }
    this.moveReferee(dt, s, ballAt);
    // ---- Ball: engine position, pulled to the feet or hands of its owner.
    const T = {x: toX(b.x), y: b.z * ZS + R, z: toZ(b.y)}; let goal = 0, fx = T.x, fy = R, fz = T.z;
    if (owner && !dead) {
      goal = 1; const yaw = owner.anim.yaw, v = Math.hypot(owner.vx, owner.vz) / S;
      if (b.held || sp?.kind === 'throw') { owner.hands(v1); const f = sp ? .02 : .12; fx = v1.x + Math.sin(yaw) * f * S; fy = Math.max(R, v1.y + (sp ? .12 : .02) * S); fz = v1.z + Math.cos(yaw) * f * S; }
      else { const push = v > 1 ? .16 * clamp(v / 4, 0, 1) * (1 + Math.sin(owner.anim.phase * TAU * 2 + 1)) : 0, reach = (sp ? .34 : .40 + .05 * v) + push, side = owner.left ? .1 : -.1; fx = owner.x + (Math.sin(yaw) * reach + Math.cos(yaw) * side) * S; fz = owner.z + (Math.cos(yaw) * reach - Math.sin(yaw) * side) * S; }
    }
    // After a kick the ball leaves the boot on contact and follows its real path,
    // a few hundredths late, catching up on the way: it never jumps ahead.
    const H = this.history; if (this.camSnap || owner || dead) { H.length = 0; this.lag = 0; } else {
      this.clock = (this.clock || 0) + dt; H.push([this.clock, T.x, T.y, T.z]); while (H.length > 40) H.shift();
      if (!this.strike) this.lag = Math.max(0, this.lag - dt * .28);
      if (this.lag > 0) { const at = this.clock - this.lag; let i = H.length - 1; while (i > 0 && H[i][0] > at) i--; const a = H[i], c = H[Math.min(i + 1, H.length - 1)], k = c[0] > a[0] ? clamp((at - a[0]) / (c[0] - a[0]), 0, 1) : 0; T.x = lerp(a[1], c[1], k); T.y = lerp(a[2], c[2], k); T.z = lerp(a[3], c[3], k); }
    }
    const hit = this.strike; if (hit) {
      this.lag = Math.min(.14, this.lag + dt);
      hit.t -= dt; const a = hit.a, yaw = a.anim.yaw; if (hit.t <= 0 || owner || Math.hypot(T.x - a.x, T.z - a.z) > 9) this.strike = null;
      else { goal = 1; const side = (a.anim.action?.mirror ? .12 : -.12) * S; fx = a.x + (Math.sin(yaw) * .46 + 0) * S + Math.cos(yaw) * side; fy = R; fz = a.z + Math.cos(yaw) * .46 * S - Math.sin(yaw) * side; }
    }
    // Whenever the ball changes hands (foot, glove, free flight) the gap to its new
    // path closes smoothly.
    const B = this.ball, O = this.gap ||= {x: 0, y: 0, z: 0, key: ''}, X = goal ? fx : T.x, Y = goal ? fy : T.y, Z = goal ? fz : T.z, key = [goal, b.held ? 1 : 0, this.strike ? 1 : 0, goal && owner ? owner.key : ''].join();
    if (this.camSnap || dead) { O.x = O.y = O.z = 0; } else if (key !== O.key) { O.x = B.x - X; O.y = B.y - Y; O.z = B.z - Z; if (Math.hypot(O.x, O.z) > 12) O.x = O.y = O.z = 0; }
    O.key = key; const keep = Math.exp(-(goal ? b.held ? 16 : 11 : 9) * dt); O.x *= keep; O.y *= keep; O.z *= keep;
    this.moveBall(dt, X + O.x, Math.max(R, Y + O.y), Z + O.z, R); this.trace(dt, s);
    this.record(dt); this.track(dt, s);
    Object.assign(prev, {seen: true, owner: b.owner, held: b.held, z: b.z, kicker: b.kicker, shotTeam: b.shotTeam, sp: sp ? sp.kind : null, spTaker: sp?.taker, vx: b.vx, vy: b.vy, goalPause: s.goalPause, blue: s.score.blue, red: s.score.red, cards: s.cards});
  }
  events(s, ownerActor) {
    const b = s.ball, prev = this.prev, speed = Math.hypot(b.vx, b.vy), now = this.last;
    for (const a of this.actors.values()) {
      const p = a.p; if (!p) continue; const m = a.mem || (a.mem = {});
      if (p.slideTime > 0 && !(m.slide > 0)) { a.play('slide', {mirror: a.left, at: .03}); }
      else if (p.tackleTime > 0 && !(m.tackle > 0) && !(p.slideTime > 0)) a.play('poke', {mirror: a.left});
      if (p.diveTime > 0 && !(m.dive > 0) && a.role === 'gk') {
        const toward = Math.sign(p.diveY || b.vy || 1), f = p.team === 'blue' ? 1 : -1, gap = Math.abs(toZ(b.y + b.vy * .25) - a.z); a.face(f * Math.PI / 2, 1.2);
        if (Math.abs(p.diveY) > .2 && gap > .55 * this.S) a.play('dive', {mirror: toward * f < 0, at: .02, rate: 1.1}); else a.play('block', {});
      }
      m.slide = p.slideTime; m.tackle = p.tackleTime; m.dive = p.diveTime;
    }
    if (!prev.seen) return;
    let kicker = null;
    if (prev.owner && !b.owner && speed > 50) {
      if (b.lastPlayer && b.lastPlayer !== prev.owner && b.lastPlayer.team !== prev.owner.team) { const v = this.actor(prev.owner), t = this.actor(b.lastPlayer); if (v && t?.anim.acting === 'slide') v.play('stumble', {mirror: v.left}); }
      else kicker = prev.owner;
    } else if (b.kicker && b.kicker !== prev.kicker && b.kicker !== prev.owner && speed > 50) kicker = b.kicker;
    if (kicker) this.kick(kicker, s, speed);
    if (s.setPiece && !prev.sp && ['free-kick', 'penalty'].includes(s.setPiece.kind)) { this.refAct = {pose: s.cards > (prev.cards || 0) ? 'card' : 'whistle', t: 1.6}; }
    if (s.goalPause > 0 && !(prev.goalPause > 0)) this.goal(s);
  }
  kick(p, s, speed) {
    const a = this.actor(p), b = s.ball, prev = this.prev; if (!a) return;
    const yaw = Math.atan2(b.vx, b.vy), away = wrap(yaw - a.anim.yaw), hands = prev.held && prev.owner === p;
    const online = b.shotTeam === undefined, far = Math.abs(toX(b.x)) > 15 && Math.sign(b.vx) === (p.team === 'blue' ? 1 : -1);
    let name = 'pass';
    if (prev.sp === 'throw') name = 'throwIn'; else if (hands) name = b.vz > 130 && speed > 300 ? 'drive' : 'throwBall';
    else if (prev.z > 17 && !prev.owner) name = 'header'; else if (b.shotTeam === p.team || online && speed > 395 && far) name = speed > 520 ? 'drive' : 'shoot'; else if (b.vz > 95) name = 'cross'; else if (speed > 430) name = 'shoot';
    const mirror = name === 'throwBall' ? false : away > .5 ? false : away < -.5 ? true : a.left; // inside of the far foot
    const foot = ['pass', 'cross', 'shoot', 'drive'].includes(name), lead = foot ? name === 'pass' ? .07 : .10 : .035; a.play(name, {mirror, at: Math.max(0, (actionInfo(name).contact || .06) - lead)});
    if (foot && !hands && prev.owner === p) this.strike = {a, t: lead}; // the ball waits for the boot
    if (foot && !hands) a.face(name === 'pass' ? a.anim.yaw + clamp(away, -1.2, 1.2) : yaw, .28);
    if ((name === 'shoot' || name === 'drive') && speed > 330) { this.cam.shake = .3; this.excite[p.team] = Math.max(this.excite[p.team], .55); }
  }
  moveBall(dt, x, y, z, R) {
    const B = this.ball, m = this.stadium.ball, dx = x - B.x, dz = z - B.z, d = Math.hypot(dx, dz);
    if (dt > 0 && d > .0005 && d < 4) { v1.set(dz / d, 0, -dx / d); q1.setFromAxisAngle(v1, Math.min(d / R, 1.1)); m.quaternion.premultiply(q1); }
    if (dt > 0) { B.vx = dx / dt; B.vz = dz / dt; B.vy = (y - B.y) / dt; }
    B.x = x; B.y = y; B.z = z; const k = this.ballScale(x, y, z, R); m.position.set(x, y + R * (k - 1), z); m.scale.setScalar(R * k);
  }
  // A real ball is a few pixels wide from the stand; keep it readable on small screens.
  ballScale(x, y, z, R) {
    const d = Math.hypot(this.eye.x - x, this.eye.y - y, this.eye.z - z), px = 2 * R * this.h / (2 * Math.tan(this.camera.fov * Math.PI / 360) * Math.max(1, d)); return clamp(clamp(7 + this.w * .0075, 10, 17) / Math.max(1, px), 1.12, 1.75);
  }
  trace(dt, s) { // streak, shadow and landing spot
    const b = s.ball, B = this.ball, P = this.path, speed = Math.hypot(b.vx, b.vy) * M, r = this.stadium.ball.scale.x, high = clamp(b.z * ZS / 4, 0, 1);
    this.ballShade.visible = true; this.ballShade.position.set(B.x, .035, B.z); this.ballShade.scale.setScalar(r * (1.05 + high * .8)); this.ballShade.material.opacity = .42 - high * .2;
    if (this.strike) P.length = 0; else if (this.camSnap || b.owner || b.held) { if (P.length) P.shift(); } else if (dt > 0) { const l = P[P.length - 1]; if (l && Math.hypot(B.x - l[0], B.z - l[2]) > 3) P.length = 0; P.push([B.x, this.stadium.ball.position.y, B.z]); if (P.length > TRAIL) P.shift(); }
    const show = this.streak.visible = P.length > 2, power = clamp((speed - 12) / 24, 0, 1);
    if (show) {
      const pos = this.streak.geometry.attributes.position, col = this.streak.geometry.attributes.color, n = P.length;
      for (let i = 0; i < TRAIL; i++) {
        const k = Math.min(i, n - 1), p = P[k], q = P[Math.min(k + 1, n - 1)], o = P[Math.max(0, k - 1)], f = k / (n - 1); v1.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); v2.set(this.eye.x - p[0], this.eye.y - p[1], this.eye.z - p[2]); v1.cross(v2); if (v1.lengthSq() < 1e-8) v1.set(0, 0, 0); else v1.setLength(r * .85 * f);
        pos.setXYZ(i * 2, p[0] + v1.x, p[1] + v1.y, p[2] + v1.z); pos.setXYZ(i * 2 + 1, p[0] - v1.x, p[1] - v1.y, p[2] - v1.z); const a = f * f * .5 * power; col.setXYZW(i * 2, 1, 1, 1, a); col.setXYZW(i * 2 + 1, 1, 1, 1, a);
      }
      pos.needsUpdate = col.needsUpdate = true;
    }
    // Where a ball in the air comes down.
    const g = 280, up = !b.owner && !s.setPiece && b.z > 0 && (b.vz * b.vz / (2 * g) + b.z > 22 || this.dropRing.visible) && !b.shotTeam; this.dropRing.visible = this.dropDot.visible = up && b.shotTeam !== undefined;
    if (this.dropRing.visible) { const t = (b.vz + Math.sqrt(Math.max(0, b.vz * b.vz + 2 * g * b.z))) / g, k = (1 - Math.exp(-.12 * t)) / .12, x = clamp(toX(b.x + b.vx * k), -HALF.x, HALF.x), z = clamp(toZ(b.y + b.vy * k), -HALF.z, HALF.z); this.dropRing.position.x = this.dropDot.position.x = x; this.dropRing.position.z = this.dropDot.position.z = z; this.dropRing.scale.setScalar(this.S / 1.45 * (1 + clamp(t, 0, 1.5) * .7)); this.dropDot.scale.setScalar(this.S / 1.45); }
  }
  moveReferee(dt, s, ball) {
    const a = this.referee; if (!a) return; a.hidden = !!s.penalties; const S = this.S;
    const gx = clamp(ball.x * .86 - Math.sign(ball.x || 1) * 5, -HALF.x + 7, HALF.x - 7), gz = clamp(ball.z * .55 + 8.5, -HALF.z + 8, HALF.z - 5), dx = gx - a.x, dz = gz - a.z, d = Math.hypot(dx, dz), v = d > 3 ? Math.min(6.6, d * .9) * S * .8 : 0;
    const act = this.refAct; if (act && (act.t -= dt) <= 0) this.refAct = null;
    a.step(dt, S, d ? a.x + dx / d * Math.min(v * dt, d) : a.x, d ? a.z + dz / d * Math.min(v * dt, d) : a.z, {free: true, ball, poses: this.refAct ? {[this.refAct.pose]: 1} : {}, crouch: 0, yaw: v > 2 ? Math.atan2(dx, dz) : Math.atan2(ball.x - a.x, ball.z - a.z)});
  }
  react(a, inp, s) { // short reactions during the engine's own goal pause
    const m = this.mood; if (!m) return; const win = a.team === m.team;
    if (win && a !== m.scorer && a.role !== 'gk') inp.poses.armsUp = a.seed > .4 ? 1 : 0; else if (win) inp.poses[a === m.scorer ? 'point' : 'armsUp'] = 1; else inp.poses[a.role === 'gk' || a.seed < .35 ? 'headHands' : 'hips'] = 1;
  }
  goal(s) {
    const team = s.score.blue > (this.prev.blue ?? 0) ? 'blue' : s.score.red > (this.prev.red ?? 0) ? 'red' : toX(s.ball.x) > 0 ? 'blue' : 'red', side = team === 'blue' ? 1 : -1, last = s.scorer || s.ball.lastPlayer;
    const scorer = last && last.team === team ? this.actor(last) : null; this.excite[team] = 1.15; this.excite[other(team)] = 0;
    this.stadium.goals[side].strike(clamp(s.ball.z * ZS + .3, .4, 2.6), clamp(toZ(s.ball.y), -5.8, 5.8), 1.1); this.burst(side * (HALF.x - 9), 0, team); this.mood = {team, t: 0, scorer};
    if (this.options.cinema && s.local && scorer) this.startGoal(team, side, scorer, s); else if (scorer) scorer.play('fistPump');
  }
  updateMood(dt, s) {
    const heat = s.penalties ? .45 : clamp((Math.abs(this.ball.x) - HALF.x + 21) / 18, 0, 1) * .4, attack = this.ball.x > 0 ? 'blue' : 'red';
    for (const t of ['blue', 'red']) { const calm = s.ended ? (s.score[t] >= s.score[other(t)] ? .95 : .04) : t === attack ? .1 + heat : .1; this.excite[t] += (calm - this.excite[t]) * damp(this.excite[t] > calm ? .35 : 1.4, dt); }
    this.stadium.crowdUniforms.uBlue.value = this.excite.blue; this.stadium.crowdUniforms.uRed.value = this.excite.red;
    if (this.mood) { this.mood.t += dt; if (this.mood.t > 1.6 && !(s.goalPause > 0)) this.mood = null; }
    if (s.ended && !this.over) { this.over = true; const win = s.winner; for (const a of this.actors.values()) if (a.team === win) a.play(a.seed < .5 ? 'fistPump' : 'jumpTurn', {mirror: a.left}); if (win && this.kits[win]) this.burst(this.cam.x, 0, win); } else if (!s.ended) this.over = false;
    const p = this.paper; if (p.life > 0) { p.life -= dt; for (let i = 0; i < p.n; i++) { const k = i * 3; p.v[k + 1] = Math.max(-1.6, p.v[k + 1] - 5 * dt); p.p[k] += (p.v[k] + Math.sin(p.life * 5 + i) * .9) * dt; p.p[k + 1] = Math.max(.04, p.p[k + 1] + p.v[k + 1] * dt); p.p[k + 2] += p.v[k + 2] * dt; } p.mesh.geometry.attributes.position.needsUpdate = true; if (p.life <= 0) p.mesh.visible = false; }
  }
  // ---- Cameras -------------------------------------------------------------
  shot(eye, aim, fov, dt, rate = 6) { // glide towards a framing
    const k = this.camSnap ? 1 : damp(rate, dt); this.eye.lerp(eye, k); this.aim.lerp(aim, k); this.camera.fov = this.camSnap ? fov : lerp(this.camera.fov, fov, k); this.camSnap = false;
  }
  fly(dt) {
    const c = this.camera; c.position.copy(this.eye); if (this.cam.shake > 0) { this.cam.shake = Math.max(0, this.cam.shake - dt * 2.4); const a = this.cam.shake * .05; c.position.x += Math.sin(this.last * .05) * a; c.position.y += Math.cos(this.last * .061) * a; }
    c.lookAt(this.aim); c.updateProjectionMatrix(); c.updateMatrixWorld();
    const d = this.eye.distanceTo(this.aim), reach = clamp(d * Math.tan(c.fov * Math.PI / 360) * Math.max(1, c.aspect) * 1.55, 7, 46); this.stadium.focus(this.aim.x, clamp(this.aim.z, 11 - HALF.z, HALF.z - 11), Math.ceil(reach / 4) * 4);
  }
  track(dt, s) {
    const C = CAMERAS[this.options.camera] || CAMERAS.tv, wide = this.w / this.h, tall = wide < 1.25, b = this.ball, sel = this.actor(s.selected), c = this.cam, e = s.ball, free = !e.owner && !s.setPiece;
    let reach = C.reach * (tall ? .76 : wide > 2 ? 1.08 : 1) * (s.matchSize === 5 ? .94 : 1);
    // Look where the play is going: along the run of the carrier, or ahead of a pass.
    const vx = (e.owner ? e.owner.vx : e.vx) * M || 0, vy = (e.owner ? e.owner.vy : e.vy) * M || 0, pace = clamp(Math.hypot(vx, vy) / 60, 0, 1);
    let tx = b.x + clamp(vx * (free ? .30 : .26), -7, 7), tz = (b.z + clamp(vy * .2, -4, 4)) * C.follow; if (sel) { tx = lerp(tx, clamp(sel.x, b.x - reach, b.x + reach), .2); tz = lerp(tz, sel.z * C.follow, .22); }
    if (free) reach *= 1 + pace * .14; if (Math.abs(b.x) > HALF.x - 16) reach *= .95;
    // In the attacking third the goal belongs in the picture; a shot is followed all the way.
    const team = e.owner?.team || e.lastTouch, g = team === 'red' ? -1 : 1, flying = !e.owner && e.shotTeam ? 1 : 0; c.goal = lerp(c.goal || 0, Math.max(ease((b.x * g - HALF.x + 37) / 14), flying) * g, this.camSnap ? 1 : damp(3, dt));
    const w = Math.abs(c.goal), side = Math.sign(c.goal) || 1;
    if (w > .01 && !s.setPiece) { tx = lerp(tx, side * (Math.max(b.x * side, 0) + HALF.x + 3) / 2, w); tz = lerp(tz, tz * .7, w); }
    // The ball never leaves the middle of the frame.
    tx = clamp(tx, b.x - reach * .62, b.x + reach * .62); const maxX = Math.max(0, HALF.x + 5 - reach); tx = clamp(tx, -maxX, maxX);
    const rise = (C.up + (tall ? 9 : 0)) * Math.PI / 180, deep = reach / wide / Math.sin(rise); tz = clamp(tz, b.z - deep * .52, b.z + deep * .8); tz = clamp(tz, 10 - HALF.z, HALF.z - 10);
    if (this.camSnap || !(dt > 0)) { if (this.camSnap) { c.x = tx; c.z = tz; c.reach = reach; c.vx = c.vz = c.vreach = 0; } } else { const hurry = 1 + Math.max(0, Math.abs(b.x - c.x) / reach - .55) * 5; spring(c, 'x', tx, (flying ? .34 : .46) / hurry, dt); spring(c, 'z', tz, .5, dt); spring(c, 'reach', reach, .8, dt); }
    const up = rise, D = c.reach / (Math.tan(C.fov * Math.PI / 360) * wide), eye = v1.set(c.x * .93, Math.sin(up) * D, c.z + Math.cos(up) * D).clone(), aim = new THREE.Vector3(c.x, tall ? .2 : 1.1, c.z - (tall ? .5 : 1.2));
    this.stadium.showNear(false); this.shot(eye, aim, C.fov, dt, 30);
  }
  // ---- Recording for replays --------------------------------------------------
  record(dt) {
    const r = this.ring; r.t = Math.min(r.t + dt, STEP * 6);
    while (r.t >= STEP) { r.t -= STEP; this.snapshot(r); } // slow devices repeat a frame to keep time
  }
  snapshot(r) {
    const list = [...this.actors.values()], i = r.head, B = this.ball, q = this.stadium.ball.quaternion;
    for (const a of list) { a.ring ||= new Float32Array(FRAMES * REC); const o = i * REC; a.ring.set(a.anim.pose, o); a.ring[o + 72] = a.group.position.x; a.ring[o + 73] = a.group.position.z; a.ring[o + 74] = a.anim.yaw; a.ring[o + 75] = a.hidden ? 0 : 1; }
    r.ball.set([B.x, B.y, B.z, q.x, q.y, q.z, q.w], i * 7); r.head = (i + 1) % FRAMES; r.size = Math.min(FRAMES, r.size + 1);
  }
  playback(f) { // f: fractional frame counted from the oldest one
    const r = this.ring, at = k => (r.head - r.size + k + FRAMES * 2) % FRAMES, i = clamp(Math.floor(f), 0, r.size - 1), j = Math.min(i + 1, r.size - 1), t = clamp(f - i, 0, 1), A = at(i), Z = at(j);
    for (const a of this.actors.values()) {
      if (!a.ring) continue; const p = a.temp, o = A * REC, e = Z * REC, w = a.ring;
      for (let k = 0; k < POSE; k++) { const d = wrap(w[e + k] - w[o + k]); p[k] = k > 65 && k < 69 ? lerp(w[o + k], w[e + k], t) : w[o + k] + d * t; }
      a.human.apply(p); a.group.position.set(lerp(w[o + 72], w[e + 72], t), 0, lerp(w[o + 73], w[e + 73], t)); a.group.rotation.y = w[o + 74] + wrap(w[e + 74] - w[o + 74]) * t; a.hidden = !w[o + 75];
    }
    const b = r.ball, m = this.stadium.ball; m.position.set(lerp(b[A * 7], b[Z * 7], t), lerp(b[A * 7 + 1], b[Z * 7 + 1], t), lerp(b[A * 7 + 2], b[Z * 7 + 2], t)); m.quaternion.set(...b.subarray(A * 7 + 3, A * 7 + 7)); q1.set(...b.subarray(Z * 7 + 3, Z * 7 + 7)); m.quaternion.slerp(q1, t);
    return m.position;
  }
  // ---- Cinematics ----------------------------------------------------------------
  startIntro(s) {
    const list = [...this.actors.values()].filter(a => a !== this.referee), S = this.S, spots = new Map();
    for (const team of ['blue', 'red']) { const mates = list.filter(a => a.team === team).sort((a, b) => (b.role === 'gk') - (a.role === 'gk') || a.index - b.index); mates.forEach((a, i) => spots.set(a, [(team === 'blue' ? -1 : 1) * (1.25 + i * .82) * S, 1.5])); }
    if (this.referee) spots.set(this.referee, [0, 1.5]);
    for (const [a, [x, z]] of spots) { a.place(x, z, 0); a.anim.action = null; }
    this.cine = {kind: 'intro', t: 0, spots, span: (1.25 + (Math.max(...['blue', 'red'].map(t => list.filter(a => a.team === t).length)) - 1) * .82) * S, names: s.teams}; this.camSnap = true; this.fade = 1; this.excite = {blue: .7, red: .7};
  }
  startGoal(team, side, scorer, s) {
    const c = this.cine = {kind: 'goal', team, side, scorer, t: 0, name: scorer.name, number: scorer.number, minute: s.clock, runs: new Map(), ball: {x: this.ball.x, y: this.ball.y, z: this.ball.z, vx: clamp(s.ball.vx * M || this.prev.vx * M, -30, 30) * .4, vy: 1, vz: clamp((s.ball.vy || this.prev.vy) * M, -14, 14) * .3}, dance: ['kneeSlide', 'jumpTurn', 'fistPump', 'airplane'][Math.floor(Math.random() * 4)], replayFrom: 0};
    if (!c.ball.vx) c.ball.vx = side * 7;
    // The scorer runs to the corner nearest to him, in front of the camera side when central.
    const zs = Math.abs(scorer.z) > 5 ? Math.sign(scorer.z) : 1, spot = [side * (HALF.x - 9), zs * (HALF.z - 8)]; c.runs.set(scorer, {x: spot[0], z: spot[1], v: 7.2});
    const mates = [...this.actors.values()].filter(a => a.team === team && a !== scorer && a.role !== 'gk').sort((a, b) => Math.hypot(a.x - scorer.x, a.z - scorer.z) - Math.hypot(b.x - scorer.x, b.z - scorer.z));
    mates.slice(0, 5).forEach((a, i) => { const an = (i - 2) * .75 + Math.PI * (side > 0 ? 1 : 0); c.runs.set(a, {x: spot[0] + Math.cos(an) * 2.1 * this.S - side * 1.2, z: spot[1] - zs * (1.1 + (i % 2) * .7) * this.S, v: 6.7}); });
  }
  runCine(dt, s) {
    const c = this.cine, S = this.S; c.t += dt; if (c.skip && c.t > .35) return this.endCine(); // a tap that caused the scene must not end it
    if (c.kind === 'intro') return this.runIntro(dt, c, S);
    const RUN = 4.3;
    if (c.t < RUN) {
      const sc = c.scorer;
      for (const a of this.actors.values()) {
        const r = c.runs.get(a), lost = a.team !== c.team && a !== this.referee, inp = {free: true, poses: {}, crouch: 0, yaw: a.anim.yaw, ball: a === sc ? null : {x: sc.x, y: 1.5 * S, z: sc.z}}; let x = a.x, z = a.z;
        if (r) {
          const dx = r.x - a.x, dz = r.z - a.z, d = Math.hypot(dx, dz), late = a === sc ? 0 : .35, go = c.t > late && d > .5 && !(a === sc && r.done);
          if (go) { const v = Math.min(r.v * S * clamp((c.t - late) * 2.2 + .35, 0, 1), d * 3.2 + 1); x += dx / d * v * dt; z += dz / d * v * dt; inp.yaw = Math.atan2(dx, dz); }
          if (a === sc) {
            inp.poses[c.dance === 'airplane' ? 'airplane' : c.t < 1 ? 'point' : 'airplane'] = go ? 1 : 0;
            if (!r.done && (d < 3.4 * S || c.t > 2.1)) { r.done = true; r.vx = Math.sin(a.anim.yaw) * 6 * S; r.vz = Math.cos(a.anim.yaw) * 6 * S; if (c.dance !== 'airplane') a.play(c.dance); else a.play('fistPump'); }
            if (r.done) { const act = a.anim.action; if (!act || act.clip.dur - act.t < .4) inp.poses.armsUp = 1; const k = Math.exp(-(r.age = (r.age || 0) + dt) * (c.dance === 'kneeSlide' ? 2 : 6)); x += r.vx * k * dt; z += r.vz * k * dt; if (r.age > .9 && c.dance !== 'kneeSlide' && a.anim.acting !== 'jumpTurn') inp.yaw = 0; }
          } else { inp.poses.armsUp = go ? .9 : 1; if (!go) inp.yaw = Math.atan2(sc.x - a.x, sc.z - a.z); }
        } else if (lost) { inp.poses[a.role === 'gk' || a.seed < .4 ? 'headHands' : 'hips'] = 1; }
        else if (a !== this.referee) { inp.poses.armsUp = 1; const d = Math.hypot(sc.x - a.x, sc.z - a.z), v = 3.2 * S; if (a.role !== 'gk' && d > 9) { x += (sc.x - a.x) / d * v * dt; z += (sc.z - a.z) / d * v * dt; } inp.yaw = Math.atan2(sc.x - a.x, sc.z - a.z); }
        a.step(dt, S, clamp(x, -HALF.x - 4, HALF.x + 4), clamp(z, -HALF.z - 3, HALF.z + 3), inp);
      }
      const b = c.ball, R = .2 * S / 1.45, back = HALF.x + GOAL.depth * .72; b.vy -= 9.8 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy) * .45; b.vx *= .94; b.vz *= .94; } if (Math.abs(b.x) > back) { b.x = Math.sign(b.x) * back; b.vx *= -.08; b.vz *= .4; } b.vx *= Math.exp(-dt * 1.1); b.vz = Math.abs(b.z) > GOAL.half - .4 ? -b.vz * .3 : b.vz * Math.exp(-dt * 1.1);
      this.moveBall(dt, b.x, b.y, b.z, R); if (c.t < .75) this.record(dt);
      // First the ball in the net, then the scorer.
      if (c.t < .5) this.track(dt, s); else {
        const y = Math.sin(c.t * .5) * .25, tall = this.w < this.h * 1.2, d = (tall ? 7.4 : 5.6) * S, eye = new THREE.Vector3(sc.x - c.side * (2.4 + y), 1.25 * S, sc.z + d), aim = new THREE.Vector3(sc.x, 1.08 * S, sc.z); if (!c.cut) { c.cut = true; this.camSnap = true; this.fade = .5; }
        this.shot(eye, aim, 30, dt, 5);
      }
      return;
    }
    // Slow-motion replay from behind the goal, then from pitch level.
    const r = this.ring; if (r.size < 45) return this.endCine();
    if (!c.replay) { c.replay = true; c.f = Math.max(0, r.size - 105); c.angle = 0; this.camSnap = true; this.fade = 1; this.stadium.goals[c.side].t = 9; }
    const near = r.size - 24, slow = c.angle ? .5 : .62; c.f += dt / STEP * slow; const b = this.playback(c.f); this.ball.x = b.x; this.ball.y = b.y; this.ball.z = b.z;
    const hit = Math.abs(b.x) > HALF.x + 1.2; if (hit && !c.struck) { c.struck = true; this.stadium.goals[c.side].strike(clamp(b.y, .4, 2.6), clamp(b.z, -5.8, 5.8), 1.1); }
    if (c.angle === 0) this.shot(new THREE.Vector3(c.side * (HALF.x + 8.5), 5.4, clamp(b.z * .3, -4, 4) + 5.5), new THREE.Vector3(b.x * .92, .8, b.z), 33, dt, 5);
    else this.shot(new THREE.Vector3(b.x * .9 - c.side * 6, 2.4, clamp(b.z + 13, 4, HALF.z + 4)), new THREE.Vector3(b.x + c.side * 2.2, 1.5, b.z), 30, dt, 5);
    if (c.f >= r.size - 1) { if (c.angle === 0) { c.angle = 1; c.f = Math.max(0, near - 44); c.struck = false; this.camSnap = true; this.fade = .8; } else this.endCine(); }
  }
  runIntro(dt, c, S) {
    const fly = 2.6, pan = 5.4;
    for (const [a, [x, z]] of c.spots) { a.hidden = false; const wave = c.t > fly + .2 && a.seed > .82; a.step(dt, S, x, z, {free: true, yaw: 0, crouch: 0, poses: wave ? {armsUp: .0} : {}, ball: {x: this.eye.x, y: this.eye.y, z: this.eye.z}}); }
    this.moveBall(dt, 0, .2, 0, .2 * S / 1.45);
    if (c.t < fly) { const k = ease(c.t / fly); this.stadium.showNear(true); this.shot(new THREE.Vector3(lerp(-HALF.x - 9, -16, k), lerp(27, 5, k), lerp(-20, 17, k)), new THREE.Vector3(lerp(8, -3, k), lerp(5, 1.8, k), lerp(2, 1.5, k)), 44, dt, 30); return; }
    if (!c.cut) { c.cut = true; this.camSnap = true; this.fade = .6; }
    const k = (c.t - fly) / pan, tall = this.w < this.h * 1.2, x = lerp(-c.span + .6, c.span - .6, clamp(k, 0, 1)); this.stadium.showNear(true);
    this.shot(new THREE.Vector3(x + .5, 1.52 * S, 1.5 + (tall ? 3.5 : 2.7) * S), new THREE.Vector3(x, 1.38 * S, 1.5), tall ? 36 : 30, dt, 9);
    let best = null; for (const [a, [ax]] of c.spots) if (a !== this.referee && (!best || Math.abs(ax - x) < Math.abs(best.x - x))) best = a; c.focus = best;
    if (k >= 1) this.endCine();
  }
  // ---- Penalty shoot-out ---------------------------------------------------------------
  runPenalties(dt, s) {
    const P = s.penalty, S = this.S, sc = P?.scene; if (!P || !sc) return;
    const shootTeam = P.stage === 'shoot' ? 'blue' : 'red', keepTeam = other(shootTeam), round = P.stage === 'shoot' ? P.blueKicks || 0 : P.redKicks || 0;
    const takers = s.players.filter(p => p.team === shootTeam && p.role !== 'gk').sort((a, b) => (b.roster?.shot || 0) - (a.roster?.shot || 0)), shooter = this.actor(takers[round % Math.max(1, takers.length)]), keeper = this.actor(s.players.find(p => p.team === keepTeam && p.role === 'gk') || s.players.find(p => p.team === keepTeam));
    if (!shooter || !keeper) return; const spotX = HALF.spot, line = HALF.x - .15, R = .2 * S / 1.45, id = P.stage + round, F = this.pen || (this.pen = {}); if (F.id !== id) { F.id = id; F.t = 0; F.shot = null; this.camSnap = true; this.fade = 1; shooter.place(spotX - 1.9 * S, .55 * S, Math.PI / 2); keeper.place(line, 0, -Math.PI / 2); keeper.anim.action = shooter.anim.action = null; F.ball = null; }
    F.t += dt; if (sc.phase === 'anim' && F.shot !== sc) { F.shot = sc; F.st = 0; F.moved = false; const d = sc.keeperDive; shooter.play('shoot', {at: actionInfo('shoot').contact - .10}); if (d === 'center') keeper.play('block'); else keeper.play('dive', {mirror: d === 'right', at: .02}); }
    for (const a of this.actors.values()) { a.hidden = a !== shooter && a !== keeper; if (a.hidden) a.fresh = true; }
    const at = this.ball, dirs = {left: -1, center: 0, right: 1}, anim = !!F.shot && F.shot === sc; if (anim) F.st += dt;
    const run = anim ? ease(F.st / .16) : 0; shooter.step(dt, S, lerp(spotX - 1.9 * S, spotX - .35 * S, run), lerp(.55 * S, .16 * S, run), {free: true, yaw: Math.PI / 2, crouch: 0, poses: anim ? {} : {hips: 1}, ball: at});
    const dive = anim ? dirs[sc.keeperDive] : 0, k = anim ? ease((F.st - .02) / .45) : 0, sway = anim ? 0 : Math.sin(F.t * 2.3) * .5; keeper.step(dt, S, line - .2, sway + dive * 2.0 * S * k, {free: true, yaw: -Math.PI / 2, crouch: 1, poses: {ready: anim ? 0 : 1}, ball: at});
    let x = spotX, y = R, z = 0;
    if (anim) {
      const saved = sc.kind === 'save' ? sc.success : !sc.success && sc.keeperDive === sc.shotDir, goal = sc.kind === 'shoot' ? sc.success : !sc.success, side = dirs[sc.shotDir], t = clamp((F.st - .10) / .42, 0, 1), over = !goal && !saved;
      const end = {x: goal ? HALF.x + 2.3 : over ? HALF.x + 7 : line - .5, y: goal ? side ? 1.7 : 2.6 : over ? side ? 2.2 : 5.4 : side ? 1.5 : 1.1, z: goal ? side * 5 : over ? side * 8.4 : side * 3.0 * S * .95};
      x = lerp(x, end.x, t); z = lerp(z, end.z, t); y = lerp(R, end.y, t) + Math.sin(t * Math.PI) * .35; if (t >= 1) { const l = F.st - .52; if (!F.moved) { F.moved = true; if (goal) this.stadium.goals[1].strike(end.y, end.z, 1.1); this.excite[goal ? shootTeam : keepTeam] = 1.1; shooter.play(goal ? 'fistPump' : 'stumble', goal ? {} : {at: 9}); } y = Math.max(R, end.y - 4.9 * l * l); if (saved) { x = end.x - Math.min(l * 5, 3); z = end.z + side * l * 2.5; } else if (over) x += l * 9; }
    }
    this.moveBall(dt, x, y, z, R); this.stadium.showNear(false); const tall = this.w < this.h * 1.2;
    this.shot(new THREE.Vector3(spotX - (tall ? 13 : 9.2) * (S / 1.45), 3.3, tall ? 1.2 : 2.6), new THREE.Vector3(HALF.x, 1.5, 0), tall ? 52 : 40, dt, 4);
  }
  // ---- Text and gauges on top ----------------------------------------------------------
  text(t, x, y, size, color, align = 'center', weight = 800, max) { const g = this.g; g.font = weight > 700 ? `${weight - 50} condensed ${size}px Anybody,Arial` : `${weight} ${size}px Archivo,Arial`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(t, x, y, max); }
  block(x, y, w, h, color) { this.g.fillStyle = color; this.g.fillRect(x, y, w, h); }
  wide(t, size, weight = 800) { this.g.font = `${weight - 50} condensed ${size}px Anybody,Arial`; return this.g.measureText(t).width; }
  loading(s) {
    // Two halves in the shirt colours; a white bar fills along the halfway line.
    const g = this.g, w = this.w, h = this.h, n = s.players.length || 22, k = clamp(this.actors.size / n, 0, 1), size = Math.min(34, w * .06); g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ['blue', 'red'].forEach((t, i) => { this.block(i * w / 2, 0, w / 2, h, this.kits[t].main); this.text(s.teams[t].name, w * (.25 + i / 2), h / 2, size, this.labels[t], 'center', 900, w / 2 - 30); });
    this.block(w / 2 - 3, 0, 6, h, 'rgba(255,255,255,.35)'); this.block(w / 2 - 3, 0, 6, h * k, '#ffffff'); this.text('Oyuncular sahaya çıkıyor', w / 4, h / 2 + size * 1.1, 15, this.labels.blue, 'center', 600);
  }
  info(s) {
    const g = this.g, w = this.w, h = this.h, S = this.S; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, w, h);
    this.selectRing.visible = this.pressRing.visible = this.targetRing.visible = this.offside.visible = false;
    if (this.cine || s.penalties || s.ended) this.dropRing.visible = this.dropDot.visible = this.streak.visible = this.ballShade.visible = false;
    const live = !this.cine && !s.penalties, u = clamp(w / 900, .8, 1.25);
    if (live && !s.ended) {
      const sp = s.setPiece, sel = this.actor(s.selected), put = (m, a, k = 1) => { m.visible = true; m.position.x = a.group.position.x; m.position.z = a.group.position.z; m.scale.setScalar(S / 1.45 * k); };
      if (sel) put(this.selectRing, sel); const press = this.actor(s.supportPresser); if (press) put(this.pressRing, press);
      const target = this.actor(sp?.team === 'blue' ? sp.previewTarget || sp.target || sp.defaultTarget : s.ball.held && s.ball.owner?.team === 'blue' ? s.keeperPassTarget : null); if (target) { put(this.targetRing, target, 1 + Math.sin(this.last * .006) * .08); this.tag(target, target.name, '#ffd400', '#11151b', u); }
      if (s.offsideLine?.time > 0) { this.offside.visible = true; this.offside.position.x = toX(s.offsideLine.x); this.offside.material.opacity = clamp(s.offsideLine.time / 1.65, 0, 1); const p = this.project(this.offside.position.x, 0, 5 - HALF.z); if (p) { this.block(p.x - 36, p.y - 34, 72, 24, '#ffd400'); this.text('Ofsayt', p.x, p.y - 21, 15, '#11151b', 'center', 800); } }
      const rival = this.actor(s.ball.owner); if (rival && rival !== sel && rival !== target) this.tag(rival, rival.name, this.kitOf(rival).main, this.labels[rival.team + (rival.role === 'gk' ? 'Gk' : '')], u * .95);
      // Hollow triangle: the man the switch button would give.
      const next = this.actor(s.nextSwitch), np = next && next !== sel && this.head(next, next === rival ? .8 : .22); if (np) { const k = 7 * u; g.beginPath(); g.moveTo(np.x, np.y); g.lineTo(np.x - k, np.y - k * 1.25); g.lineTo(np.x + k, np.y - k * 1.25); g.closePath(); g.lineJoin = 'miter'; g.strokeStyle = '#11151b'; g.lineWidth = 4.5 * u; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 2.2 * u; g.stroke(); }
      this.radar(s, u); if (sel) this.selected(sel, s, u);
    }
    if (s.penalties && s.penalty && !s.penalty.locked) this.meter(s.penalty);
    if (this.cine) this.captions(s, u);
    if (s.pausedLabel) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, w, h); this.text('Duraklatıldı', w / 2, h / 2, 36 * u, '#fff', 'center', 850); }
    if (this.fade > 0) { g.fillStyle = `rgba(17,21,27,${ease(this.fade)})`; g.fillRect(0, 0, w, h); }
  }
  head(a, up) { return this.project(a.group.position.x, (a.look.height + up) * this.S + Math.max(0, a.anim.pose[67]) * this.S, a.group.position.z); }
  tag(a, name, color, ink, u) { const p = this.head(a, .22); if (!p) return; const size = 13 * u, t = name.split(' ').slice(-1)[0], w = this.wide(t, size) + 12; this.block(p.x - w / 2, p.y - size * 1.5, w, size * 1.5, color); this.text(t, p.x, p.y - size * .7, size, ink); }
  selected(a, s, u) {
    const g = this.g, p = this.head(a, .16); if (!p) return; const k = 8 * u, paint = {color: this.labels[a.team + (a.role === 'gk' ? 'Gk' : '')]};
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - k, p.y - k * 1.2); g.lineTo(p.x + k, p.y - k * 1.2); g.closePath(); g.fill();
    // Shirt number on shirt colour, name on white, stamina as the lower edge.
    const f = this.project(a.group.position.x, 0, a.group.position.z + .95 * this.S); if (!f) return; const size = 14 * u, no = String(a.number), W1 = this.wide(no, size, 900) + 12, W2 = this.wide(a.name, size) + 16, w = W1 + W2, H = size * 1.55, x = clamp(f.x - w / 2, 4, Math.max(4, this.w - w - 4)), y = Math.min(f.y + 4, this.h - 46), by = y + H;
    this.block(x, y, W1, H, this.kitOf(a).main); this.text(no, x + W1 / 2, y + H * .54, size, paint.color, 'center', 900); this.block(x + W1, y, W2, H, '#ffffff'); this.text(a.name, x + W1 + W2 / 2, y + H * .54, size, '#11151b');
    this.block(x, by, w, 4, '#11151b'); this.block(x, by, w * clamp(a.p.stamina ?? 1, 0, 1), 4, a.p.exhausted ? '#e0392f' : '#ffd400');
    if (s.booked?.(a.p)) { g.fillStyle = '#ffd400'; g.fillRect(x + w + 4, y + 3, 9, 13); }
    const c = s.charge; if (c) { const W = 104 * u, X = f.x - W / 2, Y = by + 8; this.block(X, Y, W, 20, '#11151b'); const shot = c.kind === 'shoot', hot = c.power > (shot ? .86 : .92); if (shot) this.block(X + W * .55, Y, W * .31, 20, '#2e8b45'); this.block(X, Y, W * clamp(c.power, 0, 1), 20, hot ? '#e0392f' : '#ffffff'); if (shot) this.block(X + W * .86, Y, 2, 20, '#e0392f'); this.text({pass: 'Pas', through: 'Ara pas', cross: 'Orta', shoot: 'Şut'}[c.kind] || '', X + 7, Y + 11, 12, c.power > .45 && !hot ? '#11151b' : '#fff', 'left'); }
  }
  radar(s, u) {
    const g = this.g, R = s.radar; if (!R) return; const w = R.w, h = w * .58, y = R.y < 0 ? this.h - h + R.y : R.y, P = s.pitch, seen = this.project(this.ball.x, this.ball.y, this.ball.z);
    const at = swap => R.x === 'center' ? (this.w - w) / 2 : R.x < 0 !== swap ? this.w - w - Math.abs(R.x) : Math.abs(R.x);
    // The map steps aside for a ball that comes under it, as at a corner on the near side.
    let x = at(!!this.aside); if (seen && seen.x > x - 36 && seen.x < x + w + 36 && seen.y > y - 28) { this.aside = !this.aside; x = at(this.aside); }
    const px = v => x + (v + HALF.x) / (2 * HALF.x) * w, py = v => y + (v + HALF.z) / (2 * HALF.z) * h;
    this.block(x, y, w, h, 'rgba(17,21,27,.55)'); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.25; g.strokeRect(x, y, w, h); g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); const ring = P.circle * M / P.w * w, deep = P.box.d * M / P.w * w, half = P.box.h * M / P.h * h; g.moveTo(x + w / 2 + ring, y + h / 2); g.arc(x + w / 2, y + h / 2, ring, 0, TAU); g.stroke(); for (const e of [x, x + w - deep]) g.strokeRect(e, y + h / 2 - half, deep, half * 2);
    for (const a of this.actors.values()) { if (a === this.referee) continue; const me = a.p === s.selected, r = me ? 4.4 : 3.2; g.beginPath(); g.arc(px(a.x), py(a.z), r, 0, TAU); g.fillStyle = this.kits[a.team].main; g.fill(); g.strokeStyle = me ? '#fff' : this.kits[a.team].trim; g.lineWidth = me ? 2 : 1; g.stroke(); }
    g.fillStyle = '#ffd400'; const b = px(clamp(this.ball.x, -HALF.x, HALF.x)), c = py(clamp(this.ball.z, -HALF.z, HALF.z)); g.beginPath(); g.arc(b, c, 2.4, 0, TAU); g.fill(); g.strokeStyle = '#11151b'; g.lineWidth = 1; g.stroke();
  }
  meter(P) {
    const w = Math.min(this.w - 32, 560), h = 34, x = (this.w - w) / 2, y = this.h - 58, shoot = P.stage === 'shoot', segs = shoot ? [[0, .5, '#d3202a'], [.5, .75, '#ffd400'], [.75, 1, '#2f9e44']] : [[0, .85, '#d3202a'], [.85, .95, '#ffd400'], [.95, 1, '#2f9e44']];
    for (const [a, b, c] of segs) this.block(x + w * a, y, w * (b - a), h, c);
    const px = x + w * (P.meter || 0); this.block(px - 5, y - 8, 10, h + 16, '#11151b'); this.block(px - 3, y - 6, 6, h + 12, '#ffffff');
  }
  captions(s, u) {
    const c = this.cine, w = this.w, h = this.h;
    this.text(matchMedia('(pointer:coarse)').matches ? 'Geçmek için dokun' : 'Geçmek için bir tuşa bas', w - 16, h - 18, 14, '#fff', 'right', 600);
    // Name card: shirt number on the shirt colour, then the name on white.
    const card = (a, team, small) => {
      const size = 30 * u, no = String(a.number ?? ''), paint = {color: this.labels[team]}, W1 = Math.max(this.wide(no, size * 1.5, 900) + 26, 60 * u), W2 = Math.min(w - 32 - W1, Math.max(this.wide(a.name, size, 850), 150 * u) + 34), H = 72 * u, x = 16, y = h - H - 44;
      this.block(x, y, W1, H, this.kits[team].main); this.text(no, x + W1 / 2, y + H * .53, size * 1.5, paint.color, 'center', 900); this.block(x + W1, y, W2, H, '#fff'); this.text(a.name, x + W1 + 16, y + H * .38, size, '#11151b', 'left', 850, W2 - 30); this.text(small, x + W1 + 16, y + H * .74, 15 * u, '#525c67', 'left', 600, W2 - 30);
    };
    if (c.kind === 'intro') {
      if (c.focus) card(c.focus, c.focus.team + (c.focus.role === 'gk' ? 'Gk' : ''), s.teams[c.focus.team].name);
      else {
        const size = 40 * u, H = 74 * u, y = h - H - 52, half = Math.min(w / 2 - 12, Math.max(this.wide(s.teams.blue.name, size, 900), this.wide(s.teams.red.name, size, 900)) + 44);
        ['blue', 'red'].forEach((t, i) => { this.block(w / 2 + (i ? 3 : -half - 3), y, half, H, this.kits[t].main); this.text(s.teams[t].name, w / 2 + (i ? 1 : -1) * (half / 2 + 3), y + H * .54, size, this.labels[t], 'center', 900, half - 24); });
      }
      return;
    }
    if (c.replay) { this.block(16, 16, 78, 28, '#fff'); this.text('Tekrar', 55, 31, 17, '#11151b', 'center', 800); }
    if (c.replay || c.t > .7) card(c, c.team + (c.scorer.role === 'gk' ? 'Gk' : ''), `${c.minute} gol, ${s.score.blue}–${s.score.red}`);
  }
  destroy() { this.clear(); this.renderer.dispose(); this.canvas.remove(); this.overlay.remove(); }
}
