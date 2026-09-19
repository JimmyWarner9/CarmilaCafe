# Work Card 06 — Cart and Checkout UI

## Goal

Build the Order/Cart review experience with quantity controls, removal, subtotal calculation, customer details, and a local pay-at-counter review state.

## Inputs

- Work Card 05
- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-blueprint.md`

## Files likely touched

- `src/App.jsx`
- `src/components/OrderSummary.jsx`
- `src/components/CheckoutPanel.jsx`
- `src/styles.css`

## Instructions for the coding agent

- Render the current cart as clear order lines with item name, unit price, quantity controls, line total, and remove control.
- Support increase, decrease, and remove behavior.
- Calculate the cart item count and subtotal from backend menu prices.
- Show a helpful empty-cart state with a return-to-menu action.
- Add minimal customer name and contact fields for the physical order.
- Add a review step that clearly says payment happens at the Camilla Cafe counter.
- Show a local “order ready to submit” state without claiming that an order was saved or payment succeeded.
- Keep the cart in memory until Work Card 07 connects order submission.
- Make all controls touch-friendly and place the main action within easy reach on mobile.

## What not to do

- Do not call `POST /api/orders` in this card.
- Do not generate or display a persisted order number yet.
- Do not add payment provider code or payment-success language.
- Do not store customer details in localStorage or send them anywhere.
- Do not allow negative quantities or removal of unknown items.

## Done when

- Cart items can be increased, decreased, and removed.
- Subtotal and item count update correctly.
- Empty-cart, review, and customer-detail states are clear.
- The checkout copy explicitly says pay at the physical counter.
- The local ready-to-submit state works without a network request.

## Verification steps

- Add several items from different categories.
- Increase and decrease quantities and confirm line totals and subtotal.
- Remove an item and confirm the cart updates.
- Empty the cart and confirm the empty state and return action.
- Enter customer details and reach the local ready-to-submit state.
- Confirm no network request is made from this card.
- Test quantity controls and buttons at a narrow mobile width.
- Design check: order lines, controls, form placement, primary CTA, mobile stacking, and pay-at-counter messaging follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- Add, increase, decrease, and remove cart items.
- Confirm subtotal and item count are correct.
- Confirm the empty-cart message and return-to-menu action.
- Reach the local pay-at-counter review state without submitting an order.
- Confirm the checkout is readable and usable on a phone.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if the cart calculates incorrect totals, removes the wrong item, sends data, claims payment succeeded, or implements the order API. Update `build-status.md` with the result before stopping.

## Status

Not started
