async page => {
  const B='https://healthitude-web.onrender.com', D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const api=async()=>page.evaluate(async()=>{const r=await fetch('https://healthitude-api.onrender.com/api/patient/appointments',{credentials:'include'});const j=await r.json();return j.data.map(a=>a.id+' '+a.rawDate+' '+a.time+' '+a.status+(a.cancellationReason?' ('+a.cancellationReason+')':'')).join('; ');});
  const out={}; const writes=[];
  page.on('response',async r=>{ if(/healthitude-api/.test(r.url())&&r.request().method()!=='GET') writes.push(r.request().method()+' '+r.url().replace('https://healthitude-api.onrender.com','')+' → '+r.status()+' '+(await r.text().catch(()=>'')).slice(0,200)); });
  await page.getByRole('button',{name:'Keep Appointment'}).click(); await page.waitForTimeout(800);
  const pages=[]; page.context().on('page',p=>pages.push(p));
  await page.getByRole('button',{name:'Join Video Consultation'}).first().click(); await page.waitForTimeout(3500);
  out.join={url:page.url().replace(B,''), tabs:pages.map(p=>p.url()), text:(await page.locator('main').innerText()).replace(/\s+/g,' ').slice(300,700)};
  await page.screenshot({path:D+'PAT-07_join_video_future.png'});
  for (const p of pages) await p.close().catch(()=>{});
  await page.goto(B+'/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(3000);
  await page.getByRole('button',{name:'Appointments',exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(2000);
  await page.getByRole('button',{name:'Cancel',exact:true}).first().click(); await page.waitForTimeout(1000);
  await page.locator('main textarea, main input[type=text]').last().fill('QA test - cleanup').catch(()=>{});
  await page.getByRole('button',{name:'Confirm Cancellation'}).click(); await page.waitForTimeout(3000);
  out.after=await api();
  await page.locator('main').getByText('Cancelled',{exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(1500);
  out.cancelledTab=(await page.locator('main').innerText()).replace(/\s+/g,' ').slice(280,650);
  await page.screenshot({path:D+'PAT-06_cancelled_tab.png'});
  out.writes=writes;
  return JSON.stringify(out);
}
