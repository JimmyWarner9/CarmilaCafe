# Work Card 03 — Menu API

## Goal

Implement `GET /api/menu` so the frontend can load active menu items and filter them by category from MySQL.

## Inputs

- Work Card 02
- `architecture.md`
- `build-blueprint.md`
- Seeded `menu_items` data

## Files likely touched

- `server/index.js`
- `server/routes/menu.js`
- `server/validation.js`
- `database/seed.sql` if category corrections are needed

## Instructions for the coding agent

- Add a dedicated menu route module.
- Implement `GET /api/menu` using the existing database connection.
- Return only active menu items.
- Support an optional category query parameter for Food, Drinks, Beverages, and Desserts.
- Validate the category parameter and return a friendly `400` response for unsupported values.
- Return consistent item fields: `id`, `name`, `category`, `description`, `price`, and `is_active`.
- Keep prices in a safe numeric format for the frontend.
- Return a friendly `500` response if the database query fails without exposing SQL details.
- Do not add order submission behavior in this card.

## What not to do

- Do not add authentication or admin menu editing.
- Do not add payment or TayyibPay code.
- Do not accept client-supplied prices as authoritative.
- Do not return inactive menu items.
- Do not log database credentials or raw SQL errors.

## Done when

- `GET /api/menu` returns the seeded active menu.
- Category filtering works for all four approved categories.
- Invalid categories return a friendly validation response.
- The response shape is ready for menu cards and category tabs.

## Verification steps

- Start MySQL and the backend server.
- Request `GET /api/menu` and confirm all active seeded items are returned.
- Request `GET /api/menu?category=Food` and confirm only Food items are returned.
- Repeat for Drinks, Beverages, and Desserts.
- Request an unsupported category and confirm a friendly `400` response.
- Confirm inactive items are not returned.
- Design check: the API fields support the card labels, descriptions, prices, category tabs, and readable menu grid specified in `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- `GET /api/menu` returns sample menu data.
- Each approved category filter returns the expected items.
- An invalid category produces a clear error rather than a server crash.
- No meaningful browser preview is required yet if the frontend has not connected to the API; continue after the command and API checks pass.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if the menu endpoint is missing, returns inactive data, exposes database details, or begins implementing order submission. Update `build-status.md` with the result before stopping.

## Status

Not started
