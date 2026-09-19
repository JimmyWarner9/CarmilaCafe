# Work Card 02 — Database and Backend Foundation

## Goal

Create the MySQL schema, seed data, environment example, database connection, Express server, and health endpoint for Camilla Cafe.

## Inputs

- Work Card 01
- `architecture.md`
- `build-blueprint.md`
- Approved Node.js, Express, and MySQL scope

## Files likely touched

- `package.json`
- `server/index.js`
- `server/db.js`
- `database/schema.sql`
- `database/seed.sql`
- `.env.example`
- `.gitignore`

## Instructions for the coding agent

- Add the approved backend dependencies to the package manifest.
- Create a MySQL schema with `menu_items` and `orders` tables matching `architecture.md`.
- Include menu fields: `id`, `name`, `category`, `description`, `price`, and `is_active`.
- Include order fields: `id`, `order_number`, `customer_name`, `customer_contact`, `items_json`, `subtotal`, `status`, and `created_at`.
- Add sample seed menu items across Food, Drinks, Beverages, and Desserts.
- Add `.env.example` with database host, port, user, password, database name, and server port placeholders.
- Add a database connection module that reads environment variables and never commits real credentials.
- Create an Express server and `GET /api/health` endpoint that reports backend and MySQL connectivity.
- Return friendly error responses and do not expose SQL or credential details.
- If MySQL is unavailable, stop and tell the learner to install/configure it or request trainer rescue; do not fake a database connection.

## What not to do

- Do not implement `GET /api/menu` or `POST /api/orders` in this card.
- Do not add authentication, admin routes, payment routes, or third-party APIs.
- Do not put real database passwords or secrets in source files.
- Do not claim the health endpoint is an order or payment endpoint.

## Done when

- The schema and seed files are present and match the approved data model.
- `.env.example` documents required configuration without secrets.
- The Express server starts.
- `GET /api/health` succeeds only when MySQL is reachable.
- No order or menu API has been added yet.

## Verification steps

- Install the backend dependencies required by this card.
- Configure a local MySQL database using `.env.example` as the template.
- Run the schema and seed scripts.
- Start the backend server.
- Request `GET /api/health` and confirm a successful health response.
- Temporarily stop MySQL or use an invalid configuration to confirm the server fails clearly without exposing credentials.
- Design check: the schema supports the menu-card categories, prices, order review, and pay-at-counter confirmation required by `design.md`; no visual claim is made in this backend-only card.

## Localhost test before continuing

After this card, the learner should test:

- The backend server starts with the configured MySQL database.
- `GET /api/health` returns a successful response.
- The schema contains both `menu_items` and `orders` tables.
- No `.env` file with real secrets is committed or displayed.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Verification results

- MySQL Server 26.7 is installed and running as Windows service `MySQL267` on port `3306`.
- The supplied local administrator credential was verified privately and used to create the dedicated `camilla_app` account.
- Database `camilla_cafe` was created and the schema contains both `menu_items` and `orders` tables.
- Seed data loaded successfully with 12 active menu items across Food, Drinks, Beverages, and Desserts.
- The dedicated `camilla_app` account can connect and read the expected tables.
- The Express backend starts successfully on port `4000`.
- `GET /api/health` returns HTTP `200` with `database: "connected"`.
- `npm run build` passes.
- The local `.env` file is ignored by Git and contains no committed secret.
- No `/api/menu` or `/api/orders` implementation was added.

## Stop condition

Not triggered. Work Card 02 is complete.

## Status

Completed
