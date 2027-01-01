/* Run from the repository root with Node.js, Playwright and Chrome. */
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

async function main(){
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage();
    const home=path.resolve(__dirname,'..','index.html');
    const html=readFileSync(home,'utf8');
    const entry="const execute=parts['08-dispatch/foreground.mjs']";
    assert.ok(html.includes(entry));
    await page.route('http://localhost/**',route=>route.fulfill({
      contentType:'text/html; charset=utf-8',
      body:html.replace(entry,'window.q=parts["07-metrics/quality.mjs"].quality;return;'+entry)
    }));
    await page.goto('http://localhost/');
    const numbers=await page.evaluate(()=>{
      const x=new Float64Array(18).fill(128);
      const y=x.slice();y[8]+=8;
      return [q(x,x,9,2),q(x,y,9,2),q(x,new Float64Array(18).fill(300),9,2)];
    });
    assert.equal(numbers[0].psnr,Infinity);
    assert.equal(numbers[0].ssim,1);
    assert.equal(numbers[1].mae,8/18);
    assert.equal(numbers[1].gmae,16/25);
    assert.equal(numbers[2].mae,127);
    assert.equal(numbers[2].gmae,0);
    await page.unroute('http://localhost/**');
    await page.goto(pathToFileURL(home).href);
    const ready=async()=>{
      await page.waitForFunction(()=>document.querySelector('#state').parentElement.dataset.state==='ready',null,{timeout:120000});
      assert.equal(await page.locator('#photos figure:visible').count(),3);
      for(const side of ['leftMetric','rightMetric','stageMetric']){
        const values=await page.locator('#'+side+' span').allTextContents();
        assert.deepEqual(values.map(v=>v.match(/^[A-Z]+/)[0]),['PSNR','SSIM','MAE','GMAE']);
      }
    };
    await ready();
    assert.equal(await page.locator('#leftTitle').textContent(),'加噪图');
    await page.click('#noiseToggle');
    await page.waitForFunction(()=>document.querySelector('#leftMetric').textContent.includes('∞'));
    await ready();
    assert.equal(await page.locator('#leftMetric b').last().textContent(),'0.000');
    assert.ok(await page.locator('#saveTrio').isEnabled());
    assert.equal(await page.locator('#measurements tr').count(),1);
    console.log('PASS: reference and border metrics, three panels with and without added noise, comparison log');
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
