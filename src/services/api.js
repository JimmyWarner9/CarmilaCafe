const API_BASE = '/api';

export async function fetchMenu(category = null) {
  const url = category
    ? `${API_BASE}/menu?category=${encodeURIComponent(category)}`
    : `${API_BASE}/menu`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Menu data could not be loaded.');
  }

  const data = await response.json();
  const items = data?.items;
  if (!Array.isArray(items)) throw new Error('Invalid menu response.');
  const ids = new Set();
  for (const item of items) {
    if (!Number.isSafeInteger(item?.id) || item.id <= 0 || ids.has(item.id) ||
        typeof item.name !== 'string' || !item.name.trim() ||
        typeof item.category !== 'string' ||
        (item.description != null && typeof item.description !== 'string') ||
        !Number.isFinite(item.price) || item.price < 0 || item.is_active === false) {
      throw new Error('Invalid menu item.');
    }
    ids.add(item.id);
  }
  return items;
}

export async function submitOrder(payload) {
  const unknown = 'Order not confirmed. Check with the cafe before submitting again.';
  let response;
  let data;
  try {
    response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    data = await response.json();
  } catch {
    throw new Error(unknown);
  }

  // A timeout or server failure may happen after the order was saved.
  if (response.status === 408 || response.status >= 500) throw new Error(unknown);
  if (!response.ok) {
    throw new Error(data?.error || data?.message || unknown);
  }
  if (typeof data?.orderNumber !== 'string' || !data.orderNumber.trim()) {
    throw new Error(unknown);
  }
  return data;
}
