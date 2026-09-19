# Architecture

## Build Shape

**Content-led site with a small backend** — confirmed. The main value is browsing menu information, building an order, and submitting one primary order to the physical Camilla Cafe outlet.

## Stack Decision

Planned stack:

- Frontend: Vite, React, plain CSS
- Backend: Node.js with Express
- Database: MySQL
- API communication: browser `fetch` to same development origin or configured API URL
- Configuration: environment variables for database connection settings
- No authentication, payment provider, live third-party API, or native mobile app in version one

MySQL was not installed during the Setup Gate check. Installation and database setup are build-phase work, not planning-phase work.

## Structure Overview

The website will use one responsive page with this section order:

1. Home
2. Menu
3. Order/Cart
4. About
5. Location/Contact

The primary action is **Submit order and pay at counter**. The frontend reads menu data from the backend, builds a cart, submits the order to the backend, and displays a confirmation with the physical-outlet payment instruction.

## Component Map

- `App`: owns frontend state and coordinates API requests.
- `Header`: Camilla Cafe brand, anchor navigation, and mobile menu.
- `Hero`: welcome message, short value statement, and primary order call to action.
- `MenuSection`: category tabs and repeated menu item cards.
- `MenuCard`: item name, description, price, category, and add control.
- `OrderSummary`: selected items, quantities, remove controls, subtotal, and order status.
- `CheckoutPanel`: review step, submit action, and pay-at-counter confirmation.
- `AboutSection`: short cafe story and operating approach.
- `LocationContactSection`: outlet location, opening hours, contact details, and non-submitting contact form.
- `Footer`: short brand line and section links.
- `server`: Express API and static/frontend development integration.
- `database`: MySQL connection and schema initialization.

## Data / State Model

### Menu item

Stored in MySQL and returned by the backend:

- `id`
- `name`
- `category`
- `description`
- `price`
- `is_active`

### Submitted order

Stored in MySQL when the visitor confirms checkout:

- `id`
- `order_number`
- `customer_name`
- `customer_contact`
- `items_json`
- `subtotal`
- `status`
- `created_at`

The frontend cart contains:

- `itemId`
- `quantity`

Derived frontend values:

- item line total
- cart item count
- order subtotal

State transitions:

- Load active menu items from `GET /api/menu`.
- Add an item or increase quantity.
- Decrease quantity.
- Remove an item at zero quantity or through a remove control.
- Open the order/cart view.
- Collect minimal customer name/contact details for the physical order.
- Submit the order through `POST /api/orders`.
- Show the returned order number and **Pay at the Camilla Cafe counter** instruction.
- Clear the cart after successful submission.

## Storage Logic

MySQL is the source of truth for menu items and submitted orders.

- `menu_items` table: menu content and prices.
- `orders` table: submitted order headers and item snapshot.
- The backend validates request data before inserting an order.
- The frontend does not write directly to MySQL.
- The frontend does not store payment details.
- No customer account or authentication data is required.
- The contact form remains non-submitting unless a separate backend endpoint is explicitly added later.

## API Contract

Planned endpoints:

- `GET /api/health`: confirm backend and database connectivity.
- `GET /api/menu`: return active menu items grouped or filterable by category.
- `POST /api/orders`: validate and store a submitted order; return an order number and confirmation.

The backend must reject malformed requests, unknown menu items, inactive items, invalid quantities, and mismatched price totals. The frontend must show friendly error states without exposing database details.

## User Flow

1. Visitor lands on the mobile-first Home section.
2. Visitor selects **Order now** or navigates to Menu.
3. Frontend requests active menu items from the backend.
4. Visitor filters by Food, Drinks, Beverages, or Desserts.
5. Visitor adds items to the cart.
6. Visitor opens Order/Cart and changes quantities or removes items.
7. Visitor enters minimal name/contact details for the physical order.
8. Visitor reviews the subtotal and outlet pickup instruction.
9. Visitor selects **Submit order**.
10. Frontend sends the order to the backend.
11. Backend validates and stores the order in MySQL.
12. Site shows a confirmation with the order number and **Pay at the Camilla Cafe counter**.
13. Visitor can start a new order or return to the menu.

## File Expectations

Planned application files after planning approval:

- `index.html`
- `package.json`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`
- `src/services/api.js`
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/MenuSection.jsx`
- `src/components/OrderSummary.jsx`
- `src/components/CheckoutPanel.jsx`
- `src/components/AboutSection.jsx`
- `src/components/LocationContactSection.jsx`
- `src/components/Footer.jsx`
- `server/index.js`
- `server/db.js`
- `server/routes/menu.js`
- `server/routes/orders.js`
- `database/schema.sql`
- `.env.example`

## Constraints

- Mobile-first responsive layout.
- Touch-friendly controls and readable tap targets.
- Clear category navigation and repeated menu cards.
- Menu and order data must come from the backend for the approved version.
- Payment happens at the physical outlet only.
- No payment provider request, payment details, or payment success claim.
- No customer login or account system in version one.
- Backend errors must not expose credentials or SQL details.
- Environment variables must be used for database configuration.

## Technical Non-Goals

- Native iOS or Android application.
- Real online payment gateway.
- Customer authentication.
- Staff/admin dashboard in version one.
- Live order status synchronization.
- Real-time notifications.
- Uploads or file storage.

## Verification Notes

Verify on desktop and a narrow mobile viewport:

- Backend health endpoint reports database connectivity.
- Menu endpoint returns active menu items.
- Menu categories filter correctly.
- Items can be added, increased, decreased, and removed.
- Cart totals update correctly.
- Order submission validates input and stores a row in MySQL.
- Confirmation shows an order number and pay-at-counter instruction.
- Refreshing after submission does not claim a payment occurred.
- Contact form confirms locally without sending data.
- No payment provider request occurs.
