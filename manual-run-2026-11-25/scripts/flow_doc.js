async page => {
  const B='https://healthitude-web.onrender.com', API='https://healthitude-api.onrender.com', D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const out={};
  out.api=await page.evaluate(async(API)=>{ const r={}; const csrf=document.cookie.match(/healthitude_csrf=([^;]+)/)?.[1];
    for (const p of ['/api/professional/me','/api/professional/complaints','/api/professional/queue','/api/professional/patients','/api/professional/prescriptions','/api/professional/emergencies','/api/patient/complaints','/api/admin/professionals']) { try{const res=await fetch(API+p,{credentials:'include'}); r[p]=res.status+' '+(await res.text()).replace(/"(email|phone[^"]*)":"[^"]*"/g,'"$1":"***"').slice(0,160);}catch(e){r[p]='ERR '+e.message;} }
    return r; }, API);
  for (const s of ['Notifications','Profile & Settings']) {
    await page.locator('aside').getByText(s,{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2500);
    out[s]=(await page.locator('main').innerText()).replace(/\s+/g,' ').slice(0,1200);
    out[s+'_vals']=await page.locator('main input:not([type=password]), main select').evaluateAll(es=>es.map(e=>(e.labels?.[0]?.innerText||e.placeholder||e.type).replace(/\s+/g,' ').slice(0,25)+(e.disabled||e.readOnly?'[ro]':'')+'='+String(e.value).replace(/^(.)[^@]*(@.*)$/,'$1***$2').slice(0,30)));
    out[s+'_tabs']=(await page.locator('main button').allInnerTexts()).map(b=>b.replace(/\s+/g,' ')).filter(Boolean).slice(0,15);
    await page.screenshot({path:D+'PRO-01_'+s.replace(/\W+/g,'_')+'.png',fullPage:true});
  }
  await page.goto(B+'/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(4000);
  out.doctorOpensPatient=page.url().replace(B,'');
  await page.screenshot({path:D+'SEC-02_doctor_opens_patient.png'});
  await page.goto(B+'/professional/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(2500);
  return JSON.stringify(out);
}
