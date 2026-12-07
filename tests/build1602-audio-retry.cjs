const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
 const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try {
  const page = await browser.newPage({serviceWorkers:'block'});
  await page.addInitScript(() => {
   const playing = new WeakMap(),clock = new WeakMap();
   Object.defineProperty(HTMLMediaElement.prototype,'currentTime',{get(){return clock.get(this)||0;},set(t){clock.set(this,t);}});
   window.audioProbe = {rejectNext:false,deferNext:false,calls:0,maxActive:0,pending:[]};
   Object.defineProperty(HTMLMediaElement.prototype,'paused',{get(){return !playing.get(this);}});
   HTMLMediaElement.prototype.pause=function(){playing.set(this,false);};
   HTMLMediaElement.prototype.play=function(){
    const q=audioProbe;q.calls++;
    if(q.rejectNext){q.rejectNext=false;return Promise.reject(Error('Autoplay blocked'));}
    playing.set(this,true);
    if(window.competitionMusicSession?.())q.maxActive=Math.max(q.maxActive,musicDeck.filter(d=>!d.paused).length);
    if(q.deferNext){q.deferNext=false;return new Promise((resolve,reject)=>q.pending.push({resolve,reject}));}
    return Promise.resolve();
   };
  });
  await page.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');
  await page.locator('#enterTavern').click();await page.waitForTimeout(2800);
  await page.locator('#titleLocalMultiplayer').click();await page.locator('#compKnockout').click();
  await page.locator('#compRegistration button').click();
  await page.evaluate(()=>{audioProbe.rejectNext=true;});
  await page.locator('#compLock').click();
  await page.waitForFunction(()=>pendingMusicRequest?.key.startsWith('match')&&!pendingMusicRequest.inFlight);
  await page.evaluate(()=>{audioProbe.deferNext=true;reconcileMusicAfterResume();});
  const calls=await page.evaluate(()=>audioProbe.calls);
  await page.evaluate(()=>{reconcileMusicAfterResume();competitionResumeMusic();});
  assert.equal(await page.evaluate(()=>audioProbe.calls),calls,'in-flight retry is deduplicated');
  await page.evaluate(()=>audioProbe.pending.shift().resolve());
  await page.waitForFunction(()=>currentMusicKey.startsWith('match')&&!pendingMusicRequest);
  assert.equal(await page.evaluate(()=>audioProbe.maxActive),1,'no simultaneous decks even during play()');
  console.log('PASS blocked competition start retries on resume, deduplicates in-flight playback and uses one active deck');
  const before=await page.evaluate(()=>{musicDeck[activeMusicDeck].currentTime=17;musicDeck[activeMusicDeck].pause();audioProbe.rejectNext=true;return currentMusicKey;});
  await page.evaluate(()=>reconcileMusicAfterResume());
  await page.waitForFunction(()=>pendingMusicRequest?.resume&&!pendingMusicRequest.inFlight);
  await page.locator('#compNext').click();
  await page.locator('#compBoard').click();
  await page.waitForFunction(()=>!pendingMusicRequest);
  assert.equal(await page.evaluate(()=>currentMusicKey),before);
  assert.equal(await page.evaluate(()=>musicDeck[activeMusicDeck].currentTime),17);
  const volume=await page.evaluate(()=>{const old=musicMuted;musicMuted=true;updateMusicVolume();const muted=musicDeck[activeMusicDeck].volume;musicMuted=old;updateMusicVolume();return {muted,volume:musicDeck[activeMusicDeck].volume,target:musicTargetVolume()};});
  assert.equal(volume.muted,0);assert.equal(volume.volume,volume.target);
  console.log('PASS paused/background track survives a rejected resume without rewinding, including gesture retry; mute/volume retained');
  await page.evaluate(()=>{window.oldEnded=musicDeck[activeMusicDeck].onended;audioProbe.deferNext=true;oldEnded();oldEnded();});
  assert.equal(await page.evaluate(()=>audioProbe.pending.length),1);
  await page.locator('#compTitle').click();
  await page.waitForFunction(()=>currentMusicKey==='menu'&&!pendingMusicRequest);
  await page.evaluate(()=>{audioProbe.pending.shift().reject(Error('Late cancelled request'));oldEnded();});
  await page.waitForTimeout(30);
  assert.equal(await page.evaluate(()=>currentMusicKey),'menu');
  assert.equal(await page.evaluate(()=>pendingMusicRequest),null);
  assert.equal(await page.evaluate(()=>musicDeck.filter(d=>!d.paused).length),1);
  assert.equal(await page.evaluate(()=>competitionMusicSession()),false);
  console.log('PASS duplicate ended events, stale ended callbacks and late rejected requests cannot revive an exited session');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
