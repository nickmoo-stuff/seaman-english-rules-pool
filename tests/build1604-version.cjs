const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});try{
 for(const build of [1604,1605]){
  const p=await b.newPage({serviceWorkers:'block'});
  if(build===1605)await p.route('**/game.js',route=>route.fulfill({contentType:'application/javascript',body:fs.readFileSync('releases/v1.0.2-b1604/game.js','utf8').replace('APP_BUILD_NUMBER=1604;','APP_BUILD_NUMBER=1605;')}));
  await p.goto(process.env.TEST_URL||'http://127.0.0.1:8068/releases/v1.0.2-b1604/');
  const expected=`v1.0.2 (Build ${build})`,labels=await p.locator('[data-release-label],.game-menu-version').allTextContents();
  assert((await p.title()).includes(expected));assert.equal(labels.length,3);assert(labels.every(s=>s===expected));
  for(const selector of ['#bootSplash [data-release-label]','#titleScreen [data-release-label]','.game-menu-version'])assert.equal(await p.locator(selector).count(),1);
  await p.close();
 }
 console.log('PASS actual release-mode boot/title/menu/tab version labels show1604 and automatically track an authoritative future build1605');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
