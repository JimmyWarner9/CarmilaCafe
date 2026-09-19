# Work Card 04 — Frontend Shell and Content Sections

## Goal

Build the responsive Camilla Cafe frontend shell and factual content sections before connecting menu data or checkout behavior.

## Inputs

- Work Card 01
- `project-brief.md`
- `design.md`
- `build-blueprint.md`

## Files likely touched

- `src/App.jsx`
- `src/main.jsx`
- `src/styles.css`
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/AboutSection.jsx`
- `src/components/LocationContactSection.jsx`
- `src/components/Footer.jsx`

## Instructions for the coding agent

- Implement the sticky header with Camilla Cafe branding and links to Home, Menu, Order/Cart, About, and Location/Contact.
- Add an accessible mobile menu button and dismissible navigation.
- Implement the Home hero with a short premium-and-warm welcome and prominent **Order now** CTA.
- Add lightweight Menu and Order/Cart section anchors/placeholders in the approved order.
- Implement the About section with honest cafe copy and no invented claims.
- Implement Location/Contact with sample location, hours, contact details, and a form that only shows a local confirmation.
- Implement the footer with a short brand line and section links.
- Apply the approved green/gold/cream/ivory/espresso design system and responsive layout rules.
- Ensure the contact form does not send data or call an API in this card.

## What not to do

- Do not connect `GET /api/menu` yet.
- Do not implement cart controls, order submission, or backend calls.
- Do not add payment controls or payment-success language.
- Do not add fake testimonials, fake stats, lorem ipsum, or copied reference-brand content.
- Do not make the mobile navigation inaccessible or difficult to close.

## Done when

- All five sections are visible in the approved order.
- Navigation links work on desktop and mobile.
- The first mobile screen shows the brand, welcome, and primary CTA.
- The contact form shows a local confirmation without sending data.
- The layout follows the premium-and-warm design direction.

## Verification steps

- Run the frontend development server.
- Visit Home, Menu, Order/Cart, About, and Location/Contact through navigation.
- Confirm the **Order now** CTA moves to the ordering section.
- Submit the contact form and confirm a local message such as “Message ready to send” appears.
- Test the mobile menu open/close behavior.
- Test at a narrow mobile width and confirm text, buttons, and cards are not cut off.
- Use keyboard navigation and confirm focus is visible.
- Design check: hero, section rhythm, cards, CTA style, mobile first-screen behavior, and accessibility follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- The frontend loads with all five section headings visible.
- Header links and the primary CTA work.
- The mobile menu opens and closes correctly.
- The contact form confirms locally without a network request.
- The page remains readable at phone width.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop if the section order changes, the contact form sends data, navigation is broken, or this card adds menu/cart/backend behavior. Update `build-status.md` with the result before stopping.

## Status

Not started
