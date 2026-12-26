// Pitch, goals, stands, crowd, boards, lights and sky. Everything is procedural.
import * as THREE from 'three';

export const M = .1, ZS = .085; // metres per engine unit, on the ground and upwards
export const toX = x => (x - MID.x) * M, toZ = y => (y - MID.y) * M;
// Half the pitch and what is painted on it, in metres. The engine picks the
// size (more players, larger pitch); usePitch() makes it the current one.
const MID = {x: 500, y: 310}; let AREA = {box: {d: 14.2, h: 12.2}, six: {d: 5.8, h: 6.8}, spot: 9.5, circle: 7.4};
export const HALF = {x: 43, z: 25, spot: 33.5};
export function usePitch(p) {
  HALF.x = p.w / 2; HALF.z = p.h / 2; HALF.spot = HALF.x - p.spot * M; MID.x = p.W / 2; MID.y = p.H / 2;
  AREA = {box: {d: p.box.d * M, h: p.box.h * M}, six: {d: p.six.d * M, h: p.six.h * M}, spot: p.spot * M, circle: p.circle * M};
}
// How much further out than on the small pitch everything around it stands.
const wider = () => HALF.x - 43, deeper = () => HALF.z - 25;
export const GOAL = {half: 6.5, height: 3.42, depth: 3.4};
const HASH = `
float sh1(float n){return fract(sin(n*127.1)*43758.5453);}
float sh2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh2(i),sh2(i+vec2(1,0)),f.x),mix(sh2(i+vec2(0,1)),sh2(i+vec2(1,1)),f.x),f.y);}`;

export const TIMES = {
  night: {sky: ['#04070f', '#101b30'], hemi: ['#dfe8ff', '#3c5236', .95], sun: ['#fffaf0', 2.35, [-16, 42, 26]], fill: ['#dbe6ff', 1.25, [22, 30, -26]], env: .5, grass: 1, crowd: .78, lamps: 1, exposure: 1.02, stars: .3, clouds: 0},
  day: {sky: ['#2c6cc0', '#c4dcee'], hemi: ['#e6f1ff', '#56704a', 1.05], sun: ['#fff0d2', 3.7, [-24, 40, 18]], fill: ['#dbe8ff', .45, [20, 26, -20]], env: .6, grass: 1.02, crowd: 1.15, lamps: 0, exposure: .95, stars: 0, clouds: 1},
  dusk: {sky: ['#2b4270', '#eba673'], hemi: ['#ffe2cc', '#465838', .95], sun: ['#ffd6a0', 2.7, [-30, 26, 14]], fill: ['#c5d4ff', 1.05, [22, 28, -24]], env: .5, grass: 1, crowd: .9, lamps: .8, exposure: 1, stars: 0, clouds: .8},
};

// A tile of drawn blades; mip levels average it away in the distance.
function grassTexture() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); g.fillStyle = 'rgb(128,128,128)'; g.fillRect(0, 0, S, S); g.lineCap = 'round';
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 15000; i++) {
    const x = rnd() * S, y = rnd() * S, l = 5 + rnd() * 10, a = -Math.PI / 2 + (rnd() - .5) * 1.5, v = Math.round(70 + rnd() * 125), dx = Math.cos(a) * l, dy = Math.sin(a) * l; g.strokeStyle = `rgba(${v},${v},${v},.55)`; g.lineWidth = .8 + rnd() * 1.1;
    for (const ox of x < 16 ? [0, S] : x > S - 16 ? [0, -S] : [0]) for (const oy of y < 16 ? [0, S] : y > S - 16 ? [0, -S] : [0]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + dx, y + oy + dy); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
function pitch() {
  const m = new THREE.MeshStandardMaterial({color: '#fff', roughness: 1, metalness: 0});
  const u = m.userData.uniforms = {uGrass: {value: 1}, uBlades: {value: grassTexture()}, uHalf: {value: new THREE.Vector2(HALF.x, HALF.z)}, uBox: {value: new THREE.Vector4(AREA.box.d / 2, AREA.box.h, AREA.six.d / 2, AREA.six.h)}, uSpot: {value: new THREE.Vector2(AREA.spot, AREA.circle)},
    uMow: {value: new THREE.Vector2(2 * HALF.x / (Math.round(HALF.x / 9.5) * 2 - 1), 2 * HALF.z / (Math.round(HALF.z / 8.3) * 2))}};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;uniform float uGrass;uniform sampler2D uBlades;uniform vec2 uHalf,uSpot,uMow;uniform vec4 uBox;' + HASH + `
      float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
      float box(vec2 p,vec2 c,vec2 h,float w,float a){vec2 q=abs(p-c)-h;return 1.-smoothstep(w-a,w+a,abs(max(q.x,q.y)+0.*length(max(q,0.))));}`)
      .replace('#include <map_fragment>', `
        vec2 p=vP;float dist=length(vViewPosition);
        float a=max(fwidth(p.x),fwidth(p.y))*.75+.006,w=.064;
        bool inside=abs(p.x)<uHalf.x+.8&&abs(p.y)<uHalf.y+.8;
        // Mown stripes are the same grass bent towards or away from the viewer.
        vec2 look=normalize(cameraPosition.xz-p+vec2(.001));
        float band=smoothstep(-.05,.05,sin((p.x+uHalf.x)/uMow.x*3.14159))*2.-1.,row_=smoothstep(-.05,.05,sin((p.y+uHalf.y)/uMow.y*3.14159))*2.-1.;
        float bent=inside?.5+.5*(band*look.y*.80+row_*look.x*.45+band*.12):.42;
        float n=sn2(p*.42)*.5+sn2(p*1.9)*.3+sn2(p*vec2(7.,6.))*.2;
        float fine=texture2D(uBlades,p*.46).r,mid=texture2D(uBlades,p.yx*.117+.31).r,blades=(fine-.5)*1.5+(mid-.5)*1.1;
        vec3 g=mix(vec3(.046,.118,.026),vec3(.092,.196,.043),bent);
        g*=(.84+.30*n)*(1.+blades);g*=mix(vec3(1.),vec3(1.12,1.,.82),smoothstep(.45,.8,sn2(p*.19+4.)));
        // Worn turf: goal mouths, centre spot, the assistants' line.
        vec2 gm=vec2(abs(p.x)-uHalf.x+1.8,p.y);float worn=.75*exp(-dot(gm*vec2(.55,.24),gm*vec2(.55,.24)))+.32*exp(-dot(p,p)*.12)+.30*exp(-pow((abs(p.y)-uHalf.y-1.3)*1.7,2.));
        worn+=.22*exp(-dot((abs(p)-vec2(uHalf.x-uSpot.x,0.))*.8,(abs(p)-vec2(uHalf.x-uSpot.x,0.))*.8));g=mix(g,vec3(.150,.128,.062)*(.8+.5*mid),clamp(worn*smoothstep(.25,.72,n+.35*(mid-.4)),0.,.75));
        float l=0.;vec2 q=vec2(abs(p.x),p.y);
        l=max(l,box(p,vec2(0.),uHalf,w,a));
        l=max(l,ln(p.x,w,a)*step(abs(p.y),uHalf.y));
        l=max(l,ln(length(p)-uSpot.y,w,a));
        l=max(l,1.-smoothstep(.2-a,.2+a,length(p)));
        l=max(l,box(q,vec2(uHalf.x-uBox.x,0.),uBox.xy,w,a)*step(q.x,uHalf.x+.05));
        l=max(l,box(q,vec2(uHalf.x-uBox.z,0.),uBox.zw,w,a)*step(q.x,uHalf.x+.05));
        l=max(l,1.-smoothstep(.18-a,.18+a,length(q-vec2(uHalf.x-uSpot.x,0.))));
        l=max(l,ln(length(q-vec2(uHalf.x-uSpot.x,0.))-uSpot.y,w,a)*step(q.x,uHalf.x-uBox.x*2.));
        l=max(l,ln(length(vec2(q.x,abs(q.y))-uHalf)-1.1,w,a)*step(q.x,uHalf.x)*step(abs(q.y),uHalf.y));
        g=mix(g,vec3(.80,.83,.79)*(.80+.34*fine),clamp(l,0.,1.)*(.80+.17*smoothstep(.3,.5,fine+.12)));
        // Hard apron beyond the grass.
        float out_=max(abs(p.x)-uHalf.x-8.,abs(p.y)-uHalf.y-5.5);g=mix(g,vec3(.050,.052,.056)*(.8+.3*n),smoothstep(-.05,.05,out_));
        diffuseColor.rgb=g*uGrass;`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(190 + wider() * 2, 150 + deeper() * 2).rotateX(-Math.PI / 2), m);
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

// Spectators are pictures of the game's own people (model/crowd.webp: twelve of
// them waiting, clapping and cheering). Shirts are tinted per seat. Everybody
// sits until something happens. Rows are strips; the shader seats the people.
const SEAT = .8, CELL = [1.45, 1.93], ROW = 2.55;
function crowd(uniforms) {
  const pos = [], uv = [], row = [], side = [], idx = [], ox = wider(), oz = deeper(); let r = 0;
  const strip = (ax, az, bx, bz, y, len, s) => {
    const k = pos.length / 3; pos.push(ax, y, az, bx, y, bz, bx, y + ROW, bz, ax, y + ROW, az); uv.push(0, 0, len, 0, len, ROW, 0, ROW); row.push(r, r, r, r); side.push(s, s, s, s); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); r++;
  };
  const stand = (kind, rows, z0, y0, dz, dy) => {
    for (let i = 0; i < rows; i++) {
      const z = z0 + i * dz + (kind === 'far' || kind === 'near' ? oz : ox), y = y0 + i * dy, x = 47 + ox + i * .3, w = 26 + oz + i * .3;
      if (kind === 'far') strip(-x, -z, x, -z, y, 2 * x, 0); else if (kind === 'near') strip(x, z, -x, z, y, 2 * x, 0);
      else { const s = kind === 'left' ? -1 : 1; strip(s * z, s < 0 ? w : -w, s * z, s < 0 ? -w : w, y, 2 * w, s); }
    }
  };
  const material = new THREE.ShaderMaterial({uniforms, vertexShader: `
      attribute float row,side;varying vec2 vU;varying float vRow,vSide,vX,vFog;
      void main(){vU=uv;vRow=row;vSide=side;vX=position.x;vec4 mv=modelViewMatrix*vec4(position,1.);vFog=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `
      varying vec2 vU;varying float vRow,vSide,vX,vFog;uniform float uTime,uBlue,uRed,uLight,uReady,uMist,uAway;uniform vec3 uC[4],uHaze;uniform sampler2D uPeople;` + HASH + `
      const float SEAT=${SEAT.toFixed(2)};
      vec3 cloth(float t,float h,float away){
        vec3 m=mix(uC[0],uC[2],away),k=mix(uC[1],uC[3],away);
        if(t<.44)return m;if(t<.58)return k;if(t<.70)return vec3(.028,.030,.036);if(t<.78)return vec3(.035,.055,.11);if(t<.85)return vec3(.20,.21,.22);if(t<.91)return vec3(.62,.62,.60);return mix(vec3(.10,.17,.28),vec3(.26,.18,.10),step(.5,h));
      }
      // One seat: colour and coverage of whoever sits or stands there.
      vec4 person(float cell,float row,vec2 at,vec2 dx,vec2 dy){
        float h=sh2(vec2(cell,row)),h2=sh2(vec2(cell+31.,row*1.7)),h3=sh2(vec2(row+5.,cell*.7));if(h>.955||vSide>1.5&&h>.8)return vec4(0.);
        float away=vSide>.5||(vSide<.5&&vX>uAway+(h3-.5)*8.)?1.:0.;if(vSide>1.5)away=0.;
        float mood=vSide>1.5?0.:mix(uBlue,uRed,away),up=smoothstep(.0,.16,mood-.16-.42*h2),beat=uTime*(4.6+h*2.4)+h2*6.283;
        float party=step(.5,up)*step(.35,fract(h3*7.3+floor(uTime*.33+h*3.)*.37)),pose=up<.5?(h3<.10+mood*.3?1.:0.):party>.5?2.:1.;
        float y=at.y-.52*up-party*.16*abs(sin(beat))-.012*sin(uTime*1.4+h*20.),x=(at.x-(h-.5)*.13)/${CELL[0]}+(pose>1.5?.03*sin(beat*.5):0.);
        vec2 q=vec2((h3>.5?x:-x)+.5,y/${CELL[1]});vec3 legs=vec3(.02,.024,.034);
        if(q.y<0.)return vec4(legs,up*step(abs(x),.17));
        q=clamp(q,vec2(.015,.012),vec2(.985,.988));float who=floor(h2*12.);
        vec2 t=vec2((who+q.x)/12.,1.-(pose+1.-q.y)/6.),k=vec2(1./(12.*${CELL[0]}),1./(6.*${CELL[1]}));
        vec4 body=textureGrad(uPeople,t,dx*k,dy*k);float shirt=textureGrad(uPeople,t-vec2(0.,.5),dx*k,dy*k).r;
        vec3 c=body.rgb*body.rgb*vec3(1.02,.94,.88)+shirt*shirt*1.2*(vSide>1.5?vec3(.03,.035,.045):cloth(sh2(vec2(cell*1.9,row+2.)),h,away));
        return vec4(c*(.72+.5*h3),body.a);
      }
      void main(){
        float row=floor(vRow+.5),u=vU.x/SEAT,cell=floor(u);vec2 at=vec2((fract(u)-.5)*SEAT,vU.y),dx=dFdx(vU),dy=dFdy(vU);
        float along=vSide<1.5?mod(vU.x+6.5,13.):6.,stair=1.-step(1.45,along),side_=at.x<0.?-1.:1.;
        vec3 seat=mix(uC[0],uC[2],vSide>.5?1.:0.)*.30+.012;vec4 c=vec4(0.);
        if(stair>.5){ // steps with a painted edge and a hand rail
          float rail=step(abs(along-.72),.035)*step(vU.y,1.35);c=vec4(mix(vec3(.10,.105,.11)*(.6+.5*step(vU.y,.33)),vec3(.5,.5,.48),max(rail,step(.36,vU.y)*step(vU.y,.42))),step(vU.y,.42)+rail);
        }else{
          float back=step(abs(at.x),.31)*step(vU.y,.56+.05*(1.-pow(abs(at.x)/.31,4.)));if(vSide<1.5)c=vec4(seat*(.35+.9*vU.y),back);if(vU.y<.2&&vSide<1.5)c=vec4(vec3(.018),1.);
          if(uReady>.5){
            vec4 b=person(cell+side_,row,vec2(at.x-side_*SEAT,at.y),dx,dy);float other=mod(vU.x+6.5-side_*-SEAT,13.);if(other>1.45+SEAT*.5||vSide>1.5)c=mix(c,vec4(b.rgb,1.),smoothstep(.35,.6,b.a));
            b=person(cell,row,at,dx,dy);if(along>1.45+SEAT*.3||vSide>1.5)c=mix(c,vec4(b.rgb,1.),smoothstep(.35,.6,b.a));
          }
        }
        if(c.a<.5)discard;
        float tier=vRow<0.?0.:mod(row,30.),shade=vSide>1.5?1.:tier<15.?mix(1.08,.62,tier/15.):mix(.80,.42,(tier-15.)/15.);shade*=.62+.38*smoothstep(0.,1.1,vU.y);
        float flash=step(.99965,sh2(vec2(cell*1.3,row+floor(uTime*5.)*.37)))*step(.25,max(uBlue,uRed));
        gl_FragColor=vec4(mix(c.rgb*shade*uLight,uHaze,smoothstep(50.,190.,vFog)*uMist)+flash*vec3(1.6,1.7,2.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  const group = new THREE.Group(), make = () => {
    const g = new THREE.BufferGeometry(), a = (n, v, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(v.splice(0), k)); a('position', pos, 3); a('uv', uv, 2); a('row', row, 1); a('side', side, 1); g.setIndex(idx.splice(0)); r = 0;
    const mesh = new THREE.Mesh(g, material); mesh.frustumCulled = false; group.add(mesh); return mesh;
  };
  stand('far', 15, 33.5, 1.45, 1.05, .66); stand('far', 15, 50.5, 14.05, 1.0, .82); make();
  stand('left', 15, 54.5, 1.45, 1.05, .66); stand('left', 13, 71.5, 14.05, 1.0, .82); make(); stand('right', 15, 54.5, 1.45, 1.05, .66); stand('right', 13, 71.5, 14.05, 1.0, .82); make();
  // Photographers behind the goal lines and the substitutes' benches.
  for (const x of [-1, 1]) for (const z of [-1, 1]) strip(x * (48.4 + ox), z * (x < 0 ? 15 : 9.4), x * (48.4 + ox), z * (x < 0 ? 9.4 : 15), -.35, 5.6, 2); for (const x of [-10, 10]) strip(x - 4.6, -31.3 - oz, x + 4.6, -31.3 - oz, .1, 9.2, 2); make();
  stand('near', 15, 33.5, 1.45, 1.05, .66); stand('near', 15, 50.5, 14.05, 1.0, .82); group.near = make(); group.near.visible = false;
  return group;
}

// The big screens in the far corners.
function screen() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
  let kits = null, inks = null, last = '';
  return {material: new THREE.MeshBasicMaterial({map: texture}), dress(k, i) { kits = k; inks = i; last = ''; }, show(s) {
    const key = [s.teams.blue.short, s.teams.red.short, s.score.blue, s.score.red, s.clock].join(); if (key === last || !kits) return; last = key; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
    ['blue', 'red'].forEach((t, i) => { g.fillStyle = kits[t].main; g.fillRect(i * 256, 0, 256, 188); g.fillStyle = inks[i]; g.font = '800 62px Anybody,Arial,sans-serif'; g.fillText(s.teams[t].short, 128 + i * 256, 40, 220); g.font = '800 124px Anybody,Arial,sans-serif'; g.fillText(s.score[t], 128 + i * 256, 132); });
    g.fillStyle = '#fff'; g.fillRect(254, 0, 4, 188); g.fillStyle = '#0c0f14'; g.fillRect(0, 188, 512, 68); g.fillStyle = '#fff'; g.font = '700 42px Anybody,Arial,sans-serif'; g.fillText(s.clock, 256, 225, 480);
    g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 512, 1); texture.needsUpdate = true;
  }};
}

function structure(ribbon, cloth, big) {
  const ox = wider(), oz = deeper();
  const g = new THREE.Group(), near = new THREE.Group(), concrete = new THREE.MeshStandardMaterial({color: '#3b4046', roughness: .95}), dark = new THREE.MeshStandardMaterial({color: '#14171b', roughness: .8, side: THREE.DoubleSide}), roofMat = new THREE.MeshStandardMaterial({color: '#5b6167', roughness: .6, metalness: .2, side: THREE.DoubleSide});
  const slab = (len, w, h, x, y, z, ry, mat, to = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, w), mat); m.position.set(x, y, z); m.rotation.y = ry || 0; to.add(m); return m; };
  const slope = (len, z0, y0, z1, y1, place, to) => { // backing plane just below the rows
    const geo = new THREE.BufferGeometry(), v = [[-len, y0, z0], [len, y0, z0], [len, y1, z1], [-len, y1, z1]].flatMap(p => place(...p));
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex([0, 1, 2, 0, 2, 3]); geo.computeVertexNormals(); to.add(new THREE.Mesh(geo, dark));
  };
  const truss = roofMat.clone(); truss.color.set('#8b9197'); const lamps = [], rail = new THREE.MeshStandardMaterial({color: '#9aa1a8', roughness: .4, metalness: .5}), glass = new THREE.MeshStandardMaterial({color: '#bcd0da', roughness: .15, transparent: true, opacity: .30, side: THREE.DoubleSide, depthWrite: false});
  for (const x of [-10, 10]) { // dugouts on the far touchline
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 9.6, 16, 1, true, Math.PI * .5, Math.PI * .62).rotateZ(Math.PI / 2), glass); roof.position.set(x, .6, -31.2 - oz); roof.rotation.x = -1.1; g.add(roof);
    for (const e of [-4.8, 4.8]) slab(.08, 2, 2.3, x + e, 1.15, -31.7 - oz, 0, glass); slab(9.6, .5, .5, x, .3, -31.9 - oz, 0, dark); slab(9.7, .1, .1, x, 2.65, -31 - oz, 0, rail);
  }
  const tunnel = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.75), new THREE.MeshBasicMaterial({color: '#050608'})); tunnel.position.set(0, .87, -32.6 - oz); g.add(tunnel); slab(5, .16, .5, 0, 1.8, -32.4 - oz, 0, concrete); for (const x of [-2.4, 2.4]) slab(.2, 1.75, .5, x, .87, -32.4 - oz, 0, concrete);
  for (const [kind, len, off, to] of [['far', 56 + ox, oz, g], ['near', 56 + ox, oz, near], ['left', 34 + oz, 21 + ox, g], ['right', 34 + oz, 21 + ox, g]]) {
    const end = kind === 'left' || kind === 'right', place = (x, y, z) => kind === 'far' ? [x, y, -z - off] : kind === 'near' ? [x, y, z + off] : [kind === 'left' ? -z - off : z + off, y, x], ry = end ? Math.PI / 2 : 0;
    const box = (l, w, h, x, y, z, mat) => { const p = place(x, y, z); return slab(l, w, h, p[0], p[1], p[2], ry, mat, to); };
    slope(len, 33.2, .9, 49.2, 11.2, place, to); slope(len, 50.2, 13.6, 66, 26.4, place, to);
    box(len * 2, .4, 1.7, 0, .85, 32.9, concrete);           // front wall
    box(len * 2, .5, 2.1, 0, 12.7, 49.9, concrete);          // upper tier front
    box(len * 2, .5, 34, 0, 16, 67, dark);                   // back wall
    const face = (l, h, y, z, mat, rep) => { const geo = new THREE.PlaneGeometry(l, h), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * l / rep); const m = new THREE.Mesh(geo, mat), p = place(0, y, z); m.position.set(...p); m.rotation.y = kind === 'far' ? 0 : kind === 'near' ? Math.PI : kind === 'left' ? Math.PI / 2 : -Math.PI / 2; to.add(m); };
    face(len * 2, 1.25, 12.75, 49.62, ribbon, 44);           // LED ribbon between the tiers
    face(len * 2, 1.35, .92, 32.68, cloth, 48);              // supporters' banners on the front wall
    for (let x = -len; x <= len; x += 2.4) box(.05, .05, .8, x, 2.05, 32.8, rail); box(len * 2, .06, .06, 0, 2.45, 32.8, rail); box(len * 2, .06, .06, 0, 14.4, 49.8, rail);
    const roof = box(len * 2 + 8, 25, .5, 0, 32.4, 55.5, roofMat); if (kind === 'far') roof.rotation.x = .06; if (kind === 'near') roof.rotation.x = -.06; if (end) roof.rotation.z = kind === 'left' ? -.06 : .06;
    box(len * 2 + 8, .5, 1.6, 0, 31.6, 43.2, roofMat);
    for (let x = -len + 4; x <= len; x += 8.5) box(.3, 23, 1.1, x, 31.3, 55, truss); for (const z of [48, 55, 62]) box(len * 2 + 6, .3, .3, 0, 31, z, truss); // girders under the roof
    for (let x = -len + 6; x <= len - 6; x += 8.2) lamps.push([...place(x, 30.7, 42.8), ry, kind]);
    for (let x = -len + 4; x <= len; x += 17) box(.35, .35, 20, x, 22, 60, roofMat);
  }
  // Closed corners: panelled walls, a stair window and the screens.
  const panel = new THREE.MeshStandardMaterial({color: '#4a5056', roughness: .9}), stairs = new THREE.MeshBasicMaterial({color: '#c9b68c'});
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const to = z > 0 ? near : g, spin = new THREE.Group(); spin.position.set(x * (67.5 + ox), 0, z * (45.5 + oz)); spin.lookAt(x * ox, 0, z * oz); to.add(spin);
    const put = (l, w, h, px, py, pz, mat) => slab(l, w, h, px, py, pz, 0, mat, spin); put(34, 1, 27, 0, 13.5, 0, panel); put(34, 1.6, .8, 0, 27.3, .2, roofMat);
    for (let k = -16; k <= 16; k += 4) put(.22, .3, 27, k, 13.5, .6, dark); for (const y of [5, 9.5, 14]) put(5.5, .1, .5, z < 0 ? -11 : 0, y, .56, stairs);
    if (z < 0) { put(16, .6, 8.4, 0, 20, .9, dark); const m = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 7.6), big); m.position.set(0, 20, 1.25); spin.add(m); }
  }
  return {group: g, near, lamps, glowing: [roofMat, truss, panel]};
}
function glow() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), l = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  l.addColorStop(0, 'rgba(255,255,255,1)'); l.addColorStop(.12, 'rgba(236,244,255,.75)'); l.addColorStop(.4, 'rgba(190,215,255,.16)'); l.addColorStop(1, 'rgba(180,205,255,0)');
  g.fillStyle = l; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
}
function boards() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 64; const texture = new THREE.CanvasTexture(c); texture.wrapS = THREE.RepeatWrapping; texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({map: texture, toneMapped: false}), back = new THREE.MeshStandardMaterial({color: '#15191f'}), group = new THREE.Group(), ox = wider(), oz = deeper();
  const add = (len, x, z, ry) => {
    const h = 1.15, geo = new THREE.PlaneGeometry(len, h), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 36);
    const m = new THREE.Mesh(geo, material); m.position.set(x, h / 2 + .05, z); m.rotation.y = ry; group.add(m);
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, h + .1, .2), back); b.position.set(x - Math.sin(ry) * .12, h / 2, z - Math.cos(ry) * .12); b.rotation.y = ry; b.castShadow = true; group.add(b);
  };
  add(90 + ox * 2, 0, -29.2 - oz, 0); for (const x of [-1, 1]) for (const z of [-1, 0, 1]) add(z ? 20 + oz : 12, x * (49.4 + ox), z * (17.6 + oz / 2), -x * Math.PI / 2);
  const write = (names, colors) => {
    const g = c.getContext('2d'), items = [['Mini Saha', '#11151b', '#ffffff'], [names[0], ...colors[0]], ['Mini Saha', '#ffffff', '#11151b'], [names[1], ...colors[1]]], w = 2048 / items.length;
    items.forEach(([t, bg, fg], i) => { g.fillStyle = bg; g.fillRect(i * w, 0, w, 64); g.fillStyle = fg; g.font = '800 48px Anybody,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, i * w + w / 2, 35, w - 40); });
    g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 0; y < 64; y += 4) g.fillRect(0, y, 2048, 1);
    texture.needsUpdate = true;
  };
  // Cloth banners: painted by hand, so without light of their own.
  const k = document.createElement('canvas'); k.width = 2048; k.height = 58; const sheet = new THREE.CanvasTexture(k); sheet.wrapS = THREE.RepeatWrapping; sheet.colorSpace = THREE.SRGBColorSpace; sheet.anisotropy = 4;
  const hang = (names, colors) => {
    const g = k.getContext('2d'); g.fillStyle = '#33383d'; g.fillRect(0, 0, 2048, 58); let x = 20;
    [[names[0], 0, 520], ['', 0, 150], ['Mini Saha', -1, 300], [names[0], 1, 420], ['', 1, 120], [names[0].slice(0, 1), 0, 90], ['', 0, 240]].forEach(([t, c, w]) => {
      const [bg, fg] = c < 0 ? ['#e9e9e4', '#16191d'] : c ? [colors[0][2], colors[0][3]] : colors[0]; g.save(); g.translate(x, 3); g.rotate((x % 7 - 3) * .0012); g.fillStyle = bg; g.fillRect(0, 0, w, 50); g.fillStyle = fg;
      if (t) { g.font = '800 40px Anybody,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, 27, w - 24); } else for (let i = 0; i < w; i += 40) g.fillRect(i, 0, 20, 50);
      g.fillStyle = 'rgba(0,0,0,.10)'; for (let i = 0; i < w; i += 57) g.fillRect(i, 0, 12, 50); g.restore(); x += w + 24;
    });
    sheet.needsUpdate = true;
  };
  return {group, write, hang, texture, material, cloth: new THREE.MeshStandardMaterial({map: sheet, roughness: .95})};
}
// What shiny and round things reflect: sky, stands, lamps and grass.
function surroundings(renderer, t) {
  const scene = new THREE.Scene(), add = (geo, color, k, x, y, z, side = THREE.DoubleSide) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(k), side})); m.position.set(x, y, z); scene.add(m); return m; };
  add(new THREE.SphereGeometry(60, 16, 10), t.lamps ? '#28344a' : t.sky[1], t.lamps ? 1 : 1.5, 0, 0, 0, THREE.BackSide); add(new THREE.CircleGeometry(50, 24).rotateX(-Math.PI / 2), '#3f6b36', .8, 0, -1, 0); add(new THREE.CylinderGeometry(40, 32, 16, 20, 1, true), '#3a3f46', 1, 0, 7, 0);
  if (t.lamps) for (const [x, z] of [[0, -34], [0, 34], [-34, 0], [34, 0]]) add(new THREE.BoxGeometry(x ? 1 : 44, 2.2, x ? 44 : 1), '#fff8ec', 11 * t.lamps, x, 21, z);
  const p = new THREE.PMREMGenerator(renderer), r = p.fromScene(scene, .02, .1, 100); p.dispose(); scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return r;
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
  constructor(world) { // built for the current pitch, see usePitch()
    this.world = world; const scene = this.root = new THREE.Group(); world.add(scene); this.time = 0;
    this.crowdUniforms = {uTime: {value: 0}, uBlue: {value: .1}, uRed: {value: .1}, uLight: {value: .6}, uReady: {value: 0}, uPeople: {value: null}, uHaze: {value: new THREE.Color('#1a2333')}, uMist: {value: .5}, uAway: {value: 27 + wider()}, uC: {value: [0, 1, 2, 3].map(() => new THREE.Color('#fff'))}};
    this.ground = pitch(); scene.add(this.ground);
    const net = netTexture(); this.goals = {'-1': new Goal(-1, net), 1: new Goal(1, net)}; scene.add(this.goals[-1].group, this.goals[1].group);
    this.crowd = crowd(this.crowdUniforms); scene.add(this.crowd);
    this.boards = boards(); scene.add(this.boards.group);
    this.screen = screen(); const s = structure(this.boards.material, this.boards.cloth, this.screen.material); this.glowing = s.glowing; scene.add(s.group, s.near); this.near = s.near; s.near.visible = false;
    // Lamp banks: bright cells plus soft halos.
    const cell = new THREE.InstancedMesh(new THREE.PlaneGeometry(4.6, 1.1), new THREE.MeshBasicMaterial({color: '#fff', side: THREE.DoubleSide, toneMapped: false}), s.lamps.length), o = new THREE.Object3D();
    const closeBy = this.nearLamps = new THREE.InstancedMesh(cell.geometry, cell.material, s.lamps.length); let far = 0, close = 0; // the near bank would hang in front of high cameras
    const halo = new THREE.SpriteMaterial({map: glow(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}); this.halos = new THREE.Group(); this.nearHalos = new THREE.Group();
    s.lamps.forEach(([x, y, z, ry, kind], i) => {
      o.position.set(x, y, z); o.lookAt(0, 6, 0); o.updateMatrix(); if (kind === 'near') closeBy.setMatrixAt(close++, o.matrix); else cell.setMatrixAt(far++, o.matrix);
      if (i % 2 === 0) { const sp = new THREE.Sprite(halo); sp.position.set(x * .995, y, z * .995); sp.scale.setScalar(15); (kind === 'near' ? this.nearHalos : this.halos).add(sp); }
    });
    cell.count = far; closeBy.count = close; closeBy.visible = false; cell.frustumCulled = closeBy.frustumCulled = false;
    this.lamps = cell; this.halo = halo; scene.add(cell, closeBy, this.halos, this.nearHalos);
    // Corner flags.
    this.flags = []; const pole = new THREE.MeshStandardMaterial({color: '#f2e54a'}); this.flagMat = new THREE.MeshStandardMaterial({color: '#e5283c', side: THREE.DoubleSide});
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 2.3, 8), pole); p.position.set(x * HALF.x, 1.15, z * HALF.z); p.castShadow = true;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(.8, .52, 8, 1).translate(.4, 0, 0), this.flagMat); f.position.set(x * HALF.x, 2.0, z * HALF.z); f.castShadow = true; scene.add(p, f); this.flags.push(f);
    }
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {a: {value: new THREE.Color()}, b: {value: new THREE.Color()}, stars: {value: 0}, clouds: {value: 0}},
      vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 v;uniform vec3 a,b;uniform float stars,clouds;' + HASH + 'void main(){float h=clamp(v.y*1.5,0.,1.);vec3 c=mix(b,a,pow(h,.55));vec2 g=vec2(atan(v.z,v.x)*70.,v.y*90.);c+=stars*step(.9965,sh2(floor(g)))*(1.-smoothstep(.1,.45,length(fract(g)-.5)))*.8*h;if(clouds>0.&&v.y>.02){vec2 k=v.xz/(v.y+.18)*1.7;float f=sn2(k)*.5+sn2(k*2.1+3.)*.27+sn2(k*4.3+7.)*.15+sn2(k*9.1)*.08;c=mix(c,mix(b,vec3(1.),.72),smoothstep(.48,.78,f)*clouds*smoothstep(.02,.25,v.y)*.85);}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));
    scene.add(this.sky);
    this.hemi = new THREE.HemisphereLight(); this.sun = new THREE.DirectionalLight(); this.fill = new THREE.DirectionalLight(); scene.add(this.hemi, this.sun, this.sun.target, this.fill);
    this.sun.castShadow = true; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .04;
    this.ball = ballMesh(); scene.add(this.ball);
    this.setTime('night');
  }
  setTime(name) {
    const t = this.preset = TIMES[name] || TIMES.night, u = this.sky.material.uniforms;
    u.a.value.set(t.sky[0]); u.b.value.set(t.sky[1]); u.stars.value = t.stars; u.clouds.value = t.clouds; this.crowdUniforms.uHaze.value.set(t.sky[1]).multiplyScalar(t.lamps === 1 ? 1.1 : .5); this.crowdUniforms.uMist.value = t.lamps === 1 ? .5 : .26;
    this.hemi.color.set(t.hemi[0]); this.hemi.groundColor.set(t.hemi[1]); this.hemi.intensity = t.hemi[2];
    this.sun.color.set(t.sun[0]); this.sun.intensity = t.sun[1]; this.fill.color.set(t.fill[0]); this.fill.intensity = t.fill[1]; this.fill.position.set(...t.fill[2]);
    this.ground.material.userData.uniforms.uGrass.value = t.grass; this.crowdUniforms.uLight.value = t.crowd;
    for (const [i, m] of this.glowing.entries()) { m.emissive.copy(m.color).multiply(new THREE.Color(t.lamps ? '#dfe6ee' : '#cfe0d0')); m.emissiveIntensity = (t.lamps ? .10 : .20) * (i === 1 ? 1.5 : 1); } // light bounced up from the pitch
    this.halo.opacity = .75 * t.lamps; this.lamps.material.color.setScalar(t.lamps ? 1 : .55);
  }
  setTeams(kits, names, inks) {
    const c = this.crowdUniforms.uC.value; c[0].set(kits.blue.main); c[1].set(kits.blue.trim); c[2].set(kits.red.main); c[3].set(kits.red.trim);
    for (const x of c) { const l = .2126 * x.r + .7152 * x.g + .0722 * x.b; if (l < .012) x.addScalar(.02); }
    const flags = [[kits.blue.main, inks[0], kits.blue.trim, kits.blue.main], [kits.red.main, inks[1]]]; this.boards.write(names, flags); this.boards.hang(names, flags); this.screen.dress(kits, inks); this.flagMat.color.set(kits.blue.main);
  }
  showNear(on) { this.near.visible = this.crowd.near.visible = this.nearHalos.visible = this.nearLamps.visible = on; }
  setPeople(texture) { this.crowdUniforms.uPeople.value = texture; this.crowdUniforms.uReady.value = 1; }
  reflect(renderer, on) { // once per match and light
    const key = on ? this.preset : null; if (this.mirror === key) return; this.mirror = key; this.env?.dispose(); this.env = on ? surroundings(renderer, this.preset) : null; this.world.environment = this.env?.texture || null; this.world.environmentIntensity = this.preset.env; this.hemi.intensity = this.preset.hemi[2] * (on ? 1 : 1.6);
  }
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
