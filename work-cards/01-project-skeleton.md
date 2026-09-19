# Work Card 01 — Project Skeleton

## Goal

Create the Vite/React project foundation and design-token base for Camilla Cafe without implementing the full ordering product.

## Inputs

- `project-brief.md`
- `architecture.md`
- `design.md`
- `build-blueprint.md`
- Existing `index.html`, `styles.css`, and `script.js` as legacy/static context

## Files likely touched

- `package.json`
- `vite.config.js`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles.css`
- `.gitignore`

## Instructions for the coding agent

- Create a Vite React entry point and a minimal app shell.
- Add npm scripts for frontend development and production build.
- Add the approved section order as lightweight placeholders: Home, Menu, Order/Cart, About, Location/Contact.
- Add the Camilla Cafe brand name and one primary **Order now** call to action in the shell.
- Add CSS custom properties for the approved deep green, heritage green, antique gold, bronze, cream, ivory, espresso, charcoal, and white palette.
- Add base typography and spacing tokens from `design.md`.
- Add a `.gitignore` that excludes `node_modules`, `dist`, `.env`, and local environment files.
- Preserve the existing legacy/static files or clearly document the migration boundary; do not silently delete them.
- Do not add backend, database, API, cart logic, or checkout behavior in this card.

## What not to do

- Do not implement the full menu, cart, order submission, or backend.
- Do not add payment language or payment controls.
- Do not add authentication, admin features, or native-app code.
- Do not copy the reference brand's logo, imagery, claims, or content.
- Do not add lorem ipsum, fake testimonials, or fake statistics.

## Done when

- The Vite/React shell starts successfully.
- The app shell shows the Camilla Cafe identity, section order, and primary order CTA.
- Base design tokens are present.
- Legacy files are preserved or their migration is explicitly documented.
- No backend or ordering behavior has been added.

## Verification steps

- Run `npm install` only if the package manifest requires it.
- Run `npm run dev` and confirm the frontend starts without errors.
- Open the localhost preview and confirm the app shell, Camilla Cafe name, section placeholders, and **Order now** CTA are visible.
- Check the browser console for runtime errors.
- Confirm the project has no `.env` file containing secrets.
- Design check: the shell follows `design.md` mood, spacing, CTA style, typography, and mobile-first rules.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` starts and the app shell/header loads.
- The first screen shows Camilla Cafe and the primary **Order now** action.
- The page is readable at a narrow mobile width with no horizontal scrolling.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if the frontend cannot start, the legacy files are unexpectedly overwritten, or this card begins implementing menu/cart/backend behavior. Update `build-status.md` with the result before stopping.

## Status

Completed
