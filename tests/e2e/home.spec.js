import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

const widths = [390, 768, 1440];
const scrollStops = [0, 15, 30, 50, 70, 100];

test('home headlines stay unique, readable, and the scene fits its viewport', async ({ browser }) => {
  test.setTimeout(120000);
  const errors = [];
  const out = path.resolve('artifacts/home-qa');
  await fs.mkdir(out, { recursive: true });

  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(`${width}px: ${error.message}`));
    await page.goto('/#/');
    await page.locator('#home-title').waitFor();
    await page.waitForTimeout(2200);
    expect(await page.getByRole('heading', { name: 'Choose it well. Play it hard.' }).count()).toBe(1);
    expect(await page.locator('.sport-tile').count()).toBe(7);

    for (const stop of scrollStops) {
      await page.evaluate(percent => {
        const max = document.documentElement.scrollHeight - innerHeight;
        window.scrollTo(0, max * percent / 100);
      }, stop);
      await page.waitForTimeout(500);
      const diagnostics = await page.evaluate(() => {
        const scene = document.querySelector('.ball-scene');
        const canvas = scene?.querySelector('canvas');
        const headings = [...document.querySelectorAll('.shop-home h1,.shop-home h2,.shop-home h3')]
          .filter(el => el.getClientRects().length)
          .map(el => { const r=el.getBoundingClientRect(); return { text:el.textContent.trim(), x:r.x, y:r.y, right:r.right, bottom:r.bottom }; });
        const overflow = document.documentElement.scrollWidth > innerWidth;
        return { overflow, scene: scene?.dataset.scene, canvas: canvas ? { cssWidth: canvas.clientWidth, cssHeight: canvas.clientHeight, intrinsicWidth: canvas.width, intrinsicHeight: canvas.height } : null, headings };
      });
      expect(diagnostics.overflow, `${width}px at ${stop}%: horizontal overflow`).toBe(false);
      for (let i=0;i<diagnostics.headings.length;i++) for (let j=i+1;j<diagnostics.headings.length;j++) {
        const a=diagnostics.headings[i], b=diagnostics.headings[j];
        const overlap=Math.max(0,Math.min(a.right,b.right)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y));
        expect(overlap, `${width}px at ${stop}%: overlapping headings: ${a.text} / ${b.text}`).toBeLessThan(2);
      }
      if (diagnostics.canvas) {
        expect(Math.abs(diagnostics.canvas.cssWidth-width)).toBeLessThanOrEqual(1);
        expect(Math.abs(diagnostics.canvas.cssHeight-900)).toBeLessThanOrEqual(1);
        expect(Math.abs(diagnostics.canvas.intrinsicWidth/diagnostics.canvas.intrinsicHeight-width/900)).toBeLessThan(.02);
      }
      await page.screenshot({ path: path.join(out, `${width}-${stop}.png`), fullPage: false });
    }
    await context.close();
  }
  expect(errors).toEqual([]);
});

test('the WebGL canvas uses viewport dimensions and preserves camera aspect', async ({ browser }) => {
  test.setTimeout(60000);
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#/');
  await page.locator('.ball-canvas canvas').waitFor({ state: 'visible', timeout: 15000 });
  const bounds = await page.locator('.ball-canvas canvas').evaluate(canvas => ({ cssWidth: canvas.clientWidth, cssHeight: canvas.clientHeight, width: canvas.width, height: canvas.height }));
  expect(bounds.cssWidth).toBe(1440);
  expect(bounds.cssHeight).toBe(900);
  expect(Math.abs(bounds.width / bounds.height - 1440 / 900)).toBeLessThan(.02);
  await page.screenshot({ path: path.resolve('artifacts/home-qa/1440-webgl-hero.png'), fullPage: false });
  expect(errors).toEqual([]);
  await page.close();
  await context.close();
});
