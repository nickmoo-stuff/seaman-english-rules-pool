const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try {
  const p=await browser.newPage({serviceWorkers:'block'});p.on('dialog',d=>d.accept());
  await p.addInitScript(()=>{const nativePlay=HTMLMediaElement.prototype.play;window.nativePlayCalls=[];HTMLMediaElement.prototype.play=function(){nativePlayCalls.push(this);return nativePlay.call(this);};});
  await p.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');
  await p.locator('#enterTavern').click();await p.waitForTimeout(2800);
  await p.locator('#titleLocalMultiplayer').click();await p.locator('#compKnockout').click();
  await p.locator('#compRegistration button').click();await p.locator('#compLock').click();
  await p.waitForFunction(()=>currentMusicKey.startsWith('match')&&!pendingMusicRequest&&!musicDeck[activeMusicDeck].paused&&musicDeck[activeMusicDeck].currentTime>.3);
  const before=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,time:musicDeck[activeMusicDeck].currentTime,calls:nativePlayCalls.filter(d=>musicDeck.includes(d)).length}));
  let last=before.time;
  async function continuous(){const now=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,time:musicDeck[activeMusicDeck].currentTime,calls:nativePlayCalls.filter(d=>musicDeck.includes(d)).length,active:musicDeck.filter(d=>!d.paused).length}));assert.equal(now.key,before.key);assert.equal(now.deck,before.deck);assert.equal(now.calls,before.calls);assert.equal(now.active,1);assert(now.time>=last-.02,JSON.stringify({last,now}));last=now.time;}
  await p.locator('#compNext').click();await continuous();await p.locator('#compFlip').click();await continuous();
  await p.locator('#compPlay').click();await continuous();await p.keyboard.type('tttttt');await p.locator('#compContinue').waitFor();await continuous();
  await p.locator('#compContinue').click();await continuous();await p.locator('#compRetire').click();await continuous();
  assert(last>before.time);
  await p.locator('#compTitle').click();await p.waitForFunction(()=>currentMusicKey==='menu'&&!pendingMusicRequest);
  assert.equal(await p.evaluate(()=>musicDeck.filter(d=>!d.paused).length),1);
  console.log('PASS unmocked Chromium media playback: clock advances monotonically on the same track/deck with no extra play() through coin/frame/result/overview/retirement; exit restores one menu deck');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
