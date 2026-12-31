export const menuCategories = Object.freeze([
  'Food',
  'Drinks',
  'Beverages',
  'Desserts',
]);

export function getMenuCategory(value) {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  if (typeof value !== 'string') {
    return false;
  }

  const category = value.trim();
  return menuCategories.includes(category) ? category : false;
}

export function validateOrderBody(body) {
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      error: 'Request body is required.',
      details: null,
    };
  }

  const { customerName, customerContact, items } = body;

  if (
    typeof customerName !== 'string' ||
    customerName.trim().length === 0 ||
    customerName.trim().length > 120
  ) {
    return {
      valid: false,
      error: 'Customer name is required (1-120 characters).',
      details: { field: 'customerName' },
    };
  }

  if (
    typeof customerContact !== 'string' ||
    customerContact.trim().length === 0 ||
    customerContact.trim().length > 120
  ) {
    return {
      valid: false,
      error: 'Customer contact is required (1-120 characters).',
      details: { field: 'customerContact' },
    };
  }

  if (!Array.isArray(items) || items.length === 0) {
    return {
      valid: false,
      error: 'At least one item is required.',
      details: { field: 'items' },
    };
  }

  const seen = new Set();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item || typeof item !== 'object') {
      return {
        valid: false,
        error: `Item at index ${i} must be an object.`,
        details: { field: 'items', index: i },
      };
    }
    if (typeof item.itemId !== 'number' || !Number.isInteger(item.itemId) || item.itemId <= 0) {
      return {
        valid: false,
        error: `Item at index ${i} must have a valid positive integer itemId.`,
        details: { field: 'items', index: i },
      };
    }
    if (seen.has(item.itemId)) {
      return {
        valid: false,
        error: 'Combine quantities for the same menu item into one line.',
        details: { field: 'items', index: i },
      };
    }
    seen.add(item.itemId);
    if (typeof item.quantity !== 'number' || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      return {
        valid: false,
        error: `Item at index ${i} must have a valid positive integer quantity.`,
        details: { field: 'items', index: i },
      };
    }
    if (item.quantity > 99) {
      return {
        valid: false,
        error: `Item at index ${i} quantity cannot exceed 99.`,
        details: { field: 'items', index: i },
      };
    }
  }

  return {
    valid: true,
    data: {
      customerName: customerName.trim(),
      customerContact: customerContact.trim(),
      items: items.map((item) => ({
        itemId: item.itemId,
        quantity: item.quantity,
      })),
    },
  };
}
