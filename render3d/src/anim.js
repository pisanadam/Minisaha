// Footballer animation. Running, kicking, braking, jumping and waiting are motion
// capture (see ../motion); keeper dives, slides and celebrations are keyframed.
// Authored angles are in degrees, anatomically: [flexion, twist, abduction].
import {BONE} from './human.js';
import MOTION from './motion.json';

const D = Math.PI / 180, TAU = Math.PI * 2, N = 72;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const CH = {pv: BONE.pelvis, s1: BONE.spine1, s2: BONE.spine2, s3: BONE.spine3, nk: BONE.neck, hd: BONE.head, cl: BONE.clavL, al: BONE.armL, el: BONE.foreL, wl: BONE.handL, cr: BONE.clavR, ar: BONE.armR, er: BONE.foreR, wr: BONE.handR, hl: BONE.thighL, kl: BONE.calfL, fl: BONE.footL, tl: BONE.toeL, hr: BONE.thighR, kr: BONE.calfR, fr: BONE.footR, tr: BONE.toeR};
const ROOT = {x: 66, y: 67, z: 68, p: 69, yw: 70, r: 71};
// Signs that turn anatomical values into rotations; knees bend the other way.
const SIGN = {};
for (const k of Object.keys(CH)) SIGN[k] = 'pv s1 s2 s3 nk hd'.includes(k) ? [1, 1, 1] : k[0] === 'k' ? [1, k[1] === 'l' ? 1 : -1, 0] : [-1, k[1] === 'l' ? 1 : -1, k[1] === 'l' ? 1 : -1];
const swapSide = k => k in ROOT || 'pv s1 s2 s3 nk hd'.includes(k) ? k : k[0] + (k[1] === 'l' ? 'r' : 'l');

// ---- Recorded clips: frames x 72 channels, channel 67 is the gap under the feet
const CLIPS = MOTION;
function frames(clip) { // decoded on first use
  const raw = atob(clip.data), f = clip.f = new Float32Array(raw.length / 2);
  for (let i = 0; i < f.length; i++) { const v = raw.charCodeAt(i * 2) | raw.charCodeAt(i * 2 + 1) << 8; f[i] = (v > 32767 ? v - 65536 : v) / 4000; }
  return f;
}
// Reads a clip at frame t into out; loops wrap, the rest hold their ends.
function read(out, clip, t, loop, side = 0) {
  const n = clip.n, f = clip.f || frames(clip); if (loop) { t %= n; if (t < 0) t += n; } else t = clamp(t, 0, n - 1);
  const i = Math.min(t | 0, n - 1), u = t - i, at = k => (loop ? (k + n) % n : clamp(k, 0, n - 1)) * N, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
  for (let k = 0; k < N; k++) {
    const p0 = f[a + k], p1 = f[b + k], p2 = f[c + k], p3 = f[d + k];
    out[k] = p1 + .5 * u * (p2 - p0 + u * (2 * p0 - 5 * p1 + 4 * p2 - p3 + u * (3 * (p1 - p2) + p3 - p0)));
  }
  return side ? flip(out) : out;
}
const PAIRS = [[6, 10], [7, 11], [8, 12], [9, 13], [14, 18], [15, 19], [16, 20], [17, 21]];
function flip(p) { // left and right change places
  for (const [a, b] of PAIRS) for (let k = 0; k < 3; k++) { const v = p[a * 3 + k]; p[a * 3 + k] = p[b * 3 + k]; p[b * 3 + k] = v; }
  for (let i = 0; i < 22; i++) { p[i * 3 + 1] *= -1; p[i * 3 + 2] *= -1; }
  p[66] *= -1; p[70] *= -1; p[71] *= -1; return p;
}
const GAITS = [['walk', 1.4], ['jog', 3.1], ['run', 4.2], ['run2', 5.8, .9], ['sprint', 8.8, .9]].map(([name, v, k = 1]) => ({...CLIPS[name], v, stride: CLIPS[name].stride * k}));
const LEG = {thigh: .50, calf: .485, ankle: .098, toe: .24, heel: .07}; // model metres (1.96 m tall)
// ---- Football actions ------------------------------------------------------
// Times in seconds. Everything is written for the right foot and mirrored.
const ACTIONS = {
  shoot: {clip: 'shoot', in: .07, out: .24}, drive: {clip: 'drive', in: .07, out: .24}, cross: {clip: 'cross', in: .07, out: .24}, pass: {clip: 'pass', in: .06, out: .22},
  brake: {clip: 'brake', in: .16, out: .4},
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
  // The recorded jump with a header on top.
  header: {clip: 'jump', in: .06, out: .22, contact: .36, keys: [
    [0, {s1: [2, 0, 0], s2: [0, 0, 0], s3: [0, 0, 0], nk: [-6, 0, 0], al: [20, 0, 30], el: 50, ar: [20, 0, 30], er: 50}],
    [.26, {s1: [-10, 0, 0], s2: [-10, 0, 0], s3: [-14, 0, 0], nk: [-14, 0, 0], al: [46, 0, 52], el: 64, ar: [46, 0, 52], er: 64}],
    [.36, {s1: [10, 0, 0], s2: [10, 0, 0], s3: [14, 0, 0], nk: [20, 0, 0], al: [-24, 0, 50], el: 56, ar: [-24, 0, 50], er: 56}],
    [.58, {s1: [10, 0, 0], s2: [6, 0, 0], s3: [6, 0, 0], nk: [4, 0, 0], al: [-6, 0, 40], el: 44, ar: [-6, 0, 40], er: 44}],
    [.93, {s1: [3, 0, 0], s2: [2, 0, 0], s3: [2, 0, 0], nk: [0, 0, 0], al: [0, 0, 14], el: 24, ar: [0, 0, 14], er: 24}]]},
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
  folded: {al: [30, 0, 4], el: [92, -72, 0], ar: [38, 0, 4], er: [86, -76, 0], s3: [-3, 0, 0], nk: [-2, 0, 0]},
  headHands: {al: [132, 0, 52], el: 138, ar: [132, 0, 52], er: 138, nk: [18, 0, 0], s3: [6, 0, 0]},
  hold: {al: [24, 0, 12], el: [84, -34, 0], ar: [24, 0, 12], er: [84, -34, 0], s1: [4, 0, 0]},
  overhead: {al: [172, 0, 4], el: 66, ar: [172, 0, 4], er: 66, s1: [-5, 0, 0], s3: [-6, 0, 0]},
  clap: {al: [62, 0, 6], el: [62, -44, 0], ar: [62, 0, 6], er: [62, -44, 0], nk: [-4, 0, 0]},
  scarf: {al: [146, 0, 34], el: 26, ar: [146, 0, 34], er: 26, nk: [-6, 0, 0]},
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
for (const a of Object.values(ACTIONS)) if (a.clip) { const c = CLIPS[a.clip]; a.dur = (c.n - 1) / c.hz; a.contact ??= c.contact; }
const LIB = {};
for (const [name, a] of Object.entries(ACTIONS)) LIB[name] = [false, true].map(mirror => {
  const tracks = new Map();
  for (const [t, frame] of a.keys || []) for (const [i, v] of compile(frame, mirror)) { if (!tracks.has(i)) tracks.set(i, []); tracks.get(i).push([t, v]); }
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
const TMP = new Float32Array(N);
export class Animator {
  constructor(seed = 0) {
    const r = k => { const v = Math.sin(seed * 91.7 + k * 47.3) * 43758.5; return (v - Math.floor(v)) * 2 - 1; };
    this.pose = new Float32Array(N); this.last = new Float32Array(N); this.phase = seed % 1; this.seed = seed; this.time = 0; this.yaw = 0; this.v = 0; this.fwd = 1; this.side = 0; this.turn = 0;
    // Nobody runs exactly like the next player.
    this.style = {arms: 1 + r(1) * .16, elbow: r(2) * 9 * D, lean: r(3) * 2 * D, pace: 1 + r(4) * .035, idle: r(5) > 0 ? 'idle' : 'idle2', side: r(6) > 0 ? 1 : 0, from: (r(7) + 1) * 40, wide: r(8) * 3 * D};
    this.action = null; this.held = {}; this.crouch = 0; this.look = [0, 0]; this.vel = [0, 0]; this.acc = [0, 0]; this.top = 0; this.rest = 0; this.settle = 9; this.shown = false;
  }
  play(name, {mirror = false, at = 0, rate = 1, weight = 1} = {}) {
    if (this.shown) { this.settle = 0; this.last.set(this.pose); } // start from whatever the body is doing
    this.action = {name, clip: LIB[name][mirror ? 1 : 0], mirror, t: at, age: 0, rate, weight, fade: 1};
  }
  get acting() { return this.action?.name; }
  // inp: vx,vz (m/s, already divided by body scale), face (yaw), lookYaw/lookPitch,
  // crouch 0..1, poses {name: weight target}, mirrorPose
  update(dt, inp) {
    this.time += dt; const P = this.pose, S = this.style, step = Math.max(dt, .001);
    const speed = Math.hypot(inp.vx, inp.vz); this.v += (speed - this.v) * (1 - Math.exp(-dt * 14)); const v = this.v;
    const dy = wrap(inp.face - this.yaw), turned = dy * (1 - Math.exp(-dt * (inp.turnRate || 11))); this.yaw = wrap(this.yaw + turned);
    this.turn += (clamp(turned / step, -6, 6) - this.turn) * (1 - Math.exp(-dt * 8));
    // Acceleration in the body frame tilts the whole player: into turns, back when braking.
    if (dt > 0) { const ka = 1 - Math.exp(-dt * 7); for (const [i, now] of [[0, inp.vx], [1, inp.vz]]) { this.acc[i] += (clamp((now - this.vel[i]) / step, -14, 14) - this.acc[i]) * ka; this.vel[i] = now; } }
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), af = clamp(this.acc[0] * sy + this.acc[1] * cy, -10, 9), as = clamp(this.acc[0] * cy - this.acc[1] * sy, -9, 9);
    // Velocity in the body frame lets players shuffle sideways or backpedal.
    const rel = speed > .15 ? Math.atan2(inp.vx, inp.vz) - this.yaw : 0, k = 1 - Math.exp(-dt * 10);
    this.fwd += ((speed > .15 ? Math.cos(rel) : 1) - this.fwd) * k; this.side += ((speed > .15 ? Math.sin(rel) : 0) - this.side) * k;
    // Turning on the spot takes small steps.
    const pace = Math.max(v, Math.min(1, Math.abs(this.turn) * .34)), move = ease(pace / .95), back = ease((-this.fwd - .25) / .5);
    let i = 0; while (i < GAITS.length - 2 && pace > GAITS[i + 1].v) i++;
    const A = GAITS[i], B = GAITS[i + 1], f = clamp((pace - A.v) / (B.v - A.v), 0, 1);
    let stride = lerp(A.stride, B.stride, f) * lerp(.62, 1, clamp(pace / GAITS[0].v, 0, 1)) * lerp(1, 1.28, clamp((pace - 8.8) / 4, 0, 1)); stride = lerp(stride, CLIPS.back.stride * lerp(.7, 1.7, clamp(pace / 3.4, 0, 1)), back);
    this.phase += dt * pace / stride * S.pace; this.phase -= Math.floor(this.phase); const ph = this.phase * 32;
    // Waiting, then the two neighbouring gaits, then backwards.
    const rest = CLIPS[S.idle]; read(P, rest, (this.time + S.from) * rest.hz, true, S.side);
    if (move > 0) {
      const mix = (clip, w) => { if (w <= .001) return; read(TMP, clip, ph, true); for (let c = 0; c < N; c++) P[c] += (TMP[c] - P[c]) * w; };
      mix(A, move); if (f > 0) mix(B, move * f); if (back > 0) mix(CLIPS.back, back * move);
    }
    this.crouch += ((inp.crouch || 0) - this.crouch) * (1 - Math.exp(-dt * 7)); const cr = this.crouch * (1 - .75 * clamp(v / 5, 0, 1)), run = clamp(v / 3, 0, 1);
    const swing = Math.sin((this.phase - .15) * TAU) * this.side * 15 * move * clamp(v / 2, .4, 1) * D;
    P[BONE.thighR * 3] -= cr * 26 * D; P[BONE.thighL * 3] -= cr * 26 * D; P[BONE.calfR * 3] += cr * 40 * D; P[BONE.calfL * 3] += cr * 40 * D; P[BONE.footR * 3] -= cr * 13 * D; P[BONE.footL * 3] -= cr * 13 * D;
    P[BONE.thighR * 3 + 2] += -(cr * 8 + (1 - move) * 4) * D - swing; P[BONE.thighL * 3 + 2] += (cr * 8 + (1 - move) * 4) * D + swing;
    for (const [arm, fore, s] of [[BONE.armR, BONE.foreR, -1], [BONE.armL, BONE.foreL, 1]]) { P[arm * 3] = P[arm * 3] * lerp(1, S.arms, run) - cr * 10 * D; P[arm * 3 + 2] += s * (cr * 14 * D + S.wide * run); P[fore * 3] = Math.min(.03, P[fore * 3] - S.elbow * run - cr * 22 * D); }
    // Lean from the ankles for speed changes, sideways into curves.
    const lean = clamp(af / 9.8 * .62, -.34, .36) * clamp(.35 + v / 4, 0, 1), roll = clamp(-as / 9.8 * .62, -.36, .36) * clamp(v / 2.5, 0, 1);
    P[69] += lean + S.lean * run + cr * 5 * D; P[71] += roll; P[BONE.spine1 * 3] += cr * 6 * D; P[BONE.spine3 * 3] += cr * 5 * D - lean * .2; P[BONE.spine2 * 3 + 2] -= roll * .3; P[BONE.neck * 3 + 2] = P[BONE.neck * 3 + 2] * .15 - roll * .35; P[BONE.head * 3 + 2] *= .15;
    // Eyes stay on the ball; the recording keeps a little of its own head movement.
    const ly = clamp(wrap((inp.lookYaw ?? this.yaw) - this.yaw), -1.25, 1.25), lp = clamp(inp.lookPitch || 0, -.6, .7), kl = 1 - Math.exp(-dt * 7);
    this.look[0] += (ly - this.look[0]) * kl; this.look[1] += (lp - this.look[1]) * kl;
    const tilt = P[69] + P[3] + P[6] + P[9], n = BONE.neck * 3, h = BONE.head * 3;
    P[n] = P[n] * .15 - tilt * .42 + this.look[1] * .4; P[h] = P[h] * .15 - tilt * .34 + this.look[1] * .5; P[n + 1] = P[n + 1] * .3 + this.look[0] * .42; P[h + 1] = P[h + 1] * .3 + this.look[0] * .48; P[BONE.spine3 * 3 + 1] += this.look[0] * .12;
    // Held poses (arms wide, hands on hips, ball in hands…).
    for (const name of Object.keys(POSE)) {
      const goal = inp.poses?.[name] || 0; let w = this.held[name] || 0;
      if (!goal && !w) continue;
      w += (goal - w) * (1 - Math.exp(-dt * 9)); this.held[name] = w < .004 && !goal ? 0 : w;
      for (const [c, val] of POSE[name][inp.mirrorPose ? 1 : 0]) P[c] = lerp(P[c], val, w);
    }
    // A sudden stop from a run plants the feet.
    this.top = Math.max(v, this.top - dt * 9); this.rest = Math.max(0, this.rest - dt);
    if (!this.action && !this.rest && this.top > 5.4 && v < this.top * .5 && speed < 1.8 && this.fwd > .5 && !inp.steady) { this.rest = 3; this.top = 0; this.play('brake', {mirror: this.turn > .3 ? true : this.turn < -.3 ? false : this.phase > .5, at: .1, weight: .85}); }
    // One-shot action on top.
    const a = this.action; let grounded = 1;
    if (a) {
      a.t += dt * a.rate; a.age += dt; if (a.name === 'brake' && speed > 2.8) a.fade = Math.max(0, a.fade - dt * 6);
      const c = a.clip, w = ease(a.age / c.in) * ease((c.dur - a.t) / c.out) * a.weight * a.fade;
      if (a.t >= c.dur || !a.fade) this.action = null;
      else {
        if (c.clip) { const m = CLIPS[c.clip], head = [P[n], P[n + 1], P[h], P[h + 1]]; read(TMP, m, a.t * m.hz, false, a.mirror); if (a.name === 'brake') TMP[70] *= .55; for (let q = 0; q < N; q++) P[q] += (TMP[q] - P[q]) * w; if (a.name === 'brake') [P[n], P[n + 1], P[h], P[h + 1]] = head; }
        for (const [ch, track] of c.tracks) P[ch] = lerp(P[ch], sample(track, a.t), w);
        if (c.tracks.some(([ch]) => ch === 67)) grounded = 1 - w;
      }
    }
    // Rest the lowest sole on the ground, plus the recorded flight between steps.
    const low = -this.lowest(), air = P[67];
    P[67] = lerp(air, low + Math.max(0, grounded < 1 ? 0 : air), grounded);
    if (grounded < 1 && P[67] < low && Math.abs(P[69]) < .5 && Math.abs(P[71]) < .5) P[67] = lerp(P[67], low, 1 - grounded);
    P[66] = P[68] = 0;
    if (this.settle < .16) { this.settle += dt; const w = 1 - ease(this.settle / .16); for (let c = 0; c < N; c++) { P[c] += (this.last[c] - P[c]) * w; } }
    this.shown = true; return P;
  }
  // Height of the lowest sole point relative to the ground with the root at rest.
  lowest() {
    const P = this.pose; let low = 9; const sp = Math.sin(P[69]), cp = Math.cos(P[69]), sr = Math.sin(P[71]), cr = Math.cos(P[71]);
    for (const [th, ca, fo, side] of [[BONE.thighR, BONE.calfR, BONE.footR, -1], [BONE.thighL, BONE.calfL, BONE.footL, 1]]) {
      // World height of a point given in the frame of the pelvis, which pitches and rolls.
      const up = (x, y, z) => cp * (sr * x + cr * y) - sp * z, h = P[th * 3], z = P[th * 3 + 2], c = Math.cos(z), s = Math.sin(z), kn = h + P[ca * 3], g = kn + P[fo * 3], cg = Math.cos(g), sg = Math.sin(g);
      const hx = side * .1, l = LEG.thigh * Math.cos(h) + LEG.calf * Math.cos(kn), ax = hx + s * l, ay = -c * l, az = -LEG.thigh * Math.sin(h) - LEG.calf * Math.sin(kn);
      const sole = f => up(ax, ay - LEG.ankle * cg - f * sg, az - LEG.ankle * sg + f * cg);
      low = Math.min(low, 1.083 + sole(LEG.toe), 1.083 + sole(-LEG.heel));
    }
    return low;
  }
}
