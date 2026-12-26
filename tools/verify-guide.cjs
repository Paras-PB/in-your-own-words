// Offline release checks. Requires Playwright and its headless Chromium.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const root = path.resolve(__dirname, '..');
  const preview = process.env.GUIDE_PREVIEW;
  const url = pathToFileURL(path.join(root, 'docs/index.html')).href;
  const prompt = fs.readFileSync(path.join(root, 'in-your-own-words/prompt.txt'), 'utf8')
    .replaceAll('\r\n', '\n').trim();
  const zipPath = path.join(root, 'in-your-own-words.zip');
  const builtZip = fs.existsSync(zipPath) ? fs.readFileSync(zipPath) : null;
  const browser = await chromium.launch({
    headless: true, executablePath: process.env.CHROMIUM_PATH || undefined,
    downloadsPath: preview || undefined,
  });
  try {
    for (const width of [1440, 1024, 821, 768, 390, 320]) {
      const context = await browser.newContext({
        viewport: { width, height: 940 }, offline: true, acceptDownloads: true,
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
      // Simulate clipboard permission without touching the tester's real clipboard.
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', { value: {
          async writeText(text) {
            if (window.mockDenied) throw new Error('Permission denied');
            window.mockCopied = text;
          }
        }});
      });
      await page.goto(url);
      for (const lang of ['en', 'zh-CN']) {
        await page.locator('[data-locale="' + lang + '"]').click();
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.locator('h1:visible').count(), 1);
        assert.equal(await page.locator('.card h3:visible').count(), 2);
        if (preview && [1440, 821, 390, 320].includes(width)) {
          await page.screenshot({ path: path.join(preview, lang + width + '.png'), fullPage: true });
        }
        await page.locator('#copy').click();
        assert.equal(await page.evaluate(() => window.mockCopied), prompt);
        await page.evaluate(() => { window.mockDenied = true; });
        await page.locator('#copy').click();
        assert.equal(await page.evaluate(() => getSelection().toString()), prompt);
        await page.evaluate(() => {
          window.mockDenied = false;
          window.mockCopied = '';
          getSelection().removeAllRanges();
          for (const el of document.querySelectorAll('details')) el.open = true;
        });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          'content overflow at ' + width + ' ' + lang);
        await page.evaluate(() => {
          for (const el of document.querySelectorAll('details')) el.open = false;
          window.scrollTo(0, 0);
        });
        const [download] = await Promise.all([
          page.waitForEvent('download', { timeout: 6000 }),
          page.locator('#download').click()
        ]);
        assert.equal(download.suggestedFilename(), 'in-your-own-words.zip');
        const downloaded = fs.readFileSync(await download.path());
        const checksum = await page.locator('footer code').textContent();
        assert.equal(createHash('sha256').update(downloaded).digest('hex'), checksum);
        if (builtZip) assert.deepEqual(downloaded, builtZip);
      }
      assert.deepEqual(errors, []);
      console.log(width + ' px, English and Chinese, copy and fallback, downloaded ZIP verified');
      await context.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
