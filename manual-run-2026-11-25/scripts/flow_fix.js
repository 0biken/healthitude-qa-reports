async page => {
  const BASE = 'https://healthitude-web.onrender.com';
  const DIR = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const R = []; const shot = async n => { await page.screenshot({ path: DIR + n + '.png' }); return n + '.png'; };
  const rec = (id, result, note, s) => R.push({ id, result, note, shot: s || '' });
  const home = async () => { await page.goto(BASE + '/'); await page.waitForLoadState('networkidle').catch(() => {}); };
  await page.setViewportSize({ width: 1280, height: 800 });
  await home();
  const dupIds = await page.evaluate(() => { const c = {}; document.querySelectorAll('[id]').forEach(e => c[e.id] = (c[e.id] || 0) + 1); return Object.entries(c).filter(([, n]) => n > 1).map(([k, n]) => k + '×' + n); });
  const bad = [];
  for (const [name, hash] of [['About', 'about'], ['Services', 'services'], ['Telemedicine', 'telemedicine'], ['For Professionals', 'professionals'], ['Blog', 'blog']]) {
    await page.getByRole('navigation').getByRole('link', { name, exact: true }).click(); await page.waitForTimeout(900);
    const ok = page.url().endsWith('#' + hash) && await page.evaluate(h => { const r = document.getElementById(h).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }, hash);
    if (!ok) bad.push(name);
  }
  rec('LND-01', bad.length ? 'Fail' : 'Pass', (bad.length ? 'Did not scroll: ' + bad.join(', ') : 'All 5 anchors update the URL and scroll to their section') + (dupIds.length ? `. Duplicate element IDs on page: ${dupIds.join(', ')}` : ''), 'LND-01_about.png');
  await home();
  await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
  await page.getByText('Sign in as').waitFor({ timeout: 5000 });
  const s = await shot('LND-03_role_picker');
  const opts = await page.getByRole('link', { name: /^(Patient|Professional)/ }).evaluateAll(as => as.map(a => a.textContent.trim().slice(0, 40) + ' → ' + a.getAttribute('href')));
  await page.getByRole('link', { name: /^Patient/ }).first().click();
  await page.waitForURL(/\/patient\/login/, { timeout: 10000 });
  rec('LND-03', 'Pass', 'Role picker shows. Links: ' + opts.join('; '), s);
  await home();
  await page.evaluate(() => document.querySelector('img[alt="Pfizer"]').scrollIntoView({ block: 'center' })); await page.waitForTimeout(1200);
  const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.alt || i.src));
  const disc = await page.getByText('Partner logos are representative').count();
  rec('LND-17', broken.length || !disc ? 'Fail' : 'Pass', (broken.length ? 'Broken images: ' + broken.join(', ') : 'All images loaded') + (disc ? '; disclaimer present' : '; no disclaimer'), await shot('LND-17_partners'));
  return JSON.stringify(R);
}
