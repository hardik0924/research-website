import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
await mkdir('ui-screenshots', { recursive: true });
const browser = await chromium.launch({headless:true});
let failures = 0;
try {
  for (const [device, viewport] of Object.entries({desktop:{width:1440,height:1000},mobile:{width:390,height:844}})) {
    const context = await browser.newContext({viewport,deviceScaleFactor:1});
    const page = await context.newPage();
    for (const [name,path] of Object.entries({home:'/',search:'/search',submission:'/submissions',login:'/auth/signin',registration:'/auth/register',guidelines:'/author-guidelines'})) {
      try {
        const response = await page.goto('http://localhost:3000'+path,{waitUntil:'networkidle',timeout:30000});
        await page.evaluate(()=>document.fonts.ready);
        await page.screenshot({path:'ui-screenshots/'+device+'-'+name+'.png',fullPage:true,animations:'disabled'});
        if (!response || response.status()>=400) throw new Error('HTTP '+response?.status());
      } catch(error) { failures++; console.error(device,name,error); }
    }
    await context.close();
  }
} finally { await browser.close(); }
if(failures) process.exitCode=1;
