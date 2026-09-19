# Design Direction

## Design Inspiration URL

No URL was supplied. The learner provided the DesignMD.ai design-system text for **Corky's Cigar Co.** as the reference. Camilla Cafe will translate the visual language into an original cafe identity; it will not copy the reference brand, logo, content, claims, photography, or private identity.

## What We Borrow

- Deep green, antique gold, bronze, cream, ivory, and espresso color mood.
- Premium serif headings paired with a readable modern sans-serif body.
- Generous section spacing and calm visual rhythm.
- Rounded cards with subtle lift, soft shadows, and warm gold accents.
- Sticky navigation and a strong first-screen call to action.
- Product/menu grid with clear category separation.
- Warm, confident, welcoming voice and refined micro-interactions.
- Fade-up motion used sparingly and reduced when the user prefers reduced motion.

## What We Do Not Copy

- Corky's Cigar Co. name, logo, cigar imagery, testimonials, membership content, event copy, or brand claims.
- Exact page composition, photography, icons, or proprietary visual assets.
- Dark lounge imagery that conflicts with a campus cafe and food-ordering experience.
- Any suggestion that Camilla Cafe is a cigar lounge or luxury membership business.

## Visual Mood

**Premium and warm.** Camilla Cafe should feel like a polished campus cafe with heritage, hospitality, and care. The experience should be inviting rather than formal or intimidating: warm cream surfaces, deep green structure, gold accents, and espresso-brown details.

## Layout Rules

- Use a sticky header with the Camilla Cafe wordmark on the left and section navigation on the right.
- Use this section order: Home, Menu, Order/Cart, About, Location/Contact.
- Make the Home hero a full, focused first screen with a short welcome, one primary CTA, and a supporting secondary link.
- Use a generous but not excessive section rhythm: approximately 80–120px between major sections on desktop and 56–80px on mobile.
- Use a two-column hero on wide screens and a single-column stack on mobile.
- Use a responsive menu grid: one column on small phones, two columns on tablets, and three columns on desktop when space allows.
- Keep the Order/Cart panel visually distinct from the menu so the primary action remains obvious.
- Use cards for menu items, order lines, cafe information, and contact details.
- Keep the About section calm and editorial, with a large heading and short paragraphs.
- Keep Location/Contact practical and easy to scan on a phone.

## Color / Contrast Rules

- Primary dark green: `#112A15` for headers, navigation, and dark sections.
- Heritage green: `#1D3B24` for secondary backgrounds and depth.
- Antique gold: `#C9A227` for primary buttons, key accents, and focus-visible treatment.
- Rich bronze: `#A56A2A` for hover states and secondary emphasis.
- Cream: `#F6F1E7` for light sections.
- Ivory: `#FFFDF8` for cards and form surfaces.
- Espresso: `#2B1A12` for footer, overlays, and strong text accents.
- Charcoal: `#1C1C1C` for body text.
- Maintain WCAG AA contrast for text and controls; do not place gold text on cream without checking contrast.
- Use white text on dark green/espresso surfaces and charcoal text on cream/ivory surfaces.

## Typography Feel

- Headings: Playfair Display, with Cinzel or Cormorant Garamond as an approved fallback for a refined cafe feel.
- Body: Montserrat or Inter for clear ordering, prices, and form labels.
- Use a script accent only for a small decorative wordmark or label, never for essential instructions.
- Minimum body text size: 16px.
- Use clear hierarchy: large hero heading, medium section headings, compact card titles, and readable prices.

## Component Style

- Buttons: 8px radius, gold primary fill with dark-green text, bronze hover, and visible keyboard focus.
- Secondary buttons: transparent with a 2px gold border, filling gold on hover.
- Cards: 16px radius, ivory background, subtle border, soft shadow, and a small lift on hover.
- Images/visual panels: 20px radius where used; use original cafe/food illustrations or neutral CSS visuals rather than reference-brand assets.
- Category tabs: pill-shaped, touch-friendly, with a selected green/gold state.
- Menu cards: category label, item name, short description, price, and add control.
- Order lines: item name, quantity controls, line total, and remove affordance.
- Forms: ivory fields, charcoal labels, green focus ring, and clear success/error messages.
- Footer: espresso background with a short brand line and section links.

## Mobile Rules

- Design mobile first.
- First mobile screen shows the Camilla Cafe name, a short premium/warm welcome, and a prominent **Order now** CTA without requiring horizontal scrolling.
- Header navigation collapses into a clear menu button; the open menu must be easy to dismiss.
- Stack hero copy before the visual panel.
- Use a single-column menu and order list.
- Keep tap targets at least 44px high and avoid cramped quantity controls.
- Make the cart/order summary reachable from a persistent, unobtrusive mobile action.
- Keep checkout fields in one column and place the primary submit button within easy thumb reach.
- Avoid parallax or heavy animation on small screens; use simple fade/translate transitions only.
- Ensure long item names, descriptions, and order numbers wrap safely.

## Accessibility Basics

- Use semantic landmarks, headings, labels, and buttons.
- Provide visible keyboard focus on links, tabs, buttons, and form fields.
- Ensure menu category controls expose selected state to assistive technology.
- Provide descriptive alt text for any meaningful image; decorative visuals should be hidden from assistive technology.
- Maintain at least WCAG AA contrast.
- Do not communicate status through color alone; pair color with text or icons.
- Support `prefers-reduced-motion`.
- Make the simulated/demo nature of the ordering flow clear in visible copy.
- Ensure the order confirmation is announced through an accessible live region.

## Anti-Slop Rules

- No fake logos.
- No fake testimonials.
- No fake statistics unless clearly marked as sample data.
- No “lorem ipsum” in the final proof.
- One clear primary action: **Order now / Submit order**.
- Readable at phone width with no horizontal scrolling.
- No copied reference-brand text, imagery, or identity.
- No real payment language or fake payment-success claim.
- No decorative motion that blocks ordering or distracts from the cart.
- No unexplained empty states; show a helpful cart-empty message and a return-to-menu action.

## Design Verification Checklist

- [ ] First mobile screen clearly shows Camilla Cafe and the primary order action.
- [ ] Navigation works on desktop and mobile.
- [ ] Menu categories are obvious and filter correctly.
- [ ] Menu cards are readable and consistent.
- [ ] Order/Cart is visually distinct and easy to reach.
- [ ] Quantity and remove controls are touch-friendly.
- [ ] Checkout clearly says payment happens at the physical counter.
- [ ] Demo/sample labeling is visible where needed.
- [ ] Color contrast passes for text and controls.
- [ ] Keyboard focus is visible.
- [ ] Reduced-motion preference is respected.
- [ ] No reference-brand assets or copied identity are used.
- [ ] No lorem ipsum, fake testimonials, or fake stats remain.
