async page => {
  const D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const api=async()=>page.evaluate(async()=>{const r=await fetch('https://healthitude-api.onrender.com/api/patient/appointments',{credentials:'include'});const j=await r.json();return j.data.map(a=>a.id+' '+a.rawDate+' '+a.time+' '+a.status+(a.cancellationReason?' ('+a.cancellationReason+')':'')).join('; ');});
  const writes=[]; page.on('response',async r=>{ if(/healthitude-api/.test(r.url())&&r.request().method()!=='GET') writes.push(r.request().method()+' '+r.url().replace('https://healthitude-api.onrender.com','')+' → '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,160)); });
  const out={};
  const m=page.locator('main');
  await m.locator('input[type=date]').fill('2026-12-10');
  await m.locator('select').last().selectOption({label:'11:30 AM'});
  await m.getByPlaceholder(/.*/).last().fill('QA test reschedule').catch(()=>{});
  await page.getByRole('button',{name:'Save Reschedule'}).click(); await page.waitForTimeout(3500);
  out.afterReschedule=await api();
  out.ui1=(await m.innerText()).replace(/\s+/g,' ').slice(300,700);
  await page.screenshot({path:D+'PAT-06_after_reschedule.png'});
  page.once('dialog',d=>{out.dialog=d.message(); d.accept().catch(()=>{});});
  await page.getByRole('button',{name:'Cancel',exact:true}).first().click(); await page.waitForTimeout(1500);
  out.cancelForm=(await m.innerText()).replace(/\s+/g,' ').slice(300,800);
  await page.screenshot({path:D+'PAT-06_cancel_prompt.png'});
  out.writes=writes;
  return JSON.stringify(out);
}
