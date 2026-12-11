import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addWorkingDays, estimatedDelivery } from '../delivery.js';

const ymd = (d) => d.toLocaleDateString('en-CA');

test('Monday: +2 is Wednesday, +4 is Friday', () => {
  const r = estimatedDelivery(new Date(2026, 9, 26));
  assert.equal(ymd(r.from), '2026-10-28');
  assert.equal(ymd(r.to), '2026-10-30');
});

test('Wednesday: range skips the weekend', () => {
  const r = estimatedDelivery(new Date(2026, 9, 28));
  assert.equal(ymd(r.from), '2026-10-30');
  assert.equal(ymd(r.to), '2026-11-03');
});

test('Friday: starts counting on Monday', () => {
  const r = estimatedDelivery(new Date(2026, 9, 30));
  assert.equal(ymd(r.from), '2026-11-03');
  assert.equal(ymd(r.to), '2026-11-05');
});

test('Saturday and Sunday behave like Friday evening', () => {
  assert.equal(ymd(addWorkingDays(new Date(2026, 10, 1), 2)), '2026-11-03');
  assert.equal(ymd(addWorkingDays(new Date(2026, 10, 1), 4)), '2026-11-05');
  assert.equal(ymd(addWorkingDays(new Date(2026, 9, 31), 2)), '2026-11-03');
});

test('result never lands on a weekend', () => {
  for (let i = 0; i < 60; i++) {
    const r = estimatedDelivery(new Date(2026, 9, 1 + i));
    for (const d of [r.from, r.to]) assert.ok(![0, 6].includes(d.getDay()));
  }
});

test('text is a date range', () => {
  assert.equal(estimatedDelivery(new Date(2026, 9, 28)).text, 'Fri 30 Oct – Tue 3 Nov');
});
