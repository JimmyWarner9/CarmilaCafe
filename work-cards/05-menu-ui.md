# Work Card 05 — Menu UI

## Goal

Connect the Menu section to `GET /api/menu`, render category tabs and menu cards, and provide the first add-to-order interaction.

## Inputs

- Work Cards 03 and 04
- `architecture.md`
- `design.md`
- `build-blueprint.md`

## Files likely touched

- `src/App.jsx`
- `src/services/api.js`
- `src/components/MenuSection.jsx`
- `src/components/MenuCard.jsx`
- `src/styles.css`

## Instructions for the coding agent

- Add a small API service function for `GET /api/menu`.
- Load active menu items when the Menu section mounts.
- Render category tabs for All, Food, Drinks, Beverages, and Desserts.
- Filter the loaded items by category without making an extra request unless the backend query is needed.
- Render each item as a card with category label, name, description, price, and an add control.
- Add a minimal in-memory cart state in the app shell so add controls can append or increment an item.
- Show loading, error, and empty states with helpful copy.
- Keep the cart summary minimal in this card; the full order review and checkout UI belongs to Work Card 06.
- Use backend prices and item data; do not hard-code menu content in the rendered cards.

## What not to do

- Do not implement quantity controls, removal, subtotal review, customer fields, or order submission yet.
- Do not call `POST /api/orders`.
- Do not add payment controls or payment language.
- Do not silently fall back to fake menu data when the API fails; show an error state.
- Do not copy reference-brand item names, descriptions, or imagery.

## Done when

- The menu loads from the backend.
- Category tabs filter the visible cards.
- Each card shows the approved fields.
- Add controls update a minimal in-memory cart state.
- Loading, error, and empty states are visible and understandable.

## Verification steps

- Start MySQL, backend, and frontend.
- Confirm the menu cards render from `GET /api/menu`.
- Select each category and confirm the visible cards change correctly.
- Add one item from each category and confirm the cart state updates.
- Stop the backend or use an invalid API URL to confirm the menu error state is friendly.
- Remove the seeded menu temporarily only in a safe test environment to confirm the empty state; restore seed data afterward.
- Design check: category tabs, cards, prices, CTA/add controls, spacing, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Menu items load from the backend.
- All, Food, Drinks, Beverages, and Desserts filters work.
- Add controls update the order state.
- Loading, error, and empty states are readable on mobile.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if the frontend hard-codes menu data, category filtering is wrong, add controls are missing, or this card implements checkout/order submission. Update `build-status.md` with the result before stopping.

## Status

Not started
