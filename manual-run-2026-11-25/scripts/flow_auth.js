async page => {
  const B = 'https://healthitude-web.onrender.com';
  const DIR = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const R = []; const shot = async n => { await page.screenshot({ path: DIR + n + '.png' }); return n + '.png'; };
  const rec = (id, result, note, s) => R.push({ id, result, note, shot: s || '' });
  const go = async p => { await page.goto(B + p, { waitUntil: 'domcontentloaded', timeout: 90000 }); await page.waitForTimeout(1500); };
  const safe = async (id, fn) => { try { await fn(); } catch (e) { rec(id, 'Error', String(e.message).split('\n')[0].slice(0, 180), await shot(id + '_error').catch(() => '')); } };
  const body = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const bodyLen = async () => (await page.locator('body').innerText()).length;
  await page.setViewportSize({ width: 1280, height: 800 });

  await safe('AUTH-02', async () => {
    await go('/patient/login');
    await page.locator('form button, button').filter({ hasText: /^Sign In$/ }).last().click();
    await page.waitForTimeout(1000);
    const t = await body();
    const msg = (t.match(/(Please enter[^.]*\.|Sign in failed[^.]*)/g) || []).join(' | ');
    rec('AUTH-02', /Sign in failed/i.test(t) ? 'Fail' : (msg ? 'Pass' : 'Fail'), 'Message: ' + (msg || '(none)') + '. Errors are one banner, not per field', await shot('AUTH-02_empty_submit'));
  });

  await safe('AUTH-03', async () => {
    await go('/patient/login');
    await page.getByPlaceholder('you@example.com').fill('abc');
    await page.locator('button').filter({ hasText: /^Sign In$/ }).last().click();
    await page.waitForTimeout(1000);
    const valid = await page.getByPlaceholder('you@example.com').evaluate(e => e.validationMessage);
    const t = await body();
    rec('AUTH-03', 'Pass', `Browser validation: "${valid}". Banner: ${(t.match(/Please enter[^.]*\./) || ['none'])[0]} (password left empty, nothing sent)`, await shot('AUTH-03_bad_email'));
  });

  await safe('AUTH-07', async () => {
    const res = [];
    for (const p of ['/patient/login', '/professional/login']) {
      await go(p);
      const u = page.url(), l = await bodyLen();
      await page.getByRole('button', { name: 'Forgot your password?' }).click(); await page.waitForTimeout(1500);
      const changed = page.url() !== u || (await bodyLen()) !== l || (await page.getByRole('dialog').count()) > 0;
      res.push(`${p}: ${changed ? 'opens something' : 'does nothing'}`);
      await shot('AUTH-07' + p.replace(/\//g, '_') + '_forgot');
    }
    rec('AUTH-07', res.some(r => r.includes('nothing')) ? 'Fail' : 'Pass', res.join('; '), 'AUTH-07_patient_login_forgot.png');
  });

  await safe('AUTH-08', async () => {
    await go('/patient/login');
    await page.getByRole('button', { name: 'Register', exact: true }).click(); await page.waitForTimeout(1000);
    const u1 = page.url().replace(B, '');
    await page.getByRole('button', { name: 'Sign In', exact: true }).first().click(); await page.waitForTimeout(1000);
    const u2 = page.url().replace(B, '');
    await page.getByRole('link', { name: 'Wrong portal?' }).click(); await page.waitForTimeout(1500);
    const u3 = page.url().replace(B, '') || '/';
    rec('AUTH-08', u1.includes('register') && u2.includes('login') && u3 === '/' ? 'Pass' : 'Fail', `Register toggle → ${u1}; Sign In toggle → ${u2}; Wrong portal → ${u3}`, await shot('AUTH-08_wrong_portal'));
  });

  await safe('AUTH-09', async () => {
    await go('/professional/login');
    await shot('AUTH-09_before');
    const res = [];
    for (const role of ['Doctor', 'Nurse', 'Pharmacist', 'Administrator']) {
      await page.getByRole('button', { name: role, exact: true }).click(); await page.waitForTimeout(500);
      const email = await page.getByPlaceholder('you@example.com').inputValue();
      const pwFilled = (await page.locator('input[type=password]').inputValue()).length > 0;
      res.push(`${role}: email "${email ? email.replace(/(.).*(@.*)/, '$1***$2') : ''}", password ${pwFilled ? 'FILLED' : 'empty'}`);
      if (role === 'Administrator') await shot('AUTH-09_admin_selected');
    }
    const filled = res.some(r => r.includes('FILLED') || !r.includes('""'));
    rec('AUTH-09', filled ? 'Fail' : 'Pass', res.join('; ') + '. Sign In was NOT clicked. Administrator option still offered on a public page', 'AUTH-09_admin_selected.png');
  });

  await safe('AUTH-14', async () => {
    const r = [];
    for (const p of ['/patient/login', '/professional/login']) {
      await go(p);
      const info = await page.locator('input').evaluateAll(es => es.filter(e => e.type !== 'file').map(e => ({ t: e.type, id: e.id, ac: e.autocomplete, lab: !!(e.labels && e.labels.length) })));
      r.push(`${p}: ` + info.map(i => `${i.t}(label ${i.lab ? 'linked' : 'NOT linked'}, autocomplete "${i.ac || ''}")`).join(', '));
    }
    rec('AUTH-14', r.join(' ').includes('NOT linked') || r.join(' ').includes('autocomplete ""') ? 'Fail' : 'Pass', r.join('; '));
  });

  await safe('AUTH-15', async () => {
    await go('/professional/login');
    const t = await body();
    rec('AUTH-15', /select an administrator account/i.test(t) ? 'Fail' : 'Pass', /select an administrator account/i.test(t) ? "Subtitle still says '…or select an administrator account.'" : 'Copy changed', await shot('AUTH-15_pro_login_copy'));
  });

  await safe('SEC-06', async () => {
    await go('/professional/login');
    const found = await page.evaluate(async () => {
      const src = [...document.scripts].map(s => s.src).filter(Boolean);
      const out = [];
      for (const s of src) {
        const js = await fetch(s).then(r => r.text());
        const emails = [...new Set(js.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi) || [])].filter(e => !/example\.com|sentry|w3\.org/i.test(e));
        const pw = (js.match(/password\s*:\s*`[^`]{4,40}`/gi) || []).slice(0, 5);
        out.push({ emails: emails.slice(0, 15), pwLiterals: pw.length });
      }
      return out;
    });
    const emails = found.flatMap(f => f.emails), pw = found.reduce((a, f) => a + f.pwLiterals, 0);
    rec('SEC-06', emails.length || pw ? 'Fail' : 'Pass', `Emails in the JS bundle: ${emails.length ? emails.map(e => e.replace(/(.).*(@.*)/, '$1***$2')).join(', ') : 'none'}; hard-coded password literals: ${pw}`);
  });

  // ---------- Patient sign-up step 1 (no password typed, nothing submitted) ----------
  await safe('REGP-01', async () => {
    await go('/patient/register');
    await shot('REGP-00_step1_fresh');
    await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(1000);
    const t = await body();
    const step = (t.match(/Step \d of 5/) || [''])[0];
    const errs = await page.locator('p, span, div').filter({ hasText: /required|enter|valid|please/i }).evaluateAll(es => [...new Set(es.filter(e => e.children.length === 0).map(e => e.innerText.trim()))].slice(0, 12));
    rec('REGP-01', step === 'Step 1 of 5' && errs.length ? 'Pass' : 'Fail', `Stayed on ${step}. Messages: ${errs.join(' | ') || '(none)'}`, await shot('REGP-01_empty_continue'));
  });

  await safe('REGP-02', async () => {
    await page.getByPlaceholder('Ama', { exact: true }).fill('123');
    await page.getByPlaceholder('Mensah', { exact: true }).fill('<b>x</b>');
    await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(800);
    const t = await body();
    const flagged = /name[^.]{0,60}(letters|invalid|only)/i.test(t);
    rec('REGP-02', flagged ? 'Pass' : 'Fail', flagged ? 'Digits/HTML in names rejected' : "No name-specific error for '123' / '<b>x</b>'", await shot('REGP-02_names'));
  });

  await safe('REGP-03', async () => {
    const dob = page.locator('input[type=date]');
    await dob.fill('2030-01-01');
    await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(800);
    const t1 = await body();
    const fut = /(future|valid date|date of birth[^.]{0,40}(invalid|cannot))/i.test(t1);
    await shot('REGP-03_dob_future');
    await dob.fill('1890-01-01');
    await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(800);
    const t2 = await body();
    const old = /(valid date|too old|age|cannot be before|date of birth[^.]{0,40}(invalid))/i.test(t2);
    rec('REGP-03', fut && old ? 'Pass' : 'Fail', `Future date ${fut ? 'rejected' : 'NOT rejected'}; 1890 ${old ? 'rejected' : 'NOT rejected'}`, await shot('REGP-03_dob_1890'));
  });

  await safe('REGP-04', async () => {
    await go('/patient/register');
    const v = await page.getByRole('combobox').first().inputValue();
    rec('REGP-04', v === '' ? 'Pass' : 'Fail', `Sex starts as "${v}"`, await shot('REGP-04_sex_default'));
  });

  await safe('REGP-05', async () => {
    const e = page.getByPlaceholder('ama@example.com');
    const r = [];
    for (const val of ['ama@', 'ama@example']) {
      await e.fill(val); await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(700);
      const t = await body(); const vm = await e.evaluate(x => x.validationMessage);
      r.push(`'${val}': ${/valid email|email[^.]{0,30}invalid/i.test(t) || vm ? 'rejected' : 'accepted'}`);
    }
    rec('REGP-05', r.every(x => x.includes('rejected')) ? 'Pass' : 'Fail', r.join('; '), await shot('REGP-05_email'));
  });

  await safe('REGP-06', async () => {
    const ph = page.getByPlaceholder(/\+23\d/);
    const placeholder = await ph.getAttribute('placeholder');
    await ph.fill('abcdef'); await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(700);
    const t = await body(); const v = await ph.inputValue();
    const rej = /valid phone|phone[^.]{0,40}(invalid|digits)/i.test(t) || v === '';
    rec('REGP-06', rej && !placeholder.startsWith('+233') ? 'Pass' : 'Fail', `'abcdef' ${rej ? 'rejected' : 'accepted (field holds "' + v + '")'}; placeholder is "${placeholder}"`, await shot('REGP-06_phone_letters'));
  });

  await safe('REGP-08', async () => {
    const c = page.locator('input[type=password]').nth(1);
    const dis = await c.isDisabled(), ro = await c.evaluate(e => e.readOnly);
    rec('REGP-08', dis || ro ? 'Pass' : 'Fail', `Confirm-password field is ${dis ? 'disabled' : ro ? 'read-only' : 'editable'} before a password is typed (mismatch check needs a password: not run on production)`);
  });

  await safe('REGP-09', async () => {
    const U = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/upl/'; // sample upload files (not included)
    const fi = page.locator('input[type=file]');
    const accept = await fi.getAttribute('accept');
    await fi.setInputFiles(U + 'qa-small.pdf'); await page.waitForTimeout(800);
    const t = await body();
    const rejected = /(JPG|PNG)[^.]{0,40}(only|allowed)|not supported|invalid file/i.test(t.replace('Optional · JPG or PNG · Max 2 MB', ''));
    await shot('REGP-09_photo_pdf');
    await fi.setInputFiles(U + 'qa-big.pdf'); await page.waitForTimeout(800);
    const t2 = await body();
    const big = /(too large|exceeds|2 ?MB)/i.test(t2.replace('Optional · JPG or PNG · Max 2 MB', ''));
    rec('REGP-09', rejected && big ? 'Pass' : 'Fail', `accept="${accept}"; PDF as photo ${rejected ? 'rejected' : 'not rejected'}; 12 MB file ${big ? 'rejected' : 'not rejected'}`, await shot('REGP-09_photo_12mb'));
  });

  // ---------- Professional sign-up ----------
  await safe('REGR-01', async () => {
    await go('/professional/register');
    const vals = await page.locator('input:not([type=file]):not([type=password])').evaluateAll(es => es.map(e => (e.placeholder || e.type) + '=' + JSON.stringify(e.value)));
    const filled = vals.filter(v => !v.endsWith('=""'));
    rec('REGR-01', filled.length ? 'Fail' : 'Pass', filled.length ? 'Pre-filled on load: ' + filled.join(', ') : 'All fields empty on load', await shot('REGR-01_fresh'));
  });

  await safe('REGR-02', async () => {
    const n = await page.getByRole('button', { name: 'Administrator', exact: true }).count();
    rec('REGR-02', n ? 'Fail' : 'Pass', n ? 'Administrator is still a public sign-up category' : 'Only Doctor/Nurse/Pharmacist offered', 'REGR-01_fresh.png');
  });

  await safe('REGR-03', async () => {
    await page.getByPlaceholder('Kofi', { exact: true }).fill('QA');
    await page.getByRole('button', { name: 'Nurse', exact: true }).click(); await page.waitForTimeout(600);
    const kept = await page.getByPlaceholder('Kofi', { exact: true }).inputValue();
    const notice = ((await body()).match(/Registering as[^.]*\./) || [''])[0];
    rec('REGR-03', 'Pass', `After switching to Nurse the first name is ${kept === 'QA' ? 'kept' : 'cleared'}; notice reads "${notice}"`, await shot('REGR-03_switch_nurse'));
  });

  await safe('REGR-04', async () => {
    const ph = page.getByPlaceholder(/\+23\d/);
    await ph.fill('abcdef'); await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(700);
    const t = await body();
    rec('REGR-04', /valid phone|phone[^.]{0,40}(invalid|digits)/i.test(t) ? 'Pass' : 'Fail', /valid phone/i.test(t) ? 'Letters rejected' : "Phone 'abcdef' gets no phone error", await shot('REGR-04_phone_letters'));
  });

  await safe('REGR-07', async () => {
    const ariaText = await page.getByText(/Registering as/).first().evaluate(e => e.textContent.replace(/\s+/g, ' '));
    rec('REGR-07', /Registering as \w/.test(ariaText) ? 'Pass' : 'Fail', `Text content: "${ariaText.slice(0, 200)}"`, await shot('REGR-07_pending_copy'));
  });

  return JSON.stringify(R);
}
