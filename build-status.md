# Build status

## Current implementation

The menu and pickup order APIs are implemented in both [Express](server/routes/) and [Vercel handlers](api/). The React client uses relative API URLs. See the [API guide](docs/api.md) for verification steps.

Local checks for v0.1.0 used an isolated MySQL instance with 15 seeded items. Health, menu retrieval, invalid order rejection and successful checkout passed through Vite and Express. The serverless menu and order handlers also ran directly against the isolated instance. Each successful API path returned a distinct order number matching a committed row, subtotal and quantity.

The deployed homepage was checked at desktop and phone widths. Production database writes and live checkout were deliberately excluded.

## Historical checkpoint after Work Card 02

The remaining notes describe an earlier snapshot, before the menu and ordering work. They are retained as build history.

## Current phase

Work Card 02 — completed; Work Card 03 pending

## Current KDBM Lite stage

Build

## Project

Camilla Cafe

## Current work card

`work-cards/03-menu-api.md`

## Setup Gate

- Workspace opens the project folder: confirmed
- AI can read the KDBM Lite instructions: confirmed from the referenced starter-pack folder
- AI can create or update Markdown files: confirmed
- Terminal opens in the project folder: confirmed
- Browser is available for localhost testing: confirmed
- Node.js LTS: confirmed (`v22.23.2`)
- npm: confirmed (`12.0.2`)
- Git: confirmed (`git version 2.55.0.windows.5`)
- Git user name: confirmed (`Your Name`)
- Git user email: confirmed (`jimmywarnerx@gmail.com`)
- KrackedDevs account: confirmed
- GitHub account: confirmed
- Vercel account connected to GitHub: confirmed
- Fallback AI tool: Claude confirmed
- MySQL local availability: MySQL Server 26.7 is installed and running on port `3306`

## Completed work

- Setup Gate checklist completed and verified.
- Project Brief / Identity completed and updated after backend approval.
- Architecture completed and updated for Node.js, Express, and MySQL.
- Design completed with a specific premium-and-warm direction.
- Build Blueprint completed.
- Work Cards 01–08 generated.
- Work Card 01 completed: Vite/React foundation, app shell, design tokens, package scripts, and gitignore.
- Work Card 02 completed: MySQL user/database/schema/seed setup, Express foundation, safe health endpoint, and local environment configuration.

## Completed planning files

- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-blueprint.md`
- `build-status.md`
- `work-cards/00-setup-gate.md`
- `work-cards/01-project-skeleton.md`
- `work-cards/02-database-backend-foundation.md`
- `work-cards/03-menu-api.md`
- `work-cards/04-frontend-shell-content.md`
- `work-cards/05-menu-ui.md`
- `work-cards/06-cart-checkout-ui.md`
- `work-cards/07-order-api-submission.md`
- `work-cards/08-mobile-accessibility-proof.md`

## Decisions made

- Project name: Camilla Cafe
- Build shape: content-led site with a small backend
- Shape confirmation: confirmed
- Stack: Vite, React, plain CSS, Node.js, Express, MySQL
- Structure: Home → Menu → Order/Cart → About → Location/Contact
- Primary action: submit an order for physical-outlet payment
- Data: MySQL stores menu items and submitted orders
- Payment: pay at counter only; no real or simulated online payment
- Design inspiration: provided Corky's Cigar Co. DesignMD.ai design-system text, translated into an original cafe identity
- Visual mood: premium and warm
- Design rules: deep green, antique gold, cream/ivory surfaces, serif headings, readable sans-serif body, responsive cards, mobile-first ordering

## Blockers

None.

## Work Card 02 verification

- Supplied MySQL administrator access was verified privately.
- Dedicated `camilla_app` account and `camilla_cafe` database were created.
- Schema contains `menu_items` and `orders`.
- Seed data loaded 12 active menu items.
- Dedicated account can connect and read the expected tables.
- Express server starts on port `4000`.
- `GET /api/health` returns HTTP `200` with `database: "connected"`.
- `npm run build` passes.
- Local `.env` is Git-ignored.
- No `/api/menu` or `/api/orders` implementation was added.
