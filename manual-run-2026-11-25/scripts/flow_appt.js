async page => {
  const D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  await page.goto('https://healthitude-web.onrender.com/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(3000);
  await page.getByRole('button',{name:'Appointments',exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2000);
  const out={};
  for (const t of ['Completed','Cancelled','Upcoming']) {
    await page.locator('main').getByText(t,{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(1200);
    out[t]=(await page.locator('main').innerText()).replace(/\s+/g,' ').slice(230,700);
    out[t+'_btns']=(await page.locator('main button').allInnerTexts()).map(b=>b.replace(/\s+/g,' ')).filter(b=>b).slice(13);
    await page.screenshot({path:D+'PAT-06_tab_'+t+'.png'});
  }
  return JSON.stringify(out);
}
