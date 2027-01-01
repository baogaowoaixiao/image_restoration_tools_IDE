/* Run with Node, Playwright and Chrome from the project root. */
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path');

async function main(){
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:850}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const home = pathToFileURL(path.resolve(__dirname,'..','index.html')).href;
    await page.goto(home+'?demo=study&v=59b3faa');
    const study = page.locator('#study');
    await study.waitFor();
    const text = selector => study.locator(selector).innerText();
    const input = (id,value) => study.locator('#s-'+id).fill(String(value));
    assert.equal(await study.locator('math').count(),20);
    assert.equal(await study.locator('tbody tr').count(),15);
    assert.equal(await study.locator('a[target="_blank"]').count(),8);
    await study.locator('.routes [data-jump="haar"]').click();
    assert.match(await text('#s-haar'),/159\.81.*66\.47/);
    assert.match(await text('.pairs'),/126\.8\s+复原 B 99\.2/);
    await input('threshold',0);
    assert.match(await text('.pairs'),/160\.0\s+复原 B 66\.0/);
    await input('threshold',181);
    assert.match(await text('.pairs'),/113\.0\s+复原 B 113\.0/);
    await input('cut',100);
    assert.match(await text('#s-fir p'),/100\.0%/);
    await study.locator('#s-next').click();
    await study.locator('#s-best').click();
    assert.match(await text('#s-wiener p'),/10\.00.*1\.67/);
    await input('k',0);
    assert.match(await text('#s-wiener p'),/10\.00.*0\.10/);

    await page.setViewportSize({width:375,height:812});
    await page.emulateMedia({colorScheme:'dark'});
    const menu = study.locator('nav select');
    assert.equal(await menu.locator('option').count(),7);
    assert.equal(await study.locator('section').count(),7);
    assert.match(await menu.locator('option').last().textContent(),/7 \/ 7\s+算法速查表/);
    for(let i=0;i<7;i++){
      await menu.selectOption(String(i));
      const section = study.locator('section:visible');
      assert.equal(await section.count(),1);
      assert.ok(await section.evaluate(el => el.scrollWidth <= el.clientWidth+1));
      await section.locator('img').evaluateAll(images => Promise.all(images.map(img => {
        img.loading='eager';
        return img.decode();
      })));
      assert.ok(await section.locator('figcaption').evaluateAll(labels =>
        labels.every(el=>el.getBoundingClientRect().top >= el.previousElementSibling.getBoundingClientRect().bottom)));
    }
    assert.ok(await study.locator('#s-next').isHidden());
    await menu.selectOption('4');
    await input('weight',50);
    assert.match(await text('#s-mix p'),/150\.0/);
    await menu.selectOption('5');
    await input('rmse',0);
    assert.match(await text('#s-psnr p'),/∞/);
    await page.keyboard.press('Escape');
    await study.waitFor({state:'hidden'});
    await page.click('#openStudy');
    await menu.selectOption('1');
    await study.locator('[data-method="fir"]').click();
    await study.waitFor({state:'hidden'});
    await page.waitForSelector('#methods [data-m="fir"][aria-pressed="true"]');
    await page.waitForFunction(()=>document.querySelector('#state').parentElement.dataset.state==='ready',null,{timeout:90000});
    assert.equal(await page.locator('#photos figure:visible').count(),3);
    assert.deepEqual(errors,[]);
    console.log('PASS: study navigation, equations, five demos, mobile dark layout and FIR experiment');
  } finally {
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
