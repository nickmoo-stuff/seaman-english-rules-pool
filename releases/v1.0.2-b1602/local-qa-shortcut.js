/* Intentional local-only QA sequence, retained in release builds at the owner's request. */
(function(){
 'use strict';
 const sequence='tttttt';let position=0,last=0;
 const reset=()=>{position=0;last=0;};
 function eligible(){return !!state&&!state.frameOver&&!gameApp.hidden&&!gamePaused&&!schoolSession&&!currentScenario&&
  (gameMode==='local'||(gameMode==='competition'&&window.competitionFrameActive?.()))&&
  settingsModal.hidden&&playersModal.hidden&&!theatreInputBlocked()&&![...document.querySelectorAll('[role=dialog]')].some(x=>x.getClientRects().length>0&&getComputedStyle(x).visibility!=='hidden');}
 document.addEventListener('keydown',e=>{
  if(e.repeat||e.key==='Shift')return;
  if(e.ctrlKey||e.altKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable=false]),[role=textbox]')||!eligible()){reset();return;}
  const now=performance.now(),key=e.key.toLowerCase();if(now-last>1000)reset();
  if(key!==sequence[position]){reset();if(key!=='t')return;}
  position++;last=now;e.preventDefault();e.stopImmediatePropagation();
  if(position!==sequence.length)return;
  reset();const winner=state.player,previousEligible=frameStatsEligible,previousForced=devForcedWin;
  clearTimeout(aiTimer);clearTimeout(aiWatchdogTimer);aiThinking=false;moving=false;shot=null;pendingAIPlan=null;
  frameStatsEligible=false;devForcedWin=true;
  try{finishFrame(winner,`${pname(winner)} wins the frame.`,'QA local frame win');}
  finally{frameStatsEligible=previousEligible;devForcedWin=previousForced;}
 },true);
 gameApp.addEventListener('gameplay-suspend',reset);
 new MutationObserver(reset).observe(gameApp,{attributes:true,attributeFilter:['hidden']});
 document.addEventListener('visibilitychange',reset);window.addEventListener('blur',reset);
 window.resetLocalQaSequence=reset;
})();
