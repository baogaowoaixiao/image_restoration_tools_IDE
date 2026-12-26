/* Run from the repository with Node and Playwright. Only local, bundled samples are used. */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({serviceWorkers:'block'});
    const root = path.resolve(__dirname, '..');
    const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
    const entry = "const execute=parts['08-dispatch/foreground.mjs']";
    assert.ok(html.includes(entry));
    const testPage = html.replace(entry,'window.testLab={parts,strip8};return;'+entry);
    await page.route('**/*', route => {
      const pathname = new URL(route.request().url()).pathname;
      if (pathname === '/') return route.fulfill({contentType:'text/html; charset=utf-8',body:testPage});
      if (/^\/samples\/[a-z0-9]+\.js$/.test(pathname))
        return route.fulfill({path:path.join(root,pathname),contentType:'text/javascript'});
      return route.abort();
    });
    await page.goto('http://localhost/');
    const ids = await page.evaluate(()=>Object.keys(testLab.parts['01-images/source.mjs'].sources));
    assert.equal(ids.length,24);
    const results = ['sample,condition,width,height,amplitude,pairs,changed_pixels,input_psnr_db,output_psnr_db,delta_db,input_ssim,output_ssim,change_rms'];
    for (const id of ids) {
      const rows = await page.evaluate(async id => {
        const {parts,strip8}=testLab;
        const {loadSample}=parts['01-images/source.mjs'];
        const {compose}=parts['03-stack/compose.mjs'];
        const {quality}=parts['07-metrics/quality.mjs'];
        const {settings}=parts['04-params/settings.mjs'];
        const {x,w,h}=await loadSample(id,2048,new AbortController().signal);
        const rows=[];
        for (const [label,pattern] of [['sine',0],['ellipse',5],['clean',null]]) {
          const layers=pattern===null?[]:[{type:'periodic',value:43}];
          const cfg=settings({source:id,method:'notch',mode:'single',pattern:pattern??0,layers,residual:0});
          if (cfg.width!==w||cfg.sensitivity!==7||cfg.maxPeaks!==3||cfg.depth!==1||cfg.bandwidth!==0||cfg.notchMode!==0)
            throw Error('Check benchmark settings');
          const y=compose(x,w,h,layers,cfg.seed,cfg).y;
          const result=(await strip8(y,w,h,cfg,()=>{},async()=>{})).at(-1);
          const a=quality(x,y,w,h),b=quality(x,result.x,w,h);
          const d=result.diagnostic;
          rows.push([id,label,w,h,layers.length?43:0,d.count,d.changed,a.psnr,b.psnr,
            pattern===null?'':b.psnr-a.psnr,a.ssim,b.ssim,d.rms].join(','));
        }
        return rows;
      },id);
      results.push(...rows);
      console.log(id,results.length-1);
    }
    const output = process.argv[2] || 'notch-hd-run.csv';
    fs.writeFileSync(output,results.join('\n')+'\n',{flag:'wx'});
    console.log(output);
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
