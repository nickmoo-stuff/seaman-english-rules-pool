const assert=require('node:assert/strict'),{PNG}=require('pngjs');
const url=process.env.TEST_URL||'http://127.0.0.1:8067/';
async function setup(browser,{width=390,height=844,motion='no-preference',type='knockout',ai=false,roll=.1}={}){
 const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000,reducedMotion:motion,serviceWorkers:'block'});p.on('dialog',d=>d.accept());await p.goto(url);await p.locator('#enterTavern').click();await p.waitForTimeout(2800);await p.locator('#titleLocalMultiplayer').click();await p.locator(type==='league'?'#compLeague':'#compKnockout').click();if(ai)for(let i=2;i<4;i++)await p.locator('#compAI'+i).selectOption(String(i-1));await p.locator('#compRegistration button').click();if(ai)for(const id of ['p0','p1']){await p.locator('#compRetireSelect').selectOption(id);await p.locator('#compRetire').click();}await p.locator('#compLock').click();await p.locator('#compNext').click();await force(p,roll);return p;
}
async function force(p,roll){await p.evaluate(roll=>{window.coinRandomCalls=0;Math.random=()=>{coinRandomCalls++;return roll};},roll);}
async function saved(p){return p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('seamenCompetitions')).active,f=SeamenCompetitions.current(c);return {raw:localStorage.getItem('seamenCompetitions'),fixture:f,face:f.breaker===f.b?'anchor':'skull'};});}
function mark(buffer){const p=PNG.sync.read(buffer);let minX=p.width,minY=p.height,maxX=-1,maxY=-1,count=0;for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){const i=(y*p.width+x)*4;if(p.data[i]>244&&p.data[i+1]>224&&p.data[i+2]>140&&p.data[i+3]>200){count++;minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}}assert(count>150,'Actual glyph pixels must be painted');return {cx:(minX+maxX)/2,cy:(minY+maxY)/2,width:maxX-minX+1,height:maxY-minY+1,canvasWidth:p.width,canvasHeight:p.height,count};}
async function painted(p,expected){
 const coin=p.locator('#compCoin');await coin.scrollIntoViewIfNeeded();const geometry=await coin.evaluate(el=>{const r=el.getBoundingClientRect(),hits=document.elementsFromPoint(r.x+r.width/2,r.y+r.height/2);return {label:el.getAttribute('aria-label'),face:el.dataset.face,hits:[...new Set(hits.map(n=>n.closest('.competition-coin-face')?.dataset.face).filter(Boolean))]};});assert.deepEqual(geometry.hits,[expected]);assert.equal(geometry.face,expected);
 const original=await coin.screenshot();const stats=mark(original);assert(Math.abs(stats.cx-stats.canvasWidth/2)<3,'Painted symbol horizontally centred');assert(Math.abs(stats.cy-stats.canvasHeight/2)<3,'Painted symbol vertically centred');assert(stats.width<stats.canvasWidth*.8&&stats.height<stats.canvasHeight*.8,'Glyph contained inside golden rim');
 const other=expected==='skull'?'anchor':'skull';await p.locator('.coin-'+other).evaluate(el=>el.style.visibility='hidden');const isolated=await coin.screenshot();await p.locator('.coin-'+other).evaluate(el=>el.style.visibility='');const a=PNG.sync.read(original),b=PNG.sync.read(isolated);assert.equal(a.width,b.width);assert.equal(a.height,b.height);let changed=0;for(let i=0;i<a.data.length;i+=4)if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>15)changed++;assert(changed<a.width*a.height*.01,'Opposite face must contribute no painted pixels');return stats;
}
async function tapAudio(p){await p.evaluate(async()=>{
 // Capture real PCM on the audio rendering thread. A main-thread analyser poll
 // can miss a 75ms flick entirely when other regression browsers are busy.
 const ac=audioReady();await ac.resume();
 const processor=`class CoinMeter extends AudioWorkletProcessor {
  constructor(){super();this.samples=new Float64Array(512);this.used=0;}
  process(inputs){const input=inputs[0]?.[0];for(let n=0;n<128;n++){
   this.samples[this.used++]=input?.[n]||0;
   if(this.used===512){let energy=0;for(const x of this.samples)energy+=x*x;const rms=Math.sqrt(energy/512);let centroid=0;
    if(rms>.000001){const real=new Float64Array(512),imag=new Float64Array(512);for(let i=0;i<512;i++)real[i]=this.samples[i]*(.5-.5*Math.cos(2*Math.PI*i/511));
     for(let i=1,j=0;i<512;i++){let bit=256;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j)[real[i],real[j]]=[real[j],real[i]];}
     for(let len=2;len<=512;len*=2)for(let start=0;start<512;start+=len)for(let k=0;k<len/2;k++){const angle=-2*Math.PI*k/len,c=Math.cos(angle),s=Math.sin(angle),i=start+k,j=i+len/2,tr=real[j]*c-imag[j]*s,ti=real[j]*s+imag[j]*c;real[j]=real[i]-tr;imag[j]=imag[i]-ti;real[i]+=tr;imag[i]+=ti;}
     let power=0,weighted=0;for(let k=0;k<256;k++){const e=real[k]*real[k]+imag[k]*imag[k];power+=e;weighted+=e*k*sampleRate/512;}centroid=power?weighted/power:0;
    }
    this.port.postMessage({time:currentTime+(n+1)/sampleRate,rms,centroid});this.used=0;
   }
  }return true;}
 }registerProcessor('coin-meter',CoinMeter);`;
 const url=URL.createObjectURL(new Blob([processor],{type:'text/javascript'}));await ac.audioWorklet.addModule(url);URL.revokeObjectURL(url);
 const meter=new AudioWorkletNode(ac,'coin-meter'),silent=ac.createGain(),connect=AudioNode.prototype.connect;silent.gain.value=0;meter.connect(silent);silent.connect(ac.destination);
 AudioNode.prototype.connect=function(destination,...args){const result=connect.call(this,destination,...args);if(destination===ac.destination&&this!==silent)connect.call(this,meter);return result;};
 const offset=performance.now()-ac.currentTime*1000;window.coinAudioContext=ac;window.coinAudioSamples=[];window.coinAudioTimer=0;await new Promise(resolve=>{meter.port.onmessage=({data})=>{coinAudioSamples.push({...data,contextTime:data.time,time:offset+data.time*1000});resolve();};});
 });}

module.exports={setup,saved,force,painted,tapAudio};
