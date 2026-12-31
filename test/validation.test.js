import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOrderBody } from '../server/validation.js';

const order = items => validateOrderBody({
  customerName: ' Guest ',
  customerContact: ' Example ',
  items,
});

test('normalize the contact and keep independent quantities', () => {
  const items = [{itemId: 1, quantity: 1}, {itemId: 2, quantity: 99}];
  assert.deepEqual(order(items).data, {customerName: 'Guest', customerContact: 'Example', items});
});

test('identify the second occurrence before checking inventory', () => {
  const result = order([1, 2, 1].map(itemId => ({itemId, quantity: 1})));
  assert.equal(result.valid, false);
  assert.deepEqual(result.details, {field: 'items', index: 2});
  assert.match(result.error, /Combine quantities/);
});

test('reject empty carts and invalid quantities', () => {
  assert.equal(order([]).valid, false);
  for (const quantity of [0, 100, -1, 1.5, '2', null]) {
    assert.equal(order([{itemId: 1, quantity}]).valid, false);
  }
});
