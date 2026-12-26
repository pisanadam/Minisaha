// Shots have height, a readable power curve and a crossbar; players off the ball do not sprint all match.
const assert=require('node:assert/strict'),{run,sandbox,errors}=require('./game-harness.cjs');
let seed=2027;const random=Object.create(Math);random.random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296};sandbox.Math=random;
function shot(power,{distance=190,offset=0,aim=0,empty=true}={}){return run(`(()=>{
 MINISAHA_ENGINE.boot({blue:'turkiye',red:'brazil',size:11});setPiece=null;goalPause=0;scoringLock=0;
 const p=blue.find(p=>p.position==='ST');for(const q of players)if(q!==p&&(q.role!=='gk'||${empty})){q.x=FIELD.cx-60;q.y=FIELD.t+20;q.vx=q.vy=0;}
 p.x=FIELD.r-${distance};p.y=GOAL.cy+${offset};p.vx=60;p.vy=0;p.faceX=1;p.faceY=0;p.cooldown=0;ball.kicker=null;gainPossession(p);ball.x=p.x+14;ball.y=p.y;
 const fired=shootBall(p,${power},1,${aim},null),speed=Math.hypot(ball.vx,ball.vy);let peak=0,line=null,post=false;
 for(let i=0;i<150&&!score.blue&&!setPiece&&!ball.owner;i++){${empty?'':'updateKeepers(1/60);updatePlayers(1/60);'}const bx=ball.x,vy=ball.vy;updateBallFree(1/60);if(Math.abs(ball.vy-vy)>40)post=true;peak=Math.max(peak,ball.z);if(line===null&&bx<FIELD.r&&ball.x>=FIELD.r)line={y:ball.y,z:ball.z,post};}
 return {fired,speed,peak,line,goal:score.blue,side:line?Math.abs(line.y-GOAL.cy):null};})()`);}
const many=(n,...a)=>Array.from({length:n},()=>shot(...a)),mean=(a,f)=>a.reduce((s,x)=>s+f(x),0)/a.length;
const low=many(20,.3),good=many(20,.78),wild=many(60,1);
assert(low.every(s=>s.fired&&s.peak===0),'a tap stays on the grass');
assert(mean(good,s=>s.peak)>8&&good.every(s=>s.peak<40),'a well struck shot rises but stays under the bar');
assert(mean(good,s=>s.speed)>mean(low,s=>s.speed)*1.2,'more power, more speed');
assert(mean(good,s=>s.goal)>.85,'an empty goal is hit from the edge of the box');
assert(mean(wild,s=>s.goal)<mean(good,s=>s.goal)-.15,'holding to the end is punished');
// With no up/down direction the striker aims for a corner, not at the keeper.
assert(mean(many(30,.7,{empty:false,distance:150}),s=>s.side??30)>18,'default aim picks a corner');
for(const aim of [-1,1]){
 const arrived=many(30,.7,{aim}).filter(s=>s.line&&!s.line.post); // the rest touched the post
 assert(arrived.every(s=>Math.sign(s.line.y-run('FIELD.cy'))===aim),'the stick chooses the corner');
 assert(arrived.length>=17,'most corner shots stay clear of the post: '+arrived.length+'/30');
}
// Crossbar: a ball arriving at its height comes back into play.
run("MINISAHA_ENGINE.boot({blue:'turkiye',red:'brazil',size:11});setPiece=null;goalPause=0;scoringLock=0;for(const q of players){q.x=FIELD.cx;q.y=FIELD.t+20}ball.owner=null;ball.x=FIELD.r-30;ball.y=GOAL.cy;ball.vx=700;ball.vy=0;ball.z=39;ball.vz=0;ball.shotTeam='blue';ball.pickupDelay=0;for(let i=0;i<12;i++)updateBallFree(1/60)");
assert(run('ball.vx<0&&score.blue===0'),'the bar sends the ball back');
// Off the ball: standing, walking and jogging dominate; flat-out running is the exception.
const tempo=run(`(()=>{setPiece=null;el.blueTeamSelect.value='turkiye';el.redTeamSelect.value='brazil';state='ready';fullReset();matchSize=11;startGame();simulationMode='watch';let fast=0,easy=0,n=0;
 for(let i=0;i<60*80&&state==='playing';i++){updateGame(1/60);if(setPiece||goalPause>0||i%6)continue;for(const p of players){if(p.role==='gk'||p===ball.owner)continue;const v=Math.hypot(p.vx,p.vy)/p.speed;n++;if(v>.85)fast++;if(v<.55)easy++;}}
 return {fast:fast/n,easy:easy/n,n};})()`);
assert(tempo.n>5000&&tempo.fast<.25&&tempo.easy>.45,JSON.stringify(tempo));
assert.deepEqual(errors,[]);console.log(`PASS shot height, power curve, corner aim, crossbar and off-ball tempo (flat out ${(tempo.fast*100).toFixed(0)}%, easy ${(tempo.easy*100).toFixed(0)}%)`);
