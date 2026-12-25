const {chromium} = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 for (const config of [
  {name:'desktop',width:1440,height:1000},
  {name:'phone-375',width:375,height:812,isMobile:true,hasTouch:true},
  {name:'phone-390',width:390,height:844,isMobile:true,hasTouch:true},
  {name:'phone-430',width:430,height:932,isMobile:true,hasTouch:true},
  {name:'iphone-pro-max',width:440,height:956,isMobile:true,hasTouch:true},
  {name:'iphone-pro-max-landscape',width:956,height:440,isMobile:true,hasTouch:true},
  {name:'ipad-mini',width:768,height:1024,isMobile:true,hasTouch:true},
  {name:'ipad-mini-landscape',width:1024,height:768,isMobile:true,hasTouch:true},
  {name:'small-phone',width:320,height:568,isMobile:true,hasTouch:true}
 ]) {
  const context = await browser.newContext({viewport:{width:config.width,height:config.height},isMobile:!!config.isMobile,hasTouch:!!config.hasTouch});
  const page = await context.newPage(); const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.BASE_URL || 'http://127.0.0.1:8768');
  await page.waitForFunction(()=>document.querySelectorAll('.plate').length===26);

  assert.equal(await page.locator('.plate').count(),26);
  assert.match(await page.locator('#hero img').getAttribute('src'),/^06.webp$/);
  assert.match(await page.locator('.plate').nth(0).locator('img').getAttribute('src'),/^01-s.webp$/);
  assert.equal(await page.locator('.plate').nth(0).locator('.number').textContent(),'02');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'No horizontal overflow');
  const rows = await page.locator('.plate').evaluateAll(plates => plates.map(plate => {
    const box = plate.getBoundingClientRect();
    return {top:box.top,bottom:box.bottom,width:box.width};
  }));
  if(config.width>=1280) assert(new Set(await page.locator('.plate').evaluateAll(ps=>ps.map(p=>Math.round(p.getBoundingClientRect().left)))).size===2);
  else assert(rows.every((row,i)=>row.width>50 && (i===0 || row.top>=rows[i-1].bottom)),
   'Every photograph occupies a separate row');
  if(config.width<=700){
   const wallWidth=await page.locator('#plates').evaluate(el=>el.getBoundingClientRect().width);
   assert(rows.every(row=>Math.abs(row.width-wallWidth)<1),'Each phone photograph fills the gallery width');
  }
  await page.locator('#hero button').click();
  assert.equal(await page.locator('#viewer-count').textContent(),'01 / 27');
  const descriptionBounds=await page.locator('#viewer-description').evaluate(el=>({bottom:el.getBoundingClientRect().bottom,height:innerHeight}));
  if(config.height>=800) assert(descriptionBounds.bottom<=descriptionBounds.height,'Featured short description fits without scrolling');
  // Place line: visible on the featured coast photograph, absent on the next; the fixed controls must not move.
  const controlsBox=()=>page.locator('.viewer-controls').evaluate(el=>{const b=el.getBoundingClientRect();return [b.left,b.top,b.width,b.height].map(Math.round).join(',')});
  assert.equal(await page.locator('#viewer-place').textContent(),'Steamer Lane, Santa Cruz · 2025');
  assert.equal(await page.locator('#viewer-place').isVisible(),true);
  const controlsWithPlace=await controlsBox();
  await page.locator('#viewer-next').click();
  assert.equal(await page.locator('#viewer-count').textContent(),'02 / 27');
  assert.equal(await page.locator('#viewer-place').isVisible(),false);
  assert.equal(await controlsBox(),controlsWithPlace,'Viewer controls stay in place with and without the place line');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('#viewer-count').textContent(),'01 / 27');
  await page.locator('#viewer-close').focus(); await page.keyboard.press('Shift+Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'viewer-next');
  await page.keyboard.press('Tab'); assert.equal(await page.evaluate(()=>document.activeElement.id),'viewer-close');
  for(let i=0;i<30;i++) await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#viewer-count').textContent(),'04 / 27');
  assert.equal(await page.locator('#viewer-image').getAttribute('src'),'03.webp');
  await page.waitForFunction(()=>document.querySelector('#viewer-image').complete);
  await page.screenshot({path:`/tmp/jmd-${config.name}-viewer.png`});
  if(config.hasTouch){
   const session=await context.newCDPSession(page); const box=await page.locator('#viewer-stage').boundingBox();
   const x=box.x+box.width*.8,y=box.y+box.height*.5;
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   for(let i=1;i<=8;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-i*20,y}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   assert.equal(await page.locator('#viewer-count').textContent(),'05 / 27','Actual touch swipe advances');
  }
  await page.keyboard.press('Escape'); assert.equal(await page.locator('#viewer').evaluate(el=>el.open),false);
  assert.equal(await page.evaluate(()=>document.activeElement.closest('#hero')!==null),true,'Focus restored');
  await page.locator('#hero button').click(); await page.locator('#viewer-close').click();
  await page.waitForFunction(()=>document.body.style.overflow==='');
  await page.locator('.plate').nth(12).scrollIntoViewIfNeeded();
  const savedY = await page.evaluate(()=>scrollY);
  await page.locator('#about-link').evaluate(el=>el.click());
  await page.waitForURL('**/about.html');
  assert.equal(await page.locator('#plates').count(),0);
  assert.equal(await page.locator('.portrait').count(),1);
  await page.reload();
  await page.locator('#return-gallery').click();
  await page.waitForFunction(y=>Math.abs(scrollY-y)<5,savedY);
  await page.goBack(); await page.waitForURL('**/about.html');
  await page.goForward(); await page.waitForSelector('#plates');
  await page.locator('#inquiries-link').evaluate(el=>el.click());
  await page.waitForURL('**/inquiries.html');
  assert.equal(await page.locator('#inquiries-title').textContent(),'Say hello.');
  assert.equal(await page.locator('a[href^="mailto:"]').count(),0);
  await page.waitForFunction(()=>document.querySelector('#contact-status').textContent.includes('not available'));
  assert.equal(await page.locator('#contact-form').isVisible(),false);
  await page.locator('#return-gallery').click();
  await page.waitForSelector('#plates');
  await page.locator('#theme').click(); assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.reload(); assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  assert.deepEqual(errors,[]);
  console.log(`PASS ${config.name}: 27 images, order, overflow, viewer, rapid navigation, keyboard, touch, focus, theme`);
  await context.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
