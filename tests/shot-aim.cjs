// The player's choice decides a shot, not a dice roll: corner and timing beat
// the keeper, a shot at him, a tap from distance or an overhit one does not.
const assert=require('node:assert/strict'),{run,sandbox,errors}=require('./game-harness.cjs');
let seed=90210;const random=Object.create(Math);random.random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296};sandbox.Math=random;
const shots=(distance,offset,power,aim,n=40)=>JSON.parse(run(`(()=>{let goals=0,saves=0;const at=[];for(let i=0;i<${n};i++){
 MINISAHA_ENGINE.boot({blue:'superlig_galatasaray',red:'superlig_fenerbahce',size:11});setPiece=null;goalPause=0;const p=blue.find(p=>p.position==='ST');
 for(const q of players)if(q.role!=='gk'&&q!==p){q.x=FIELD.cx-100;q.y=FIELD.t+20;}
 const hold=()=>{p.x=FIELD.r-${distance};p.y=GOAL.cy+${offset};ball.x=p.x+14;ball.y=p.y;ball.owner=p;};
 p.faceX=1;p.faceY=0;ball.kicker=null;p.cooldown=0;gainPossession(p);hold();for(let k=0;k<40;k++){red[0].x=FIELD.r-29;updateKeepers(1/60);updatePlayers(1/60);hold();}
 p.vx=110;p.vy=0;shootBall(p,${power},1,${aim==='middle'?0:aim},null);
 if(${aim==='middle'}){const n=norm(FIELD.r-ball.x,GOAL.cy-ball.y),v=Math.hypot(ball.vx,ball.vy);ball.vx=n.x*v;ball.vy=n.y*v;ball.curl=0;}
 const toLine=(FIELD.r-ball.x)/ball.vx;at.push(ball.y+ball.vy*toLine-GOAL.cy);
 for(let k=0;k<150&&!setPiece&&!score.blue&&!stats.red.saves&&!ball.owner;k++){updateKeepers(1/60);updatePlayers(1/60);updateBallFree(1/60);}
 if(score.blue)goals++;else if(stats.red.saves||ball.owner)saves++;}return JSON.stringify({goals:goals/${n},saves:saves/${n},at});})()`));
const show=[];
for(const aim of [-1,0,1]){
 const s=shots(190,0,.76,aim);show.push(s.goals);
 assert(s.goals>.6,'edge of the box, right power, corner: '+aim+' '+s.goals);
 assert(s.at.filter(y=>Math.abs(y)>30).length>=38,'the ball really goes to the corner, not to the keeper');
 if(aim)assert(s.at.filter(y=>Math.sign(y)===aim).length>=39,'the stick chooses the side');
}
assert(shots(190,0,.76,'middle').saves>.95,'straight at the keeper is saved');
assert(shots(190,0,.32,1).goals<.35,'a tap from there is too slow');
assert(shots(190,0,1,1).goals<.5,'holding to the end spoils it');
assert(shots(300,0,.76,1).goals<.3,'long range stays hard');
// Cutting in from either wing, the far corner is a real chance.
for(const side of [-1,1])assert(shots(110,side*90,.7,-side).goals>.55,'far corner from the wing '+side);
assert.deepEqual(errors,[]);console.log('PASS aimed shots: corners from the box edge '+show.map(g=>Math.round(g*100)+'%').join('/')+', shots at the keeper saved, taps, overhit and long range stay hard, far corner from both wings');
