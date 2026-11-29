// Renders page.html (1024x1024) to entry.png (JPEG bytes, q82) and small previews.
// Usage: node render.mjs — run from the repo directory.
import { chromium } from 'playwright-core';
import { statSync } from 'node:fs';

const SHELL = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = await chromium.launch({ executablePath: SHELL });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + process.cwd() + '/page.html', { waitUntil: 'load' });
await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 20000 });
await page.waitForTimeout(200);
await page.screenshot({ path: 'entry.png', type: 'jpeg', quality: 82 });
await page.screenshot({ path: 'preview-512.jpg', type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
await browser.close();
for (const f of ['entry.png', 'preview-512.jpg']) {
  const s = statSync(f);
  console.log(f, s.size, 'bytes');
}
