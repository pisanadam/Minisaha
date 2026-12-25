// One footballer: a morphed body, kit and hair on a shared 22-bone skeleton.
import * as THREE from 'three';

export const BONE = {pelvis: 0, spine1: 1, spine2: 2, spine3: 3, neck: 4, head: 5, clavL: 6, armL: 7, foreL: 8, handL: 9, clavR: 10, armR: 11, foreR: 12, handR: 13, thighL: 14, calfL: 15, footL: 16, toeL: 17, thighR: 18, calfR: 19, footR: 20, toeR: 21};
const DOWN = new THREE.Vector3(0, -1, 0);
const NOISE = `
float mshash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float msnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mshash(i),mshash(i+vec2(1,0)),f.x),mix(mshash(i+vec2(0,1)),mshash(i+vec2(1,1)),f.x),f.y);}
`;

// Bind pose is MakeHuman's A-pose. The canonical zero pose has straight limbs
// hanging down, so animation angles read like anatomy: hip flexion, elbow bend…
export function alignments(assets) {
  const j = assets.joints, a = assets.bones.map(() => new THREE.Quaternion());
  const align = (b, to) => a[b].setFromUnitVectors(to.clone().sub(j[b]).normalize(), DOWN);
  align(BONE.armL, j[BONE.foreL]); align(BONE.foreL, j[BONE.handL]); align(BONE.handL, assets.tips.hand_l);
  align(BONE.armR, j[BONE.foreR]); align(BONE.foreR, j[BONE.handR]); align(BONE.handR, assets.tips.hand_r);
  align(BONE.thighL, j[BONE.calfL]); align(BONE.calfL, j[BONE.footL]);
  align(BONE.thighR, j[BONE.calfR]); align(BONE.calfR, j[BONE.footR]);
  return a;
}

export function buildGeometry(mesh, morphs, adjust) {
  const position = mesh.position.slice();
  for (const [name, w] of Object.entries(morphs)) {
    const m = mesh.morphs[name];
    if (!m || !w) continue;
    const s = m.scale * w;
    for (let i = 0, n = m.index.length; i < n; i++) { const v = m.index[i] * 3; position[v] += m.delta[i * 3] * s; position[v + 1] += m.delta[i * 3 + 1] * s; position[v + 2] += m.delta[i * 3 + 2] * s; }
  }
  adjust?.(position);
  // Smooth normals across texture seams through the weld ids.
  const acc = new Float32Array(mesh.welds * 3), idx = mesh.index.array, weld = mesh.weld, [start, count] = mesh.lods[0];
  for (let i = start; i < start + count; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2], vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const k of [weld[idx[i]], weld[idx[i + 1]], weld[idx[i + 2]]]) { acc[k * 3] += nx; acc[k * 3 + 1] += ny; acc[k * 3 + 2] += nz; }
  }
  const normal = new Int8Array(mesh.count * 4);
  for (let i = 0; i < mesh.count; i++) { const k = weld[i] * 3, l = 127 / (Math.hypot(acc[k], acc[k + 1], acc[k + 2]) || 1); normal[i * 4] = acc[k] * l; normal[i * 4 + 1] = acc[k + 1] * l; normal[i * 4 + 2] = acc[k + 2] * l; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  const nb = new THREE.InterleavedBuffer(normal, 4);
  g.setAttribute('normal', new THREE.InterleavedBufferAttribute(nb, 3, 0, true));
  g.setAttribute('uv', mesh.uv); g.setAttribute('skinIndex', mesh.skinIndex); g.setAttribute('skinWeight', mesh.skinWeight);
  if (mesh.limb) g.setAttribute('limb', mesh.limb);
  if (mesh.part) g.setAttribute('part', mesh.part);
  g.setIndex(mesh.index);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 2.2);
  return g;
}

function skinMaterial(assets, look, kit) {
  const m = new THREE.MeshStandardMaterial({map: assets.textures[look.dark ? 'skin_dark' : 'skin_light'], roughness: .58, metalness: 0});
  const u = m.userData.uniforms = {uMasks: {value: assets.textures.masks}, uTint: {value: new THREE.Color(...look.tint)}, uHair: {value: new THREE.Color(look.hairColor)}, uBuzz: {value: look.buzz}, uBeard: {value: look.beard}, uEye: {value: look.eye}, uSleeve: {value: kit.sleeve ? 1 : 0}, uSleeveColor: {value: new THREE.Color(kit.main)}, uGlove: {value: kit.gloves ? 1 : 0}, uGloveColor: {value: new THREE.Color(kit.gloves || '#fff')}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float limb;varying float vLimb;uniform float uEye,uSleeve,uGlove;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvLimb=limb;if(limb<-.5)vMapUv.x+=uEye*.12;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nif(limb>.01)transformed+=normal*(uSleeve*.016*(1.-smoothstep(1.98,2.06,limb))+uGlove*.013*smoothstep(1.92,2.,limb));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLimb;uniform sampler2D uMasks;uniform vec3 uTint,uHair,uSleeveColor,uGloveColor;uniform float uBuzz,uBeard,uSleeve,uGlove;float msGloss=0.;' + NOISE)
      .replace('#include <map_fragment>', `#include <map_fragment>
        if(vLimb<-.5){msGloss=1.;diffuseColor.rgb*=.62;}
        else{
          vec3 k=vMapUv.x<.5?texture2D(uMasks,vec2(vMapUv.x*2.,vMapUv.y)).rgb:vec3(0.);float n=msnoise(vMapUv*vec2(700.,520.))*.6+msnoise(vMapUv*vec2(260.,190.))*.4;
          diffuseColor.rgb*=uTint;
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.35+.5*n),clamp(k.r*uBuzz*(.72+.5*n),0.,.96));
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.3+.55*n),clamp(k.g*uBeard*(.55+.8*n),0.,.95));
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*.42,clamp(k.b*2.1,0.,.93));
          if(vLimb>.01){
            float sl=uSleeve*(1.-smoothstep(1.98,2.01,vLimb)),gl=uGlove*smoothstep(1.9,1.94,vLimb);
            diffuseColor.rgb=mix(diffuseColor.rgb,uSleeveColor,sl);diffuseColor.rgb=mix(diffuseColor.rgb,uGloveColor*(.86+.14*n),gl);msGloss=-max(sl,gl);
          }
        }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(msGloss>.5)roughnessFactor=.12;else if(msGloss<-.5)roughnessFactor=.85;')
      // Cheap subsurface look: light bleeds softly past the shadow edge.
      .replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*vec3(.10,.035,.02)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'ms-skin';
  return m;
}

function kitMaterial(assets, look, kit) {
  const m = new THREE.MeshStandardMaterial({map: kit.texture, normalMap: assets.textures.kit_normal, normalScale: new THREE.Vector2(.95, .95), roughness: .82, metalness: 0, side: THREE.DoubleSide});
  const u = m.userData.uniforms = {uDecal: {value: kit.decal}, uBoot: {value: new THREE.Color(look.boots)}, uAo: {value: assets.textures.kit_ao}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float part;varying float vPart;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvPart=part;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vPart;uniform sampler2D uDecal,uAo;uniform vec3 uBoot;' + NOISE + `
        vec4 msDecal(vec2 uv,vec4 r,vec4 d){vec2 q=(uv-r.xy)/(r.zw-r.xy);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(0.);return texture2D(uDecal,mix(d.xy,d.zw,q));}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        if(vPart>2.5){
          vec2 b=vec2((vMapUv.x-.80)/.19,(vMapUv.y-.40)/.15);
          vec3 c=mix(uBoot,vec3(1.)-step(.5,dot(uBoot,vec3(.33))),smoothstep(.02,.0,abs(b.y-.50-.22*sin(b.x*3.1))-.035)*step(.2,b.x)*step(b.x,.72));
          c=mix(vec3(.03),c,smoothstep(.12,.17,b.y));diffuseColor.rgb=c;
        }else{
          if(vPart<1.5){
            vec4 d=msDecal(vMapUv,vec4(BACK_RECT),vec4(0.,.30,1.,1.));
            d=mix(d,msDecal(vMapUv,vec4(FRONT_RECT),vec4(0.,0.,.5,.29)),step(d.a,.001));
            d=mix(d,msDecal(vMapUv,vec4(SHORT_RECT),vec4(.5,0.,1.,.29)),step(d.a,.001));
            diffuseColor.rgb=mix(diffuseColor.rgb,d.rgb/max(d.a,.001),d.a);
            diffuseColor.rgb*=mix(1.,texture2D(uAo,vMapUv).r,.55);
            diffuseColor.rgb*=.965+.07*msnoise(vMapUv*900.);
          }else diffuseColor.rgb*=.94+.08*step(.5,fract(vMapUv.x*260.));
          if(!gl_FrontFacing)diffuseColor.rgb*=.45;
        }`.replace('BACK_RECT', KIT_UV.back.join()).replace('FRONT_RECT', KIT_UV.front.join()).replace('SHORT_RECT', KIT_UV.short.join()))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vPart>2.5)roughnessFactor=.35;')
      .replace('#include <normal_fragment_maps>', 'if(vPart<1.5){\n#include <normal_fragment_maps>\n}');
  };
  m.customProgramCacheKey = () => 'ms-kit';
  return m;
}
// Decal rectangles in the kit texture (u0,v0,u1,v1 with v up).
export const KIT_UV = {back: [.464, .672, .609, .869], front: [.152, .742, .208, .808], short: [.118, .315, .168, .375]};

function hairMaterial(assets, look) {
  const m = new THREE.MeshStandardMaterial({map: assets.textures['hair_' + look.hair], alphaTest: look.hair === 'afro01' && look.volume < .5 ? .02 : .36, side: THREE.DoubleSide, roughness: .62, metalness: 0});
  const u = m.userData.uniforms = {uHair: {value: new THREE.Color(look.hairColor)}, uCurl: {value: look.hair === 'afro01' ? 1 : 0}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uHair;uniform float uCurl;' + NOISE)
      .replace('#include <map_fragment>', '#include <map_fragment>\nif(uCurl<.5)diffuseColor.a*=.35+.65*smoothstep(.25,.95,texture2D(map,vMapUv,3.5).a+(msnoise(vMapUv*vec2(420.,420.))-.5)*.9);\nfloat hl=diffuseColor.r;diffuseColor.rgb=uHair*mix(.25+1.7*hl*hl,.35+.95*msnoise(vMapUv*190.)*msnoise(vMapUv*83.+7.)*2.,uCurl);');
  };
  m.customProgramCacheKey = () => 'ms-hair';
  return m;
}

const q = new THREE.Quaternion(), e = new THREE.Euler(), pivot = new THREE.Vector3();
export class Human {
  constructor(assets, align, look, kit) {
    this.assets = assets; this.align = align; this.look = look; this.group = new THREE.Group();
    this.inverse = align.map(a => a.clone().invert());
    this.bones = assets.bones.map(() => new THREE.Bone());
    this.root = new THREE.Group(); this.group.add(this.root);
    assets.parents.forEach((p, i) => {
      const j = assets.joints[i];
      if (p < 0) { this.root.add(this.bones[i]); this.bones[i].position.copy(j); }
      else { this.bones[p].add(this.bones[i]); this.bones[i].position.copy(j).sub(assets.joints[p]); }
    });
    const inverses = assets.joints.map(j => new THREE.Matrix4().makeTranslation(-j.x, -j.y, -j.z));
    this.skeleton = new THREE.Skeleton(this.bones, inverses);
    this.height = assets.tips.head.y; this.scale = look.height / this.height;
    this.meshes = [];
    const add = (name, material, adjust) => {
      const src = assets.meshes[name], mesh = new THREE.SkinnedMesh(buildGeometry(src, look.morphs, adjust), material);
      mesh.bind(this.skeleton, new THREE.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.lods = src.lods;
      mesh.onBeforeShadow = () => { const l = src.lods[2]; mesh.geometry.setDrawRange(l[0], l[1]); };
      mesh.onAfterShadow = () => this.range(mesh);
      this.root.add(mesh); this.meshes.push(mesh); return mesh;
    };
    this.skin = add('skin', skinMaterial(assets, look, kit)); this.kit = add('kit', kitMaterial(assets, look, kit));
    if (look.hair) {
      const head = assets.joints[BONE.head], volume = look.volume ?? 1, mesh = assets.meshes['hair_' + look.hair];
      const cy = head.y + .105, cz = head.z + .004;
      const hair = add('hair_' + look.hair, hairMaterial(assets, look), volume === 1 ? null : p => {
        // Pull the style towards the skull for cropped versions of the same cut.
        for (let i = 0; i < p.length; i += 3) { const x = p[i], y = p[i + 1] - cy, z = p[i + 2] - cz, r = Math.hypot(x / .076, y / (y > 0 ? .059 : .15), z / .099); if (r > 1) { const k = (1 + (r - 1) * volume) / r; p[i] = x * k; p[i + 1] = cy + y * k; p[i + 2] = cz + z * k; } }
      });
      hair.renderOrder = 1;
    }
    this.setLod(0);
  }
  range(mesh) { const l = mesh.userData.lods[this.lod]; mesh.geometry.setDrawRange(l[0], l[1]); }
  setLod(l) { if (l === this.lod) return; this.lod = l; for (const m of this.meshes) this.range(m); }
  // pose: 22 XYZ angles (radians, canonical frame) then root x,y,z,pitch,yaw,roll.
  apply(pose) {
    for (let i = 0; i < 22; i++) {
      e.set(pose[i * 3], pose[i * 3 + 1], pose[i * 3 + 2], 'YXZ'); q.setFromEuler(e);
      const b = this.bones[i].quaternion, p = this.assets.parents[i];
      if (p >= 0) b.copy(this.inverse[p]).multiply(q).multiply(this.align[i]); else b.copy(q).multiply(this.align[i]);
    }
    // The body pitches, turns and rolls about the pelvis, not the ground.
    const s = this.scale, py = this.assets.joints[0].y;
    e.set(pose[69], pose[70], pose[71], 'YXZ'); this.root.quaternion.setFromEuler(e); this.root.scale.setScalar(s);
    pivot.set(0, py, 0).applyQuaternion(this.root.quaternion);
    this.root.position.set((pose[66] - pivot.x) * s, (pose[67] + py - pivot.y) * s, (pose[68] - pivot.z) * s);
  }
  dispose() { for (const m of this.meshes) { m.geometry.dispose(); m.material.dispose(); } this.skeleton.dispose(); }
}
