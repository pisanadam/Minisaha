const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{createHash}=require('node:crypto');
const {run,ids,sandbox,errors}=require('./game-harness.cjs');
const root=path.join(__dirname,'..','public'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
// One current build of each 3D script, named after its content and loaded after the game itself.
const at=[];
for(const name of ['players3d','match3d']){
 const files=fs.readdirSync(path.join(root,'assets')).filter(f=>f.startsWith(name+'-'));assert.equal(files.length,1,name);
 const code=fs.readFileSync(path.join(root,'assets',files[0]),'utf8');
 assert.equal(files[0],`${name}-${createHash('sha256').update(code).digest('hex').slice(0,10)}.js`);new vm.Script(code);
 at.push(html.indexOf(`<script src="assets/${files[0]}"></script>`));
}
assert(at[0]>html.lastIndexOf('<script>')&&at[1]>at[0]&&html.indexOf('<script src="assets/offline-download.js"></script>')>at[1]);

let now=1000;const frame=(n=1)=>{for(let i=0;i<n;i++){now+=1000/60;run(`loop(${now})`);}};
sandbox.innerWidth=1280;sandbox.innerHeight=720;sandbox.matchMedia=()=>({matches:false});
const wrap=ids.wrap,calls=[];let hold=false,draws=true,flat=0;
// Without the 3D scripts the classic pitch is drawn and nothing waits.
run("matchSize=11;fullReset();startGame();setPiece=null");frame(5);
assert.equal(run('view3d.shown'),false);assert.equal(run('view3d.holding'),false);assert(run('elapsed')>0);

const v=sandbox.MINISAHA_3D={active:false,failed:'',options:{},supported:()=>true,load(){calls.push('load');return Promise.resolve(true);},setOptions(o){Object.assign(this.options,o);},
 matchStart(intro){calls.push('start:'+intro);},holding:()=>hold,skip(){calls.push('skip');hold=false;},pick:()=>run('blue[3]'),render(t,s){v.state=s;return draws;}};
// A local match waits while the models decode, but never for ever.
run("fullReset();startGame();setPiece=null");assert(calls.includes('load')&&calls.includes('start:true'));frame(30);
assert.equal(run('view3d.holding'),true);assert.equal(run('elapsed'),0);assert.equal(wrap.classList.contains('view3d'),false);
now+=13000;frame(5);assert.equal(run('view3d.holding'),false);assert(run('elapsed')>0,'2D takes over when loading hangs');
// Ready: the view gets the live state and the page switches layout.
v.active=true;frame(2);assert.equal(run('view3d.shown'),true);assert(wrap.classList.contains('view3d'));
const s=v.state;for(const k of ['players','ball','selected','score','goalPause','matchSize','teams','cards','clock','radar'])assert(k in s,k);
assert.equal(s.players.length,22);assert.equal(s.teams.blue.key,run('teamChoice.blue'));assert(s.teams.red.kit&&s.teams.red.name);assert.equal(s.local,true);assert.equal(s.booked(s.players[0]),false);
// Ceremonies and replays stop the clock; a tap ends them.
hold=true;frame(2);const clock=run('elapsed');frame(30);assert.equal(run('elapsed'),clock);assert(wrap.classList.contains('cinema3d'));
wrap.trigger('pointerdown');assert(calls.includes('skip'));frame(3);assert(run('elapsed')>clock);assert(!wrap.classList.contains('cinema3d'));
// Penalties last long enough to be seen in 3D, and keep their old length in 2D.
const kick=()=>{run("startPenaltyShootout();penalty.meter=.9;penaltyAction()");let t=0;while(run("penalty.stage")==='shoot'&&t<5){run('updatePenaltyShootout(1/60)');t+=1/60;}return t;};
frame();assert(kick()>2.3);run('fullReset();startGame();view3d.shown=false');assert(kick()<1);
// A tap on a player picks the receiver of a set piece through the 3D camera.
run("fullReset();startGame();setPiece={id:1,kind:'corner',team:'blue',taker:blue[5],time:0}");
run("pickReceiver({clientX:1,clientY:1,preventDefault(){}},true)");assert.equal(run('setPiece.manualTarget||setPiece.target||setPiece.previewTarget'),run('blue[3]'));
// A renderer that gives up hands over to the 2D pitch in the same frame.
run("fullReset();startGame();setPiece=null");frame(2);draws=false;frame();assert.equal(run('view3d.shown'),false);assert(!wrap.classList.contains('view3d'));v.failed='x';const before=run('elapsed');frame(10);assert(run('elapsed')>before);
// Switched off, stored and passed on.
v.failed='';draws=true;frame();assert.equal(run('view3d.shown'),true);
ids.view3dBtn.trigger('click');assert.equal(ids.view3dBtn.textContent,'3D maç: kapalı');frame();assert.equal(run('view3d.shown'),false);
ids.camera3dSelect.value='wide';ids.camera3dSelect.trigger('change');assert.equal(v.options.camera,'wide');
const saved=JSON.parse(sandbox.localStorage.getItem('miniSaha.settings.v2')).view3d;assert.deepEqual({...saved},{enabled:false,cinema:true,camera:'wide',quality:'auto'});
// Menu and server never use it.
ids.view3dBtn.trigger('click');run('fullReset();openMenu()');assert.equal(run('view3d.wanted()'),false);run('onlineServer=true');assert.equal(run('view3d.api()'),null);run('onlineServer=false');
assert.deepEqual(errors,[]);
console.log('PASS 3D view: assets, loading wait, live state, scenes hold the clock, skip, penalties, picking, 2D fallback, settings');
