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
  return data.items;
}

export async function submitOrder(payload) {
  const response = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Order could not be submitted.');
  }

  return data;
}