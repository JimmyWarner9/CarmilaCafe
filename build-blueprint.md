# Build Blueprint

## Source Files

This blueprint is based on the confirmed planning files:

- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-status.md`

The existing `index.html`, `styles.css`, and `script.js` are legacy/static project files. They must not be edited during planning. The implementation work cards will decide how the approved Vite/React application is introduced without losing the confirmed requirements.

## Project Identity

**Camilla Cafe** is a mobile-first online ordering website for the Politeknik Ungku Omar campus community.

One-sentence concept:

> Camilla Cafe helps students, lecturers, staff, and visitors browse menu items, build an order, submit it to a local backend, and pay at the physical Camilla Cafe counter.

## Build Shape

**Content-led site with a small backend.**

The main user action is to browse menu information, build an order, and submit one order for physical-outlet payment. Trainer approval was given to add a backend for version one.

## Version-One Promise

A visitor can open Camilla Cafe on a phone or desktop, browse food, drinks, beverages, and desserts, add items to a cart, review the total, submit the order to a Node.js/Express backend, and receive a clear order number with a **Pay at the Camilla Cafe counter** instruction.

Version one must be honest: no online payment is processed, no payment provider is called, and no payment-success claim is shown.

## Scope Lock

### Now

- Mobile-first responsive website.
- Home, Menu, Order/Cart, About, and Location/Contact sections in that order.
- Menu items stored in MySQL and loaded through the backend.
- Food, Drinks, Beverages, and Desserts category filtering.
- Add, increase, decrease, and remove cart items.
- Subtotal calculation and order review.
- Minimal customer name/contact fields for the physical order.
- `POST /api/orders` submission to MySQL.
- Order confirmation with an order number and pay-at-counter instruction.
- Basic cafe information, location, hours, and contact details.
- Non-submitting contact form with a local confirmation message.
- Desktop and narrow-mobile verification.

### Later

- Real TayyibPay integration after separate payment/security planning.
- Pickup time selection.
- Staff dashboard or order management interface.
- Staff/admin authentication.
- Real-time order status updates.
- Native mobile application.

### Never

- No real online payment in version one.
- No customer login or account system in version one.
- No multi-user synchronization requirement in version one.
- No native iOS or Android app in version one.
- No public admin interface without authentication.
- No copied reference-brand identity, content, photography, or claims.

## Architecture Summary

### Frontend

- Vite
- React
- Plain CSS
- Browser `fetch` requests to the backend
- Mobile-first responsive layout
- Accessible semantic components

### Backend

- Node.js
- Express
- Environment-based configuration
- API endpoints for health, menu, and order submission
- Request validation before database writes
- Friendly error responses without SQL or credential details

### Database

- MySQL
- `menu_items` table for active menu content and prices
- `orders` table for submitted order headers and item snapshots
- No direct browser-to-database access

### Planned API

- `GET /api/health`
- `GET /api/menu`
- `POST /api/orders`

The backend is the source of truth for menu items and submitted orders. The frontend owns only temporary cart state until submission.

## Data / State / Storage Rules

### Menu item

- `id`
- `name`
- `category`
- `description`
- `price`
- `is_active`

### Order

- `id`
- `order_number`
- `customer_name`
- `customer_contact`
- `items_json`
- `subtotal`
- `status`
- `created_at`

### Frontend cart

- `itemId`
- `quantity`

### Rules

- Prices and menu availability come from the backend.
- The backend validates item IDs, active status, quantities, and totals.
- The frontend must not trust browser-calculated totals as authoritative.
- The order is stored only after successful backend validation.
- The cart clears after a successful submission.
- No payment details are collected or stored.
- No customer account data is required.
- The contact form does not send data in version one.
- MySQL connection settings use environment variables and are never committed.

## Design Direction Summary

### Borrow

- Deep green, heritage green, antique gold, bronze, cream, ivory, espresso, charcoal, and white palette.
- Premium serif headings with readable modern sans-serif body text.
- Generous spacing, calm section rhythm, rounded cards, subtle lift, and soft shadows.
- Sticky navigation, strong first-screen CTA, responsive menu grid, and warm micro-interactions.
- Premium-and-warm cafe mood translated into an original Camilla Cafe identity.

### Do not copy

- Corky's Cigar Co. name, logo, cigar imagery, testimonials, membership content, event copy, or brand claims.
- Exact page composition, proprietary assets, photography, icons, or private identity.
- Dark lounge imagery that conflicts with a campus cafe.
- Any suggestion that Camilla Cafe is a cigar lounge or membership business.

### Design rules

- First mobile screen: Camilla Cafe name, short welcome, and prominent **Order now** CTA.
- Header navigation collapses into an accessible mobile menu.
- Hero stacks on mobile; menu and order lists use one column.
- Tap targets are at least 44px high.
- Cards use ivory surfaces, green/gold accents, and readable text.
- Primary buttons use antique gold with dark-green text; hover uses bronze.
- Support visible keyboard focus and `prefers-reduced-motion`.
- Clearly label sample/demo content where needed.
- No lorem ipsum, fake testimonials, fake stats, or fake payment success.

## Implementation Rules

1. Read `build-status.md`, `build-blueprint.md`, and the current work card before editing.
2. Implement only the current work card.
3. Do not jump ahead to later cards.
4. Keep the approved section order and primary action.
5. Keep payment explicitly pay-at-counter.
6. Use backend data for menu and order submission.
7. Validate all backend input and return friendly errors.
8. Use environment variables for database configuration.
9. Never commit `.env`, credentials, keys, or secrets.
10. Keep the UI readable at phone width and test keyboard interaction.
11. Stop after the work card's verification steps and update `build-status.md`.
12. Do not add unapproved auth, payment, admin, live API, or native-app scope.

## File and Folder Expectations

The implementation may create or use:

- `index.html`
- `package.json`
- `vite.config.js`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`
- `src/services/api.js`
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/MenuSection.jsx`
- `src/components/MenuCard.jsx`
- `src/components/OrderSummary.jsx`
- `src/components/CheckoutPanel.jsx`
- `src/components/AboutSection.jsx`
- `src/components/LocationContactSection.jsx`
- `src/components/Footer.jsx`
- `server/index.js`
- `server/db.js`
- `server/routes/menu.js`
- `server/routes/orders.js`
- `server/validation.js`
- `database/schema.sql`
- `database/seed.sql`
- `.env.example`

The exact file split may be adjusted by a work card, but the approved architecture and scope must remain intact.

## Work Card Plan

The implementation should be divided into small, verifiable cards:

1. **Work Card 01 — Project foundation:** create the Vite/React structure, scripts, base document, and design-token foundation without implementing the full product.
2. **Work Card 02 — Database and backend foundation:** add MySQL schema, seed data, environment example, connection module, and health endpoint.
3. **Work Card 03 — Menu API:** implement active-menu retrieval and validation against seeded MySQL data.
4. **Work Card 04 — Frontend shell and content sections:** implement responsive header, hero, about, location/contact, footer, and navigation.
5. **Work Card 05 — Menu UI:** connect category tabs and menu cards to `GET /api/menu`, including loading/error/empty states.
6. **Work Card 06 — Cart and checkout UI:** implement cart controls, totals, customer details, review, and pay-at-counter confirmation state.
7. **Work Card 07 — Order API:** implement validated `POST /api/orders`, order-number generation, MySQL persistence, and frontend success/error handling.
8. **Work Card 08 — Mobile, accessibility, and integration proof:** verify responsive behavior, keyboard access, reduced motion, API flow, and the complete order journey.

Each card must include its own verification steps. No card may silently add scope from another card.

## Review Mirror

After implementation, review the result against:

- The confirmed project brief.
- The architecture and API contract.
- The specific design direction.
- The current work card only.
- The mobile and accessibility requirements.
- The proof target in `project-brief.md`.

Make the single smallest useful fix found by the review. Do not start a new feature during the review.

## Proof Ladder

1. Start the backend with MySQL configured.
2. Confirm `GET /api/health` succeeds.
3. Confirm `GET /api/menu` returns active menu items.
4. Start the frontend.
5. Verify Home, Menu, Order/Cart, About, and Location/Contact navigation.
6. Filter each menu category.
7. Add, increase, decrease, and remove items.
8. Submit a valid order and confirm a row is stored in MySQL.
9. Confirm the UI shows an order number and pay-at-counter instruction.
10. Test malformed/empty order input and verify a friendly error.
11. Test a narrow mobile viewport and keyboard navigation.
12. Confirm no payment request or payment-success claim occurs.

## 60-Second Explanation Template

> Camilla Cafe is a mobile-first campus ordering website for Politeknik Ungku Omar. Visitors browse menu categories, add items to a cart, review the total, and submit the order to a Node.js/Express backend. MySQL stores the menu and submitted orders. The checkout does not process online payment; it gives the visitor an order number and tells them to pay at the Camilla Cafe counter. The design uses a premium, warm green-and-gold cafe style while remaining readable and touch-friendly on phones.

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing.
- Implement only the current work card.
- Do not jump ahead.
- Stop after verification.
- Update `build-status.md` after each work card.
- Do not add backend, auth, database, API, or payment scope unless this blueprint explicitly allows it.
- This blueprint explicitly allows Node.js, Express, MySQL, menu storage, and order submission only.
- Do not add secrets or keys to code.
- Do not invent claims, testimonials, logos, or real numbers.
- Do not copy the reference brand's identity or assets.
- Apply the content-led site guardrails: one page or a very small site, clear factual sections, one primary action, responsive layout, mobile check, working links, and honest form behavior.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
