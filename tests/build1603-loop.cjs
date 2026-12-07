const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 const p=await browser.newPage({serviceWorkers:'block'});
 // Python's basic QA server ignores Range. Model the byte-range transport used by
 // Pages/native asset servers so seeking near the end exercises a real native loop.
 const mp3=fs.readFileSync(process.env.TEST_AUDIO_PATH||'www/assets/audio/The_Iron_Maw.mp3');let rangeRequests=0;
 await p.route('**/assets/audio/The_Iron_Maw.mp3',async route=>{const range=route.request().headers().range;const match=range&&/^bytes=(\d+)-(\d*)$/.exec(range);if(match){rangeRequests++;const start=+match[1],end=match[2]?Math.min(+match[2],mp3.length-1):mp3.length-1;await route.fulfill({status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${mp3.length}`},body:mp3.subarray(start,end+1)});}else await route.fulfill({status:200,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'},body:mp3});});await p.addInitScript(()=>{const native=HTMLMediaElement.prototype.play;window.nativeMusicPlays=[];HTMLMediaElement.prototype.play=function(){nativeMusicPlays.push({src:this.src,time:this.currentTime});return native.call(this)}});
 await p.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');await p.locator('#enterTavern').click();await p.waitForTimeout(2800);await p.evaluate(()=>k4BeginEncounter('vaper'));
 await p.waitForFunction(()=>!pendingMusicRequest&&musicDeck[activeMusicDeck].currentSrc.endsWith('The_Iron_Maw.mp3')&&musicDeck[activeMusicDeck].currentTime>.1&&musicDeck[activeMusicDeck].readyState>=3);
 const before=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,plays:nativeMusicPlays.length,starts:k4Runtime.musicStarts,duration:musicDeck[activeMusicDeck].duration,loop:musicDeck[activeMusicDeck].loop}));assert(before.loop);assert(Math.abs(before.duration-181.76)<.5);
 await p.evaluate(()=>{const a=musicDeck[activeMusicDeck];a.currentTime=a.duration-.6;});await p.waitForFunction(()=>{const a=musicDeck[activeMusicDeck];return !a.seeking&&a.currentTime>a.duration-1;});
 await p.waitForFunction(()=>musicDeck[activeMusicDeck].currentTime<2&&!musicDeck[activeMusicDeck].paused);
 const after=await p.evaluate(()=>({key:currentMusicKey,deck:activeMusicDeck,plays:nativeMusicPlays.length,starts:k4Runtime.musicStarts,playing:musicDeck.filter(d=>!d.paused).length}));for(const key of ['key','deck','plays','starts'])assert.equal(after[key],before[key]);assert.equal(after.playing,1);
 assert(rangeRequests>0);console.log('PASS byte-range HTTP fixture, unmocked MP3 decoding and natural HTML audio loop after seeking near the actual end; no synthetic ended event, extra play(), restart request or overlapping deck');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
