const assert=require('node:assert/strict'),{chromium}=require('playwright'),crypto=require('node:crypto'),reference=require('./fixtures/build1601-lucy-story-audio.json');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 for(const type of ['knockout','league']){
  const p=await browser.newPage({serviceWorkers:'block'});p.on('dialog',d=>d.accept());
  await p.addInitScript(()=>{const native=HTMLMediaElement.prototype.play;window.musicPlayCalls=[];HTMLMediaElement.prototype.play=function(){musicPlayCalls.push(this);return native.call(this);};});
  await p.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');await p.locator('#enterTavern').click();await p.waitForTimeout(2800);await p.locator('#titleLocalMultiplayer').click();await p.locator(type==='league'?'#compLeague':'#compKnockout').click();await p.locator('#compRegistration button').click();await p.locator('#compLock').click();
  await p.waitForFunction(()=>currentMusicKey.startsWith('match')&&!pendingMusicRequest);
  let frames=0,sawFinal=false,normalKey=await p.evaluate(()=>currentMusicKey);
  while(await p.locator('#compNext').count()){
   await p.locator('#compNext').click();const stage=await p.evaluate(()=>SeamenCompetitions.current(JSON.parse(localStorage.getItem('seamenCompetitions')).active).stage);
   let finalState;
   if(stage==='Final'){
    sawFinal=true;await p.waitForFunction(()=>k4Runtime.bossId==='lucy_fir'&&!pendingMusicRequest&&!musicDeck[activeMusicDeck].paused&&musicDeck[activeMusicDeck].currentTime>.1);
    finalState=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,time:musicDeck[activeMusicDeck].currentTime,src:musicDeck[activeMusicDeck].currentSrc,calls:musicPlayCalls.filter(d=>musicDeck.includes(d)).length,loop:musicDeck[activeMusicDeck].loop}));assert(finalState.loop);
    const response=await p.request.get(finalState.src);assert.equal(response.status(),200);const hash=crypto.createHash('sha256').update(await response.body()).digest('hex');assert.equal(hash,reference.trace.sha256,'Compare actual stream bytes with runtime-traced Lucy, not an asset name');
    for(let i=0;i<2;i++){await p.locator('#titleSoundToggle').click();const now=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,time:musicDeck[activeMusicDeck].currentTime,calls:musicPlayCalls.filter(d=>musicDeck.includes(d)).length,volume:musicDeck[activeMusicDeck].volume,target:musicTargetVolume()}));assert.equal(now.key,finalState.key);assert.equal(now.deck,finalState.deck);assert.equal(now.calls,finalState.calls);assert(now.time>=finalState.time);assert.equal(now.volume,now.target);}
    console.log('TRACE '+type+' final actual source '+finalState.src+' SHA-256 '+hash);
   }else assert.equal(await p.evaluate(()=>currentMusicKey),normalKey);
   await p.locator('#compFlip').click();await p.locator('#compPlay').click();await p.evaluate(()=>{clearTimeout(aiTimer);clearTimeout(aiWatchdogTimer);const f=SeamenCompetitions.current(JSON.parse(localStorage.getItem('seamenCompetitions')).active);state.player=+f.a.slice(1)<+f.b.slice(1)?1:2;});await p.keyboard.type('tttttt');await p.locator('#compContinue').waitFor();
   if(finalState){assert.equal(await p.evaluate(()=>k4Runtime.bossId),'lucy_fir');assert.equal(await p.evaluate(()=>musicPlayCalls.filter(d=>musicDeck.includes(d)).length),finalState.calls);assert(await p.evaluate(t=>musicDeck[activeMusicDeck].currentTime>=t,finalState.time));}
   await p.locator('#compContinue').click();await p.waitForFunction(()=>currentMusicKey.startsWith('match')&&!pendingMusicRequest);if(stage!=='Final')assert.equal(await p.evaluate(()=>currentMusicKey),normalKey);normalKey=await p.evaluate(()=>currentMusicKey);assert.equal(await p.evaluate(()=>musicDeck.filter(d=>!d.paused).length),1);frames++;assert(frames<40);
  }
  assert(sawFinal);assert.equal(frames,type==='knockout'?3:9);await p.locator('#compTitle').click();await p.waitForFunction(()=>currentMusicKey==='menu'&&!pendingMusicRequest);
  console.log('PASS '+type+' native playback: final invokes Lucy and matches actual Story recording by SHA-256; mute/coin/frame/result do not restart it; shuffled music before/after and clean exit retained');await p.close();
 }
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
