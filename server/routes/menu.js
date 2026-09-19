import { Router } from 'express';
import { getMenuCategory, menuCategories } from '../validation.js';

export function createMenuRouter(getPool) {
  const router = Router();

  router.get('/', async (_request, response) => {
    const category = getMenuCategory(_request.query.category);

    if (category === false) {
      return response.status(400).json({
        error: 'Unsupported menu category.',
        allowedCategories: menuCategories,
      });
    }

    try {
      const pool = getPool();
      const parameters = [1];
      let categoryCondition = '';

      if (category) {
        categoryCondition = ' AND category = ?';
        parameters.push(category);
      }

      const [rows] = await pool.query(
        `SELECT id, name, category, description, price, is_active
         FROM menu_items
         WHERE is_active = ?${categoryCondition}
         ORDER BY category, name`,
        parameters,
      );

      const items = rows.map((row) => ({
        id: Number(row.id),
        name: row.name,
        category: row.category,
        description: row.description,
        price: Number(row.price),
        is_active: Boolean(row.is_active),
      }));

      return response.json({ items });
    } catch {
      return response.status(500).json({
        error: 'Menu data could not be loaded.',
      });
    }
  });

  return router;
}
