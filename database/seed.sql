USE camilla_cafe;

INSERT IGNORE INTO menu_items (name, category, description, price, is_active) VALUES
  ('Campus Chicken Rice', 'Food', 'Grilled chicken, steamed rice, garden vegetables, and a mild house sauce.', 12.50, 1),
  ('Whipped Ricotta Toast', 'Food', 'Sourdough toast with whipped ricotta, honey, lemon, pistachio, and thyme.', 8.50, 1),
  ('Green Market Bowl', 'Food', 'Seasonal greens, grains, avocado, cucumber, and a bright citrus dressing.', 10.00, 1),
  ('Carmila Breakfast Plate', 'Food', 'Eggs, grilled tomato, greens, toast, and herb potatoes.', 14.50, 1),
  ('Garden Pesto Pasta', 'Food', 'Pasta tossed with basil pesto, seasonal vegetables, and parmesan.', 13.50, 1),
  ('Smoky Chicken Panini', 'Food', 'Pressed chicken, smoked tomato, cheese, and house herb spread.', 11.50, 1),
  ('Camilla Latte', 'Drinks', 'Espresso with steamed milk and a smooth vanilla finish.', 4.80, 1),
  ('Flat White', 'Drinks', 'A balanced double espresso with a soft, glossy milk finish.', 4.50, 1),
  ('Iced Mocha', 'Drinks', 'Espresso, cocoa, chilled milk, and ice.', 5.20, 1),
  ('Fresh Lime Soda', 'Beverages', 'Fresh lime, sparkling water, mint, and a touch of sweetness.', 3.50, 1),
  ('Mango Cooler', 'Beverages', 'Mango, lime, mint, and chilled sparkling water.', 4.20, 1),
  ('Bottled Water', 'Beverages', 'Chilled still water.', 2.00, 1),
  ('Cardamom Bun', 'Desserts', 'A warm baked bun with cardamom and browned butter.', 3.90, 1),
  ('Almond Croissant', 'Desserts', 'Flaky pastry filled with toasted almond cream.', 4.20, 1),
  ('Chocolate Brownie', 'Desserts', 'A dense chocolate brownie served at room temperature.', 3.50, 1);
