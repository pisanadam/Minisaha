// Pitch, goals, stands, crowd, boards, lights and sky. Everything is procedural.
import * as THREE from 'three';

export const M = .1, ZS = .085; // metres per engine unit, on the ground and upwards
export const toX = x => (x - 500) * M, toZ = y => (y - 310) * M;
export const HALF = {x: 43, z: 25}, GOAL = {half: 6.5, height: 3.42, depth: 3.4};
const HASH = `
float sh1(float n){return fract(sin(n*127.1)*43758.5453);}
float sh2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh2(i),sh2(i+vec2(1,0)),f.x),mix(sh2(i+vec2(0,1)),sh2(i+vec2(1,1)),f.x),f.y);}`;

export const TIMES = {
  night: {sky: ['#050a18', '#13233f'], hemi: ['#d5e4ff', '#40583c', 1.55], sun: ['#fff8ea', 2.5, [-16, 42, 26]], fill: ['#cfe0ff', 1.15, [22, 30, -26]], grass: 1, crowd: .62, lamps: 1, exposure: 1.02, stars: 1},
  day: {sky: ['#2f74c8', '#bfdcf2'], hemi: ['#e6f1ff', '#5f7d4d', 1.7], sun: ['#fff1d4', 3.5, [-24, 40, 18]], fill: ['#dbe8ff', .5, [20, 26, -20]], grass: 1.04, crowd: .95, lamps: 0, exposure: .95, stars: 0},
  dusk: {sky: ['#27406f', '#f0a56a'], hemi: ['#ffe2cc', '#4c5e3e', 1.5], sun: ['#ffd9a8', 2.7, [-30, 26, 14]], fill: ['#c5d4ff', 1.0, [22, 28, -24]], grass: 1, crowd: .75, lamps: .8, exposure: 1, stars: 0},
};

function pitch() {
  const m = new THREE.MeshStandardMaterial({color: '#fff', roughness: 1, metalness: 0});
  const u = m.userData.uniforms = {uGrass: {value: 1}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;uniform float uGrass;' + HASH + `
      float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
      float box(vec2 p,vec2 c,vec2 h,float w,float a){vec2 q=abs(p-c)-h;return 1.-smoothstep(w-a,w+a,abs(max(q.x,q.y)+0.*length(max(q,0.))));}`)
      .replace('#include <map_fragment>', `
        vec2 p=vP;float dist=length(vViewPosition);
        float a=max(fwidth(p.x),fwidth(p.y))*.75+.006,w=.064;
        bool inside=abs(p.x)<43.&&abs(p.y)<25.;
        // Mowing pattern: light and dark bands plus a faint cross cut.
        float band=smoothstep(-.06,.06,sin((p.x+43.)/9.5555*3.14159));
        float cross_=smoothstep(-.06,.06,sin((p.y+25.)/8.3333*3.14159));
        float n=sn2(p*.55)*.5+sn2(p*2.3)*.3+sn2(p*vec2(9.,7.))*.2,fine=sn2(p*vec2(58.,31.));
        float blades=sn2(p*vec2(170.,64.))*(1.-smoothstep(8.,34.,dist));
        vec3 g=mix(vec3(.050,.170,.036),vec3(.080,.240,.050),inside?band*.78+cross_*.22:.35);
        g*=.80+.26*n+.13*fine+.22*blades*step(.01,1.-dist/34.);
        g=mix(g,vec3(.17,.17,.07),.10*smoothstep(.55,.85,sn2(p*.23+9.))*(inside?1.:.3));
        // Worn turf in front of both goals.
        vec2 gm=vec2(abs(p.x)-41.,p.y);g=mix(g,vec3(.16,.14,.07),.33*exp(-dot(gm*vec2(.5,.22),gm*vec2(.5,.22)))*smoothstep(.3,.7,n));
        float l=0.;vec2 q=vec2(abs(p.x),p.y);
        l=max(l,box(p,vec2(0.),vec2(43.,25.),w,a));
        l=max(l,ln(p.x,w,a)*step(abs(p.y),25.));
        l=max(l,ln(length(p)-7.4,w,a));
        l=max(l,1.-smoothstep(.2-a,.2+a,length(p)));
        l=max(l,box(q,vec2(43.-7.1,0.),vec2(7.1,12.2),w,a)*step(q.x,43.05));
        l=max(l,box(q,vec2(43.-2.9,0.),vec2(2.9,6.8),w,a)*step(q.x,43.05));
        l=max(l,1.-smoothstep(.18-a,.18+a,length(q-vec2(33.5,0.))));
        l=max(l,ln(length(q-vec2(33.5,0.))-7.4,w,a)*step(q.x,28.8));
        l=max(l,ln(length(vec2(q.x,abs(q.y))-vec2(43.,25.))-1.1,w,a)*step(q.x,43.)*step(abs(q.y),25.));
        g=mix(g,vec3(.78,.82,.77)*(.86+.2*fine),clamp(l,0.,1.)*.93);
        // Hard apron beyond the grass.
        float out_=max(abs(p.x)-51.,abs(p.y)-30.5);g=mix(g,vec3(.045,.05,.06)*(.8+.3*n),smoothstep(-.05,.05,out_));
        diffuseColor.rgb=g*uGrass;`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(190, 150).rotateX(-Math.PI / 2), m);
  mesh.receiveShadow = true; return mesh;
}

function netTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
class Goal {
  constructor(side, net) {
    this.side = side; this.group = new THREE.Group(); this.hit = {value: new THREE.Vector4(0, 1.5, 0, 0)};
    const white = new THREE.MeshStandardMaterial({color: '#f7f7f5', roughness: .35}), r = .13, H = GOAL.height, W = GOAL.half, D = GOAL.depth;
    const bar = (len, x, y, z, rot, rad = r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 14), white); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = true; this.group.add(m); };
    bar(H, 0, H / 2, -W); bar(H, 0, H / 2, W); bar(W * 2 + r * 2, 0, H, 0, [Math.PI / 2, 0, 0]);
    // Back stanchions and ground frame.
    for (const s of [-1, 1]) { bar(D, D / 2, .05, s * W, [0, 0, Math.PI / 2], .05); bar(1.25, .62, H, s * W, [0, 0, Math.PI / 2], .05); bar(Math.hypot(D - 1.25, H), 1.25 + (D - 1.25) / 2, H / 2, s * W, [0, 0, Math.atan2(D - 1.25, H)], .05); }
    bar(W * 2, D, .05, 0, [Math.PI / 2, 0, 0], .05); bar(W * 2, 1.25, H, 0, [Math.PI / 2, 0, 0], .05);
    const mat = new THREE.MeshBasicMaterial({map: net, transparent: true, opacity: .62, side: THREE.DoubleSide, depthWrite: false, alphaTest: .02, color: '#eef3f0'});
    mat.onBeforeCompile = s => {
      s.uniforms.uHit = this.hit;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uHit;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat hd=distance(position,uHit.xyz);transformed.x+=uHit.w*exp(-hd*hd*.35);transformed.y-=.02*sin(position.z*4.);');
    };
    const sheet = (a, b, c, d, nu, nv) => { // quad a-b-c-d with one mesh square every 18 cm
      const pos = [], uv = [], idx = [], A = a.clone(), lu = a.distanceTo(b) / .24, lv = a.distanceTo(d) / .24;
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv; A.copy(a).lerp(b, u).lerp(d.clone().lerp(c, u), v); pos.push(A.x, A.y, A.z); uv.push(u * lu, v * lv); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j * (nu + 1) + i; idx.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 2; this.group.add(mesh);
    };
    const v = (x, y, z) => new THREE.Vector3(x, y, z), top = 1.25;
    sheet(v(D, 0, -W), v(D, 0, W), v(top, H, W), v(top, H, -W), 26, 9);
    sheet(v(0, H, -W), v(0, H, W), v(top, H, W), v(top, H, -W), 12, 2);
    for (const s of [-1, 1]) sheet(v(0, 0, s * W), v(D, 0, s * W), v(top, H, s * W), v(0, H, s * W), 6, 8);
    this.group.position.x = side * HALF.x; if (side < 0) this.group.rotation.y = Math.PI;
    this.k = 0; this.t = 9;
  }
  strike(y, z, power) { this.hit.value.set(2.2, y, this.side < 0 ? -z : z, 0); this.k = Math.min(1.3, power); this.t = 0; }
  update(dt) { this.t += dt; this.hit.value.w = this.t > 3 ? 0 : this.k * Math.exp(-this.t * 2.2) * (this.t < .12 ? this.t / .12 : Math.cos((this.t - .12) * 9) * .6 + .4); }
}

// The stands are rows of quads; spectators are drawn by the fragment shader.
function crowd(uniforms) {
  const pos = [], uv = [], row = [], side = [], idx = [];
  const strip = (ax, az, bx, bz, y, h, len, r, s) => {
    const k = pos.length / 3; pos.push(ax, y, az, bx, y, bz, bx, y + h, bz, ax, y + h, az);
    uv.push(0, 0, len, 0, len, 1, 0, 1); row.push(r, r, r, r); side.push(s, s, s, s); idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const P = .84, H = 1.5; let r = 0;
  const stand = (kind, rows, z0, y0, dz, dy) => {
    for (let i = 0; i < rows; i++, r++) {
      const z = z0 + i * dz, y = y0 + i * dy;
      if (kind === 'far') { const x = 47 + i * .3; strip(-x, -z, x, -z, y, H, 2 * x / P, r, 0); }
      if (kind === 'near') { const x = 47 + i * .3; strip(x, z, -x, z, y, H, 2 * x / P, r, 0); }
      if (kind === 'left' || kind === 'right') { const s = kind === 'left' ? -1 : 1, w = 26 + i * .3; strip(s * z, s < 0 ? w : -w, s * z, s < 0 ? -w : w, y, H, 2 * w / P, r, s); }
    }
  };
  const group = new THREE.Group(), make = () => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos.splice(0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv.splice(0), 2));
    g.setAttribute('row', new THREE.Float32BufferAttribute(row.splice(0), 1)); g.setAttribute('side', new THREE.Float32BufferAttribute(side.splice(0), 1)); g.setIndex(idx.splice(0));
    const mesh = new THREE.Mesh(g, material); mesh.frustumCulled = false; group.add(mesh); return mesh;
  };
  const material = new THREE.ShaderMaterial({uniforms, vertexShader: `
      attribute float row,side;varying vec2 vU;varying float vRow,vSide,vX,vFog;
      void main(){vU=uv;vRow=row;vSide=side;vX=position.x;vec4 mv=modelViewMatrix*vec4(position,1.);vFog=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `
      varying vec2 vU;varying float vRow,vSide,vX,vFog;uniform float uTime,uBlue,uRed,uLight;uniform vec3 uC[4];` + HASH + `
      void main(){
        float row=floor(vRow+.5),cell=floor(vU.x),h=sh2(vec2(cell,row)),h2=sh2(vec2(cell+31.,row*1.7)),h3=sh2(vec2(row+5.,cell*.7));
        // Home fans fill the left and most of the far side, visitors the right end.
        float away=step(vSide*30.+vX+(h3-.5)*7.,24.)<.5?1.:0.,mood=mix(uBlue,uRed,away);
        float jump=abs(sin(uTime*(5.2+h*2.6)+h2*6.283))*mood*.17*step(.18,h3)+.02*sin(uTime*1.3+h*20.);
        vec2 p=vec2(fract(vU.x)+.05*(h-.5),vU.y*1.5-jump);float a=fwidth(vU.y)*1.5+.01;
        vec3 seat=mix(uC[0],uC[2],away)*.16+.02;vec3 col=seat*(.5+.5*smoothstep(.0,.5,vU.y));
        float here=step(h,.965);
        vec3 shirt=h2<.52?mix(uC[0],uC[2],away):h2<.70?mix(uC[1],uC[3],away):h2<.80?vec3(.75):h2<.90?vec3(.05,.06,.08):vec3(.10,.16,.30)+h*.2;
        vec3 skin=mix(vec3(.72,.48,.35),vec3(.22,.11,.07),step(.8,h3)*.9),hair=h<.6?vec3(.03,.022,.018):h<.85?vec3(.12,.07,.035):vec3(.35,.24,.11);
        float body=(1.-smoothstep(.30-a,.30+a,abs(p.x-.5)*(1.+max(0.,p.y-.55)*1.6)))*(1.-smoothstep(.72-a,.72+a,p.y));
        float head=1.-smoothstep(.115-a,.115+a,length((p-vec2(.5,.86))*vec2(1.,.82)));
        float up=smoothstep(.25,.8,mood)*step(.45,h2);
        float arm=up*(1.-smoothstep(.055-a,.055+a,abs(abs(p.x-.5)-.27-.05*sin(uTime*6.+h*9.))))*step(.5,p.y)*step(p.y,1.16);
        col=mix(col,mix(shirt,skin,step(.93,p.y)),arm*here);
        col=mix(col,shirt*(.62+.38*smoothstep(.1,.6,p.y)),body*here);
        col=mix(col,mix(skin,hair,step(.89+.03*h,p.y)),head*here);
        // Scarves held up and the odd camera flash.
        col=mix(col,mix(mix(uC[1],uC[0],step(.5,fract(p.x*3.))),mix(uC[3],uC[2],step(.5,fract(p.x*3.))),away),here*up*step(.80,h3)*step(1.0,p.y)*step(p.y,1.14));
        float any=max(max(body,head),arm)*here;if(any<.35&&p.y+jump>.36)discard;
        float shade=.45+.55*smoothstep(0.,14.,vRow<20.?vRow+6.:vRow-14.);
        float flash=step(.9996,sh2(vec2(cell*1.3,row+floor(uTime*5.)*.37)))*step(.03,mood);
        gl_FragColor=vec4(col*shade*uLight+flash*vec3(1.6,1.7,2.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  stand('far', 15, 33.5, 1.6, 1.05, .66); stand('far', 15, 50.5, 14.2, 1.0, .82);
  stand('left', 15, 54.5, 1.6, 1.05, .66); stand('left', 13, 71.5, 14.2, 1.0, .82); stand('right', 15, 54.5, 1.6, 1.05, .66); stand('right', 13, 71.5, 14.2, 1.0, .82);
  make();
  stand('near', 15, 33.5, 1.6, 1.05, .66); stand('near', 15, 50.5, 14.2, 1.0, .82);
  group.near = make(); group.near.visible = false;
  return group;
}

function structure() {
  const g = new THREE.Group(), near = new THREE.Group(), concrete = new THREE.MeshStandardMaterial({color: '#2a313b', roughness: .95}), dark = new THREE.MeshStandardMaterial({color: '#12161d', roughness: .8, side: THREE.DoubleSide}), roofMat = new THREE.MeshStandardMaterial({color: '#39424f', roughness: .6, metalness: .2, side: THREE.DoubleSide});
  const slab = (len, w, h, x, y, z, ry, mat, to = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, w), mat); m.position.set(x, y, z); m.rotation.y = ry || 0; to.add(m); return m; };
  const slope = (len, z0, y0, z1, y1, place, to) => { // backing plane just below the rows
    const geo = new THREE.BufferGeometry(), v = [[-len, y0, z0], [len, y0, z0], [len, y1, z1], [-len, y1, z1]].flatMap(p => place(...p));
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex([0, 1, 2, 0, 2, 3]); geo.computeVertexNormals(); to.add(new THREE.Mesh(geo, dark));
  };
  const lamps = [];
  for (const [kind, len, off, to] of [['far', 56, 0, g], ['near', 56, 0, near], ['left', 34, 21, g], ['right', 34, 21, g]]) {
    const place = (x, y, z) => kind === 'far' ? [x, y, -z] : kind === 'near' ? [x, y, z] : [kind === 'left' ? -z - off : z + off, y, x], ry = off ? Math.PI / 2 : 0;
    const box = (l, w, h, x, y, z, mat) => { const p = place(x, y, z); return slab(l, w, h, p[0], p[1], p[2], ry, mat, to); };
    slope(len, 33.2, .9, 49.2, 11.2, place, to); slope(len, 50.2, 13.6, 66, 26.4, place, to);
    box(len * 2, .4, 1.7, 0, .85, 32.9, concrete);           // front wall
    box(len * 2, .5, 2.1, 0, 12.7, 49.9, concrete);          // upper tier front
    box(len * 2, .5, 34, 0, 16, 67, dark);                   // back wall
    const roof = box(len * 2 + 8, 25, .5, 0, 32.4, 55.5, roofMat); if (kind === 'far') roof.rotation.x = .06; if (kind === 'near') roof.rotation.x = -.06; if (off) roof.rotation.z = kind === 'left' ? -.06 : .06;
    box(len * 2 + 8, .5, 1.6, 0, 31.6, 43.2, roofMat);
    for (let x = -len + 6; x <= len - 6; x += 8.2) lamps.push([...place(x, 30.7, 42.8), ry, kind]);
    for (let x = -len + 4; x <= len; x += 17) box(.35, .35, 20, x, 22, 60, roofMat);
  }
  return {group: g, near, lamps};
}
function glow() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), l = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  l.addColorStop(0, 'rgba(255,255,255,1)'); l.addColorStop(.12, 'rgba(236,244,255,.75)'); l.addColorStop(.4, 'rgba(190,215,255,.16)'); l.addColorStop(1, 'rgba(180,205,255,0)');
  g.fillStyle = l; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
}
function boards() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 64; const texture = new THREE.CanvasTexture(c); texture.wrapS = THREE.RepeatWrapping; texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({map: texture, toneMapped: false}), back = new THREE.MeshStandardMaterial({color: '#15191f'}), group = new THREE.Group();
  const add = (len, x, z, ry) => {
    const h = 1.15, geo = new THREE.PlaneGeometry(len, h), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 36);
    const m = new THREE.Mesh(geo, material); m.position.set(x, h / 2 + .05, z); m.rotation.y = ry; group.add(m);
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, h + .1, .2), back); b.position.set(x - Math.sin(ry) * .12, h / 2, z - Math.cos(ry) * .12); b.rotation.y = ry; b.castShadow = true; group.add(b);
  };
  add(90, 0, -29.2, 0); add(20, -49.4, 17.6, Math.PI / 2); add(20, -49.4, -17.6, Math.PI / 2); add(20, 49.4, 17.6, -Math.PI / 2); add(20, 49.4, -17.6, -Math.PI / 2);
  add(12, -49.4, 0, Math.PI / 2); add(12, 49.4, 0, -Math.PI / 2);
  const write = (names, colors) => {
    const g = c.getContext('2d'), items = ['MİNİ SAHA', names[0], 'FUTBOL SENİN SAHANDA', names[1]], w = 2048 / items.length;
    items.forEach((t, i) => {
      const [bg, fg] = i % 2 ? colors[i >> 1] : i ? ['#0d1a14', '#c5fa75'] : ['#c5fa75', '#13231a'];
      g.fillStyle = bg; g.fillRect(i * w, 0, w, 64); g.fillStyle = fg; g.font = '900 42px Arial,Helvetica,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t.toLocaleUpperCase('tr'), i * w + w / 2, 35, w - 40);
    });
    g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < 64; y += 4) g.fillRect(0, y, 2048, 1);
    texture.needsUpdate = true;
  };
  return {group, write, texture};
}
function ballMesh() {
  const m = new THREE.MeshStandardMaterial({color: '#fff', roughness: .38});
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=normalize(position);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;')
      .replace('#include <map_fragment>', `
        vec3 o=normalize(vO);float b1=-1.,b2=-1.;vec3 v1=vec3(0.);
        for(int i=0;i<12;i++){float s1=mod(float(i),2.)<.5?1.:-1.,s2=mod(floor(float(i)/2.),2.)<.5?1.:-1.;vec3 v=vec3(0.,s1,s2*1.618034);int ax=i/4;v=ax==0?v:ax==1?v.zxy:v.yzx;v=normalize(v);float d=dot(o,v);if(d>b1){b2=b1;b1=d;v1=v;}else if(d>b2)b2=d;}
        vec3 t=normalize(cross(v1,abs(v1.y)<.9?vec3(0,1,0):vec3(1,0,0))),e=o-v1*b1;float an=atan(dot(e,cross(v1,t)),dot(e,t));
        float edge=.927+.012*cos(an*5.);float pent=smoothstep(edge-.006,edge+.006,b1);
        float seam=(1.-smoothstep(.0,.014,abs(b1-b2)))*(1.-pent)*.55;
        diffuseColor.rgb=mix(mix(vec3(.93,.94,.92),vec3(.30,.32,.33),seam),vec3(.035,.045,.07),pent);`);
  };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), m); mesh.castShadow = true; return mesh;
}
export class Stadium {
  constructor(scene) {
    this.scene = scene; this.time = 0;
    this.crowdUniforms = {uTime: {value: 0}, uBlue: {value: .1}, uRed: {value: .1}, uLight: {value: .6}, uC: {value: [0, 1, 2, 3].map(() => new THREE.Color('#fff'))}};
    this.ground = pitch(); scene.add(this.ground);
    const net = netTexture(); this.goals = {'-1': new Goal(-1, net), 1: new Goal(1, net)}; scene.add(this.goals[-1].group, this.goals[1].group);
    this.crowd = crowd(this.crowdUniforms); scene.add(this.crowd);
    const s = structure(); scene.add(s.group, s.near); this.near = s.near; s.near.visible = false;
    this.boards = boards(); scene.add(this.boards.group);
    // Lamp banks: bright cells plus soft halos.
    const cell = new THREE.InstancedMesh(new THREE.PlaneGeometry(4.6, 1.1), new THREE.MeshBasicMaterial({color: '#fff', side: THREE.DoubleSide, toneMapped: false}), s.lamps.length), o = new THREE.Object3D();
    const halo = new THREE.SpriteMaterial({map: glow(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}); this.halos = new THREE.Group(); this.nearHalos = new THREE.Group();
    s.lamps.forEach(([x, y, z, ry, kind], i) => {
      o.position.set(x, y, z); o.lookAt(0, 6, 0); o.updateMatrix(); cell.setMatrixAt(i, o.matrix);
      if (i % 2 === 0) { const sp = new THREE.Sprite(halo); sp.position.set(x * .995, y, z * .995); sp.scale.setScalar(15); (kind === 'near' ? this.nearHalos : this.halos).add(sp); }
    });
    this.lamps = cell; this.halo = halo; scene.add(cell, this.halos, this.nearHalos);
    // Corner flags.
    this.flags = []; const pole = new THREE.MeshStandardMaterial({color: '#f2e54a'}); this.flagMat = new THREE.MeshStandardMaterial({color: '#e5283c', side: THREE.DoubleSide});
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 2.3, 8), pole); p.position.set(x * HALF.x, 1.15, z * HALF.z); p.castShadow = true;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(.8, .52, 8, 1).translate(.4, 0, 0), this.flagMat); f.position.set(x * HALF.x, 2.0, z * HALF.z); f.castShadow = true; scene.add(p, f); this.flags.push(f);
    }
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {a: {value: new THREE.Color()}, b: {value: new THREE.Color()}, stars: {value: 0}},
      vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 v;uniform vec3 a,b;uniform float stars;' + HASH + 'void main(){float h=clamp(v.y*1.5,0.,1.);vec3 c=mix(b,a,pow(h,.55));vec2 g=vec2(atan(v.z,v.x)*70.,v.y*90.);c+=stars*step(.9965,sh2(floor(g)))*(1.-smoothstep(.1,.45,length(fract(g)-.5)))*.8*h;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));
    scene.add(this.sky);
    this.hemi = new THREE.HemisphereLight(); this.sun = new THREE.DirectionalLight(); this.fill = new THREE.DirectionalLight(); scene.add(this.hemi, this.sun, this.sun.target, this.fill);
    this.sun.castShadow = true; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .04;
    this.ball = ballMesh(); scene.add(this.ball);
    this.setTime('night');
  }
  setTime(name) {
    const t = this.preset = TIMES[name] || TIMES.night, u = this.sky.material.uniforms;
    u.a.value.set(t.sky[0]); u.b.value.set(t.sky[1]); u.stars.value = t.stars;
    this.hemi.color.set(t.hemi[0]); this.hemi.groundColor.set(t.hemi[1]); this.hemi.intensity = t.hemi[2];
    this.sun.color.set(t.sun[0]); this.sun.intensity = t.sun[1]; this.fill.color.set(t.fill[0]); this.fill.intensity = t.fill[1]; this.fill.position.set(...t.fill[2]);
    this.ground.material.userData.uniforms.uGrass.value = t.grass; this.crowdUniforms.uLight.value = t.crowd;
    this.halo.opacity = .75 * t.lamps; this.lamps.material.color.setScalar(t.lamps ? 1 : .55);
  }
  setTeams(kits, names, inks) {
    const c = this.crowdUniforms.uC.value; c[0].set(kits.blue.main); c[1].set(kits.blue.trim); c[2].set(kits.red.main); c[3].set(kits.red.trim);
    for (const x of c) { const l = .2126 * x.r + .7152 * x.g + .0722 * x.b; if (l < .012) x.addScalar(.02); }
    this.boards.write(names, [[kits.blue.main, inks[0]], [kits.red.main, inks[1]]]); this.flagMat.color.set(kits.blue.main);
  }
  showNear(on) { this.near.visible = this.crowd.near.visible = this.nearHalos.visible = on; }
  focus(x, z, reach) { // keep the shadow map on what the camera sees
    const s = this.sun, d = this.preset.sun[2], cam = s.shadow.camera, step = reach / 64;
    x = Math.round(x / step) * step; z = Math.round(z / step) * step;
    s.target.position.set(x, 0, z); s.position.set(x + d[0], d[1], z + d[2]);
    if (cam.right !== reach) { cam.left = -reach; cam.right = reach; cam.top = reach * .8; cam.bottom = -reach * .8; cam.near = 5; cam.far = 110; cam.updateProjectionMatrix(); }
  }
  update(dt) {
    this.time += dt; const u = this.crowdUniforms; u.uTime.value = this.time;
    this.boards.texture.offset.x = (this.boards.texture.offset.x + dt * .02) % 1;
    for (const [i, f] of this.flags.entries()) { const p = f.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k); p.setZ(k, Math.sin(x * 7 - this.time * 7 + i) * .09 * x); } p.needsUpdate = true; f.rotation.y = .5 + Math.sin(this.time * .6 + i) * .25; }
    this.goals[-1].update(dt); this.goals[1].update(dt);
  }
}
