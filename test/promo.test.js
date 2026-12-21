import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyPromo } from '../promo.js';

test('uppercase code gives the discount', () => {
  const r = applyPromo('WELCOME10', 100);
  assert.equal(r.ok, true);
  assert.equal(r.total, 90);
});

test('lowercase and mixed-case codes are accepted', () => {
  assert.equal(applyPromo('welcome10', 100).total, 90);
  assert.equal(applyPromo('Welcome10', 100).total, 90);
});

test('unknown code is rejected', () => {
  const r = applyPromo('nope', 100);
  assert.equal(r.ok, false);
  assert.equal(r.message, 'This code is not valid');
});

test('winter campaign code gives 20%', () => {
  assert.equal(applyPromo('winter20', 100).total, 80);
});
