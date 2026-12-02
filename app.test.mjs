import assert from 'node:assert/strict';
import { test } from 'node:test';
import { measureShadow } from './app.mjs';

test('45 degrees gives equal stick height and shadow length', () => {
  const result = measureShadow(2, 45);
  assert.ok(Math.abs(result.length - 2) < 1e-12);
  assert.ok(Math.abs(result.ray - 2 * Math.sqrt(2)) < 1e-12);
});

test('lowering the sun lengthens the shadow', () => {
  assert.ok(measureShadow(2, 15).length > measureShadow(2, 70).length);
});

test('doubling stick height doubles its shadow at a fixed angle', () => {
  assert.equal(measureShadow(4, 37).length, 2 * measureShadow(2, 37).length);
});

test('rejects values outside the modeled range', () => {
  assert.throws(() => measureShadow(1, 0), RangeError);
  assert.throws(() => measureShadow(NaN, 30), RangeError);
});
