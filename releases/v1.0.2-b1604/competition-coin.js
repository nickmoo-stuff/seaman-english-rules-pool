/* Coin presentation only: the competition model owns/persists the fair outcome. */
(function(){
 'use strict';
 let active=null,effectFrame=0;const effects=new Set();
 const marks={
  skull:'<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M12 45 52 53M12 53 52 45"/></g><path fill="currentColor" d="M32 10c-11 0-18 7-18 17 0 7 4 12 10 15v8h16v-8c6-3 10-8 10-15 0-10-7-17-18-17Z"/><g fill="#80500b"><circle cx="25" cy="28" r="4"/><circle cx="39" cy="28" r="4"/><path d="m32 33-4 6h8Z"/></g><path stroke="#80500b" stroke-width="2" d="M28 43v7m8-7v7"/>',
  anchor:'<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="16" r="6"/><path d="M32 22v31M21 28h22M12 36c0 13 9 18 20 18s20-5 20-18M12 36l-4 8m4-8 8 3m32-3 4 8m-4-8-8 3"/></g>'
 };
 function render(face='skull'){
  return '<div class="competition-coin-stage"><div class="competition-coin-shadow" aria-hidden="true"></div><div class="competition-coin-flight"><div id="compCoin" class="competition-coin" data-face="'+face+'" role="img" aria-label="'+(face==='anchor'?'Anchor':'Skull')+' face" style="transform:rotateY('+(face==='anchor'?180:0)+'deg)">'+['skull','anchor'].map(name=>'<div class="competition-coin-face coin-'+name+'" data-face="'+name+'"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">'+(name==='skull'?'<g transform="translate(32 32) scale(1.12) translate(-32 -32)">'+marks[name]+'</g>':marks[name])+'</svg></div>').join('')+'</div></div></div>';
 }
 function stopSounds(){
  cancelAnimationFrame(effectFrame);effectFrame=0;
  for(const effect of effects){for(const node of effect.nodes){try{node.stop();}catch(_){}node.disconnect();}effect.bus.disconnect();}effects.clear();
 }
 function mixEffects(){
  effectFrame=0;
  for(const effect of effects){
   if(effect.ac.currentTime>=effect.end){effect.bus.disconnect();effects.delete(effect);continue;}
   effect.bus.gain.setValueAtTime(masterMuted?0:masterLevel,effect.ac.currentTime);
  }
  if(effects.size)effectFrame=requestAnimationFrame(mixEffects);
 }
 function sound(kind){
  // Same AudioContext, SFX lift and master state as gameplay; no extra preference.
  // A live component bus also honours mute/volume changes during the metallic tail.
  try{
   const ac=audioReady();if(!ac||masterMuted||masterLevel<=0)return;
   const voices=kind==='launch'?[[1850,.075,.045],[3150,.10,.026],[5170,.05,.014]]:[[1570,.34,.070],[2715,.27,.043],[4310,.17,.025],[6170,.10,.013]];
   const bus=ac.createGain(),at=ac.currentTime;bus.gain.value=masterLevel;bus.connect(ac.destination);const nodes=[];
   for(const [hz,duration,gain]of voices){
    const oscillator=ac.createOscillator(),envelope=ac.createGain();oscillator.type='sine';oscillator.frequency.setValueAtTime(hz,at);oscillator.frequency.exponentialRampToValueAtTime(hz*.985,at+duration);
    envelope.gain.setValueAtTime(.00001,at);envelope.gain.exponentialRampToValueAtTime(Math.min(.22,gain*SFX_GAIN),at+.002);envelope.gain.exponentialRampToValueAtTime(.00001,at+duration);
    oscillator.connect(envelope);envelope.connect(bus);oscillator.start(at);oscillator.stop(at+duration+.01);nodes.push(oscillator);
   }
   effects.add({ac,bus,nodes,end:at+Math.max(...voices.map(v=>v[1]))+.02});if(!effectFrame)effectFrame=requestAnimationFrame(mixEffects);
  }catch(_){/* An unavailable audio device must never block a saved toss. */}
 }
 function clearVisual(run){run.stopped=true;cancelAnimationFrame(run.raf);for(const animation of run.animations)animation.cancel();}
 function cancel(){const run=active;if(!run)return;active=null;clearVisual(run);stopSounds();}
 function toss(coin,face,onSettle){
  cancel();
  const flight=coin.parentElement,shadow=flight.parentElement.querySelector('.competition-coin-shadow');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reduced-character-portrait-motion')||typeof flight.animate!=='function';
  const duration=reduce?240:2000,landing=reduce?180:1600,rotation=face==='anchor'?1980:1800;
  const run={stopped:false,landed:false,animations:[],raf:0,finish:null};active=run;
  coin.setAttribute('aria-label','Coin toss in progress');coin.setAttribute('aria-busy','true');
  if(reduce)coin.style.transform='rotateY('+(face==='anchor'?180:0)+'deg)';
  else{
   const lift=matchMedia('(max-height: 500px) and (orientation: landscape)').matches?54:72;
   run.animations.push(flight.animate([{transform:'translateY(0)',offset:0},{transform:`translateY(${-lift*.65}px)`,offset:.16},{transform:`translateY(${-lift}px)`,offset:.43},{transform:`translateY(${-lift*.9}px)`,offset:.55},{transform:'translateY(0)',offset:.8},{transform:'translateY(-10px)',offset:.87},{transform:'translateY(0)',offset:.93},{transform:'translateY(-3px)',offset:.97},{transform:'translateY(0)',offset:1}],{duration,fill:'both',easing:'linear'}));
   run.animations.push(coin.animate([{transform:'rotateY(0deg)',offset:0},{transform:'rotateY(540deg)',offset:.2},{transform:'rotateY(1260deg)',offset:.46},{transform:`rotateY(${rotation}deg)`,offset:.78},{transform:`rotateY(${rotation}deg)`,offset:1}],{duration,fill:'both',easing:'linear'}));
   run.animations.push(shadow.animate([{transform:'scale(1)',opacity:.5,offset:0},{transform:'scale(.45)',opacity:.15,offset:.43},{transform:'scale(1)',opacity:.5,offset:.8},{transform:'scale(.8)',opacity:.3,offset:.87},{transform:'scale(1)',opacity:.5,offset:1}],{duration,fill:'both'}));
  }
  if(reduce&&typeof flight.animate==='function')run.animations.push(flight.animate([{opacity:.65},{opacity:1}],{duration,fill:'both'}));
  for(const animation of run.animations)animation.finished.catch(()=>{});
  const started=performance.now();
  function finish(quiet=false){
   if(active!==run||run.stopped)return;
   if(!quiet&&!run.landed){run.landed=true;sound('land');}
   active=null;clearVisual(run);coin.style.transform='rotateY('+(face==='anchor'?180:0)+'deg)';coin.dataset.face=face;coin.removeAttribute('aria-busy');coin.setAttribute('aria-label',(face==='anchor'?'Anchor':'Skull')+' face');onSettle();
  }
  run.finish=finish;
  function tick(){
   if(active!==run||run.stopped)return;
   if(!coin.isConnected){cancel();return;}
   const elapsed=run.animations.length?(run.animations[0].currentTime||0):performance.now()-started;
   if(elapsed>=landing&&!run.landed){run.landed=true;sound('land');}
   if(elapsed>=duration){finish();return;}
   run.raf=requestAnimationFrame(tick);
  }
  sound('launch');run.raf=requestAnimationFrame(tick);
  const bounds=flight.parentElement.getBoundingClientRect();if(bounds.top<0||bounds.bottom>innerHeight)flight.parentElement.scrollIntoView({block:'center',behavior:'instant'});
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSounds();if(active)active.finish(true);}});
 window.addEventListener('pagehide',()=>{stopSounds();if(active)active.finish(true);});
 window.SeamenCompetitionCoin=Object.freeze({render,toss,cancel,running:()=>!!active});
})();
