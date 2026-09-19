# Project Brief

## Project Identity

**Camilla Cafe** — a mobile-first online ordering website for the Politeknik Ungku Omar campus community.

## One-Sentence Concept

Camilla Cafe helps students, lecturers, staff, and visitors browse menu items, build an order, submit it to a local backend, and pay at the physical Camilla Cafe counter.

## Target User

Anyone inside Politeknik Ungku Omar: students, lecturers, staff, and visitors.

## User Goal

A visitor can quickly browse food, drinks, beverages, and desserts, add items to an order, review the total, submit the order to the cafe backend, and receive a clear instruction to pay at the counter.

## Build Shape

**Content-led site with a small backend**

## Shape Confirmation

Confirmed by the learner. The main value is browsing menu information, building an order, and completing one primary ordering action. Trainer approval was given to add a backend for version one.

## Version-One Success

Version one is done enough when it provides:

- A responsive, mobile-optimized Camilla Cafe website.
- Clear menu sections for food, drinks, beverages, and desserts.
- Menu items and submitted orders stored in MySQL through a Node.js/Express backend.
- A simple order/cart flow with item selection, quantity changes, removal, and total calculation.
- Order submission with a confirmation state and physical-outlet payment instruction.
- Working navigation and contact/location information.
- Honest behavior: no online payment is processed and no payment provider is called.

## Now / Later / Never

### Now

- Mobile-first responsive layout inspired by the clear, polished presentation of Zus Coffee.
- Menu browsing and category filtering.
- Add, change, and remove items in an order.
- Submit the order to the backend and store it in MySQL.
- Store menu items in MySQL so the frontend reads the current menu from the backend.
- Pay-at-counter checkout flow.
- Basic cafe information and contact details.

### Later

- Real TayyibPay integration after separate payment/security planning.
- Pickup time selection.
- Staff dashboard or order management interface.
- Authentication for staff/admin users.
- Real-time order status updates.
- Native mobile application.

### Never

- No real online payment in version one.
- No customer login or account system in version one.
- No multi-user synchronization requirement for version one.
- No native iOS or Android app in version one.
- No public admin interface without authentication.

## Assumptions

- Menu items, prices, descriptions, opening hours, and location are sample content until final cafe details are provided.
- The backend is local/development-first and uses environment variables for database configuration.
- The website submits orders to the backend, but payment happens physically at the Camilla Cafe counter.
- The site remains usable without a customer account.
- MySQL and the backend are installed and configured during the build phase; MySQL was not available during the Setup Gate check.

## Proof Target

Open the website locally on desktop and a narrow mobile viewport. Verify that the frontend loads menu items from the backend, a visitor can select items from each menu category, adjust the order, submit it successfully, see the order saved through the backend, receive a pay-at-counter confirmation, and navigate to cafe information without errors.

## Trainer / Learner Notes

The learner approved a backend expansion for version one. The approved backend scope is Node.js, Express, and MySQL storing both menu items and submitted orders. Payment remains pay-at-counter only; no real or simulated online payment gateway is included.
