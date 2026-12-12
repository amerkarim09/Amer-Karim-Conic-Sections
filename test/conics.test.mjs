import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import C from '../lib.js';

const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const libSource = readFileSync(new URL('../lib.js', import.meta.url), 'utf8');

function close(actual, expected, tolerance, what) {
  assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * tolerance,
    `${what}: expected about ${expected}, got ${actual}`);
}

test('the parabola along the x axis and along the y axis', () => {
  const p = C.parabola(2);
  assert.deepEqual(p.focus, [2, 0]);
  assert.equal(p.directrix, 'x = -2');
  assert.equal(p.latusRectum, 8);
  assert.equal(p.eccentricity, 1);
  const up = C.parabolaVertical(3);
  assert.deepEqual(up.focus, [0, 3]);
  assert.equal(up.directrix, 'y = -3');
  assert.equal(up.latusRectum, 12);
  assert.equal(up.axis, 'محور الصادات');
});

test('the ellipse: c, the eccentricity, the directrices and the latus rectum', () => {
  const e = C.ellipse(5, 3);
  close(e.c, 4, 1e-12, 'the focal distance');
  close(e.eccentricity, 0.8, 1e-12, 'the eccentricity');
  close(e.latusRectum, 3.6, 1e-12, 'the latus rectum');
  assert.deepEqual(e.directrices, ['x = -6.25', 'x = 6.25']);
  assert.equal(e.majorAxis, 10);
  assert.equal(e.minorAxis, 6);
  const circle = C.ellipse(4, 3.999999);
  assert.ok(circle.eccentricity < 0.001, 'a nearly equal pair of axes is nearly a circle');
});

test('the hyperbola: c, the eccentricity, the asymptotes and the latus rectum', () => {
  const h = C.hyperbola(3, 4);
  close(h.c, 5, 1e-12, 'the focal distance is the square root of the sum');
  close(h.eccentricity, 5 / 3, 1e-12, 'the eccentricity is above one');
  close(h.latusRectum, 2 * 16 / 3, 1e-12, 'the latus rectum');
  assert.equal(h.asymptotes.length, 2);
  // the directrices and asymptotes are printed as tidy numbers, not 1.7999999999999998
  assert.deepEqual(h.directrices, ['x = -1.8', 'x = 1.8']);
  assert.deepEqual(h.asymptotes, ['y = 1.333333 x', 'y = -1.333333 x']);
  close(h.foci[1][0], 5, 1e-12, 'the focus on the positive side');
  const steep = C.hyperbola(1, 1);
  close(steep.eccentricity, Math.SQRT2, 1e-12, 'the rectangular hyperbola');
});

test('which conic an equation describes', () => {
  assert.equal(C.identify({ a: 1, c: 1 }).kind, 'circle');
  assert.equal(C.identify({ a: 4, c: 4 }).kind, 'circle');
  assert.equal(C.identify({ a: 4, c: 9 }).kind, 'ellipse');
  assert.equal(C.identify({ a: 4, c: -9 }).kind, 'hyperbola');
  assert.equal(C.identify({ a: 0, c: 5 }).kind, 'parabola');
  assert.equal(C.identify({ a: -7, c: 0 }).kind, 'parabola');
  assert.match(C.identify({ a: 4, c: -9 }).reason, /إشارتين مختلفتين/);
  assert.match(C.identify({ a: 1, c: 1 }).reason, /متساويان/);
});

test('the eccentricity of each conic sits where it should', () => {
  assert.equal(C.parabola(1).eccentricity, 1);
  assert.ok(C.ellipse(5, 3).eccentricity < 1);
  assert.ok(C.hyperbola(3, 4).eccentricity > 1);
  // the ellipse's c comes from a difference, the hyperbola's from a sum
  assert.ok(C.ellipse(5, 3).c < 5);
  assert.ok(C.hyperbola(3, 4).c > 4);
});

test('describe reaches the right constructor', () => {
  assert.equal(C.describe('ellipse', { a: 5, b: 3 }).kind, 'ellipse');
  assert.equal(C.describe('hyperbola', { a: 3, b: 4 }).kind, 'hyperbola');
  assert.equal(C.describe('parabola', { a: 2 }).kind, 'parabola');
  assert.equal(C.describe('parabola-vertical', { a: 2 }).axis, 'محور الصادات');
  assert.deepEqual(C.describe('parabola', { a: 2 }).focus, [2, 0]);
});

test('what the tool refuses instead of guessing', () => {
  assert.throws(() => C.parabola(0), /أكبر من صفر/);
  assert.throws(() => C.parabola(-2), /أكبر من صفر/);
  assert.throws(() => C.parabolaVertical('abc'), /لازم يكون رقم/);
  assert.throws(() => C.ellipse(3, 5), /الأكبر أكبر من الأصغر/);
  assert.throws(() => C.ellipse(4, 4), /الأكبر أكبر من الأصغر/);
  assert.throws(() => C.hyperbola(0, 4), /أكبر من صفر/);
  assert.throws(() => C.identify({ a: 0, c: 0 }), /مش قطع مخروطي/);
  assert.throws(() => C.describe('دائرة', { a: 1 }), /نوع غير معروف/);
});

test('the library on its own with no module around it, and the page wired to it', () => {
  const sandbox = {};
  vm.runInNewContext(libSource, sandbox);
  assert.ok(sandbox.Conics, 'the global was not defined in a bare context');
  const bare = sandbox.Conics;
  close(bare.ellipse(5, 3).c, 4, 1e-12, 'the same answer either way');
  assert.equal(bare.identify({ a: 4, c: -9 }).kind, 'hyperbola');

  assert.match(page, /src="lib\.js"/);
  assert.match(page, /Amer Karim/);
  assert.match(page, /window\.Conics/);
  assert.match(page, /class="ltr"/);
  assert.match(page, /unicode-bidi/);
  assert.match(page, /dir="rtl"/);
  const used = new Set();
  for (const m of page.matchAll(/\bC\.([A-Za-z]+)\(/g)) used.add(m[1]);
  assert.ok(used.size >= 4, 'the page barely calls the library');
  for (const name of used) {
    assert.equal(typeof C[name], 'function', `the page calls C.${name} and the library has no such function`);
  }
  for (const id of ['paraout', 'ellout', 'hypout', 'idout']) {
    assert.match(page, new RegExp('id="' + id + '"'), `the page has no ${id} box`);
  }
  const cells = [...page.matchAll(/ltr\([^;\n]*\)/g)].map((m) => m[0]);
  assert.ok(cells.length >= 3, 'the page prints too few values');
  for (const cell of cells) {
    assert.doesNotMatch(cell, /ltr\(f\([^)]*\)\)\s*\+ '/, `a unit sits outside its span: ${cell}`);
  }
});