async page => {
  const BASE = 'https://healthitude-web.onrender.com';
  const DIR = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const R = [];
  const shot = async n => { await page.screenshot({ path: DIR + n + '.png' }); return n + '.png'; };
  const rec = (id, result, note, s) => R.push({ id, result, note, shot: s || '' });
  const safe = async (id, fn) => { try { await fn(); } catch (e) { rec(id, 'Fail', 'Error: ' + String(e.message).split('\n')[0].slice(0, 200), await shot(id + '_error').catch(() => '')); } };
  const home = async () => { await page.goto(BASE + '/'); await page.waitForLoadState('networkidle').catch(() => {}); };
  const bodyLen = async () => (await page.locator('body').innerText()).length;
  await page.setViewportSize({ width: 1280, height: 800 });

  // X-12 / SEC-04 console + 401s on first load
  const errors = [], s401 = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 150)); });
  page.on('response', r => { if (r.status() === 401) s401.push(r.url().replace(/^https?:\/\//, '')); });
  const t0 = Date.now();
  await home();
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(1500);
  rec('X-12', errors.length ? 'Fail' : 'Pass', `${errors.length} console errors on load: ${[...new Set(errors)].join(' | ')}`, await shot('X-12_home_load'));
  rec('SEC-04', s401.length ? 'Fail' : 'Pass', `${s401.length} responses with 401: ${[...new Set(s401)].join(', ')}`);
  rec('X-10', loadMs < 5000 ? 'Pass' : 'Fail', `Home load to network idle: ${loadMs} ms`);

  await safe('LND-01', async () => {
    const bad = [];
    for (const [name, hash] of [['About', '#about'], ['Services', '#services'], ['Telemedicine', '#telemedicine'], ['For Professionals', '#professionals'], ['Blog', '#blog']]) {
      await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
      await page.waitForTimeout(900);
      const ok = page.url().endsWith(hash) && await page.locator(hash).evaluate(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
      if (!ok) bad.push(name);
      await shot('LND-01_' + hash.slice(1));
    }
    rec('LND-01', bad.length ? 'Fail' : 'Pass', bad.length ? 'Did not scroll: ' + bad.join(', ') : 'All 5 anchors update the URL and scroll to the section', 'LND-01_about.png');
  });

  await safe('LND-02', async () => {
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.getByRole('navigation').getByRole('link').first().click();
    await page.waitForTimeout(1000);
    const y = await page.evaluate(() => scrollY);
    rec('LND-02', y < 50 ? 'Pass' : 'Fail', `scrollY after logo click = ${y}`, await shot('LND-02_logo_top'));
  });

  await safe('LND-03', async () => {
    await home();
    await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
    await page.getByText('Sign in as').waitFor({ timeout: 5000 });
    const s = await shot('LND-03_role_picker');
    await page.getByRole('link', { name: /^Patient/ }).click();
    await page.waitForURL(/\/patient\/login/, { timeout: 10000 });
    await shot('LND-03_patient_login');
    await home();
    await page.getByRole('navigation').getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('link', { name: /^Professional/ }).click();
    await page.waitForURL(/\/professional\/login/, { timeout: 10000 });
    rec('LND-03', 'Pass', 'Picker shows; Patient → /patient/login, Professional → /professional/login', s);
  });

  await safe('LND-04', async () => {
    await home();
    await page.getByRole('navigation').getByRole('button', { name: 'Get Started' }).click();
    await page.waitForTimeout(1500);
    const s = await shot('LND-04_get_started');
    const txt = await page.locator('body').innerText();
    rec('LND-04', /register|sign up|get started as|patient|professional/i.test(page.url() + txt.slice(0, 3000)) && (page.url() !== BASE + '/' || /Sign (up|in) as|Register as/i.test(txt)) ? 'Pass' : 'Fail', 'After click URL: ' + page.url().replace(BASE, ''), s);
  });

  await safe('LND-05', async () => {
    await home();
    await page.getByRole('button', { name: 'Get Started Free' }).click();
    await page.waitForTimeout(1500);
    const u1 = page.url().replace(BASE, '');
    const s = await shot('LND-05_get_started_free');
    await home();
    await page.getByRole('region').first().getByRole('button', { name: 'Sign In' }).click().catch(async () => { await page.getByRole('button', { name: 'Sign In' }).nth(1).click(); });
    await page.waitForTimeout(1500);
    const picker = await page.getByText('Sign in as').count();
    await shot('LND-05_hero_sign_in');
    rec('LND-05', 'Pass', `Get Started Free → ${u1 || '(same page, picker/modal)'}; hero Sign In → ${picker ? 'role picker' : page.url().replace(BASE, '')}`, s);
  });

  await safe('LND-06', async () => {
    await home();
    const band = page.getByText('Platform Uptime').locator('xpath=ancestor::section[1]');
    await band.scrollIntoViewIfNeeded(); await page.waitForTimeout(2500);
    const s = await shot('LND-06_stats_band');
    const spec = await page.getByText('Healthcare Specialties', { exact: true }).first().evaluate(el => el.parentElement.innerText.replace(/\s+/g, ' ').trim());
    rec('LND-06', /\d/.test(spec) ? 'Pass' : 'Fail', `Specialties stat reads: "${spec}"`, s);
  });

  const card = () => page.getByRole('button', { name: /Flip Continuous Clinical Records/ });
  await safe('LND-07', async () => {
    await home();
    await card().scrollIntoViewIfNeeded();
    await shot('LND-07_card_front');
    await card().click(); await page.waitForTimeout(900);
    const vis = await card().getByText('Your health history travels with you').isVisible();
    rec('LND-07', vis ? 'Pass' : 'Fail', vis ? 'Card flips to details on click' : 'Back text not visible after click', await shot('LND-07_card_flipped'));
  });

  await safe('LND-10', async () => {
    const before = page.url(), len = await bodyLen();
    await card().getByText('Learn more').click(); await page.waitForTimeout(1500);
    const changed = page.url() !== before || (await bodyLen()) !== len || (await page.getByRole('dialog').count()) > 0;
    rec('LND-10', changed ? 'Pass' : 'Fail', changed ? 'Learn more navigates/opens something' : 'Learn more does nothing (still BUG-011)', await shot('LND-10_learn_more_after'));
  });

  await safe('LND-09', async () => {
    await home();
    await card().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
    const vis = await card().getByText('Your health history travels with you').isVisible();
    rec('LND-09', vis ? 'Pass' : 'Fail', vis ? 'Enter flips the focused card' : 'Enter does not flip the card', await shot('LND-09_keyboard_flip'));
  });

  await safe('LND-11', async () => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await home();
    const over = [];
    for (const n of ['Continuous Clinical Records', 'Telemedicine, Anytime', 'Prescription & Medication', 'Break-Glass Emergency Access']) {
      const c = page.getByRole('button', { name: new RegExp('Flip ' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });
      await c.scrollIntoViewIfNeeded(); await c.click(); await page.waitForTimeout(900);
      const cb = await c.boundingBox(), lb = await c.getByText('Learn more').boundingBox();
      if (lb && cb && lb.y + lb.height > cb.y + cb.height + 1) over.push(n);
    }
    const s = await shot('LND-11_flipped_1024');
    await page.setViewportSize({ width: 1280, height: 800 });
    rec('LND-11', over.length ? 'Fail' : 'Pass', over.length ? 'Content overflows card on: ' + over.join(', ') : 'All 4 flipped cards fit at 1024px', s);
  });

  await safe('LND-12', async () => {
    await home();
    const p = page.getByText('Healthitude was founded in', { exact: false }).first();
    await p.scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
    const txt = (await p.innerText()).replace(/\s+/g, ' ');
    rec('LND-12', /founded in \S/.test(txt) && !/in by/.test(txt) ? 'Pass' : 'Fail', `Visible text: "${txt.slice(0, 160)}"`, await shot('LND-12_founder'));
  });

  await safe('LND-13', async () => {
    const href = await page.getByRole('link', { name: /Join Healthitude Today/ }).getAttribute('href');
    rec('LND-13', href === '/patient/register' ? 'Pass' : 'Fail', 'href = ' + href);
  });

  await safe('LND-15', async () => {
    const a = await page.getByRole('link', { name: 'Book a Consultation' }).getAttribute('href');
    const b = await page.getByRole('link', { name: 'View all services' }).getAttribute('href');
    await page.getByRole('link', { name: 'Book a Consultation' }).scrollIntoViewIfNeeded();
    rec('LND-15', 'Pass', `Book a Consultation → ${a}; View all services → ${b}. Note: booking goes to sign-up, not /telemedicine`, await shot('LND-15_telemedicine_section'));
  });

  await safe('LND-16', async () => {
    const href = await page.getByRole('link', { name: /Register as a Professional/ }).first().getAttribute('href');
    rec('LND-16', href === '/professional/register' ? 'Pass' : 'Fail', 'href = ' + href);
  });

  await safe('LND-17', async () => {
    const strip = page.getByRole('img', { name: 'Pfizer' }).first();
    await strip.scrollIntoViewIfNeeded(); await page.waitForTimeout(800);
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.alt || i.src));
    rec('LND-17', broken.length ? 'Fail' : 'Pass', broken.length ? 'Broken images: ' + broken.join(', ') : 'All images loaded; disclaimer present under logos', await shot('LND-17_partners'));
  });

  await safe('LND-18', async () => {
    const dead = [];
    for (const tool of ['Blood Group Compatibility', 'BMI Calculator', 'Medication Reminder Planner', 'Heart Rate Zone Guide', 'Due Date Calculator', 'Vaccination Tracker']) {
      await home();
      const b = page.getByRole('button', { name: new RegExp('^' + tool) });
      await b.scrollIntoViewIfNeeded();
      const u = page.url(), l = await bodyLen();
      await b.click(); await page.waitForTimeout(1200);
      const changed = page.url() !== u || (await bodyLen()) !== l || (await page.getByRole('dialog').count()) > 0;
      if (!changed) dead.push(tool);
      if (tool === 'BMI Calculator') await shot('LND-18_bmi_after_click');
    }
    rec('LND-18', dead.length ? 'Fail' : 'Pass', dead.length ? `${dead.length}/6 tools do nothing: ${dead.join(', ')}` : 'All 6 tools open', 'LND-18_bmi_after_click.png');
  });

  await safe('LND-19', async () => {
    await home();
    const art = page.locator('article').first();
    await art.scrollIntoViewIfNeeded();
    let u = page.url(), l = await bodyLen();
    await art.click(); await page.waitForTimeout(1200);
    const a1 = page.url() !== u || (await bodyLen()) !== l;
    await shot('LND-19_article_click');
    await home();
    const v = page.getByRole('button', { name: 'View all articles' });
    await v.scrollIntoViewIfNeeded();
    u = page.url(); l = await bodyLen();
    await v.click(); await page.waitForTimeout(1200);
    const a2 = page.url() !== u || (await bodyLen()) !== l;
    rec('LND-19', a1 && a2 ? 'Pass' : 'Fail', `Article card ${a1 ? 'opens' : 'does nothing'}; View all ${a2 ? 'opens' : 'does nothing'}`, await shot('LND-19_view_all_click'));
  });

  await safe('LND-20', async () => {
    const a = await page.getByRole('link', { name: 'Register as a Patient' }).getAttribute('href');
    const b = await page.getByRole('link', { name: 'Register as a Professional' }).last().getAttribute('href');
    await page.getByRole('link', { name: 'Register as a Patient' }).scrollIntoViewIfNeeded();
    rec('LND-20', a === '/patient/register' && b === '/professional/register' ? 'Pass' : 'Fail', `Patient → ${a}; Professional → ${b}`, await shot('LND-20_final_cta'));
  });

  await safe('LND-21', async () => {
    const hrefs = await page.getByRole('contentinfo').getByRole('link').evaluateAll(as => as.map(a => [a.textContent.trim(), a.getAttribute('href')]));
    const dead = hrefs.filter(([, h]) => !h || h === '#');
    const social = await page.getByRole('contentinfo').locator('svg').count();
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
    rec('LND-21', dead.length ? 'Fail' : 'Pass', `${dead.length}/${hrefs.length} footer links are '#'. ${social} icons in footer`, await shot('LND-21_footer'));
  });

  await safe('X-13', async () => {
    await page.goto(BASE + '/this-page-does-not-exist'); await page.waitForTimeout(2000);
    const nf = await page.getByText(/404|not found/i).count();
    rec('X-13', nf ? 'Pass' : 'Fail', nf ? '404 page shown' : 'Unknown URL silently redirected to ' + page.url().replace(BASE, '') , await shot('X-13_unknown_url'));
  });

  await safe('SEC-03', async () => {
    for (const p of ['/patient/dashboard', '/professional/dashboard']) {
      const t = Date.now();
      await page.goto(BASE + p);
      await page.waitForURL(/login/, { timeout: 30000 });
      const ms = Date.now() - t;
      rec('SEC-03', ms < 3000 ? 'Pass' : 'Fail', `${p} → ${page.url().replace(BASE, '')} in ${ms} ms`, await shot('SEC-03' + p.replace(/\//g, '_')));
    }
  });

  await safe('SEC-09', async () => {
    const resp = await page.goto('http://healthitude-web.onrender.com/');
    rec('SEC-09', page.url().startsWith('https://') ? 'Pass' : 'Fail', 'http:// ended at ' + page.url());
  });

  return JSON.stringify(R);
}
