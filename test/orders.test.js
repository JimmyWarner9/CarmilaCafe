import test from 'node:test';
import assert from 'node:assert/strict';
import { submitOrder } from '../src/services/api.js';

test('accept a receipt and preserve server validation errors', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ orderNumber: 'CC-TEST' }, { status: 201 }));
  assert.equal((await submitOrder({})).orderNumber, 'CC-TEST');
  fetch.mock.mockImplementation(async () => Response.json({ error: 'Missing item' }, { status: 400 }));
  await assert.rejects(submitOrder({}), /Missing item/);
});

test('do not retry an ambiguous submission', async t => {
  const fetch = t.mock.method(globalThis, 'fetch');
  for (const respond of [
    async () => Response.json({}),
    async () => Response.json({ orderNumber: ' ' }),
    async () => Response.json({ error: 'Please try again.' }, { status: 500 }),
    async () => Response.json({ message: 'Gateway timeout' }, { status: 504 }),
    async () => Response.json({ error: 'Request timeout' }, { status: 408 }),
    async () => new Response('Gateway error', { status: 502 }),
    async () => { throw new TypeError('Connection lost'); },
  ]) {
    fetch.mock.mockImplementation(respond);
    const before = fetch.mock.callCount();
    await assert.rejects(submitOrder({}), /Check with the cafe/);
    assert.equal(fetch.mock.callCount(), before + 1);
  }
});
