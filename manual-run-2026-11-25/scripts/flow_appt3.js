async page => {
  const B='https://healthitude-web.onrender.com', D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const api=async()=>page.evaluate(async()=>{const r=await fetch('https://healthitude-api.onrender.com/api/patient/appointments',{credentials:'include'});const j=await r.json();return j.data.map(a=>a.id+' '+a.rawDate+' '+a.time+' '+a.status).join('; ');});
  const out={before:await api()};
  const writes=[]; page.on('response',async r=>{ if(/healthitude-api/.test(r.url())&&r.request().method()!=='GET') writes.push(r.request().method()+' '+r.url().replace('https://healthitude-api.onrender.com','')+' → '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,150)); });
  await page.goto(B+'/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(3000);
  await page.getByRole('button',{name:'Appointments',exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2000);
  await page.getByRole('button',{name:'Reschedule',exact:true}).first().click({timeout:10000}); await page.waitForTimeout(1500);
  const scope=(await page.getByRole('dialog').count())?page.getByRole('dialog').last():page.locator('main');
  out.reschedule=(await scope.innerText()).replace(/\s+/g,' ').slice(0,600);
  out.fields=await scope.locator('input,select').evaluateAll(es=>es.map(e=>e.type+(e.min?' min='+e.min:'')));
  await page.screenshot({path:D+'PAT-06_reschedule_form.png'});
  return JSON.stringify(out);
}
