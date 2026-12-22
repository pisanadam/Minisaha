#!/usr/bin/env python3
"""Build the 3D footballer used by the match renderer from CC0 MakeHuman data.

Usage: build_model.py MAKEHUMAN_DIR OUT_DIR [geometry|textures]
MAKEHUMAN_DIR holds the unpacked mpfb2 ("mpfb/"), makehuman_system_assets
("sys/") and skins02 ("skins02/") archives; see render3d/README.md.
Only CC0 data files are read, none of the GPL add-on code.
"""
import gzip, json, sys
from pathlib import Path
import numpy as np
from PIL import Image

MH, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)
ONLY = sys.argv[3] if len(sys.argv) > 3 else ''
DATA = MH / 'mpfb/mpfb/data'
TARGETS = DATA / 'targets'


def read_obj(path):
    v, vt, groups, faces, g = [], [], {}, [], ''
    for line in open(path, encoding='utf-8', errors='replace'):
        p = line.split()
        if not p:
            continue
        if p[0] == 'v':
            v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt':
            vt.append([float(x) for x in p[1:3]])
        elif p[0] == 'g':
            g = ' '.join(p[1:])
        elif p[0] == 'f':
            c = [q.split('/') for q in p[1:]]
            faces.append(([int(q[0]) - 1 for q in c], [int(q[1]) - 1 if len(q) > 1 and q[1] else 0 for q in c], g))
            groups.setdefault(g, []).append(len(faces) - 1)
    return np.array(v), np.array(vt), faces, groups


base_v, base_vt, base_f, base_g = read_obj(DATA / '3dobjs/base.obj')
NV = len(base_v)


def target(name):
    out = np.zeros((NV, 3))
    with gzip.open(TARGETS / (name + '.target.gz'), 'rt') as fh:
        for line in fh:
            if line.startswith('#') or not line.strip():
                continue
            i, x, y, z = line.split()[:4]
            out[int(i)] = float(x), float(y), float(z)
    return out


# ---- Athletic adult male -------------------------------------------------
def macro(muscle, weight):
    """Bilinear muscle/weight blend, inputs in 0..1 around the average .5."""
    def split(t, low, mid, high):
        return [(low, 1 - t * 2), (mid, t * 2)] if t < .5 else [(mid, 2 - t * 2), (high, t * 2 - 1)]
    out = np.zeros((NV, 3))
    for m, a in split(muscle, 'minmuscle', 'averagemuscle', 'maxmuscle'):
        for w, b in split(weight, 'minweight', 'averageweight', 'maxweight'):
            if a * b <= 0:
                continue
            out += a * b * target(f'macrodetails/universal-male-young-{m}-{w}')
            out += a * b * .55 * target(f'macrodetails/proportions/male-young-{m}-{w}-idealproportions')
            out += a * b * .28 * target(f'macrodetails/height/male-young-{m}-{w}-maxheight')
    return out


race = {r: target(f'macrodetails/{r}-male-young') for r in ('caucasian', 'african', 'asian')}
race_mix = race['caucasian'] * .5 + race['african'] * .25 + race['asian'] * .25
SHAPE = base_v + race_mix + macro(.74, .42)
JOINT = {g[6:]: sorted({i for f in fs for i in base_f[f][0]}) for g, fs in base_g.items() if g.startswith('joint-')}

BONES = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head',
         'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r',
         'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r']
rig = json.load(open(DATA / 'rigs/standard/rig.game_engine.json'))
rig = rig.get('bones', rig)
raw_w = json.load(open(DATA / 'rigs/standard/weights.game_engine.json'))['weights']


def owner(bone):
    while bone not in BONES:
        parent = rig[bone]['parent'] if bone in rig else ''
        if not parent:
            return 'pelvis'
        bone = parent
    return bone


W = np.zeros((NV, len(BONES)))
for bone, pairs in raw_w.items():
    k = BONES.index(owner(bone))
    for i, w in pairs:
        if i < NV:
            W[i, k] += w
s = W.sum(1)
W[s > 0] /= s[s > 0][:, None]


def joint_pos(shape, end):
    if end['strategy'] == 'CUBE':
        return shape[JOINT[end['cube_name'][6:]]].mean(0)
    return shape[end['vertex_indices']].mean(0)


def joints(shape):
    return np.array([joint_pos(shape, rig[b]['head']) for b in BONES])


# ---- Relaxed hands: the base mesh splays its fingers -----------------------
def rotate(p, origin, axis, angle):
    axis = axis / np.linalg.norm(axis); q = p - origin
    c, s_ = np.cos(angle), np.sin(angle)
    return origin + q * c + np.cross(axis, q) * s_ + np.outer(q @ axis, axis) * (1 - c)


def relax_hands():
    global SHAPE
    out = SHAPE.copy()
    head = lambda b: joint_pos(SHAPE, rig[b]['head'])
    wrist_towards = lambda sfx: head('middle_01_' + sfx) - head('hand_' + sfx)
    for sfx, inward in (('l', -1), ('r', 1)):
        forward = wrist_towards(sfx); forward /= np.linalg.norm(forward)
        across = head('pinky_01_' + sfx) - head('index_01_' + sfx)
        palm = np.cross(across, forward); palm /= np.linalg.norm(palm)
        if palm @ np.array([inward, -1, 0]) < 0:
            palm = -palm
        for finger, bend, tuck in (('index', (22, 28, 18), .7), ('middle', (28, 32, 20), .7), ('ring', (32, 34, 22), .7), ('pinky', (36, 34, 22), .75), ('thumb', (14, 16, 14), 0)):
            chain = [f'{finger}_0{k}_{sfx}' for k in (1, 2, 3)]
            w = np.zeros((3, NV))
            for k, b in enumerate(chain):
                for i, x in raw_w.get(b, []):
                    if i < NV:
                        w[k, i] += x
            reach = [w[k:].sum(0) for k in range(3)]  # a joint moves everything beyond it
            heads = [head(b) for b in chain]
            direction = joint_pos(SHAPE, rig[chain[2]]['tail']) - heads[0]; direction /= np.linalg.norm(direction)
            steps = []
            flat = direction - palm * (direction @ palm); flat /= np.linalg.norm(flat)
            if tuck:
                steps.append((0, np.cross(flat, forward), np.arcsin(np.clip(np.linalg.norm(np.cross(flat, forward)), 0, 1)) * tuck))
                hinge = np.cross(forward, palm)
            else:
                hinge = np.cross(direction, palm * .8 + (head('middle_01_' + sfx) - heads[0]) / np.linalg.norm(head('middle_01_' + sfx) - heads[0]))
            # Curl from the tip inwards so every joint stays where it was.
            pose = out.copy()
            for k in (2, 1, 0):
                turned = rotate(pose, heads[k], hinge, np.radians(bend[k]))
                pose = pose + (turned - pose) * np.clip(reach[k], 0, 1)[:, None]
            for _, axis, angle in steps:
                turned = rotate(pose, heads[0], axis, angle)
                pose = pose + (turned - pose) * np.clip(reach[0], 0, 1)[:, None]
            out = pose
    SHAPE = out


relax_hands()


# ---- Face and build morphs ----------------------------------------------
def both(name):
    return target(name.replace('*', 'l')) + target(name.replace('*', 'r'))


head_w = np.clip(W[:, BONES.index('head')] + W[:, BONES.index('neck_01')] * .35, 0, 1)
neck = BONES.index('neck_01')


def head_only(delta):
    shift = (joints(SHAPE + delta) - joints(SHAPE))[neck]
    return (delta - shift) * head_w[:, None]


MORPHS = {
    'african': head_only(race['african'] - race_mix), 'asian': head_only(race['asian'] - race_mix),
    'caucasian': head_only(race['caucasian'] - race_mix),
    'old': head_only(target('macrodetails/caucasian-male-old') - race['caucasian']),
    'muscle': macro(.95, .42) - macro(.74, .42), 'slim': macro(.62, .30) - macro(.74, .42), 'heavy': macro(.80, .60) - macro(.74, .42),
    'headWide': target('head/head-scale-horiz-incr'), 'headLong': target('head/head-scale-vert-incr'),
    'oval': target('head/head-oval'), 'square': target('head/head-square'), 'round': target('head/head-round'),
    'diamond': target('head/head-diamond'), 'faceFat': target('head/head-fat-incr'),
    'noseWide': target('nose/nose-scale-horiz-incr'), 'noseLong': target('nose/nose-scale-vert-incr'), 'noseHump': target('nose/nose-hump-incr'),
    'noseOut': target('nose/nose-scale-depth-incr'), 'noseUp': target('nose/nose-point-up'), 'nostrils': target('nose/nose-flaring-incr'),
    'jaw': target('chin/chin-width-incr'), 'chinLong': target('chin/chin-height-incr'), 'chinOut': target('chin/chin-prominent-incr'),
    'jawBones': target('chin/chin-bones-incr'),
    'cheekBones': both('cheek/*-cheek-bones-incr'), 'cheekIn': both('cheek/*-cheek-volume-decr'),
    'eyesBig': both('eyes/*-eye-scale-incr'), 'eyesApart': both('eyes/*-eye-trans-out'), 'eyesNarrow': both('eyes/*-eye-height2-decr'),
    'browDown': target('eyebrows/eyebrows-trans-down'), 'browAngle': target('eyebrows/eyebrows-angle-up'),
    'smile': target('mouth/mouth-angles-up'), 'mouthWide': target('mouth/mouth-scale-horiz-incr'), 'lipsFull': target('mouth/mouth-lowerlip-volume-incr') + target('mouth/mouth-upperlip-volume-incr'),
    'earsOut': both('ears/*-ear-wing-incr'), 'earsBig': both('ears/*-ear-scale-incr'), 'forehead': target('forehead/forehead-scale-vert-incr'),
}

BUILD = ('muscle', 'slim', 'heavy')


# ---- MakeHuman clothing: every vertex is bound to three body vertices ----
def read_mhclo(path):
    path = Path(path)
    ref, wt, off, scale, reading = [], [], [], {}, False
    obj = None
    for line in open(path, encoding='utf-8', errors='replace'):
        p = line.split()
        if not p:
            reading = reading and not ref
            continue
        if p[0] == 'obj_file':
            obj = path.parent / p[1]
        elif p[0] in ('x_scale', 'y_scale', 'z_scale'):
            scale['xyz'.index(p[0][0])] = int(p[1]), int(p[2]), float(p[3])
        elif p[0] == 'verts':
            reading = True
        elif p[0] == 'delete_verts':
            break
        elif reading and (p[0].lstrip('-').isdigit()):
            if len(p) == 1:
                ref.append([int(p[0])] * 3); wt.append([1, 0, 0]); off.append([0, 0, 0])
            else:
                ref.append([int(x) for x in p[:3]]); wt.append([float(x) for x in p[3:6]]); off.append([float(x) for x in p[6:9]] if len(p) > 8 else [0, 0, 0])
        elif reading and ref:
            reading = False
    v, vt, faces, _ = read_obj(obj)
    assert len(v) == len(ref), (path, len(v), len(ref))
    return dict(ref=np.array(ref), wt=np.array(wt), off=np.array(off), scale=scale, vt=vt, faces=faces)


def fit(clo, shape):
    out = (shape[clo['ref']] * clo['wt'][:, :, None]).sum(1)
    for axis, (a, b, d) in clo['scale'].items():
        out[:, axis] += clo['off'][:, axis] * abs(shape[a, axis] - shape[b, axis]) / d
    return out


def clo_weights(clo):
    w = (W[clo['ref']] * np.clip(clo['wt'], 0, None)[:, :, None]).sum(1)
    return w / np.maximum(w.sum(1), 1e-9)[:, None]


# ---- Assemble parts -------------------------------------------------------
class Part:
    """Triangles over (position id, uv) corners plus a position evaluator."""

    def __init__(self, evaluate, weights, tris, uvs, extra):
        self.evaluate, self.weights, self.tris, self.uvs, self.extra = evaluate, weights, tris, uvs, extra


def triangulate(faces, keep):
    t, u = [], []
    for ok, (vi, ti, _) in zip(keep, faces):
        if not ok:
            continue
        for k in range(1, len(vi) - 1):
            t.append([vi[0], vi[k], vi[k + 1]]); u.append([ti[0], ti[k], ti[k + 1]])
    return np.array(t), np.array(u)


J0 = joints(SHAPE)
j = {b: J0[i] for i, b in enumerate(BONES)}
bi = BONES.index


def along(shape, a, b):
    d = b - a
    return ((shape - a) @ d) / (d @ d)


side = np.where(SHAPE[:, 0] >= 0, 1, -1)
arm = np.zeros(NV); leg = np.zeros(NV)
for s_, sfx in ((1, 'l'), (-1, 'r')):
    m = side == s_
    up, lo = along(SHAPE, j['upperarm_' + sfx], j['lowerarm_' + sfx]), along(SHAPE, j['lowerarm_' + sfx], j['hand_' + sfx])
    is_arm = W[:, [bi('upperarm_' + sfx), bi('lowerarm_' + sfx), bi('hand_' + sfx)]].sum(1) > .5
    a = np.where(up < 1, np.clip(up, 0, 1), 1 + np.clip(lo, 0, 1.4))
    arm[m & is_arm] = a[m & is_arm]
    th, ca = along(SHAPE, j['thigh_' + sfx], j['calf_' + sfx]), along(SHAPE, j['calf_' + sfx], j['foot_' + sfx])
    is_leg = W[:, [bi('thigh_' + sfx), bi('calf_' + sfx), bi('foot_' + sfx), bi('ball_' + sfx)]].sum(1) > .5
    l_ = np.where(th < 1, np.clip(th, 0, 1), 1 + np.clip(ca, 0, 1.3))
    leg[m & is_leg] = l_[m & is_leg]
handness = W[:, [bi('hand_l'), bi('hand_r')]].max(1)
headness = W[:, bi('head')] + W[:, neck]

body_faces = [f for f in base_f if f[2] == 'body']
fv = [np.array(f[0]) for f in body_faces]
vtc = [base_vt[f[1]].mean(0) for f in body_faces]


def outside_mouth(i):
    # Keep the head island and the neck on top of the torso island; the inner
    # mouth and gums live in small islands of their own.
    u, v = vtc[i]
    return (u > .62 and v > .14) or v > .80


def head_face(i):
    y = SHAPE[fv[i]][:, 1].mean()
    return headness[fv[i]].mean() > .25 and outside_mouth(i) and y > j['neck_01'][1] - .75


skin_keep = [bool(head_face(i) or arm[f].min() > .28 or (leg[f].min() > .36 and leg[f].max() < 1.36)) for i, f in enumerate(fv)]
sock_keep = [bool(leg[f].min() > 1.16 and leg[f].max() < 2.0) for f in fv]

# Skin atlas: head island left, limbs right (see make_textures()).
CROPS = [  # source rect (u0,v0,u1,v1 with v up) -> atlas rect
    ((.630, .130, 1.0, .835), (0, 0, .5, 1)),
    ((0, .13, .762, 1.0), (.502, .27, .998, 1)),
    ((.355, 0, .775, .205), (.502, .03, .998, .268)),
]


def atlas_uv(uv, face_uv):
    c = face_uv
    k = 0 if c[0] > .63 and c[1] > .13 else 2 if c[1] < .205 and .355 < c[0] < .775 else 1
    (a, b, c1, d), (x, y, x1, y1) = CROPS[k]
    return np.array([x + (uv[0] - a) / (c1 - a) * (x1 - x), y + (uv[1] - b) / (d - b) * (y1 - y)])


def skin_part():
    t, u = triangulate(body_faces, skin_keep)
    uv = np.zeros((len(t), 3, 2))
    n = 0
    for ok, (vi, ti, _), c in zip(skin_keep, body_faces, vtc):
        if ok:
            for k in range(1, len(vi) - 1):
                for q, idx in enumerate((ti[0], ti[k], ti[k + 1])):
                    uv[n, q] = atlas_uv(base_vt[idx], c)
                n += 1
    # limb: arms 0..2.4 (elbow 1, wrist 2), gloves and long sleeves are shaded from it.
    return Part(lambda s_: s_, W, t, uv, dict(limb=arm))


def eye_part():
    clo = read_mhclo(MH / 'sys/eyes/low-poly/low-poly.mhclo')
    t, u = triangulate(clo['faces'], [True] * len(clo['faces']))
    uv = clo['vt'][u].copy()
    # The iris sits in the middle of the eye texture; tile 0 of the eye strip.
    uv = np.stack([.51 + np.clip(uv[..., 0], 0, 1) * .10, np.clip(uv[..., 1], 0, 1) * .028], -1)
    return Part(lambda s_: fit(clo, s_), clo_weights(clo), t, uv, dict(limb=np.full(len(clo['ref']), -1.)))


def kit_parts():
    suit = read_mhclo(MH / 'sys/clothes/male_casualsuit06/male_casualsuit06.mhclo')
    pos = fit(suit, SHAPE)
    w = clo_weights(suit)
    cu = np.array([suit['vt'][f[1]].mean(0) for f in suit['faces']])
    shirt = cu[:, 1] > .58
    parts = []
    t, u = triangulate(suit['faces'], shirt)
    sleeve_top = {}

    def shirt_eval(s_, suit=suit):
        p = fit(suit, s_).copy()
        body = np.clip(w[:, [bi(b) for b in ('pelvis', 'spine_01', 'spine_02', 'spine_03')]].sum(1), 0, 1)
        jj = joints(s_)
        # A football shirt hangs a little wider than the source T-shirt.
        drop = np.clip((jj[3, 1] - p[:, 1]) / (jj[3, 1] - jj[0, 1]), 0, 1.3)
        centre = jj[1]
        p[:, 0] += (p[:, 0] - centre[0]) * .055 * drop * body
        p[:, 2] += (p[:, 2] - centre[2]) * .13 * drop * body
        p[:, 1] -= .18 * np.clip(drop - .55, 0, 1) * body
        for a, b in (('upperarm_l', 'lowerarm_l'), ('upperarm_r', 'lowerarm_r')):
            o, e = jj[bi(a)], jj[bi(b)]
            d = (e - o) / np.linalg.norm(e - o)
            aw = w[:, bi(a)] + w[:, bi(b)]
            t_ = (p - o) @ d
            radial = p - o - t_[:, None] * d
            grow = np.clip(t_ / np.linalg.norm(e - o), 0, 1) * aw
            p += radial * (grow * .30)[:, None] + d * (grow * .55)[:, None]
        return p
    parts.append(('shirt', Part(shirt_eval, w, t, suit['vt'][u], dict(part=np.zeros(len(pos))))))

    # Open edges of the shirt in texture space, so collars and cuffs can be painted.
    edges = {}
    for tri, tuv in zip(t, suit['vt'][u]):
        for k in range(3):
            a, b = tri[k], tri[(k + 1) % 3]
            edges.setdefault((min(a, b), max(a, b)), []).append((tuv[k], tuv[(k + 1) % 3]))
    trims = dict(collar=[], cuff=[], hem=[])
    for (a, b), uses in edges.items():
        if len(uses) > 1:
            continue
        m = (pos[a] + pos[b]) / 2
        kind = 'collar' if m[1] > j['spine_03'][1] and abs(m[0]) < 1.6 else 'cuff' if abs(m[0]) > 1.9 and m[1] > j['spine_02'][1] else 'hem'
        trims[kind].append([round(float(x), 4) for x in np.concatenate(uses[0])])
    manifest['trims'] = trims
    print('trims', {k: len(v) for k, v in trims.items()})

    # Shorts: the trousers cut above the knee, flared towards the hem.
    t, u = triangulate(suit['faces'], ~shirt)
    uv = suit['vt'][u]
    knee = (j['calf_l'][1] + j['calf_r'][1]) / 2
    hem = knee + .78
    ref, wt, off = list(suit['ref']), list(suit['wt']), list(suit['off'])
    tris, uvs, cache = [], [], {}
    mix = []  # (a, b, f) for cut vertices

    def cut(a, ua, b, ub):
        f = (pos[a, 1] - hem) / (pos[a, 1] - pos[b, 1])
        key = (min(a, b), max(a, b))
        if key not in cache:
            cache[key] = len(pos) + len(mix)
            mix.append((a, b, f))
        return cache[key], ua + (ub - ua) * f

    for tri, tuv in zip(t, uv):
        poly, puv = [], []
        for k in range(3):
            a, b = tri[k], tri[(k + 1) % 3]
            ina, inb = pos[a, 1] >= hem, pos[b, 1] >= hem
            if ina:
                poly.append(a); puv.append(tuv[k])
            if ina != inb:
                c, cu_ = cut(a, tuv[k], b, tuv[(k + 1) % 3])
                poly.append(c); puv.append(cu_)
        for k in range(1, len(poly) - 1):
            tris.append([poly[0], poly[k], poly[k + 1]]); uvs.append([puv[0], puv[k], puv[k + 1]])
    ma, mb, mf = (np.array(x) for x in zip(*mix))
    sw = np.concatenate([w, w[ma] * (1 - mf)[:, None] + w[mb] * mf[:, None]])
    # Loose cloth follows the thigh, not the knee.
    for s_ in ('l', 'r'):
        sw[:, bi('thigh_' + s_)] += sw[:, bi('calf_' + s_)]; sw[:, bi('calf_' + s_)] = 0

    def shorts_eval(s_):
        p0 = fit(suit, s_)
        p = np.concatenate([p0, p0[ma] * (1 - mf)[:, None] + p0[mb] * mf[:, None]])
        jj = joints(s_)
        for a, b in (('thigh_l', 'calf_l'), ('thigh_r', 'calf_r')):
            o, e = jj[bi(a)], jj[bi(b)]
            d = (e - o) / np.linalg.norm(e - o)
            t_ = (p - o) @ d
            radial = p - o - t_[:, None] * d
            m = np.clip(sw[:, bi(a)] * 1.15, 0, 1) * np.clip(t_ / 2.6, 0, 1.2)
            flare = np.array([.34, 0, .27])
            grow = radial * flare * m[:, None]
            # Keep the inseams from crossing the other leg.
            sgn = np.sign(o[0])
            inner = np.clip(-radial[:, 0] * sgn, 0, None)
            grow[:, 0] += sgn * inner * .30 * m
            p += grow
        return p
    parts.append(('shorts', Part(shorts_eval, sw, np.array(tris), np.array(uvs), dict(part=np.ones(len(sw))))))

    # Socks: the calf surface, slightly thicker, with a turned rim.
    t, _ = triangulate(body_faces, sock_keep)
    top, low = leg[np.unique(t)].min(), leg[np.unique(t)].max()

    def sock_eval(s_):
        n = normals(s_, BODY_TRIS)
        rim = np.exp(-((leg - top - .03) / .035) ** 2)
        shin = np.exp(-((leg - 1.5) / .22) ** 2) * np.clip(n[:, 2], 0, 1)
        ankle = np.clip((leg - 1.72) / .2, 0, 1)
        return s_ + n * (.055 + rim * .05 + shin * .05 - ankle * .06)[:, None]
    suv = np.zeros((len(t), 3, 2))
    ang = np.arctan2(SHAPE[:, 2] - .1, np.abs(SHAPE[:, 0]) - 1.3)
    suv[..., 0] = .80 + .16 * (ang[t] / (2 * np.pi) + .5)
    suv[..., 1] = .02 + .34 * (1 - (leg[t] - top) / (low - top))
    parts.append(('socks', Part(sock_eval, W, t, suv, dict(part=np.full(NV, 2.)))))

    boots = read_mhclo(MH / 'sys/clothes/shoes06/shoes06.mhclo')
    cu = np.array([boots['vt'][f[1]].mean(0) for f in boots['faces']])
    t, u = triangulate(boots['faces'], ~((cu[:, 0] > .755) & (cu[:, 1] < .16)))
    bp = fit(boots, SHAPE)
    lo, hi = bp[np.unique(t)].min(0), bp[np.unique(t)].max(0)
    # Painted by height (v) and heel-to-toe position (u): no source texture is used.
    buv = np.zeros((len(t), 3, 2))
    buv[..., 0] = .80 + .19 * (bp[t][..., 2] - lo[2]) / (hi[2] - lo[2])
    buv[..., 1] = .40 + .15 * (bp[t][..., 1] - lo[1]) / (hi[1] - lo[1])
    parts.append(('boots', Part(lambda s_: fit(boots, s_), clo_weights(boots), t, buv, dict(part=np.full(len(bp), 3.)))))
    return parts


def normals(p, tris):
    n = np.zeros_like(p)
    f = np.cross(p[tris[:, 1]] - p[tris[:, 0]], p[tris[:, 2]] - p[tris[:, 0]])
    for k in range(3):
        for axis in range(3):
            n[:, axis] += np.bincount(tris[:, k], f[:, axis], len(p))
    return n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]


BODY_TRIS, _ = triangulate(body_faces, [True] * len(body_faces))


HAIR = ['short01', 'short02', 'short03', 'short04', 'afro01', 'ponytail01']


def hair_part(name):
    clo = read_mhclo(MH / f'sys/hair/{name}/{name}.mhclo')
    t, u = triangulate(clo['faces'], [True] * len(clo['faces']))
    w = clo_weights(clo)
    # Hair is rigid with the skull; the nape would otherwise shear with the neck.
    rigid = np.zeros_like(w); rigid[:, bi('head')] = 1
    return Part(lambda s_: fit(clo, s_), rigid if name != 'ponytail01' else rigid, t, clo['vt'][u], {})


# ---- Export ---------------------------------------------------------------
floor = SHAPE[np.unique([i for f, k in zip(fv, sock_keep) for i in f])][:, 1].min()
soles = fit(read_mhclo(MH / 'sys/clothes/shoes06/shoes06.mhclo'), SHAPE)[:, 1].min()
SCALE = .1


def to_m(p):
    return (p - np.array([0, soles, 0])) * SCALE


buffers, manifest = [], dict(bones=BONES, parents=[], joints=[], morphs=list(MORPHS), meshes={})
size = 0


def put(a):
    global size
    b = a.tobytes(); pad = (-len(b)) % 4
    buffers.append(b + b'\0' * pad)
    r = [size, int(a.size)]
    size += len(b) + pad
    return r


def export(name, parts):
    pos, uv, wsum, weld, tris, extra, ranges = [], [], [], [], [], {}, []
    evals, offset, wbase = [], 0, 0
    for pname, part in parts:
        t = part.tris.reshape(-1); u = part.uvs.reshape(-1, 2)
        key = np.concatenate([t[:, None], np.round(u * 16384).astype(int)], 1)
        uniq, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
        ids = uniq[:, 0]
        evals.append((part, ids))
        uv.append(u[first]); wsum.append(part.weights[ids])
        _, wid = np.unique(ids, return_inverse=True)
        weld.append(wid + wbase); wbase += wid.max() + 1
        tri = inv.reshape(-1, 3) + offset
        ranges.append([pname, sum(len(x) for x in tris) * 3, len(tri) * 3])
        tris.append(tri)
        for k, a in part.extra.items():
            extra.setdefault(k, []).append(a[ids])
        offset += len(ids)

    def evaluate(shape):
        cache = {}
        return to_m(np.concatenate([part.evaluate(shape)[ids] for part, ids in evals]))
    p0 = evaluate(SHAPE)
    lo, hi = p0.min(0) - .05, p0.max(0) + .05
    q = np.round((p0 - lo) / (hi - lo) * 65535).astype('<u2')
    ww = np.concatenate(wsum)
    order = np.argsort(-ww, 1)[:, :4]
    top = np.take_along_axis(ww, order, 1); top /= top.sum(1)[:, None]
    qw = np.round(top * 255).astype(int); qw[:, 0] += 255 - qw.sum(1)
    m = dict(count=len(p0), lo=lo.tolist(), hi=hi.tolist(), ranges=ranges, position=put(q), uv=put(np.round(np.clip(np.concatenate(uv), 0, 1) * 65535).astype('<u2')),
             joints=put(order.astype('u1')), weights=put(qw.astype('u1')), weld=put(np.concatenate(weld).astype('<u2')),
             index=put(np.concatenate(tris).astype('<u2').reshape(-1)), morphs={})
    for k, a in extra.items():
        m[k] = put(np.round((np.concatenate(a) + 1) * 50).astype('u1'))
    for mname, delta in MORPHS.items():
        if name != 'skin' and (mname in BUILD) != (name == 'kit'):
            continue  # clothes only follow the build, hair only the face
        d = evaluate(SHAPE + delta) - p0
        mag = np.abs(d).max(1)
        idx = np.nonzero(mag > .00025)[0]
        if not len(idx):
            continue
        scale = np.abs(d).max() / 127
        m['morphs'][mname] = dict(scale=float(scale), index=put(idx.astype('<u2')), delta=put(np.round(d[idx] / scale).astype('i1').reshape(-1)))
    manifest['meshes'][name] = m
    print(name, len(p0), 'verts', len(np.concatenate(tris)), 'tris', 'height', round(float(p0[:, 1].max()), 3))


J = to_m(J0)
manifest['joints'] = np.round(J, 5).tolist()
manifest['parents'] = [BONES.index(rig[b]['parent']) if rig[b]['parent'] in BONES else -1 for b in BONES]
manifest['tips'] = {'head': to_m(joint_pos(SHAPE, rig['head']['tail'])[None])[0].round(5).tolist(),
                    'hand_l': to_m(SHAPE[JOINT['l-finger-3-1']].mean(0)[None])[0].round(5).tolist(),
                    'hand_r': to_m(SHAPE[JOINT['r-finger-3-1']].mean(0)[None])[0].round(5).tolist()}
if ONLY != 'textures':
    export('skin', [('skin', skin_part()), ('eyes', eye_part())])
    export('kit', kit_parts())
    for h in HAIR:
        export('hair_' + h, [('hair', hair_part(h))])
    (OUT / 'model.bin').write_bytes(b''.join(buffers))
    json.dump(manifest, open(OUT / 'model.json', 'w'), separators=(',', ':'))
    print('bin', size, 'json', (OUT / 'model.json').stat().st_size)
if ONLY == 'geometry':
    sys.exit()


# ---- Textures ---------------------------------------------------------------
def load(path, mode='RGB'):
    return np.asarray(Image.open(MH / path).convert(mode)).astype(float) / 255


def repack(img, size_=1024):
    h, w = img.shape[:2]
    out = np.zeros((size_, size_, 3)) + img.reshape(-1, 3).mean(0)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype('u1'))
    for (a, b, c, d), (x, y, x1, y1) in CROPS:
        crop = im.crop((round(a * w), round((1 - d) * h), round(c * w), round((1 - b) * h)))
        X, Y, X1, Y1 = round(x * size_), round((1 - y1) * size_), round(x1 * size_), round((1 - y) * size_)
        out[Y:Y1, X:X1] = np.asarray(crop.resize((X1 - X, Y1 - Y), Image.LANCZOS)) / 255
    return out


def blur(a, r):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))
    from PIL import ImageFilter
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r))).astype(float) / 255


lum = lambda a: a @ np.array([.3, .59, .11])
smooth = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
light = load('sys/skins/young_caucasian_male2/young_lightskinned_male_diffuse2.png') if (MH / 'sys/skins/young_caucasian_male2/young_lightskinned_male_diffuse2.png').exists() else load(next((MH / 'sys/skins/young_caucasian_male2').glob('*diffuse*.png')).relative_to(MH))
dark_path = [p for p in (MH / 'skins02/skins/mindfront_skin_male_african_middleage').glob('*.png') if 'normal' not in p.name.lower()][0]
dark = load(dark_path.relative_to(MH))
bearded = load(next((MH / 'skins02/skins/jartur69_old_slavic_male_with_genitals_and_beard').glob('*.png')).relative_to(MH))
shaven = load('sys/skins/middleage_caucasian_male/' + next((MH / 'sys/skins/middleage_caucasian_male').glob('*.png')).name)

N = light.shape[0]
yy, xx = np.mgrid[0:N, 0:N] / N
vv = 1 - yy
# Head island: the face looks to the right (u grows towards the chin).
L = blur(lum(dark), 3)
in_head = (xx > .632) & (vv > .15) & (vv < .83)
scalp = smooth(L, .23, .10) * in_head * smooth(xx, .885, .862)
ears = np.maximum(np.exp(-(((xx - .845) / .030) ** 2 + ((vv - .342) / .034) ** 2) ** 2), np.exp(-(((xx - .845) / .030) ** 2 + ((vv - .626) / .034) ** 2) ** 2))
scalp = blur(scalp * (1 - np.clip(ears * 1.4, 0, 1)), 2.5)
beard = np.clip((blur(lum(shaven), 5) - blur(lum(bearded), 5) - .07) / .20, 0, 1) * in_head * smooth(xx, .868, .892) * smooth(xx, .99, .955)
beard *= smooth(np.abs(vv - .484), .175, .135)
beard = blur(beard, 2.5)


def clean_scalp(tex, m):
    """Replace painted stubble with skin tone so every hairstyle starts bald."""
    m = blur(np.clip(m * 1.6, 0, 1), 10)
    ref = tex[int(.51 * N):int(.53 * N), int(.80 * N):int(.815 * N)].reshape(-1, 3).mean(0)
    fine = lum(tex) - blur(lum(tex), 14)
    return tex * (1 - m[..., None]) + (ref + fine[..., None] * .35) * m[..., None]


top_of_head = in_head * smooth(xx, .835, .775)
light = clean_scalp(light, np.maximum(scalp, top_of_head * .95))
dark = clean_scalp(dark, np.maximum(scalp, top_of_head * .95))

# Eyebrows: bake the eyebrow cards into the skin UV space.
brow = np.zeros((N, N))
clo = read_mhclo(next((MH / 'sys/eyebrows/eyebrow006').glob('*.mhclo')))
bt, bu = triangulate(clo['faces'], [True] * len(clo['faces']))
btex = np.asarray(Image.open(next((MH / 'sys/eyebrows/eyebrow006').glob('*.png'))).convert('RGBA')).astype(float)[..., 3] / 255
vert_uv = {}
for f, c in zip(body_faces, vtc):
    if c[0] > .63 and c[1] > .13:
        for a, b in zip(f[0], f[1]):
            vert_uv[a] = base_vt[b]
for tri, tuv in zip(bt, bu):
    try:
        p = np.array([sum(vert_uv[r] * w for r, w in zip(clo['ref'][i], clo['wt'][i])) for i in tri])
    except KeyError:
        continue
    P = np.stack([p[:, 0] * N, (1 - p[:, 1]) * N], 1)
    x0, y0 = np.floor(P.min(0)).astype(int); x1, y1 = np.ceil(P.max(0)).astype(int) + 1
    if x1 - x0 > 200 or y1 - y0 > 200:
        continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
    d = (P[1, 0] - P[0, 0]) * (P[2, 1] - P[0, 1]) - (P[2, 0] - P[0, 0]) * (P[1, 1] - P[0, 1])
    if abs(d) < 1e-9:
        continue
    b1 = ((gx - P[0, 0]) * (P[2, 1] - P[0, 1]) - (P[2, 0] - P[0, 0]) * (gy - P[0, 1])) / d
    b2 = ((P[1, 0] - P[0, 0]) * (gy - P[0, 1]) - (gx - P[0, 0]) * (P[1, 1] - P[0, 1])) / d
    inside = (b1 >= -.02) & (b2 >= -.02) & (b1 + b2 <= 1.02)
    uvq = clo['vt'][tuv]
    U = uvq[0, 0] + b1 * (uvq[1, 0] - uvq[0, 0]) + b2 * (uvq[2, 0] - uvq[0, 0])
    V = uvq[0, 1] + b1 * (uvq[1, 1] - uvq[0, 1]) + b2 * (uvq[2, 1] - uvq[0, 1])
    h, w = btex.shape
    s_ = btex[np.clip(((1 - V) * h).astype(int), 0, h - 1), np.clip((U * w).astype(int), 0, w - 1)] * inside
    brow[y0:y1, x0:x1] = np.maximum(brow[y0:y1, x0:x1], s_)
brow = blur(brow, 1)


def eye_strip(atlas):
    n = atlas.shape[0]
    h = round(.028 * n); w = round(.10 * n)
    for k, name in enumerate(('brown', 'blue', 'green', 'grey')):
        e = Image.open(MH / f'sys/eyes/materials/{name}_eye.png').convert('RGB').resize((w, h), Image.LANCZOS)
        x = round((.51 + k * .12) * n)
        atlas[n - h:n, x:x + w] = np.asarray(e) / 255
    return atlas


def save(a, name, **kw):
    Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1')).save(OUT / name, **kw)
    print(name, (OUT / name).stat().st_size)


# Only the head island carries masks. Lossless: chroma subsampling would wipe the brows.
masks = repack(np.stack([scalp, beard, brow], -1), 1024)[:, :512]
save(np.round(masks * 31) / 31, 'masks.webp', lossless=True, method=6)
if ONLY == 'masks':
    sys.exit()
save(eye_strip(repack(light)), 'skin_light.webp', quality=84, method=6)
save(eye_strip(repack(dark)), 'skin_dark.webp', quality=84, method=6)
nm = Image.open(MH / 'sys/clothes/male_casualsuit06/male_casualsuit06_normal.png').convert('RGB').resize((1024, 1024), Image.LANCZOS)
# Denim seams have no place on football shorts: keep only broad folds there.
na = np.asarray(nm).astype(float) / 255
soft = blur(na, 6)
m = smooth(1 - np.mgrid[0:1024, 0:1024][0] / 1024, .60, .57)[..., None]
na = na * (1 - m) + soft * m
save(na, 'kit_normal.webp', quality=82, method=6)
ao = np.asarray(Image.open(MH / 'sys/clothes/male_casualsuit06/male_casualsuit06_ao.png').convert('L').resize((512, 512), Image.LANCZOS)).astype(float) / 255 if (MH / 'sys/clothes/male_casualsuit06/male_casualsuit06_ao.png').exists() else np.ones((512, 512))
save(np.stack([ao] * 3, -1), 'kit_ao.webp', quality=75, method=6)
for h in HAIR:
    src = [p for p in (MH / f'sys/hair/{h}').glob('*.png') if 'normal' not in p.name][0]
    im = Image.open(src).convert('RGBA').resize((512, 512), Image.LANCZOS)
    a = np.asarray(im).astype(float) / 255
    l_ = lum(a[..., :3]); m = a[..., 3] > .5
    l_ = np.clip(.55 + (l_ - l_[m].mean()) / max(l_[m].std(), 1e-3) * .13, 0, 1)
    rgba = np.stack([l_, l_, l_, a[..., 3]], -1)
    Image.fromarray((rgba * 255).astype('u1')).save(OUT / f'hair_{h}.webp', quality=78, method=4)
    print(h, (OUT / f'hair_{h}.webp').stat().st_size)
