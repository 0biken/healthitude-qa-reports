async page => {
  const B='https://healthitude-web.onrender.com', API='https://healthitude-api.onrender.com';
  const D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const out={}; const main=async()=>(await page.locator('main').innerText()).replace(/\s+/g,' ');
  await page.setViewportSize({width:1366,height:850});
  await page.goto(B+'/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(3000);
  await page.locator('aside').getByText('Notifications',{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2500);
  out.notifications=(await main()).slice(0,700);
  await page.screenshot({path:D+'PAT-12_notifications.png',fullPage:true});
  await page.getByRole('button',{name:'Mark all as read'}).click().catch(e=>out.markErr=e.message.slice(0,80)); await page.waitForTimeout(1500);
  out.afterMark=(await page.locator('header').innerText().catch(()=>'')).replace(/\s+/g,' ').slice(0,120);
  await page.locator('aside').getByText('Profile & Settings',{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2000);
  out.settings={};
  for (const t of ['Account & Identity','Personal & Emergency','Health Profile','Pricing Category','Consents','Security']) {
    await page.getByRole('button',{name:t,exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(1500);
    const vals=await page.locator('main input:not([type=password]), main select, main textarea').evaluateAll(es=>es.map(e=>(e.labels?.[0]?.innerText||e.placeholder||e.type).replace(/\s+/g,' ').slice(0,30)+(e.disabled||e.readOnly?'[ro]':'')+'='+(e.type==='checkbox'?e.checked:String(e.value).slice(0,30))));
    out.settings[t]={text:(await main()).slice(160,900), vals:vals.slice(0,30)};
    await page.screenshot({path:D+'PAT-13_settings_'+t.replace(/\W+/g,'_')+'.png',fullPage:true});
  }
  out.api=await page.evaluate(async(API)=>{ const r={}; for (const p of ['/api/professional/me','/api/admin/me','/api/admin/professionals','/api/admin/audit-log','/api/professional/complaints','/api/patient/complaints/00000000-0000-0000-0000-000000000000']) { try{const res=await fetch(API+p,{credentials:'include'}); r[p]=res.status+' '+(await res.text()).slice(0,90);}catch(e){r[p]='ERR '+e.message;} } return r; }, API);
  for (const p of ['/professional/dashboard']) { await page.goto(B+p,{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(4000); out.ui_pro=page.url().replace(B,''); await page.screenshot({path:D+'SEC-01_patient_opens_professional.png'}); }
  return JSON.stringify(out);
}
