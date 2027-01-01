import assert from 'node:assert/strict';

const port = Number(process.env.SERVER_PORT || 4000);
assert(Number.isInteger(port) && port > 0 && port <= 65535);
const base = 'http://127.0.0.1:' + port + '/api';
const response = await fetch(base + '/menu', { redirect: 'error' });
assert.equal(response.status, 200);
const { items } = await response.json();
assert(items.length, 'Seed a local menu first');
const item = items[0];
const order = {
  customerName: 'Demo Customer',
  customerContact: 'demo@example.invalid',
  items: [{ itemId: item.id, quantity: 2 }],
};
console.log(item.name, order);
if (process.argv.includes('--submit')) {
  const result = await fetch(base + '/orders', {
    method: 'POST',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  assert.equal(result.status, 201);
  const receipt = await result.json();
  assert(receipt.orderNumber);
  assert.equal(receipt.status, 'received');
  assert.equal(receipt.subtotal, Math.round(item.price * 200) / 100);
  console.log(receipt);
}
