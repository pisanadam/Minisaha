// The pitch grows with the number of players; everything else has to follow it.
const {run,errors}=require('./game-harness.cjs'),assert=require('assert');
const start=size=>run(`penalty=null;setPiece=null;state='ready';matchSize=${size};fullReset();startGame();1`);
const pitch=()=>JSON.parse(run('JSON.stringify({W,H,...FIELD,goal:{...GOAL}})'));
start(5);const small=pitch();
assert.deepEqual([small.W,small.H,small.l,small.r,small.t,small.b,small.goal.top,small.goal.bot],[1000,620,70,930,60,560,245,375],'5v5 keeps its pitch');
start(11);const big=pitch();
assert(big.w*big.h>small.w*small.h*1.5,'11v11 has at least half as much grass again');
assert.equal(big.goal.bot-big.goal.top,130,'goals keep their size');
for(const f of [small,big]){assert.equal(f.cx,(f.l+f.r)/2);assert.equal(f.cy,(f.t+f.b)/2);assert.equal(f.W,f.l+f.r);assert.equal(f.H,f.t+f.b);assert.equal(f.goal.cy,f.cy);assert(Math.abs(f.W/f.H-1000/620)<1e-9,'the picture keeps its shape');}
// Shapes fill the pitch, for every formation and on both sides.
for(const size of [5,11])for(const key of run(`matchSize=${size};formationKeys().join()`).split(',')){
 run(`state='ready';matchSize=${size};teamFormationKeys={blue:'${key}',red:'${key}'};fullReset()`);
 assert(run('players.every(p=>p.homeX>FIELD.l&&p.homeX<FIELD.r&&p.homeY>FIELD.t&&p.homeY<FIELD.b)'),key);
 assert(run('blue.every((p,i)=>Math.abs(p.homeX+red[i].homeX-W)<1e-9&&Math.abs(p.homeY+red[i].homeY-H)<1e-9)'),key+' is mirrored');
 if(size===11)assert(run('Math.max(...blue.map(p=>p.homeY))-Math.min(...blue.map(p=>p.homeY))>FIELD.h*.55'),key+' uses the width');
}
run('teamFormationKeys={}');
// Real minutes on both, back and forth: nobody and nothing outside. One short
// match can stay at one end, so the reach of play is judged over several.
const reach={5:{lo:1,hi:0,top:1,low:0},11:{lo:1,hi:0,top:1,low:0}};
for(const size of [11,5,11,5,11,5,11,5]){
 start(size);const seen=JSON.parse(run(`(()=>{simulationMode='watch';let out=0,lo=1,hi=0,top=1,low=0;for(let i=0;i<60*70&&state==='playing';i++){updateGame(1/60);for(const p of players)if(p.x<FIELD.l||p.x>FIELD.r||p.y<FIELD.t||p.y>FIELD.b)out++;const x=(ball.x-FIELD.l)/FIELD.w,y=(ball.y-FIELD.t)/FIELD.h;lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);low=Math.max(low,y);}simulationMode='manual';return JSON.stringify({out,lo,hi,top,low,w:FIELD.w});})()`));
 assert.equal(seen.out,0,'players stay on the pitch');assert.equal(seen.w,size===5?small.w:big.w);
 const r=reach[size];r.lo=Math.min(r.lo,seen.lo);r.hi=Math.max(r.hi,seen.hi);r.top=Math.min(r.top,seen.top);r.low=Math.max(r.low,seen.low);
}
for(const r of Object.values(reach))assert(r.lo<.25&&r.hi>.75&&r.top<.3&&r.low>.7,'play uses the whole pitch '+JSON.stringify(reach));
// Restarts stand on this pitch's own marks.
for(const size of [5,11])for(const team of ['blue','red'])for(const kind of ['corner','throw','penalty','free-kick','goal-kick','kickoff']){
 start(size);const at={corner:"team==='blue'?FIELD.r:FIELD.l,FIELD.t",throw:'FIELD.cx+90,FIELD.b',penalty:"team==='blue'?FIELD.r-PITCH.spot:FIELD.l+PITCH.spot,FIELD.cy",'free-kick':"team==='blue'?FIELD.r-230:FIELD.l+230,FIELD.cy+60",'goal-kick':"team==='blue'?FIELD.l:FIELD.r,FIELD.cy",kickoff:'FIELD.cx,FIELD.cy'}[kind].replace(/team/g,`'${team}'`);
 run(`setPiece=null;beginSetPiece('${kind}','${team}',${at})`);
 assert(run('players.every(p=>p.x>=FIELD.l&&p.x<=FIELD.r&&p.y>=FIELD.t&&p.y<=FIELD.b)'),`${size} ${team} ${kind}`);
 if(kind==='penalty')assert(run(`players.every(p=>p.role==='gk'||p===setPiece.taker||!inPenaltyArea('${team==='blue'?'red':'blue'}',p.x,p.y))`),'the area is clear for a penalty');
}
// The penalty shoot-out has its own small scene and leaves the pitch alone.
start(11);run('startPenaltyShootout();render()');assert.equal(run('W'),big.W);
// Online: the client takes the server's pitch, also from one that does not send it yet.
start(11);const snap=run('JSON.stringify({...onlineSnapshot(),formations:undefined,lineupIds:undefined})');
assert.equal(JSON.parse(snap).pitch,11);
run(`window.state11=${snap};net.active=true;net.phase='playing';net.side='red';applyOnlineState(state11)`);
assert.equal(run('W'),big.W);assert(run('blue.every((p,i)=>Math.abs(p.x-(W-state11.players[i+11][0]))<.01)'),'the red side sees the mirrored pitch');
run('delete state11.pitch;applyOnlineState(state11)');assert.equal(run('W'),small.W,'an older server still fits');
run('net.active=false;net.pitch=0');start(11);assert.equal(run('W'),big.W);
assert.deepEqual(errors,[]);console.log('pitch size tests passed');
