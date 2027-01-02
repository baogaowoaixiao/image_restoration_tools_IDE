/* Run with Node, Chrome, Playwright and the upstream ckpt folder. */
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');

async function main(){
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const p=await browser.newPage({viewport:{width:375,height:812},serviceWorkers:'block'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    for(const file of ['NBSN_SIDD.pth','TMBSN_SIDD.pth']){
      await p.route('https://**/'+file,r=>r.fulfill({path:path.resolve(process.argv[2],file),
        headers:{'access-control-allow-origin':'*'}}));
    }
    const home=pathToFileURL(path.resolve(__dirname,'..','index.html'));
    await p.goto(home.href+'?demo=teacher');
    const upload=async(w,h)=>{
      const data=await p.evaluate(([w,h])=>{
        const c=document.createElement('canvas');
        c.width=w;c.height=h;
        const ctx=c.getContext('2d');
        ctx.fillStyle='#fafafa';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#123445';
        for(let x=0;x<w;x+=12)ctx.fillRect(x,0,5,h);
        ctx.fillStyle='red';ctx.fillRect(0,0,10,10);
        ctx.fillStyle='blue';ctx.fillRect(w-10,h-10,10,10);
        return c.toDataURL().split(',')[1];
      },[w,h]);
      await p.setInputFiles('#file',{name:'test.png',mimeType:'image/png',buffer:Buffer.from(data,'base64')});
      await p.waitForFunction(([w,h])=>{
        const el=document.querySelector('#original img');
        return el?.naturalWidth===w&&el.naturalHeight===h;
      },[Math.round(w*Math.min(1,2048/Math.max(w,h))),Math.round(h*Math.min(1,2048/Math.max(w,h)))]);
      assert.equal(await p.inputValue('#params select'),'2048');
    };
    const ready=async()=>{
      await p.waitForFunction(()=>['ready','failed'].includes(document.querySelector('#state').parentElement.dataset.state),null,{timeout:240000});
      assert.equal(await p.locator('#state').evaluate(e=>e.parentElement.dataset.state),'ready',await p.locator('#detail').textContent());
    };
    const source=id=>p.locator('#'+id+' img').getAttribute('src');
    await upload(2400,1500);
    await p.selectOption('#params select','512');
    await p.waitForFunction(()=>document.querySelector('#original img')?.naturalHeight===320);
    await upload(157,213);
    await ready();
    const input=await source('left');
    assert.equal(input===await source('original'),true);
    assert.deepEqual(await p.locator('#photos img').evaluateAll(els=>els.map(e=>[e.naturalWidth,e.naturalHeight])),Array(3).fill([157,213]));
    assert.ok(await p.locator('#photos .viewport').evaluateAll(els=>els.every(e=>Math.abs(e.clientWidth/e.clientHeight-157/213)<.01)));
    const protectedImage=await source('right');
    await p.click('#protectDetail');
    await ready();
    assert.notEqual((await source('right'))===protectedImage,true);
    await p.click('#protectDetail');
    await ready();
    assert.equal((await source('right'))===protectedImage,true);
    const download=p.waitForEvent('download');
    await p.click('#saveResult');
    assert.ok(fs.readFileSync(await (await download).path()).equals(Buffer.from(protectedImage.split(',')[1],'base64')));
    for(const method of ['fusion','net']){
      await p.click('[data-m='+method+']');
      await ready();
      assert.equal(await p.inputValue('#params select'),'2048');
      assert.equal((await source('left'))===input,true);
      assert.deepEqual(await p.locator('#right img').evaluate(e=>[e.naturalWidth,e.naturalHeight]),[157,213]);
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: photo sizing, portrait framing, protection toggle, PNG, shared input across all three models');
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
