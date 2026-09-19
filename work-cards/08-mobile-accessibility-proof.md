# Work Card 08 — Mobile, Accessibility, and Integration Proof

## Goal

Run the complete Camilla Cafe proof ladder, make the single smallest useful fix, and prepare the project for the review/ship phases.

## Inputs

- Work Cards 01–07
- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-blueprint.md`
- `build-status.md`

## Files likely touched

- Only the smallest file or files needed to fix the verified issue
- `build-status.md`

## Instructions for the coding agent

- Start MySQL, the backend, and the frontend.
- Run the complete order journey from Home through Menu, Order/Cart, checkout, and confirmation.
- Test every menu category and cart control.
- Test valid and invalid order submission.
- Test desktop, narrow mobile, keyboard navigation, focus visibility, and reduced-motion behavior.
- Check that all navigation links and the contact form behave honestly.
- Compare the result against the Review Mirror and Proof Ladder in `build-blueprint.md`.
- Make only the single smallest useful fix needed to resolve the most important verified issue.
- Update `build-status.md` with the verification result and the exact fix.
- Do not start a new feature while reviewing.

## What not to do

- Do not add new menu items, sections, auth, admin, payment, or native-app scope.
- Do not rewrite the design during review.
- Do not make multiple unrelated fixes.
- Do not commit or deploy unless a later approved work card explicitly requests it.
- Do not hide failed verification or claim a payment occurred.

## Done when

- The complete order journey works on desktop and mobile.
- Menu, cart, checkout, backend persistence, and confirmation are verified.
- Accessibility and reduced-motion checks pass or the remaining issue is recorded honestly.
- The smallest useful fix is documented.
- `build-status.md` is updated and the project is ready for the next approved phase.

## Verification steps

- Confirm `GET /api/health` succeeds.
- Confirm `GET /api/menu` returns active items in all approved categories.
- Add, increase, decrease, and remove items.
- Submit a valid order and confirm the MySQL row and UI confirmation.
- Test invalid input and backend failure behavior.
- Test all main navigation links.
- Test the contact form local confirmation.
- Test at a narrow mobile viewport with no horizontal scrolling.
- Test keyboard focus and `prefers-reduced-motion`.
- Confirm no payment request or payment-success claim occurs.
- Design check: the final result satisfies the complete `design.md` verification checklist, especially first-screen CTA, mobile stacking, cards, controls, contrast, and accessible status messaging.

## Localhost test before continuing

After this card, the learner should test:

- Complete one real local order from Home to pay-at-counter confirmation.
- Confirm the order is stored in MySQL.
- Test the site at phone width and with keyboard navigation.
- Confirm no payment request occurs.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after the single smallest useful fix and status update. Do not begin the Review Mirror or Ship phase without the next approved instruction.

## Status

Not started
