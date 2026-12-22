// Procedural footballer animation: gait curves from running biomechanics plus
// keyframed football actions. All angles are authored in degrees, anatomically:
// [flexion, twist, abduction/side bend] per joint.
import {BONE} from './human.js';

const D = Math.PI / 180, TAU = Math.PI * 2, N = 72;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const CH = {pv: BONE.pelvis, s1: BONE.spine1, s2: BONE.spine2, s3: BONE.spine3, nk: BONE.neck, hd: BONE.head, cl: BONE.clavL, al: BONE.armL, el: BONE.foreL, wl: BONE.handL, cr: BONE.clavR, ar: BONE.armR, er: BONE.foreR, wr: BONE.handR, hl: BONE.thighL, kl: BONE.calfL, fl: BONE.footL, tl: BONE.toeL, hr: BONE.thighR, kr: BONE.calfR, fr: BONE.footR, tr: BONE.toeR};
const ROOT = {x: 66, y: 67, z: 68, p: 69, yw: 70, r: 71};
// Signs that turn anatomical values into rotations; knees bend the other way.
const SIGN = {};
for (const k of Object.keys(CH)) SIGN[k] = 'pv s1 s2 s3 nk hd'.includes(k) ? [1, 1, 1] : k[0] === 'k' ? [1, k[1] === 'l' ? 1 : -1, 0] : [-1, k[1] === 'l' ? 1 : -1, k[1] === 'l' ? 1 : -1];
const swapSide = k => k in ROOT || 'pv s1 s2 s3 nk hd'.includes(k) ? k : k[0] + (k[1] === 'l' ? 'r' : 'l');

// ---- Gaits: samples over one cycle that starts at right foot strike --------
const GAITS = [
  {v: 1.35, stance: .60, hip: [27, 24, 14, 3, -7, -11, 2, 20, 30, 31], knee: [4, 16, 14, 8, 7, 22, 50, 60, 38, 10], foot: [0, -5, 3, 8, 10, -8, -16, -4, 2, 3], arm: 17, armC: -2, elbow: 18, elbowA: 8, abd: 9, lean: 2, twist: 5, peak: .9, bob: 0, toe: 14},
  {v: 3.6, stance: .37, hip: [31, 26, 12, -3, -13, -2, 17, 34, 41, 38], knee: [16, 37, 35, 22, 24, 62, 94, 84, 46, 18], foot: [5, 17, 17, 2, -22, -14, 0, 6, 8, 7], arm: 31, armC: -10, elbow: 78, elbowA: 16, abd: 13, lean: 8, twist: 9, peak: .84, bob: .055, toe: 22},
  {v: 8.6, stance: .25, hip: [43, 26, 3, -16, -17, 8, 40, 66, 70, 57], knee: [22, 35, 28, 20, 44, 100, 124, 104, 60, 26], foot: [6, 13, 4, -20, -26, -8, 4, 8, 9, 8], arm: 52, armC: -8, elbow: 88, elbowA: 18, abd: 15, lean: 15, twist: 12, peak: .80, bob: .085, toe: 26},
];
function curve(a, t) { // periodic Catmull-Rom
  t = (t - Math.floor(t)) * a.length;
  const i = t | 0, f = t - i, n = a.length, p0 = a[(i + n - 1) % n], p1 = a[i % n], p2 = a[(i + 1) % n], p3 = a[(i + 2) % n];
  return p1 + .5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)));
}
const LEG = {thigh: .50, calf: .485, ankle: .098, toe: .24, heel: .07}; // model metres (1.96 m tall)
// Ground covered per cycle, so planted feet do not skate.
for (const g of GAITS) {
  const at = t => { const h = curve(g.hip, t) * D, k = curve(g.knee, t) * D; return LEG.thigh * Math.sin(h) + LEG.calf * Math.sin(h - k); };
  g.stride = (at(0) - at(g.stance)) / g.stance * 1.04;
}

// ---- Football actions ------------------------------------------------------
// Times in seconds. Everything is written for the right foot and mirrored.
const ACTIONS = {
  shoot: {dur: .62, in: .035, out: .26, contact: .10, keys: [
    [0, {hr: [-32, 0, 8], kr: 82, fr: -30, hl: [20, 0, 4], kl: 26, fl: 6, s1: [-3, 8, 0], s3: [-7, 16, 0], al: [35, 0, 62], el: 30, ar: [-42, 0, 38], er: 34, nk: [14, -10, 0], y: -.05, p: -6}],
    [.10, {hr: [26, 0, 6], kr: 24, fr: -38, hl: [2, 0, 5], kl: 22, fl: 14, s1: [6, -4, 0], s3: [8, -10, 0], al: [-14, 0, 60], el: 24, ar: [12, 0, 48], er: 40, nk: [16, 4, 0], y: -.045, p: -3}],
    [.21, {hr: [82, 0, -6], kr: 9, fr: -34, hl: [-8, 0, 4], kl: 12, fl: -14, s1: [12, -8, 0], s3: [14, -20, 0], al: [-38, 0, 46], el: 22, ar: [44, 0, 40], er: 46, nk: [-8, 12, 0], y: .01, p: -4}],
    [.36, {hr: [66, 0, -8], kr: 44, fr: -16, hl: [-10, 0, 3], kl: 14, fl: -14, s1: [10, -6, 0], s3: [9, -14, 0], al: [-26, 0, 34], el: 34, ar: [28, 0, 30], er: 54, nk: [-6, 8, 0], y: .015, p: 0}],
    [.62, {hr: [26, 0, 0], kr: 26, fr: 0, hl: [-6, 0, 3], kl: 16, fl: 0, s1: [6, 0, 0], s3: [5, 0, 0], al: [-8, 0, 16], el: 50, ar: [10, 0, 16], er: 55, nk: [0, 0, 0], y: 0, p: 0}]]},
  pass: {dur: .42, in: .03, out: .2, contact: .07, keys: [
    [0, {hr: [-20, -34, 8], kr: 46, fr: 6, hl: [14, 0, 4], kl: 20, fl: 6, s3: [2, 8, 0], al: [18, 0, 36], el: 36, ar: [-22, 0, 24], er: 40, nk: [14, -4, 0], y: -.03}],
    [.07, {hr: [14, -58, 10], kr: 28, fr: 12, hl: [4, 0, 4], kl: 18, fl: 10, s3: [5, -2, 0], al: [-6, 0, 38], el: 32, ar: [4, 0, 28], er: 40, nk: [16, 0, 0], y: -.03}],
    [.17, {hr: [42, -48, 6], kr: 16, fr: 10, hl: [-6, 0, 4], kl: 14, fl: -4, s3: [6, -8, 0], al: [-20, 0, 30], el: 34, ar: [20, 0, 26], er: 44, nk: [4, 4, 0], y: -.01}],
    [.42, {hr: [14, -8, 2], kr: 20, fr: 0, hl: [0, 0, 3], kl: 14, fl: 0, s3: [4, 0, 0], al: [-6, 0, 14], el: 44, ar: [6, 0, 14], er: 46, nk: [0, 0, 0], y: 0}]]},
  cross: {dur: .60, in: .035, out: .25, contact: .09, keys: [
    [0, {hr: [-34, -18, 26], kr: 72, fr: -20, hl: [16, 0, 0], kl: 26, fl: 8, s1: [-2, 14, -6], s3: [-4, 22, -8], al: [20, 0, 82], el: 20, ar: [-40, 0, 44], er: 30, nk: [12, -16, 0], y: -.05, r: 8}],
    [.09, {hr: [20, -36, 24], kr: 24, fr: -22, hl: [2, 0, 0], kl: 24, fl: 12, s1: [4, -4, -8], s3: [6, -8, -10], al: [-16, 0, 78], el: 20, ar: [6, 0, 52], er: 36, nk: [12, 0, 4], y: -.045, r: 12}],
    [.22, {hr: [66, -20, 2], kr: 12, fr: -24, hl: [-8, 0, 2], kl: 14, fl: -10, s1: [8, -14, -4], s3: [10, -28, -6], al: [-46, 0, 50], el: 24, ar: [38, 0, 40], er: 46, nk: [-6, 20, 0], y: 0, r: 6}],
    [.60, {hr: [20, 0, 0], kr: 24, fr: 0, hl: [-4, 0, 3], kl: 14, fl: 0, s1: [4, 0, 0], s3: [4, 0, 0], al: [-8, 0, 16], el: 46, ar: [8, 0, 16], er: 50, nk: [0, 0, 0], y: 0, r: 0}]]},
  poke: {dur: .42, in: .05, out: .2, keys: [
    [0, {hr: [6, -10, 4], kr: 40, hl: [26, 0, 8], kl: 48, y: -.12, s1: [8, 0, 0], s3: [6, 8, 0], al: [20, 0, 44], el: 40, ar: [-20, 0, 40], er: 40}],
    [.12, {hr: [58, -24, 8], kr: 10, fr: 8, hl: [24, 0, 10], kl: 66, fl: 20, y: -.20, s1: [10, 0, 0], s3: [8, -10, 0], al: [-20, 0, 56], el: 34, ar: [26, 0, 44], er: 40}],
    [.42, {hr: [20, 0, 4], kr: 24, fr: 0, hl: [10, 0, 6], kl: 24, fl: 4, y: -.05, s1: [6, 0, 0], s3: [4, 0, 0], al: [0, 0, 20], el: 44, ar: [0, 0, 20], er: 44}]]},
  slide: {dur: 1.02, in: .07, out: .22, keys: [
    [0, {hr: [40, 0, 4], kr: 40, hl: [20, 0, 6], kl: 60, y: -.25, p: -14, s1: [8, 0, 0], al: [-20, 0, 40], el: 30, ar: [-30, 0, 40], er: 30}],
    [.13, {hr: [66, 0, 4], kr: 8, fr: -12, hl: [46, 0, 26], kl: 112, fl: -20, y: -.82, p: -50, r: 12, s1: [18, 0, 0], s3: [16, 0, 0], nk: [16, 0, 0], al: [-34, 0, 34], el: 14, ar: [30, 0, 60], er: 30}],
    [.42, {hr: [62, 0, 2], kr: 4, fr: -16, hl: [44, 0, 30], kl: 118, fl: -20, y: -.86, p: -56, r: 14, s1: [18, 0, 0], s3: [18, 0, 0], nk: [18, 0, 0], al: [-40, 0, 30], el: 10, ar: [36, 0, 64], er: 26}],
    [.72, {hr: [52, 0, 6], kr: 60, fr: 6, hl: [74, 0, 14], kl: 118, fl: 0, y: -.52, p: -6, r: 4, s1: [22, 0, 0], s3: [14, 0, 0], nk: [-6, 0, 0], al: [-20, 0, 34], el: 24, ar: [30, 0, 30], er: 40}],
    [1.02, {hr: [18, 0, 4], kr: 30, fr: 6, hl: [24, 0, 4], kl: 34, fl: 6, y: -.06, p: 4, r: 0, s1: [8, 0, 0], s3: [4, 0, 0], nk: [0, 0, 0], al: [0, 0, 16], el: 40, ar: [0, 0, 16], er: 40}]]},
  header: {dur: .62, in: .05, out: .2, contact: .12, keys: [
    [0, {y: .16, s1: [-10, 0, 0], s2: [-10, 0, 0], s3: [-12, 0, 0], nk: [-16, 0, 0], hr: [-18, 0, 6], kr: 48, fr: -30, hl: [-10, 0, 6], kl: 40, fl: -30, al: [50, 0, 50], el: 70, ar: [50, 0, 50], er: 70}],
    [.12, {y: .36, s1: [10, 0, 0], s2: [10, 0, 0], s3: [12, 0, 0], nk: [18, 0, 0], hr: [10, 0, 6], kr: 26, fr: -30, hl: [16, 0, 6], kl: 30, fl: -30, al: [-30, 0, 46], el: 60, ar: [-30, 0, 46], er: 60}],
    [.34, {y: .12, s1: [10, 0, 0], s2: [8, 0, 0], s3: [8, 0, 0], nk: [6, 0, 0], hr: [8, 0, 5], kr: 16, fr: -20, hl: [10, 0, 5], kl: 16, fl: -20, al: [-10, 0, 36], el: 50, ar: [-10, 0, 36], er: 50}],
    [.44, {y: -.14, s1: [12, 0, 0], s2: [6, 0, 0], s3: [6, 0, 0], nk: [-6, 0, 0], hr: [44, 0, 6], kr: 66, fr: 22, hl: [44, 0, 6], kl: 66, fl: 22, al: [0, 0, 34], el: 40, ar: [0, 0, 34], er: 40}],
    [.62, {y: 0, s1: [3, 0, 0], s2: [2, 0, 0], s3: [2, 0, 0], nk: [0, 0, 0], hr: [6, 0, 4], kr: 12, fr: 6, hl: [6, 0, 4], kl: 12, fl: 6, al: [0, 0, 14], el: 24, ar: [0, 0, 14], er: 24}]]},
  // Keeper dives to the model's right; mirrored for the left.
  dive: {dur: 1.55, in: .06, out: .3, keys: [
    [0, {y: -.16, r: 14, hr: [36, 0, 16], kr: 52, hl: [20, 0, 20], kl: 40, s1: [6, 0, -6], ar: [70, 0, 60], er: 30, al: [60, 0, 20], el: 40}],
    [.16, {y: -.14, r: 58, hr: [6, 0, 6], kr: 18, fr: -30, hl: [0, 0, 26], kl: 22, fl: -34, s1: [0, 0, -8], s3: [0, 0, -8], nk: [-4, 0, -14], ar: [168, 0, 6], er: 6, al: [158, 0, -14], el: 12}],
    [.36, {y: -.58, r: 84, hr: [10, 0, 2], kr: 26, fr: -30, hl: [-4, 0, 22], kl: 30, fl: -30, s1: [2, 0, -10], s3: [2, 0, -8], nk: [-2, 0, -16], ar: [172, 0, 2], er: 6, al: [160, 0, -16], el: 14}],
    [.52, {y: -.86, r: 88, hr: [24, 0, 2], kr: 44, fr: -16, hl: [12, 0, 16], kl: 46, fl: -20, s1: [8, 0, -4], s3: [8, 0, -4], nk: [4, 0, -10], ar: [150, 0, 0], er: 26, al: [138, 0, -12], el: 34}],
    [.85, {y: -.84, r: 74, hr: [52, 0, 4], kr: 84, hl: [40, 0, 10], kl: 70, s1: [16, 0, 0], s3: [12, 0, 0], nk: [-6, 0, 0], ar: [96, 0, 8], er: 54, al: [80, 0, 6], el: 60}],
    [1.18, {y: -.50, r: 16, p: 14, hr: [88, 0, 8], kr: 104, fr: 14, hl: [30, 0, 10], kl: 96, fl: -20, s1: [18, 0, 0], s3: [10, 0, 0], nk: [-14, 0, 0], ar: [34, 0, 24], er: 40, al: [30, 0, 24], el: 50}],
    [1.55, {y: -.08, r: 0, p: 0, hr: [26, 0, 10], kr: 38, fr: 12, hl: [26, 0, 10], kl: 38, fl: 12, s1: [10, 0, 0], s3: [6, 0, 0], nk: [-6, 0, 0], ar: [22, 0, 28], er: 50, al: [22, 0, 28], el: 50}]]},
  // Low block for shots close to the body.
  block: {dur: .7, in: .06, out: .25, keys: [
    [0, {y: -.2, hr: [40, 0, 18], kr: 60, hl: [40, 0, 18], kl: 60, s1: [14, 0, 0], ar: [40, 0, 30], er: 30, al: [40, 0, 30], el: 30}],
    [.14, {y: -.42, hr: [62, -20, 24], kr: 100, hl: [66, 20, 20], kl: 96, s1: [22, 0, 0], s3: [14, 0, 0], nk: [6, 0, 0], ar: [48, 0, 14], er: 24, al: [48, 0, 14], el: 24}],
    [.7, {y: -.08, hr: [26, 0, 10], kr: 38, hl: [26, 0, 10], kl: 38, s1: [10, 0, 0], s3: [4, 0, 0], nk: [0, 0, 0], ar: [22, 0, 24], er: 46, al: [22, 0, 24], el: 46}]]},
  throwBall: {dur: .5, in: .04, out: .22, contact: .08, keys: [
    [0, {ar: [150, 0, 34], er: 70, al: [66, 0, 26], el: 20, s1: [-4, 14, 0], s3: [-8, 24, 0], hr: [-14, 0, 4], kr: 20, hl: [24, 0, 4], kl: 18}],
    [.10, {ar: [128, 0, 26], er: 12, al: [10, 0, 34], el: 40, s1: [6, -6, 0], s3: [10, -10, 0], hr: [-20, 0, 4], kr: 28, hl: [26, 0, 4], kl: 24}],
    [.24, {ar: [40, 0, 8], er: 14, al: [-24, 0, 30], el: 50, s1: [14, -16, 0], s3: [16, -22, 0], hr: [-10, 0, 4], kr: 40, hl: [20, 0, 4], kl: 22}],
    [.5, {ar: [6, 0, 12], er: 26, al: [0, 0, 12], el: 26, s1: [4, 0, 0], s3: [2, 0, 0], hr: [0, 0, 4], kr: 12, hl: [8, 0, 4], kl: 12}]]},
  throwIn: {dur: .5, in: .03, out: .22, contact: .08, keys: [
    [0, {ar: [172, 0, 4], er: 74, al: [172, 0, 4], el: 74, s1: [-10, 0, 0], s3: [-12, 0, 0], nk: [6, 0, 0], hr: [-10, 0, 3], kr: 16, hl: [16, 0, 3], kl: 20}],
    [.10, {ar: [140, 0, 4], er: 20, al: [140, 0, 4], el: 20, s1: [8, 0, 0], s3: [10, 0, 0], nk: [-4, 0, 0], hr: [-20, 0, 3], kr: 20, hl: [14, 0, 3], kl: 16}],
    [.24, {ar: [66, 0, 8], er: 12, al: [66, 0, 8], el: 12, s1: [18, 0, 0], s3: [14, 0, 0], nk: [-10, 0, 0], hr: [-22, 0, 3], kr: 30, hl: [16, 0, 3], kl: 18}],
    [.5, {ar: [8, 0, 10], er: 20, al: [8, 0, 10], el: 20, s1: [3, 0, 0], s3: [2, 0, 0], nk: [0, 0, 0], hr: [0, 0, 3], kr: 8, hl: [6, 0, 3], kl: 8}]]},
  stumble: {dur: 1.7, in: .06, out: .35, keys: [
    [0, {y: -.1, p: 18, hr: [30, 0, 4], kr: 60, hl: [-10, 0, 4], kl: 30, ar: [60, 0, 40], er: 20, al: [60, 0, 40], el: 20}],
    [.22, {y: -.62, p: 66, s1: [-6, 0, 0], nk: [-26, 0, 0], hr: [18, 0, 8], kr: 70, hl: [4, 0, 6], kl: 40, ar: [96, 0, 26], er: 24, al: [96, 0, 26], el: 24}],
    [.42, {y: -.87, p: 86, r: 10, s1: [-4, 0, 0], nk: [-24, 0, 0], hr: [10, 0, 10], kr: 40, fr: -30, hl: [2, 0, 8], kl: 24, fl: -30, ar: [120, 0, 40], er: 60, al: [110, 0, 40], el: 70}],
    [.95, {y: -.84, p: 80, r: 4, s1: [-10, 0, 0], nk: [-20, 0, 0], hr: [24, 0, 10], kr: 60, hl: [14, 0, 8], kl: 50, ar: [80, 0, 34], er: 70, al: [80, 0, 34], el: 70}],
    [1.35, {y: -.46, p: 34, r: 0, s1: [12, 0, 0], nk: [-20, 0, 0], hr: [92, 0, 8], kr: 100, fr: 14, hl: [24, 0, 6], kl: 92, fl: -20, ar: [50, 0, 14], er: 20, al: [40, 0, 14], el: 30}],
    [1.7, {y: -.04, p: 4, s1: [8, 0, 0], nk: [0, 0, 0], hr: [16, 0, 4], kr: 24, fr: 6, hl: [16, 0, 4], kl: 24, fl: 6, ar: [6, 0, 14], er: 30, al: [6, 0, 14], el: 30}]]},
  // ---- Reactions
  fistPump: {dur: 2.2, in: .16, out: .3, keys: [
    [0, {ar: [30, 0, 20], er: 110, al: [-10, 0, 26], el: 70, s1: [10, 0, 0], y: -.10, hr: [30, 0, 8], kr: 44, fr: 14, hl: [22, 0, 8], kl: 40, fl: 16}],
    [.24, {ar: [150, 0, 14], er: 50, al: [-20, 0, 34], el: 80, s1: [-6, 0, 0], s3: [-8, 0, 0], nk: [-10, 0, 0], y: .22, hr: [40, 0, 4], kr: 80, fr: -20, hl: [-6, 0, 4], kl: 20, fl: -30}],
    [.5, {ar: [50, 0, 26], er: 124, al: [20, 0, 30], el: 110, s1: [14, 0, 0], s3: [8, 0, 0], nk: [-8, 0, 0], y: -.14, hr: [34, 0, 12], kr: 52, fr: 16, hl: [34, 0, 12], kl: 52, fl: 16}],
    [.9, {ar: [62, 0, 22], er: 118, al: [62, 0, 22], el: 118, s1: [10, 0, 0], s3: [4, 0, 0], nk: [-14, 0, 0], y: -.08, hr: [22, 0, 12], kr: 34, fr: 12, hl: [22, 0, 12], kl: 34, fl: 12}],
    [1.2, {ar: [40, 0, 26], er: 126, al: [40, 0, 26], el: 126, s1: [16, 0, 0], y: -.14, hr: [32, 0, 12], kr: 50, fr: 16, hl: [32, 0, 12], kl: 50, fl: 16}],
    [2.2, {ar: [150, 0, 24], er: 20, al: [150, 0, 24], el: 20, s1: [-4, 0, 0], s3: [-6, 0, 0], nk: [-10, 0, 0], y: 0, hr: [0, 0, 8], kr: 6, fr: 4, hl: [0, 0, 8], kl: 6, fl: 4}]]},
  jumpTurn: {dur: 2.4, in: .12, out: .3, keys: [
    [0, {y: -.16, hr: [36, 0, 8], kr: 56, fr: 18, hl: [36, 0, 8], kl: 56, fl: 18, s1: [12, 0, 0], ar: [-40, 0, 20], er: 20, al: [-40, 0, 20], el: 20, yw: 0}],
    [.30, {y: .46, hr: [16, 0, 10], kr: 40, fr: -30, hl: [6, 0, 10], kl: 26, fl: -30, s1: [-4, 0, 0], ar: [150, 0, 40], er: 30, al: [150, 0, 40], el: 30, yw: 100}],
    [.60, {y: -.10, hr: [16, 0, 24], kr: 30, fr: 10, hl: [16, 0, 24], kl: 30, fl: 10, s1: [6, 0, 0], s3: [-6, 0, 0], ar: [-26, 0, 36], er: 4, al: [-26, 0, 36], el: 4, yw: 180}],
    [.75, {y: -.03, hr: [2, 0, 24], kr: 6, fr: 2, hl: [2, 0, 24], kl: 6, fl: 2, s1: [-6, 0, 0], s3: [-14, 0, 0], nk: [-10, 0, 0], ar: [-30, 0, 40], er: 0, al: [-30, 0, 40], el: 0, yw: 180}],
    [2.4, {y: -.03, hr: [2, 0, 24], kr: 6, fr: 2, hl: [2, 0, 24], kl: 6, fl: 2, s1: [-6, 0, 0], s3: [-12, 0, 0], nk: [-10, 0, 0], ar: [-28, 0, 38], er: 0, al: [-28, 0, 38], el: 0, yw: 180}]]},
  kneeSlide: {dur: 2.4, in: .14, out: .35, keys: [
    [0, {y: -.2, p: -4, hr: [30, 0, 8], kr: 60, hl: [30, 0, 8], kl: 60, ar: [20, 0, 50], er: 20, al: [20, 0, 50], el: 20}],
    [.28, {y: -.50, p: -14, hr: [4, 0, 14], kr: 100, fr: -50, hl: [4, 0, 14], kl: 100, fl: -50, s1: [-8, 0, 0], s3: [-10, 0, 0], nk: [-10, 0, 0], ar: [10, 0, 96], er: 12, al: [10, 0, 96], el: 12}],
    [1.5, {y: -.50, p: -16, hr: [4, 0, 14], kr: 100, fr: -50, hl: [4, 0, 14], kl: 100, fl: -50, s1: [-10, 0, 0], s3: [-14, 0, 0], nk: [-14, 0, 0], ar: [20, 0, 118], er: 14, al: [20, 0, 118], el: 14}],
    [2.4, {y: -.50, p: -6, hr: [4, 0, 14], kr: 96, fr: -50, hl: [4, 0, 14], kl: 96, fl: -50, s1: [0, 0, 0], s3: [0, 0, 0], nk: [0, 0, 0], ar: [60, 0, 40], er: 100, al: [60, 0, 40], el: 100}]]},
};
// Looping upper-body overlays.
const POSES = {
  airplane: {al: [6, 0, 88], el: 8, ar: [6, 0, 88], er: 8},
  armsUp: {al: [158, 0, 22], el: 18, ar: [158, 0, 22], er: 18, nk: [-10, 0, 0]},
  point: {ar: [128, 0, 10], er: 6, al: [-6, 0, 20], el: 40, nk: [-8, 0, 0]},
  hips: {al: [-22, 0, 44], el: [86, -60, 0], ar: [-22, 0, 44], er: [86, -60, 0], nk: [20, 0, 0], s3: [6, 0, 0]},
  headHands: {al: [132, 0, 52], el: 138, ar: [132, 0, 52], er: 138, nk: [18, 0, 0], s3: [6, 0, 0]},
  hold: {al: [44, 14, 8], el: 78, ar: [44, 14, 8], er: 78},
  overhead: {al: [172, 0, 4], el: 66, ar: [172, 0, 4], er: 66, s1: [-5, 0, 0], s3: [-6, 0, 0]},
  ready: {al: [30, 0, 30], el: 56, ar: [30, 0, 30], er: 56},
  wall: {al: [30, 26, 0], el: 46, ar: [30, 26, 0], er: 46, nk: [8, 0, 0]},
  card: {ar: [170, 0, 8], er: 6, al: [0, 0, 8], el: 14},
  whistle: {ar: [70, 0, 10], er: 128, al: [0, 0, 8], el: 16},
};
function compile(frame, mirror) {
  const v = [];
  for (const [key, val] of Object.entries(frame)) {
    const k = mirror ? swapSide(key) : key;
    if (k in ROOT) { const flip = mirror && (k === 'x' || k === 'yw' || k === 'r') ? -1 : 1; v.push([ROOT[k], (k === 'x' || k === 'y' || k === 'z' ? val : val * D) * flip]); continue; }
    const a = Array.isArray(val) ? val : [val, 0, 0], centre = 'pv s1 s2 s3 nk hd'.includes(k);
    for (let i = 0; i < 3; i++) if (SIGN[k][i]) v.push([CH[k] * 3 + i, a[i] * SIGN[k][i] * D * (mirror && centre && i ? -1 : 1)]);
  }
  return v;
}
const LIB = {};
for (const [name, a] of Object.entries(ACTIONS)) LIB[name] = [false, true].map(mirror => {
  const tracks = new Map();
  for (const [t, frame] of a.keys) for (const [i, v] of compile(frame, mirror)) { if (!tracks.has(i)) tracks.set(i, []); tracks.get(i).push([t, v]); }
  // Channels that first appear later start from neutral.
  for (const track of tracks.values()) if (track[0][0] > 0) track.unshift([0, 0]);
  return {...a, tracks: [...tracks]};
});
const POSE = Object.fromEntries(Object.entries(POSES).map(([k, f]) => [k, [compile(f, false), compile(f, true)]]));
function sample(track, t) {
  if (t <= track[0][0]) return track[0][1];
  for (let i = 1; i < track.length; i++) if (t < track[i][0]) {
    const [t0, a] = track[i - 1], [t1, b] = track[i], h = t1 - t0, f = (t - t0) / h;
    const p = i > 1 ? (b - track[i - 2][1]) / (t1 - track[i - 2][0]) * h : (b - a), n = i < track.length - 1 ? (track[i + 1][1] - a) / (track[i + 1][0] - t0) * h : 0;
    const f2 = f * f, f3 = f2 * f;
    return a * (2 * f3 - 3 * f2 + 1) + p * (f3 - 2 * f2 + f) * .6 + b * (3 * f2 - 2 * f3) + n * (f3 - f2) * .6;
  }
  return track[track.length - 1][1];
}
export const actionInfo = name => ACTIONS[name];

const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export class Animator {
  constructor(seed = 0) {
    this.pose = new Float32Array(N); this.phase = seed % 1; this.seed = seed; this.time = seed * 7; this.yaw = 0; this.v = 0; this.fwd = 0; this.side = 0; this.turn = 0; this.lean = 0;
    this.action = null; this.held = {}; this.crouch = 0; this.look = [0, 0];
  }
  play(name, {mirror = false, at = 0, rate = 1} = {}) { this.action = {name, clip: LIB[name][mirror ? 1 : 0], t: at, age: 0, rate}; }
  get acting() { return this.action?.name; }
  // inp: vx,vz (m/s, already divided by body scale), face (yaw), lookYaw/lookPitch,
  // crouch 0..1, poses {name: weight target}, mirrorPose
  update(dt, inp) {
    this.time += dt;
    const P = this.pose; P.fill(0);
    const speed = Math.hypot(inp.vx, inp.vz), prevV = this.v;
    this.v += (speed - this.v) * (1 - Math.exp(-dt * 14));
    const v = this.v, dy = wrap(inp.face - this.yaw), turnRate = inp.turnRate || 11, step = dy * (1 - Math.exp(-dt * turnRate));
    this.yaw = wrap(this.yaw + step);
    this.turn += (clamp(step / Math.max(dt, .001), -5, 5) - this.turn) * (1 - Math.exp(-dt * 8));
    this.lean += (clamp((v - prevV) / Math.max(dt, .001), -9, 9) - this.lean) * (1 - Math.exp(-dt * 6));
    // Velocity in the body frame lets players shuffle sideways or backpedal.
    const rel = speed > .15 ? Math.atan2(inp.vx, inp.vz) - this.yaw : 0, k = 1 - Math.exp(-dt * 10);
    this.fwd += ((speed > .15 ? Math.cos(rel) : 1) - this.fwd) * k; this.side += ((speed > .15 ? Math.sin(rel) : 0) - this.side) * k;
    // Blend neighbouring gaits.
    let i = 0; while (i < GAITS.length - 2 && v > GAITS[i + 1].v) i++;
    const A = GAITS[i], B = GAITS[i + 1], f = clamp((v - A.v) / (B.v - A.v), 0, 1), mix = key => lerp(A[key], B[key], f);
    const move = clamp(v / 1.1, 0, 1), stride = mix('stride') * lerp(1, 1.12, clamp((v - B.v) / 3, 0, 1));
    this.phase += dt * Math.max(v, .0) / stride * (this.fwd < -.3 ? -1 : 1); this.phase -= Math.floor(this.phase);
    const ph = this.phase, idle = 1 - move, breath = Math.sin(this.time * 1.9), sway = Math.sin(this.time * .7 + this.seed * 9);
    this.crouch += ((inp.crouch || 0) - this.crouch) * (1 - Math.exp(-dt * 7));
    const cr = this.crouch * (1 - .75 * clamp(v / 5, 0, 1));
    const af = Math.max(.2, Math.abs(this.fwd)), as = this.side;
    for (const [s, off, th, ca, fo, to] of [[-1, 0, BONE.thighR, BONE.calfR, BONE.footR, BONE.toeR], [1, .5, BONE.thighL, BONE.calfL, BONE.footL, BONE.toeL]]) {
      const t = ph + off;
      const hip = lerp(curve(A.hip, t), curve(B.hip, t), f), knee = lerp(curve(A.knee, t), curve(B.knee, t), f), foot = lerp(curve(A.foot, t), curve(B.foot, t), f);
      const mean = 10, h = mean + (hip - mean) * af;
      const stand = [3 + cr * 30 + (s === 1 ? 1 : -1) * sway * 1.5, 6 + cr * 44, 3 + cr * 14];
      const swing = Math.sin((t - mix('stance') / 2) * TAU);
      P[th * 3] = -lerp(stand[0], h + cr * 14, move) * D;
      P[th * 3 + 2] = s * lerp(4 + cr * 9, 2 + 3 * Math.abs(as), move) * D + as * -swing * 17 * move * clamp(v / 2, .4, 1) * D;
      P[th * 3 + 1] = s * lerp(9, 3, move) * D;
      P[ca * 3] = lerp(stand[1], knee * lerp(.65, 1, af) + cr * 20, move) * D;
      P[fo * 3] = -lerp(stand[2], foot, move) * D;
      const push = Math.max(0, Math.sin((t - mix('stance') + .13) / .26 * Math.PI)) * ((t % 1) > mix('stance') - .13 && (t % 1) < mix('stance') + .13 ? 1 : 0);
      P[to * 3] = -push * mix('toe') * move * D;
    }
    // Arms counter-swing the legs.
    const amp = mix('arm') * af, peak = mix('peak');
    for (const [s, off, ar, el, cl] of [[-1, .5, BONE.armR, BONE.foreR, BONE.clavR], [1, 0, BONE.armL, BONE.foreL, BONE.clavL]]) {
      const c = Math.cos((ph + off - peak) * TAU);
      P[ar * 3] = -lerp(2 + breath * .8, mix('armC') + amp * c, move) * D;
      P[ar * 3 + 2] = s * lerp(8 + cr * 14, mix('abd') + Math.max(0, -c) * 7, move) * D;
      P[ar * 3 + 1] = -s * lerp(6, 10 + 16 * Math.max(0, c) * f, move) * D;
      P[el * 3] = -lerp(12 + cr * 34, mix('elbow') + mix('elbowA') * c, move) * D;
      P[cl * 3 + 1] = -s * c * 5 * move * D;
    }
    const tw = Math.cos((ph - peak) * TAU) * mix('twist') * move * af, lean = lerp(1.5, mix('lean') * this.fwd, move) + clamp(this.lean, -8, 8) * 1.3 + cr * 13;
    P[1] = tw * .55 * D; P[69] = lean * .35 * D; P[71] = -this.turn * clamp(v / 6, 0, 1) * 4.2 * D;
    P[2] = Math.sin((ph - .12) * TAU) * 3 * move * D;
    for (const [b, w] of [[1, .25], [2, .25], [3, .3]]) { P[b * 3] = (lean * w + breath * idle * .5) * D; P[b * 3 + 1] = -tw * w * 1.7 * D; P[b * 3 + 2] = -P[2] * w; }
    // Eyes stay on the ball.
    const ly = clamp(wrap((inp.lookYaw ?? this.yaw) - this.yaw), -1.25, 1.25), lp = clamp(inp.lookPitch || 0, -.6, .7), kl = 1 - Math.exp(-dt * 7);
    this.look[0] += (ly - this.look[0]) * kl; this.look[1] += (lp - this.look[1]) * kl;
    P[BONE.neck * 3 + 1] = this.look[0] * .42; P[BONE.head * 3 + 1] = this.look[0] * .48; P[BONE.spine3 * 3 + 1] += this.look[0] * .12;
    P[BONE.neck * 3] = -lean * .4 * D + this.look[1] * .4; P[BONE.head * 3] = -lean * .35 * D + this.look[1] * .5;
    // Held poses (arms wide, hands on hips, ball in hands…).
    for (const name of Object.keys(POSE)) {
      const goal = inp.poses?.[name] || 0; let w = this.held[name] || 0;
      if (!goal && !w) continue;
      w += (goal - w) * (1 - Math.exp(-dt * 9)); this.held[name] = w < .004 && !goal ? 0 : w;
      for (const [c, val] of POSE[name][inp.mirrorPose ? 1 : 0]) P[c] = lerp(P[c], val, w);
    }
    // One-shot action on top.
    const a = this.action; let grounded = 1;
    if (a) {
      a.t += dt * a.rate; a.age += dt;
      const c = a.clip, w = ease(a.age / c.in) * ease((c.dur - a.t) / c.out);
      if (a.t >= c.dur) this.action = null;
      else for (const [ch, track] of c.tracks) P[ch] = lerp(P[ch], sample(track, a.t), w);
      if (c.tracks.some(([ch]) => ch === 67)) grounded = 1 - w;
    }
    // Rest the lowest sole on the ground, plus the airborne arc of a run.
    const bob = mix('bob') * move, st = mix('stance'), air = Math.max(0, Math.sin((((ph * 2) % 1) - st * 2) / (1 - st * 2) * Math.PI)) * (((ph * 2) % 1) > st * 2 ? 1 : 0);
    const ground = -this.lowest() + bob * air;
    P[67] = lerp(P[67], ground, grounded);
    if (grounded < 1) { const low = -this.lowest(); if (P[67] < low && Math.abs(P[69]) < .5 && Math.abs(P[71]) < .5) P[67] = lerp(P[67], low, 1 - grounded); }
    P[66] = P[68] = 0;
    return P;
  }
  // Height of the lowest sole point relative to the ground with the root at rest.
  lowest() {
    const P = this.pose; let low = 9;
    for (const [th, ca, fo] of [[BONE.thighR, BONE.calfR, BONE.footR], [BONE.thighL, BONE.calfL, BONE.footL]]) {
      const h = P[th * 3], z = P[th * 3 + 2], k = h + P[ca * 3], g = k + P[fo * 3], p = P[69], c = Math.cos(z);
      const y = 1.083 - LEG.thigh * Math.cos(h + p) * c - LEG.calf * Math.cos(k + p) * c, a = g + p;
      const toe = y - LEG.ankle * Math.cos(a) - LEG.toe * Math.sin(a), heel = y - LEG.ankle * Math.cos(a) + LEG.heel * Math.sin(a);
      low = Math.min(low, toe, heel);
    }
    return low;
  }
}
