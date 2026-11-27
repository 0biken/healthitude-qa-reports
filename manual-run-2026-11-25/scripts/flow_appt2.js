async page => {
  const B='https://healthitude-web.onrender.com', D='C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const out={}; const txt=async()=>(await page.locator('body').innerText()).replace(/\s+/g,' ');
  const pages=[]; page.context().on('page',p=>pages.push(p));
  await page.getByRole('button',{name:'Join Video Consultation'}).first().click(); await page.waitForTimeout(3000);
  out.join={url:page.url().replace(B,''), newTabs:pages.map(p=>p.url()), text:(await txt()).slice(380,900)};
  await page.screenshot({path:D+'PAT-07_join_video.png'});
  for (const p of pages) await p.close().catch(()=>{});
  if (!page.url().includes('/patient/dashboard')) { await page.goto(B+'/patient/dashboard',{waitUntil:'domcontentloaded',timeout:90000}); await page.waitForTimeout(3000); }
  await page.getByRole('button',{name:'Appointments',exact:true}).first().dispatchEvent('click'); await page.waitForTimeout(1500);
  await page.getByRole('button',{name:'Reschedule',exact:true}).first().click(); await page.waitForTimeout(1500);
  const scope=(await page.getByRole('dialog').count())?page.getByRole('dialog').last():page.locator('main');
  out.reschedule={text:(await scope.innerText()).replace(/\s+/g,' ').slice(0,700), fields:await scope.locator('input,select').evaluateAll(es=>es.map(e=>e.type+(e.min?' min='+e.min:'')))};
  await page.screenshot({path:D+'PAT-06_reschedule_form.png'});
  const date=scope.locator('input[type=date]');
  if (await date.count()) {
    await date.fill('2026-12-10');
    const sel=scope.locator('select'); if (await sel.count()) await sel.last().selectOption({index:1}).catch(()=>{});
    const btn=scope.getByRole('button',{name:/confirm|save|reschedule|update/i}).last();
    out.rescheduleBtn=await btn.innerText();
    await btn.click(); await page.waitForTimeout(3000);
    out.afterReschedule=(await txt()).slice(380,900);
    await page.screenshot({path:D+'PAT-06_after_reschedule.png'});
  }
  out.api1=await page.evaluate(async()=>{const r=await fetch('https://healthitude-api.onrender.com/api/patient/appointments',{credentials:'include'});const j=await r.json();return j.data.map(a=>a.id+' '+a.rawDate+' '+a.time+' '+a.status).join('; ');});
  return JSON.stringify(out);
}
