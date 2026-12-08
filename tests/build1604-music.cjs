const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs'),crypto=require('node:crypto'),reference=require('./fixtures/build1603-iron-maw.json');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 const p=await browser.newPage({serviceWorkers:'block'});
 await p.addInitScript(()=>{const playing=new WeakMap(),clock=new WeakMap();window.trackRequests=[];window.rejectIron=false;Object.defineProperty(HTMLMediaElement.prototype,'paused',{get(){return !playing.get(this)}});Object.defineProperty(HTMLMediaElement.prototype,'currentTime',{get(){return clock.get(this)||0},set(n){clock.set(this,n)}});HTMLMediaElement.prototype.play=function(){trackRequests.push({src:this.src,time:this.currentTime,rejected:rejectIron&&this.src.includes('The_Iron_Maw')});if(rejectIron&&this.src.includes('The_Iron_Maw'))return Promise.reject(Error('gesture required'));playing.set(this,true);return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){playing.set(this,false)}});
 await p.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');await p.locator('#enterTavern').click();await p.waitForTimeout(2800);
 const rows=await p.evaluate(async()=>{const result=[];for(const pirate of PIRATES.filter(Boolean)){k4ExitEncounter();await new Promise(r=>setTimeout(r,5));k4BeginEncounter(pirate.id);await new Promise(r=>setTimeout(r,5));result.push({id:pirate.id,src:musicDeck[activeMusicDeck].src,key:currentMusicKey,loop:musicDeck[activeMusicDeck].loop,playing:musicDeck.filter(d=>!d.paused).length});}k4ExitEncounter();return result;});
 assert.deepEqual(rows.filter(r=>r.src.endsWith('The_Iron_Maw.mp3')).map(r=>r.id).sort(),['lucy_fir','vaper']);
 assert.deepEqual(rows.filter(r=>r.key==='lucy_challenge'&&!r.src.endsWith('The_Iron_Maw.mp3')).map(r=>r.id).sort(),['blackball','blockbeard','chapter2_boss']);
 for(const row of rows.filter(r=>r.key==='lucy_challenge')){assert(row.loop);assert.equal(row.playing,1);}
 console.log('PASS complete Story opponent matrix: only Vaper/Lucy select Iron Maw; Blackball/Wiggles/Blockbeard retain the old recording; other opponents unchanged');
 for(const id of ['vaper','lucy_fir']){
  await p.evaluate(id=>{k4ExitEncounter();window.rejectIron=true;k4BeginEncounter(id);},id);await p.waitForFunction(()=>pendingMusicRequest?.src.endsWith('The_Iron_Maw.mp3')&&!k4Runtime.starting);
  const before=await p.evaluate(()=>trackRequests.length);await p.evaluate(()=>{rejectIron=false;audioReady();audioReady();audioReady();});await p.waitForFunction(()=>!pendingMusicRequest&&currentMusicKey==='lucy_challenge');assert.equal(await p.evaluate(()=>trackRequests.length),before+1);
  await p.evaluate(()=>{musicDeck[activeMusicDeck].currentTime=41;musicDeck[activeMusicDeck].pause();reconcileMusicAfterResume();});await p.waitForFunction(()=>!musicDeck[activeMusicDeck].paused);assert.equal(await p.evaluate(()=>musicDeck[activeMusicDeck].currentTime),41);
  await p.evaluate(()=>k4ResetLucyTrack());await p.waitForFunction(()=>!pendingMusicRequest);const replay=await p.evaluate(()=>trackRequests.at(-1));assert(replay.src.endsWith('The_Iron_Maw.mp3'));assert.equal(replay.time,0);
 }
 console.log('PASS both new encounters: rejected start retries the new asset once; paused resume retains time; fresh rematch begins at zero');
 const root=process.env.TEST_ASSET_ROOT||'www';const asset=fs.readFileSync(root+'/'+reference.asset);assert.equal(asset.length,reference.bytes);assert.equal(crypto.createHash('sha256').update(asset).digest('hex'),reference.sha256);const old=fs.readFileSync(root+'/assets/k4/Lucy Fir challenge.mp3');assert.equal(crypto.createHash('sha256').update(old).digest('hex'),reference.previousBossSha256);
 console.log('PASS supplied MP3 byte count/SHA-256 and unchanged previous recording');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
