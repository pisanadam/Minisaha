#!/usr/bin/env python3
"""Turns motion-capture recordings (BVH) into the compact clips the game plays.

    python3 convert.py <folder with the .bvh files> ../src/motion.json

Recordings: CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH
conversion by B. Hahne (cgspeed). See ../README.md for the file list and terms.

Every clip becomes frames of the game's own pose format: 22 joints x three
angles in the frame of its parent, limbs hanging down at zero, then the root.
"""
import base64, json, sys
from pathlib import Path
import numpy as np

UNIT = .056444                                   # BVH units to metres
JOINTS = ['pelvis', 'spine1', 'spine2', 'spine3', 'neck', 'head', 'clavL', 'armL', 'foreL', 'handL', 'clavR', 'armR', 'foreR', 'handR', 'thighL', 'calfL', 'footL', 'toeL', 'thighR', 'calfR', 'footR', 'toeR']
PARENT = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 3, 10, 11, 12, 0, 14, 15, 16, 0, 18, 19, 20]
SOURCE = dict(pelvis='Hips', spine1='LowerBack', spine2='Spine', spine3='Spine1', neck='Neck', head='Head', clavL='LeftShoulder', armL='LeftArm', foreL='LeftForeArm', clavR='RightShoulder', armR='RightArm', foreR='RightForeArm',
              thighL='LeftUpLeg', calfL='LeftLeg', footL='LeftFoot', toeL='LeftToeBase', thighR='RightUpLeg', calfR='RightLeg', footR='RightFoot', toeR='RightToeBase')
LIMB = dict(armL='LeftForeArm', foreL='LeftHand', armR='RightForeArm', foreR='RightHand', thighL='LeftLeg', calfL='LeftFoot', thighR='RightLeg', calfR='RightFoot')
THIGH, CALF, ANKLE, TOE, HEEL, HIP = .50, .485, .098, .24, .07, 1.083   # the model's legs in metres
ROOT = 66                                        # x, y (gap under the feet), z, pitch, yaw, roll


def turn(axis, v):
    c, s = np.cos(v), np.sin(v); o, z = np.ones_like(v), np.zeros_like(v)
    m = {'X': [[o, z, z], [z, c, -s], [z, s, c]], 'Y': [[c, z, s], [z, o, z], [-s, z, c]], 'Z': [[c, -s, z], [s, c, z], [z, z, o]]}[axis]
    return np.stack([np.stack(r, -1) for r in m], -2)


def between(a, b):
    """Smallest rotation that takes direction a to direction b."""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v, c = np.cross(a, b), a @ b
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k / (1 + c)


def euler(R):
    """Angles x, y, z with R = Ry Rx Rz, continuous over time."""
    x = np.arcsin(np.clip(-R[..., 1, 2], -1, 1)); y = np.arctan2(R[..., 0, 2], R[..., 2, 2]); z = np.arctan2(R[..., 1, 0], R[..., 1, 1]); out = np.stack([x, y, z], -1)
    for i in range(1, len(out)):  # of the two equivalent readings take the one next to the previous frame
        a = out[i]; b = np.array([np.pi - a[0], a[1] + np.pi, a[2] + np.pi]); p = out[i - 1]; a, b = [v - 2 * np.pi * np.round((v - p) / 2 / np.pi) for v in (a, b)]; out[i] = a if np.abs(a - p).sum() <= np.abs(b - p).sum() else b
    return out


class Recording:
    def __init__(self, path):
        head, motion = Path(path).read_text().split('MOTION'); self.name, parent, offset, channel, stack, n = [], [], [], [], [], 0
        for line in head.splitlines():
            w = line.split()
            if not w: continue
            if w[0] in ('ROOT', 'JOINT', 'End'):
                self.name.append(w[1] if w[0] != 'End' else 'End' + self.name[stack[-1]]); parent.append(stack[-1] if stack else -1); offset.append(None); channel.append([]); stack.append(len(parent) - 1)
            elif w[0] == 'OFFSET': offset[stack[-1]] = np.array([float(v) for v in w[1:4]]) * UNIT
            elif w[0] == 'CHANNELS': channel[stack[-1]] = [(n + i, c) for i, c in enumerate(w[2:])]; n += int(w[1])
            elif w[0] == '}': stack.pop()
        rows = motion.strip().splitlines(); self.dt = float(rows[1].split()[-1]); data = np.array([[float(v) for v in r.split()] for r in rows[3:]])  # row 0 is a T pose
        self.R, self.P, self.offset = {}, {}, dict(zip(self.name, offset))
        for i, name in enumerate(self.name):
            M, T = np.tile(np.eye(3), (len(data), 1, 1)), np.tile(offset[i], (len(data), 1))
            for c, kind in channel[i]:
                if kind.endswith('position'):
                    if parent[i] < 0: T[:, 'XYZ'.index(kind[0])] = data[:, c] * UNIT
                else: M = M @ turn(kind[0], np.radians(data[:, c]))
            up = self.name[parent[i]] if parent[i] >= 0 else None
            self.R[name] = self.R[up] @ M if up else M; self.P[name] = self.P[up] + np.einsum('fij,fj->fi', self.R[up], T) if up else T
        soles = np.stack([self.P[k][:, 1] for k in ('LeftToeBase', 'RightToeBase', 'LeftFoot', 'RightFoot', 'EndLeftToeBase', 'EndRightToeBase')])
        self.floor = {k: np.percentile(self.P[k][:, 1], 4) for k in ('LeftToeBase', 'RightToeBase', 'LeftFoot', 'RightFoot', 'EndLeftToeBase', 'EndRightToeBase')}
        self.leg = np.median(self.P['Hips'][:, 1]) / 1.0

    def gap(self):
        """Clearance of the lower foot: above zero only in the air."""
        return np.maximum(0, np.min([self.P[k][:, 1] - v for k, v in self.floor.items()], axis=0) - .012)

    def pose(self, heading):
        """Frames x 72 for a body that heads along +z at the given yaw (one value or one per frame)."""
        F = len(self.P['Hips']); back = turn('Y', -np.broadcast_to(np.asarray(heading, float), (F,)).copy()); G = {}
        for j in JOINTS:
            if j not in SOURCE: continue
            s = SOURCE[j]; fix = between(np.array([0, -1., 0]), self.offset[LIMB[j]]) if j in LIMB else np.eye(3)
            G[j] = back @ self.R[s] @ fix
        for side in 'LR':   # a planted foot is flat: remove the recording's own ankle offset
            foot = G['foot' + side]; pitch = np.arcsin(np.clip(-foot[:, 1, 2], -1, 1)); name = 'Left' if side == 'L' else 'Right'
            v = np.linalg.norm(np.gradient(self.P[name + 'ToeBase'], self.dt, axis=0), axis=1) + np.linalg.norm(np.gradient(self.P[name + 'Foot'], self.dt, axis=0), axis=1)
            flat = np.argsort(v)[:max(6, F // 12)]; G['foot' + side] = foot @ turn('X', np.full(F, -np.median(pitch[flat])))
        out = np.zeros((F, 72)); root = G['pelvis']
        for i, j in enumerate(JOINTS):
            if i == 0: continue
            if j.startswith('hand'): G[j] = G[JOINTS[PARENT[i]]]; continue
            up = G[JOINTS[PARENT[i]]]; r = np.swapaxes(up, 1, 2) @ G[j]
            if j[:-1] == 'arm':  # turn the upper arm so that its elbow bends straight forward
                d = -(np.swapaxes(G[j], 1, 2) @ G['fore' + j[-1]])[:, :, 1]; bend = np.hypot(d[:, 0], d[:, 2]); t = np.unwrap(np.arctan2(d[:, 0], d[:, 2])); w = np.clip((bend - .12) / .3, .02, 1) ** 2
                k = np.hanning(25); t = np.convolve(np.pad(t * w, 12, 'edge'), k, 'valid') / np.convolve(np.pad(w, 12, 'edge'), k, 'valid')
                G[j] = G[j] @ turn('Y', t); out[:, i * 3:i * 3 + 3] = euler(up.swapaxes(1, 2) @ G[j])
            elif j[:-1] in ('fore', 'calf'):  # hinges bend past a right angle: keep the direction, the next joint carries the twist
                d = -r[:, :, 1]; x, z = np.unwrap(np.arctan2(-d[:, 2], -d[:, 1])), np.arcsin(np.clip(d[:, 0], -1, 1)); out[:, i * 3], out[:, i * 3 + 2] = x, z; G[j] = up @ turn('X', x) @ turn('Z', z)
            else: out[:, i * 3:i * 3 + 3] = euler(r)
        for i in (17, 21): out[:, i * 3 + 1:i * 3 + 3] = 0; out[:, i * 3] = np.clip(out[:, i * 3], -.6, .05)
        e = euler(root); out[:, ROOT + 3], out[:, ROOT + 4], out[:, ROOT + 5] = e[:, 0], e[:, 1], e[:, 2]; out[:, ROOT + 1] = self.gap() * HIP / self.leg
        out[:, :ROOT] -= 2 * np.pi * np.round(np.median(out[:, :ROOT], 0) / 2 / np.pi)
        return out


def mirror(p):
    q = p.copy()
    for a, b in ((6, 10), (7, 11), (8, 12), (9, 13), (14, 18), (15, 19), (16, 20), (17, 21)): q[..., a * 3:a * 3 + 3], q[..., b * 3:b * 3 + 3] = p[..., b * 3:b * 3 + 3].copy(), p[..., a * 3:a * 3 + 3].copy()
    for i in range(22): q[..., i * 3 + 1] *= -1; q[..., i * 3 + 2] *= -1
    for c in (ROOT, ROOT + 4, ROOT + 5): q[..., c] *= -1
    return q


def soft(p, width):
    k = np.hanning(2 * width + 3)[1:-1]; k /= k.sum(); pad = np.concatenate([np.repeat(p[:1], width, 0), p, np.repeat(p[-1:], width, 0)])
    return np.stack([np.convolve(pad[:, c], k, 'valid') for c in range(p.shape[1])], -1)


def at(p, frames):
    i = np.clip(np.floor(frames).astype(int), 0, len(p) - 2); f = (frames - i)[:, None]; return p[i] * (1 - f) + p[i + 1] * f


def strikes(rec, foot, away=1):
    """Frames where the foot lands: its reach ahead of the hips peaks."""
    hips = rec.P['Hips'][:, [0, 2]]; run = (hips[-1] - hips[0]) / np.linalg.norm(hips[-1] - hips[0]) * away; x = (rec.P[foot + 'Foot'][:, [0, 2]] - hips) @ run; x = np.convolve(np.pad(x, 6, 'edge'), np.ones(13) / 13, 'valid')
    top = [i for i in range(2, len(x) - 2) if x[i] == x[max(0, i - 24):i + 25].max() and x[i] > x.mean() + .5 * x.std()]; return top


def sweep(p):
    """Length of the right foot's path under the hips, front to back."""
    h, k = p[:, 18 * 3] + p[:, ROOT + 3], p[:, 19 * 3]; x = -(THIGH * np.sin(h) + CALF * np.sin(h + k)); return x.max() - x.min()


def facing(rec, smooth=0):
    """Where the hips point, frame by frame."""
    across = rec.P['LeftUpLeg'] - rec.P['RightUpLeg']; y = np.unwrap(np.arctan2(-across[:, 2], across[:, 0]))
    if not smooth: return y
    k = int(smooth / rec.dt) | 1; return np.convolve(np.pad(y, k // 2, 'edge'), np.ones(k) / k, 'valid')


def cut(rec, start, end):
    a, b = int(start / rec.dt), int(end / rec.dt); rec.P = {k: v[a:b] for k, v in rec.P.items()}; rec.R = {k: v[a:b] for k, v in rec.R.items()}; return rec


def gait(rec, n=32, heading=None):
    """One clean cycle that starts as the right foot lands."""
    hips = rec.P['Hips']; d = hips[-1] - hips[0]; travel = np.arctan2(d[0], d[2]); yaw = travel if heading is None else heading; p = rec.pose(yaw); cycles = []
    for foot in ('Right', 'Left'):
        s = strikes(rec, foot, 1)
        for a, b in zip(s, s[1:]):
            if 40 < b - a < 190: c = at(soft(p, 2), a + (b - a) * np.arange(n) / n); cycles.append((c if foot == 'Right' else mirror(c), (b - a) * rec.dt, np.linalg.norm((hips[b] - hips[a])[[0, 2]])))
    assert cycles, 'no full cycle'
    m = np.mean([c for c, _, _ in cycles], 0); k = np.fft.rfft(m, axis=0); k[9:] = 0; m = np.fft.irfft(k, n, axis=0); m[:, ROOT + 1] = np.maximum(0, m[:, ROOT + 1])
    time = np.mean([t for _, t, _ in cycles]); dist = np.mean([d for _, _, d in cycles]); return m, dist * HIP / rec.leg, time, len(cycles)


def symmetric(m):
    n = len(m); return (m + mirror(np.roll(m, -n // 2, 0))) / 2


def loop(rec, start, seconds, hz=10, blend=1.2):
    """Idle loop on the spot: the end fades into the beginning."""
    n, b = int(seconds * hz), int(blend * hz); p = at(soft(rec.pose(facing(rec, 2.5)), 10), start / rec.dt + np.arange(n + b) / hz / rec.dt)
    w = (.5 - .5 * np.cos(np.pi * (np.arange(b) + 1) / (b + 1)))[:, None]; p[:b] = p[:b] * w + p[n:n + b] * (1 - w); p[:, ROOT + 1] = 0; return p[:n]


def shot(rec, start, end, heading, hz=30):
    p = soft(rec.pose(heading), 2); return at(p, np.arange(start, end, 1 / hz) / rec.dt)


def kick(rec, before, after, foot='Right', hz=40):
    """A strike of the ball, timed on the fastest moment of the foot; +z is where the foot goes."""
    toe = rec.P[foot + 'ToeBase']; v = np.gradient(toe, rec.dt, axis=0); i = np.argmax(np.linalg.norm(v, axis=1)); d = v[i - 3:i + 4].mean(0); t = i * rec.dt
    p = shot(rec, t - before, t + after, np.arctan2(d[0], d[2]), hz); return mirror(p) if foot == 'Left' else p


def main(folder, target):
    R = lambda name: Recording(Path(folder) / f'{name}.bvh'); clips, gaits = {}, {}
    def store(name, p, **info):
        q = np.round(p * 4000).astype(np.int64); assert np.abs(q).max() < 32767, name; clips[name] = {'n': len(p), 'data': base64.b64encode(q.astype('<i2').tobytes()).decode(), **info}
        print(f'{name:9s} {len(p):4d} frames', ' '.join(f'{k}={v}' for k, v in info.items()))
    for name, files in dict(walk=['35_01', '07_01'], jog=['35_18', '35_17', '16_35'], run=['09_01', '09_03', '09_05'], run2=['127_08', '127_07']).items():
        got = [gait(R(f)) for f in files]; m = symmetric(np.mean([g[0] for g in got], 0)); d, t = np.mean([g[1] for g in got]), np.mean([g[2] for g in got])
        store(name, m, stride=round(float(d), 3), speed=round(float(d / t), 2), cycles=sum(g[3] for g in got)); gaits[name] = m, d
    # No recording is as fast as a footballer at full speed: continue the change from jog to run.
    (j, dj), (r, dr) = gaits['jog'], gaits['run2']; m = r + .42 * (r - j); m[:, ROOT + 1] = r[:, ROOT + 1] * 1.25; store('sprint', m, stride=round(float(dr * sweep(m) / sweep(r)), 3), speed=8.6)
    back = cut(R('09_12'), 12.4, 15.6); m, d, t, k = gait(back, heading=facing(back, 1.)); store('back', symmetric(m), stride=round(float(d), 3), speed=round(float(d / t), 2), cycles=k)
    for name, f, a, s in (('idle', '113_21', 1.5, 8), ('idle2', '82_08', .3, 8)): store(name, loop(R(f), a, s), hz=10)
    for name, f, b, a in (('pass', '10_05', .30, .50), ('shoot', '10_03', .32, .62), ('drive', '11_01', .32, .62), ('cross', '10_02', .32, .60)): store(name, kick(R(f), b, a), hz=40, contact=b)
    r = R('127_05'); store('brake', shot(r, .34, 1.7, facing(r)[0]), hz=30); r = R('143_06'); store('jump', shot(r, 1.80, 2.72, facing(r, 2.)), hz=30)
    Path(target).write_text(json.dumps(clips, separators=(',', ':'))); print(Path(target).stat().st_size, 'bytes')


if __name__ == '__main__': main(*sys.argv[1:3])
