import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchMenu } from '../src/services/api.js';

const item = { id: 1, name: 'Tea', category: 'Drinks', price: 4.5, is_active: true };

test('accept menu records from the cafe API and encode categories', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () => Response.json({ items: [item] }));
  assert.deepEqual(await fetchMenu('Tea & coffee'), [item]);
  assert.equal(mock.mock.calls[0].arguments[0], '/api/menu?category=Tea%20%26%20coffee');
});

test('reject malformed or ambiguous menus before rendering', async t => {
  const mock = t.mock.method(globalThis, 'fetch');
  for (const items of [null, 'error', [null], [item, item], [{...item, price: null}],
    [{...item, is_active: false}], [{...item, name: ' '}], [{...item, id: 0}]]) {
    mock.mock.mockImplementation(async () => Response.json({ items }));
    await assert.rejects(fetchMenu(), /Invalid menu/);
  }
});
