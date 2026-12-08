const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
 const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try {
  const page = await browser.newPage({serviceWorkers:'block'});
  page.on('dialog',dialog=>dialog.accept());
  await page.goto(process.env.TEST_URL||'http://127.0.0.1:8067/');
  await page.locator('#enterTavern').click();await page.waitForTimeout(2800);
  await page.locator('#titleLocalMultiplayer').click();await page.locator('#compKnockout').click();
  await page.locator('#compCount').selectOption('8');
  const names=await page.evaluate(()=>[...SeamenCompetitions.AI.map(n=>pirateById(SeamenCompetitions.LEGACY_AI_IDS[n]).name),' Graham ','sHeLlE']);
  for(let i=0;i<names.length;i++)await page.locator('#compName'+i).fill(names[i]);
  await page.locator('#compRegistration button').click();await page.locator('#compLock').click();
  const choices=[];
  for(let i=0;i<7;i++){
   await page.locator('#compRetireSelect').selectOption('p'+i);await page.locator('#compRetire').click();
   const replacement=await page.evaluate(i=>JSON.parse(localStorage.getItem('seamenCompetitions')).active.participants[i].replacement,i);
   assert((i<2?['sandy','papa_surf']:['barley','legolass','aragoon','souronion','blockbeard']).includes(replacement));
   choices.push(replacement);
  }
  assert.equal(new Set(choices).size,7);
  const before=await page.evaluate(()=>localStorage.getItem('seamenCompetitions'));
  await page.locator('#compRetireSelect').selectOption('p7');await page.locator('#compRetire').click();
  assert((await page.locator('#competitionScreen [role=status]').textContent()).includes('No eligible AI remains'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('seamenCompetitions')),before);
  await page.reload();await page.locator('#enterTavern').click();await page.waitForTimeout(2800);
  assert.equal(await page.evaluate(()=>localStorage.getItem('seamenCompetitions')),before);
  console.log('PASS actual eight-human registration/retirement UI: genuine Chapter1 name exhaustion → both Chapter2 candidates → all five Chapter3 candidates → readable total-exhaustion error with no mutation; replacements persist on reload');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
