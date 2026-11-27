async page => {
  const B = 'https://healthitude-web.onrender.com';
  const DIR = 'C:/Users/Sandy Star/Downloads/healthitude-playwright-suite/manual-run-2026-11-25/screens/';
  const R = []; const shot = async (n, full) => { await page.screenshot({ path: DIR + n + '.png', fullPage: !!full }); return n + '.png'; };
  const rec = (id, result, note, s) => R.push({ id, result, note, shot: s || '' });
  const safe = async (id, fn) => { try { await fn(); } catch (e) { rec(id, 'Error', String(e.message).split('\n')[0].slice(0, 180), await shot(id + '_error').catch(() => '')); } };
  const go = async p => { await page.goto(B + p, { waitUntil: 'domcontentloaded', timeout: 90000 }); await page.waitForTimeout(1800); };

  await safe('X-03', async () => {
    const res = [];
    for (const w of [375, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width: w, height: w < 800 ? 900 : 800 });
      for (const p of ['/', '/telemedicine', '/patient/register', '/professional/login']) {
        await go(p);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > w) res.push(`${p} @${w}px scrolls sideways (${sw}px)`);
        if (w === 375 || w === 768) await shot(`X-03_${w}${p.replace(/\//g, '_') || '_home'}`);
      }
    }
    rec('X-03', res.length ? 'Fail' : 'Pass', res.length ? res.join('; ') : 'No sideways scroll on /, /telemedicine, /patient/register, /professional/login at 375/768/1024/1280/1440', 'X-03_375_.png');
  });

  await safe('X-04', async () => {
    await page.setViewportSize({ width: 375, height: 812 });
    await go('/');
    await page.getByRole('button', { name: 'Toggle navigation menu' }).click(); await page.waitForTimeout(700);
    await shot('X-04_menu_open');
    await page.getByRole('link', { name: 'Blog' }).filter({ visible: true }).first().click(); await page.waitForTimeout(1200);
    const closed = !(await page.getByRole('link', { name: 'For Professionals' }).filter({ visible: true }).count());
    rec('X-04', page.url().endsWith('#blog') && closed ? 'Pass' : 'Fail', `Menu opens; Blog → ${page.url().replace(B, '')}; menu ${closed ? 'closes' : 'stays open'}`, await shot('X-04_after_blog'));
  });

  await safe('X-02', async () => {
    await page.setViewportSize({ width: 375, height: 812 });
    await go('/patient/register');
    const small = await page.locator('input:not([type=file]), select, textarea').evaluateAll(es => es.filter(e => parseFloat(getComputedStyle(e).fontSize) < 16).map(e => e.placeholder || e.type));
    rec('X-02', small.length ? 'Fail' : 'Pass', small.length ? `${small.length} inputs under 16px font (iOS Safari will zoom on focus): ${small.slice(0, 6).join(', ')}` : 'All inputs ≥16px', await shot('X-02_register_mobile'));
  });

  await safe('X-05', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await go('/');
    const stops = [];
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      stops.push(await page.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); const ring = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== 'none'; return { n: (a.getAttribute('aria-label') || a.innerText || a.tagName).trim().slice(0, 30), ring }; }));
      if (i === 6) await shot('X-05_focus_tab7');
    }
    const noRing = stops.filter(s => !s.ring).map(s => s.n);
    rec('X-05', noRing.length ? 'Fail' : 'Pass', `First 25 Tab stops: ${stops.map(s => s.n).join(' › ')}. ${noRing.length ? 'No visible focus style on: ' + [...new Set(noRing)].slice(0, 8).join(', ') : 'All show a focus style'}`, 'X-05_focus_tab7.png');
  });

  await safe('X-09', async () => {
    await go('/');
    const noAlt = await page.evaluate(() => [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src.split('/').pop().slice(0, 40)));
    rec('X-09', noAlt.length ? 'Fail' : 'Pass', noAlt.length ? `${noAlt.length} images without alt: ${noAlt.slice(0, 5).join(', ')}` : 'Every image has an alt attribute');
  });

  await safe('X-08', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await go('/');
    const anim = await page.evaluate(() => { const el = document.querySelector('img[alt="Pfizer"]')?.closest('div[class*=animate], div[style*=animation]') || document.querySelector('img[alt="Pfizer"]')?.parentElement?.parentElement; const s = el && getComputedStyle(el); return s ? s.animationName + ' ' + s.animationPlayState : 'n/a'; });
    const running = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
    await page.emulateMedia({ reducedMotion: null });
    rec('X-08', running ? 'Fail' : 'Pass', `With prefers-reduced-motion: ${running} animations still running (marquee: ${anim})`);
  });

  await safe('X-07', async () => {
    await go('/');
    const low = await page.evaluate(() => {
      const lum = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b] = m.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const bg = el => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && !c.includes('rgba(0, 0, 0, 0)') && c !== 'transparent' && !getComputedStyle(el).backgroundImage.includes('gradient')) return c; if (getComputedStyle(el).backgroundImage !== 'none') return null; el = el.parentElement; } return 'rgb(255,255,255)'; };
      const out = [];
      document.querySelectorAll('p, span, a, li, button, h1, h2, h3, small').forEach(e => {
        if (!e.innerText || e.children.length || !e.offsetParent) return;
        const b = bg(e); if (!b) return;
        const L1 = lum(getComputedStyle(e).color), L2 = lum(b); if (L1 == null || L2 == null) return;
        const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const big = parseFloat(getComputedStyle(e).fontSize) >= 24;
        if (ratio < (big ? 3 : 4.5)) out.push(e.innerText.trim().slice(0, 35) + ' (' + ratio.toFixed(1) + ')');
      });
      return [...new Set(out)];
    });
    rec('X-07', low.length ? 'Fail' : 'Pass', low.length ? `${low.length} text items below WCAG AA on solid backgrounds, e.g. ${low.slice(0, 6).join('; ')}` : 'No low-contrast text found on solid backgrounds (gradient/image backgrounds not checked)');
  });

  return JSON.stringify(R);
}
