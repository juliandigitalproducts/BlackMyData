'use strict';

/**
 * Static UI smoke test: switches between the four main tabs by keyboard at 320, 375, 768, 1280 and 1920 px wide.
 * For each tab it checks the active panel and content, looks for horizontal overflow, and fails on any request
 * that goes to a server other than the local test server.
 * Run: node tests/e2e/static_ui.js   (CHROME_PATH / HEADED are honoured by launchBrowser)
 */

const assert = require('node:assert/strict');
const { startServer, launchBrowser, guardNetwork, watchErrors, openApp } = require('../browser/lib');

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 },
];

const PANELS = { batch: '#dropzone', editor: '#editorFileName', settings: '#settingsStrengthSelect', about: '.privacy-hero-header' };

async function checkPanel(page, name, label) {
  const panel = page.locator('#tab-' + name);
  await panel.waitFor({ state: 'visible', timeout: 5000 });
  assert.equal(await page.locator('.tab-content:visible').count(), 1, label);
  assert.equal(await page.locator('button.tab-btn.active').getAttribute('data-tab'), name, label);
  assert.ok(await panel.locator(PANELS[name]).isVisible(), label + ': required content missing');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 1, label + ': horizontal overflow of ' + overflow + 'px');
}

async function runViewport(browser, url, viewport) {
  const vpLabel = `${viewport.width}x${viewport.height}`;
  const context = await browser.newContext({ viewport, serviceWorkers: 'block' });
  const net = await guardNetwork(context, url);
  const page = await context.newPage();
  const errors = watchErrors(page);

  try {
    if (viewport.width === 320) {
      await page.goto(url);
      const wizard = page.locator('#setupWizardModal');
      await wizard.waitFor({ state: 'visible' });
      const controls = wizard.locator('.wizard-header button, .wizard-step-dot');
      assert.equal(await controls.count(), 5);
      assert.ok(await controls.evaluateAll(items => items.every(el => {
        const rect = el.getBoundingClientRect();
        return rect.left >= 0 && rect.right <= innerWidth && el.scrollWidth <= el.clientWidth + 1;
      })), 'setup step labels and close button must fit on small phones');
    }
    await openApp(page, url);

    const brand = page.locator('h1.brand-title');
    await brand.waitFor({ state: 'visible', timeout: 10000 });
    assert.equal((await brand.textContent()).trim(), 'BlackMyData', `${vpLabel}: brand title text`);
    await checkPanel(page, 'batch', vpLabel);
    for (const name of ['editor', 'settings', 'about', 'batch']) {
      const button = page.locator('button[data-tab="' + name + '"].tab-btn');
      await button.press('Enter');
      await checkPanel(page, name, vpLabel + ' ' + name);
    }
    const picker = page.locator('#dropzone');
    assert.equal(await picker.evaluate(el => el.tabIndex), 0, 'file picker must be keyboard accessible');
    const [chooser] = await Promise.all([
      page.waitForEvent('filechooser', { timeout: 4000 }),
      picker.press('Enter'),
    ]);
    assert.ok(chooser.isMultiple());
    await chooser.setFiles([]);
    assert.equal(page.url().startsWith(new URL(url).origin), true, `${vpLabel}: navigated away from app (${page.url()})`);
    assert.deepEqual(net.external, [], `${vpLabel}: external requests:\n  ${net.external.join('\n  ')}`);
    assert.deepEqual(errors, [], `${vpLabel}: console/page errors:\n  ${errors.join('\n  ')}`);
    console.log(`ok   ${vpLabel}`);
  } finally {
    await context.close();
  }
}

async function main() {
  const { url, server } = await startServer();
  let browser;
  let failures = 0;
  try {
    browser = await launchBrowser();
    for (const viewport of VIEWPORTS) {
      try {
        await runViewport(browser, url, viewport);
      } catch (err) {
        failures++;
        console.error(`FAIL ${viewport.width}x${viewport.height}: ${err && err.message ? err.message : err}`);
      }
    }
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(() => resolve()));
  }
  if (failures) {
    console.error(`${failures} of ${VIEWPORTS.length} viewport(s) failed`);
    process.exitCode = 1;
  } else {
    console.log(`all ${VIEWPORTS.length} viewports passed`);
  }
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exitCode = 1;
});
