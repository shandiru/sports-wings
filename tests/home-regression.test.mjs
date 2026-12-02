import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [home, animations] = await Promise.all([
  readFile(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/animations.js', import.meta.url), 'utf8'),
]);

test('home statement exists once and keeps its phrase in one heading', () => {
  assert.equal((home.match(/className="home-statement/g) ?? []).length, 1);
  assert.equal((home.match(/Choose it well\./g) ?? []).length, 1);
  assert.match(home, /<h2 id="statement-title">Choose it well\.<br\/><span>Play it hard\.<\/span><\/h2>/);
});

test('statement pin is configured once and GSAP context cleanup reverts it', () => {
  assert.equal((animations.match(/pin:\s*true/g) ?? []).length, 1);
  assert.match(animations, /return\s*\(\)\s*=>\s*ctx\.revert\(\)/);
  assert.match(animations, /media\.revert\(\)/);
});
