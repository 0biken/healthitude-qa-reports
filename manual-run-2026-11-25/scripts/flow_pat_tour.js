async page => {
  const D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  await page.setViewportSize({width:1366,height:850}); const out={}; const errs=[]; page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,120));});
  const main=async()=>(await page.locator('main').innerText().catch(()=>page.locator('body').innerText())).replace(/\s+/g,' ');
  for (const tab of ['Overview','Complaints','Records','Medications','Appointments','Telemedicine','Find a Provider','Pricing & Coverage','Emergency']) {
    if (!page.url().includes('/patient/dashboard')) { await page.goto('https://healthitude-web.onrender.com/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(2500); }
    const t0=Date.now();
    await page.getByRole('button',{name:tab,exact:true}).first().dispatchEvent('click');
    await page.waitForTimeout(2500);
    out[tab]={url:page.url().replace('https://healthitude-web.onrender.com',''), text:(await main()).slice(0,900), spinner:await page.locator('.animate-spin').count()};
    await page.screenshot({path:D+'PAT-01_tab_'+tab.replace(/\W+/g,'_')+'.png', fullPage:true});
  }
  for (const s of ['Notifications','Profile & Settings']) {
    await page.goto('https://healthitude-web.onrender.com/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(2000);
    await page.locator('aside, nav').getByText(s,{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2500);
    out[s]={url:page.url().replace('https://healthitude-web.onrender.com',''), text:(await main()).slice(0,1500), buttons:(await page.locator('main button').allInnerTexts()).map(b=>b.replace(/\s+/g,' ')).slice(0,40)};
    await page.screenshot({path:D+'PAT-01_'+s.replace(/\W+/g,'_')+'.png', fullPage:true});
  }
  out.consoleErrors=[...new Set(errs)];
  return JSON.stringify(out);
}
