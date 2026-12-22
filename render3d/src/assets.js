// Decodes the embedded model data (public/assets/players3d-*.js).
import * as THREE from 'three';

function bytes(b64) {
  const s = atob(b64), out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}
async function texture(b64, srgb) {
  const blob = new Blob([bytes(b64)], {type: 'image/webp'});
  let source;
  try { source = await createImageBitmap(blob, {imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none'}); }
  catch { // Older Safari ignores/refuses the options: decode through <img>.
    source = await new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = 'data:image/webp;base64,' + b64; });
  }
  const t = new THREE.Texture(source);
  t.flipY = !(typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4; t.needsUpdate = true;
  return t;
}
export async function loadAssets(source) {
  const stream = new Blob([bytes(source.bin)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  const bin = await new Response(stream).arrayBuffer(), model = source.model;
  const view = (T, [o, n]) => new T(bin, o, n);
  const meshes = {};
  for (const [name, m] of Object.entries(model.meshes)) {
    const q = view(Uint16Array, m.position), position = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) position[i] = m.lo[i % 3] + q[i] / 65535 * (m.hi[i % 3] - m.lo[i % 3]);
    const uv = view(Uint16Array, m.uv), weld = view(Uint16Array, m.weld);
    const mesh = meshes[name] = {count: m.count, position, weld, welds: weld.reduce((a, b) => Math.max(a, b), 0) + 1, lods: m.lods, ranges: m.ranges, morphs: {},
      index: new THREE.BufferAttribute(view(Uint16Array, m.index), 1),
      uv: new THREE.BufferAttribute(uv, 2, true),
      skinIndex: new THREE.BufferAttribute(view(Uint8Array, m.joints), 4),
      skinWeight: new THREE.BufferAttribute(view(Uint8Array, m.weights), 4, true)};
    for (const key of ['limb', 'part']) if (m[key]) mesh[key] = new THREE.BufferAttribute(Float32Array.from(view(Uint8Array, m[key]), v => v / 50 - 1), 1);
    for (const [k, d] of Object.entries(m.morphs)) mesh.morphs[k] = {scale: d.scale, index: view(Uint16Array, d.index), delta: view(Int8Array, d.delta)};
  }
  const textures = {};
  await Promise.all(Object.entries(source.textures).map(async ([k, v]) => { textures[k] = await texture(v, k.startsWith('skin')); }));
  return {meshes, textures, trims: model.trims, bones: model.bones, parents: model.parents, joints: model.joints.map(j => new THREE.Vector3(...j)), tips: Object.fromEntries(Object.entries(model.tips).map(([k, v]) => [k, new THREE.Vector3(...v)]))};
}
