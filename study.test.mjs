import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleSettings, scenarioValue } from './app.mjs';

test('samples cover endpoints and stay on the input grid', () => {
  assert.deepEqual(sampleSettings(0.1,0.4,0.1), [0.1,0.2,0.3,0.4]);
  assert.deepEqual(sampleSettings(1,1,1), [1]);
  assert.deepEqual(sampleSettings(1,5,0), []);
  const wide = sampleSettings(0,255,1);
  assert.equal(wide.length,7);
  assert.equal(wide.at(-1),255);
  assert.ok(wide.every(Number.isInteger));
});

test('Shadow length (m) at a reference setting', () => {
  const actual = scenarioValue(45,{height:3});
  assert.ok(Math.abs(actual - (3)) < 1e-9, String(actual));
});
