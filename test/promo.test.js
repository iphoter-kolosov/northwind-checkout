import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyPromo } from '../promo.js';

test('uppercase code gives the discount', () => {
  const r = applyPromo('WELCOME10', 100);
  assert.equal(r.ok, true);
  assert.equal(r.total, 90);
});
