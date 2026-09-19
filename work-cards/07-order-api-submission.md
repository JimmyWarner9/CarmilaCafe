# Work Card 07 — Order API and Submission

## Goal

Implement validated `POST /api/orders`, persist submitted orders in MySQL, and connect the frontend checkout to a real backend confirmation.

## Inputs

- Work Cards 02, 03, and 06
- `architecture.md`
- `build-blueprint.md`

## Files likely touched

- `server/index.js`
- `server/routes/orders.js`
- `server/validation.js`
- `src/services/api.js`
- `src/components/CheckoutPanel.jsx`
- `src/App.jsx`

## Instructions for the coding agent

- Implement `POST /api/orders` in the Express backend.
- Validate customer name, customer contact, item IDs, quantities, and non-empty cart data.
- Query active menu items from MySQL and reject unknown or inactive items.
- Recompute the subtotal on the server from database prices; do not trust the browser total.
- Generate a safe order number and insert the order plus an item snapshot into the `orders` table.
- Return the order number, subtotal, status, and pay-at-counter instruction.
- Return friendly validation and database error responses without SQL or credential details.
- Add the frontend API call and connect the Work Card 06 submit action to it.
- Clear the cart only after a successful response.
- Show an accessible success state with the returned order number and physical-outlet payment instruction.
- Show a friendly error state and retain the cart when submission fails.

## What not to do

- Do not add authentication, admin routes, order status updates, or staff dashboards.
- Do not add TayyibPay or any other payment provider.
- Do not claim payment was processed or successful.
- Do not trust client-supplied prices or totals.
- Do not log secrets, raw SQL errors, or customer data unnecessarily.

## Done when

- A valid order is stored in MySQL.
- The API returns an order number and pay-at-counter confirmation.
- The frontend displays the persisted confirmation and clears the cart.
- Invalid or empty orders produce friendly errors and retain the cart.
- No payment request occurs.

## Verification steps

- Start MySQL, backend, and frontend.
- Submit a valid order through the UI.
- Confirm the UI shows an order number and pay-at-counter instruction.
- Query the `orders` table safely and confirm the submitted order row exists.
- Submit an empty cart and confirm a friendly validation response.
- Submit an unknown item ID or invalid quantity through a safe API test and confirm rejection.
- Stop the backend during submission and confirm the UI shows an error without clearing the cart.
- Confirm browser network logs contain no payment-provider request.
- Design check: confirmation, error states, order review, mobile layout, and accessible live-region behavior follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Submit a valid order and see the order number plus pay-at-counter instruction.
- Confirm the order is present in MySQL.
- Try an empty or malformed order and see a friendly error.
- Confirm the cart clears only after success.
- Confirm no online payment request or payment-success claim appears.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if orders are not persisted, totals are trusted from the browser, errors expose sensitive details, payment language is added, or the cart clears after failure. Update `build-status.md` with the result before stopping.

## Status

Not started
