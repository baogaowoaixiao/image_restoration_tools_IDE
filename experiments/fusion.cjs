/* Run the local page using the pinned upstream student from disk. */
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

async function main() {
  const weights = path.resolve(process.argv[2]);
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    const errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    await page.route('https://**/*', route=>route.abort());
    const url = pathToFileURL(path.resolve(__dirname,'..','index.html'));
    await page.goto(url.href+'?demo=fusion');
    assert.equal(await page.locator('#methods button').count(),8);
    await page.locator('#params input[type=file]').setInputFiles(weights);
    await page.waitForFunction(()=>document.querySelector('#state').parentElement.dataset.state==='ready',null,{timeout:180000});
    assert.equal(await page.locator('#steps button').last().textContent(),'细节保护');
    await page.click('#protectDetail');
    await page.waitForFunction(()=>document.querySelector('#state').parentElement.dataset.state==='ready');
    const titles = await page.locator('#steps button').allTextContents();
    assert.deepEqual(titles.slice(-5),['原版学生','混合噪声','手机噪声','三方向','改进版 TM-BSN']);
    const result = await page.evaluate(async()=>{
      const img = document.querySelector('#right img');
      await img.decode();
      return {w:img.naturalWidth,h:img.naturalHeight,source:img.src,
        fits:[...document.querySelectorAll('#methods button')].every(b=>b.scrollWidth<=b.clientWidth+1)};
    });
    assert.ok(result.fits);
    assert.deepEqual([result.w,result.h],[512,384]);
    const download = page.waitForEvent('download');
    await page.click('#saveResult');
    const file = await (await download).path();
    assert.ok(fs.readFileSync(file).equals(Buffer.from(result.source.split(',')[1],'base64')));
    assert.deepEqual(errors,[]);
    console.log('PASS: eight methods, offline student, four branches, 512 × 384 PNG');
  } finally {
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
