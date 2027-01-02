/* Export the actual 8-bit images for check_teacher.py. Supply an empty output directory. */
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

async function main() {
  const dir = path.resolve(process.argv[2]);
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    const home = pathToFileURL(path.resolve(__dirname,'..','index.html'));
    if(process.argv[3]) await page.route('https://**/*',r=>r.abort());
    await page.goto(home.href+'?demo=teacher');
    if(process.argv[3]) await page.locator('#params input[type=file]').setInputFiles(process.argv[3]);
    for(const width of [320,390,721,850,1024,1280]){
      await page.setViewportSize({width,height:850});
      assert.ok(await page.locator('#methods button').evaluateAll(buttons=>
        buttons.length===8 && buttons.every(b=>b.scrollWidth<=b.clientWidth+1)), 'method layout at '+width);
    }
    await page.waitForFunction(()=>['ready','failed'].includes(document.querySelector('#state').parentElement.dataset.state),null,{timeout:300000});
    assert.equal(await page.locator('#state').evaluate(el=>el.parentElement.dataset.state),'ready',await page.locator('#detail').textContent());
    assert.equal(await page.locator('#steps button').last().textContent(),'细节保护');
    await page.click('#protectDetail');
    await page.waitForFunction(()=>document.querySelector('#state').parentElement.dataset.state==='ready');
    assert.equal(await page.locator('#steps button').last().textContent(),'TM-BSN 教师');
    assert.equal(await page.locator('#steps button').filter({hasText:'原版学生'}).count(),0);
    for(const side of ['left','right']){
      const url=await page.locator('#'+side+' img').getAttribute('src');
      fs.writeFileSync(path.join(dir,side+'.png'),Buffer.from(url.split(',')[1],'base64'),{flag:'wx'});
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: TM-BSN teacher',await page.locator('#rightMetric').textContent());
  } finally {
    await browser.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1});
