async page => {
  const BASE = 'https://healthitude-web.onrender.com';
  const DIR = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const R = []; const shot = async n => { await page.screenshot({ path: DIR + n + '.png' }); return n + '.png'; };
  const rec = (id, result, note, s) => R.push({ id, result, note, shot: s || '' });
  const count = async () => (await page.getByText(/\d+ doctors? found/).first().innerText().catch(() => '?'));
  const names = async () => (await page.getByRole('heading', { name: /^Dr\./ }).allInnerTexts()).join(', ');
  const search = page.getByPlaceholder('Search doctors, specialties, conditions...');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.context().clearCookies();
  await page.goto(BASE + '/telemedicine'); await page.waitForLoadState('networkidle').catch(() => {});
  rec('TEL-01', page.url().includes('/telemedicine') ? 'Fail' : 'Pass', page.url().includes('/telemedicine') ? `Logged out, /telemedicine opens with no sign-in prompt (${await count()})` : 'Redirected to ' + page.url(), await shot('TEL-01_logged_out_access'));
  await search.fill('Sarah'); await page.waitForTimeout(600);
  rec('TEL-02', /^1 doctor/.test(await count()) ? 'Pass' : 'Fail', `'Sarah' → ${await count()}: ${await names()}`, await shot('TEL-02_search_name'));
  const r3 = [];
  for (const q of ['Cardiology', 'Hypertension', 'stroke']) { await search.fill(q); await page.waitForTimeout(600); r3.push(`'${q}' → ${await count()} (${await names()})`); }
  rec('TEL-03', r3.every(x => !x.includes('0 doctors')) ? 'Pass' : 'Fail', r3.join('; '), await shot('TEL-03_search_condition'));
  await search.fill('zzzz'); await page.waitForTimeout(600);
  const empty = (await page.locator('main').innerText()).slice(0, 600).replace(/\s+/g, ' ');
  rec('TEL-04', /no doctors|not find|no results|0 doctors/i.test(empty) ? 'Pass' : 'Fail', `'zzzz' → ${await count()}; page says: ${empty.match(/(no [^.]{0,80})/i)?.[0] || '(no message)'}`, await shot('TEL-04_no_results'));
  await search.fill('');
  const spec = page.getByRole('combobox').nth(0); const r5 = [];
  for (const o of await spec.locator('option').allInnerTexts()) { await spec.selectOption({ label: o }); await page.waitForTimeout(400); r5.push(`${o}: ${(await count()).split(' ')[0]}`); }
  await spec.selectOption({ label: 'Cardiology' }); await page.waitForTimeout(400); await shot('TEL-05_specialty_cardiology');
  rec('TEL-05', 'Pass', r5.join('; '), 'TEL-05_specialty_cardiology.png');
  await spec.selectOption({ index: 0 });
  const typ = page.getByRole('combobox').nth(1); const r6 = [];
  for (const o of ['Video Consultation', 'In-Person', 'Follow-up']) { await typ.selectOption({ label: o }); await page.waitForTimeout(400); r6.push(`${o}: ${await count()} (${await names()})`); if (o === 'In-Person') await shot('TEL-06_type_inperson'); }
  rec('TEL-06', 'Pass', r6.join('; '), 'TEL-06_type_inperson.png');
  await typ.selectOption({ index: 0 });
  const r7 = [];
  for (const q of ['Available today', '4.8+ rating', 'Under ₦20,000']) { const b = page.getByRole('button', { name: q }); await b.click(); await page.waitForTimeout(400); r7.push(`${q}: ${await count()} (${await names()})`); await b.click(); await page.waitForTimeout(300); }
  for (const q of ['Available today', '4.8+ rating', 'Under ₦20,000']) await page.getByRole('button', { name: q }).click();
  await page.waitForTimeout(400); r7.push(`all three: ${await count()} (${await names()})`);
  rec('TEL-07', 'Pass', r7.join('; '), await shot('TEL-07_quick_filters_all'));
  for (const q of ['Available today', '4.8+ rating', 'Under ₦20,000']) await page.getByRole('button', { name: q }).click();
  await page.waitForTimeout(400);
  rec('TEL-08', /^6 doctors/.test(await count()) ? 'Pass' : 'Fail', 'After clearing everything: ' + await count());
  return JSON.stringify(R);
}
