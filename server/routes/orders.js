import { Router } from 'express';
import { validateOrderBody } from '../validation.js';

export function createOrdersRouter(getPool) {
  const router = Router();

  router.post('/', async (request, response) => {
    const validation = validateOrderBody(request.body);

    if (!validation.valid) {
      return response.status(400).json({
        error: validation.error,
        details: validation.details,
      });
    }

    const { customerName, customerContact, items } = validation.data;

    try {
      const pool = getPool();
      const connection = await pool.getConnection();

      try {
        await connection.beginTransaction();

        const placeholders = items.map(() => '?').join(',');
        const itemIds = items.map((item) => item.itemId);
        const [menuRows] = await connection.query(
          `SELECT id, name, category, description, price
           FROM menu_items
           WHERE id IN (${placeholders}) AND is_active = 1`,
          itemIds,
        );

        if (menuRows.length !== items.length) {
          await connection.rollback();
          return response.status(400).json({
            error: 'One or more items are unavailable or do not exist.',
          });
        }

        const priceMap = new Map(menuRows.map((row) => [Number(row.id), Number(row.price)]));
        let subtotal = 0;
        const orderItems = [];

        for (const item of items) {
          const price = priceMap.get(item.itemId);
          if (price === undefined) {
            await connection.rollback();
            return response.status(400).json({
              error: 'One or more items are unavailable or do not exist.',
            });
          }
          const lineTotal = price * item.quantity;
          subtotal += lineTotal;
          orderItems.push({
            itemId: item.itemId,
            quantity: item.quantity,
            price,
            lineTotal,
          });
        }

        subtotal = Math.round(subtotal * 100) / 100;

        const orderNumber = generateOrderNumber();
        const itemsJson = JSON.stringify(orderItems);

        await connection.query(
          `INSERT INTO orders (order_number, customer_name, customer_contact, items_json, subtotal, status)
           VALUES (?, ?, ?, ?, ?, 'received')`,
          [orderNumber, customerName, customerContact, itemsJson, subtotal],
        );

        await connection.commit();

        return response.status(201).json({
          orderNumber,
          subtotal,
          status: 'received',
          message: 'Order received. Pay at the Camilla Cafe counter.',
        });
      } catch (error) {
        await connection.rollback();
        throw error;
      } finally {
        connection.release();
      }
    } catch {
      return response.status(500).json({
        error: 'Order not confirmed. Check with the cafe before submitting again.',
      });
    }
  });

  return router;
}

function generateOrderNumber() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `CC-${timestamp}-${randomPart}`;
}