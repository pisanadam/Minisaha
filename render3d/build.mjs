// Bundles the 3D renderer and its models into content-hashed classic scripts,
// the same way the rosters and voices are shipped (works offline and in the
// single-file download). Run `npm install && npm run build` in this directory.
import {build} from 'esbuild';
import {MeshoptSimplifier} from 'meshoptimizer';
import {createHash} from 'node:crypto';
import {deflateRawSync} from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname, assets = path.join(here, '../public/assets'), modelDir = path.join(here, 'model');
await MeshoptSimplifier.ready;

function models() {
  const m = JSON.parse(fs.readFileSync(path.join(modelDir, 'model.json')));
  const bin = fs.readFileSync(path.join(modelDir, 'model.bin'));
  const chunks = [bin];
  let size = bin.length;
  for (const [name, mesh] of Object.entries(m.meshes)) {
    const view = (T, [o, n]) => new T(bin.buffer.slice(bin.byteOffset + o, bin.byteOffset + o + n * T.BYTES_PER_ELEMENT));
    const q = view(Uint16Array, mesh.position), pos = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) pos[i] = mesh.lo[i % 3] + q[i] / 65535 * (mesh.hi[i % 3] - mesh.lo[i % 3]);
    const base = view(Uint16Array, mesh.index);
    // Levels of detail reuse the vertices, so a level is only another index range.
    // The head keeps more triangles: it is what close-ups show.
    const lods = [Array.from(base)], hair = name.startsWith('hair');
    for (const [ratio, error] of hair ? [[.55, .05], [.25, .2]] : [[.34, .02], [.11, .06]]) {
      const target = Math.floor(base.length * ratio / 3) * 3;
      const [index] = MeshoptSimplifier.simplify(new Uint32Array(base), pos, 3, target, error, hair ? [] : ['LockBorder'].filter(() => false));
      lods.push(Array.from(index));
    }
    const all = new Uint16Array(lods.flat()), raw = Buffer.from(all.buffer), pad = Buffer.alloc((4 - raw.length % 4) % 4);
    mesh.index = [size, all.length];
    let start = 0;
    mesh.lods = lods.map(l => { const r = [start, l.length]; start += l.length; return r; });
    chunks.push(raw, pad); size += raw.length + pad.length;
    console.log(name, mesh.count, 'verts', lods.map(l => l.length / 3).join(' / '), 'tris');
  }
  const textures = {};
  for (const f of fs.readdirSync(modelDir).filter(f => f.endsWith('.webp')).sort()) textures[f.slice(0, -5)] = fs.readFileSync(path.join(modelDir, f)).toString('base64');
  const packed = deflateRawSync(Buffer.concat(chunks), {level: 9});
  console.log('geometry', size, '->', packed.length);
  return '// 3D footballer models. Mesh, skin, hair and cloth data: MakeHuman (CC0). See render3d/README.md.\nwindow.MINISAHA_PLAYERS3D=' + JSON.stringify({model: m, bin: packed.toString('base64'), textures}) + ';\n';
}

const bundle = await build({entryPoints: [path.join(here, 'src/main.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', write: false, legalComments: 'none',
  banner: {js: '// Mini Saha 3D match view. Source: render3d/. Includes three.js, MIT License, (c) 2010-2025 three.js authors.'}});
const outputs = {players3d: models(), match3d: bundle.outputFiles[0].text};
const htmlPath = path.join(here, '../public/index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
for (const [name, code] of Object.entries(outputs)) {
  const file = `${name}-${createHash('sha256').update(code).digest('hex').slice(0, 10)}.js`;
  for (const old of fs.readdirSync(assets)) if (old.startsWith(name + '-') && old !== file) fs.unlinkSync(path.join(assets, old));
  fs.writeFileSync(path.join(assets, file), code);
  html = html.replace(new RegExp(`assets/${name}-[0-9a-f]{10}\\.js`, 'g'), 'assets/' + file);
  console.log(file, code.length);
}
fs.writeFileSync(htmlPath, html);
