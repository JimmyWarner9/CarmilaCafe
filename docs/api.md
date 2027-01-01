# Ordering API

Local base URL `http://127.0.0.1:4000/api`. The UI calls `/api` through Vite or the deployment host.

| Request | Success | Failure |
| --- | --- | --- |
| GET /api/health | 200 with `database: "connected"` | Check database availability |
| GET /api/menu | 200 with an `items` array of active items | 400 for unsupported categories |
| POST /api/orders | 201 with an order number, subtotal, status and message | 400 for invalid requests or unavailable items |

Filter the menu with `?category=Food`, `Drinks`, `Beverages` or `Desserts`. Use the actual numeric ID from the response.

## Pay at the counter

Send JSON with `Content-Type: application/json`. This example assumes item 1 is active.

```json
{
  "customerName": "Demo Customer",
  "customerContact": "demo@example.invalid",
  "items": [{ "itemId": 1, "quantity": 2 }]
}
```

Name and contact must each contain 1–120 characters after trimming. Supply at least one line, unique item IDs and positive integer quantities. The server looks up active prices, calculates the subtotal and commits the order before returning `orderNumber` and `status: "received"`. No payment is taken. Avoid automatic retries after a timeout or server error because an order may already exist.

## Verify storage

Run the [example](../examples/README.md) with `--submit` only on a disposable database. As a local database administrator, replace the placeholder with the returned number:

```sql
SELECT order_number, status, subtotal, items_json
FROM camilla_cafe.orders
WHERE order_number = 'REPLACE_WITH_RECEIPT_NUMBER';
```

Expect one row with the same number, status and subtotal, and a quantity of two. Keep real customer details out of reports.
