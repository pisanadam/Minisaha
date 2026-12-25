// Controller: Xbox/PlayStation detection, raw button order, dead zone, match
// buttons, pause, penalties, keeper target, rebinding, vibration, unplugging.
const assert=require('node:assert/strict'),{run,ids,sandbox}=require('./game-harness.cjs');
const XBOX='Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 0b13)',SONY='DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)';
const make=(id,extra={})=>({index:0,connected:true,mapping:'standard',id,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),...extra});
let device=null;sandbox.navigator.getGamepads=()=>[null,device];
let now=0;const poll=()=>run(`pad.poll(${now+=16})`),set=(i,on)=>{device.buttons[i]={pressed:on,value:on?1:0};};
const press=i=>{set(i,true);poll();set(i,false);poll();},stick=(axis,x,y)=>{device.axes[axis]=x;device.axes[axis+1]=y;};
const playing=()=>run("fullReset();startGame();view3d.holding=false;setPiece=null;goalPause=0;1");

// No pad: nothing happens and the input is neutral.
playing();poll();assert.equal(run('JSON.stringify([getGamepadInput().x,getGamepadInput().pass])'),'[0,false]');

// Names follow the make; the dead zone is round and the rim gives full travel.
device=make(XBOX);poll();assert.equal(run('pad.kind'),'xbox');assert.match(run('pad.glyph(0)'),/>A</);assert.equal(run('pad.using'),false,'a pad lying on the desk stays quiet');
stick(0,.12,.12);assert.equal(run('getGamepadInput().x'),0);stick(0,1,0);assert.equal(run('getGamepadInput().x'),1);stick(0,.5,0);assert(run('getGamepadInput().x')>.3&&run('getGamepadInput().x')<.5);stick(0,0,0);
device=null;poll();run("if(state==='paused')togglePause()");
device=make(SONY);poll();assert.equal(run('pad.kind'),'ps');assert.match(run('pad.glyph(0)'),/Çarpı/);assert.match(run('pad.glyph(9)'),/Options/);assert.match(run('pad.glyph(-1)'),/Sağ analog/);

// Raw PlayStation order (Square first, D-pad on an axis) is put right.
device=make('054c-0ce6-Wireless Controller',{mapping:'',axes:[0,0,0,-1,-1,0,0,0,0,1.28]});set(1,true);assert.equal(run('getGamepadInput().pass'),true);set(1,false);set(0,true);assert.equal(run('getGamepadInput().cross'),true);assert.equal(run('getGamepadInput().pass'),false);
set(0,false);device.axes[9]=-1;assert.equal(run('pad.read().down[12]'),true);device.axes[9]=1/7;assert.equal(run('pad.read().down[13]'),true);device.axes[9]=1.28;assert.equal(run('[12,13,14,15].some(i=>pad.read().down[i])'),false);

// Menu button pauses once per press and resumes; it reaches the match as no kick.
device=make(XBOX);poll();press(9);assert.equal(run('state'),'paused');set(9,true);poll();poll();poll();assert.equal(run('state'),'playing');set(9,false);poll();

// Attack: hold and release shoots. Vibration goes to the pad.
let rumbles=0;device.vibrationActuator={playEffect:async()=>{rumbles++;}};
run("ball.owner=null;ball.pickupDelay=0;selected=blue.find(p=>p.role==='st')||blue.at(-1);selected.x=FIELD.r-190;selected.y=FIELD.cy;ball.x=selected.x;ball.y=selected.y;gainPossession(selected);selected.cooldown=0;red.forEach(p=>{if(p.role!=='gk')p.x=FIELD.l+60;});1");
const shots=run('stats.blue.shots');set(1,true);for(let i=0;i<14;i++){poll();run('updateGame(1/60)');}set(1,false);for(let i=0;i<70;i++){poll();run('updateGame(1/60)');}
assert.equal(run('stats.blue.shots'),shots+1);assert(rumbles>0);

// Defence: a flick of the right stick changes the man exactly once.
playing();run("ball.owner=null;ball.pickupDelay=0;gainPossession(red.find(p=>p.role!=='gk'));1");
run("window.cycles=0;window.originalCycle=cycleSelected;cycleSelected=s=>{cycles++;originalCycle(s);}");stick(2,-1,0);poll();poll();poll();stick(2,0,0);poll();assert.equal(run('cycles'),1);run('cycleSelected=originalCycle');
const tactic=run('tactic');press(15);assert.notEqual(run('tactic'),tactic);press(14);assert.equal(run('tactic'),tactic);

// Keeper: somebody is always selected, the right stick changes him, pass throws.
playing();run("ball.owner=null;ball.pickupDelay=0;window.gk=blue.find(p=>p.role==='gk');ball.x=gk.x;ball.y=gk.y;gainPossession(gk);1");poll();assert.equal(run('ball.held'),true);assert(run('!!keeperPassTarget'));
stick(2,.3,-1);poll();const up=run('keeperPassTarget.y');stick(2,.3,1);poll();assert(run('keeperPassTarget.y')>up);stick(2,0,0);poll();
set(0,true);for(let i=0;i<8;i++){poll();run('updateGame(1/60)');}set(0,false);for(let i=0;i<4;i++){poll();run('updateGame(1/60)');}assert.equal(run('ball.held'),false);

// Ceremony or replay: a face button skips it and does not kick afterwards.
playing();run("window.skipped=0;view3d.holding=true;window.realApi=view3d.api;view3d.api=()=>({skip(){skipped++;view3d.holding=false;}});1");set(0,true);poll();assert.equal(run('skipped'),1);assert.equal(run('getGamepadInput().pass'),false);set(0,false);poll();set(0,true);assert.equal(run('getGamepadInput().pass'),true);set(0,false);poll();run('view3d.api=realApi');

// Shootout: A or the shoot button stops the bar, once.
run("startPenaltyShootout();1");assert.equal(run('state'),'penalties');press(1);assert.equal(run('penalty.locked'),true);
press(9);assert.equal(run('state'),'paused');run('togglePause()');assert.equal(run('state'),'penalties');

// Rebinding swaps with the button's old action; broken saved layouts are ignored.
playing();run("pad.capture='shoot'");press(0);assert.deepEqual(JSON.parse(run('JSON.stringify(pad.bindings)')),{pass:1,shoot:0,cross:2,through:3,switch:4,sprint:7});
set(0,true);assert.equal(run('getGamepadInput().shoot'),true);set(0,false);
run("pad.capture='pass'");press(9);assert.equal(run('pad.bindings.pass'),1,'Menu always stays pause');
run("pad.restore({pass:0,shoot:0,cross:2,through:3,switch:4,sprint:7})");assert.equal(run('pad.bindings.pass'),1);run('pad.restore(DEFAULT_PAD_BINDINGS)');assert.equal(run('pad.bindings.pass'),0);

// Pulling the pad out pauses the match.
playing();poll();device=null;poll();assert.equal(run('state'),'paused');assert.equal(run('pad.using'),false);
console.log('PASS controller: types, raw order, dead zone, pause, shot, rumble, switching, tactic, keeper, skip, shootout, rebinding, unplugging');
