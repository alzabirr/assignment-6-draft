# DigiTools — Assignment 6 draft

This is a local concept draft for Programming Hero B13 Assignment 6. Third-party assignment notes and a student screenshot informed this approximation; neither is authoritative. The course's official brief and Figma remain unverified, so this project **does not claim to satisfy the assignment requirements**. Confirm the official materials and rubric before relying on this layout, content, or behavior.

## Draft includes

- Responsive DigiTools landing page with navigation, banner, illustrative stats, product marketplace, steps, pricing, purple call-to-action, and footer
- Six products loaded from `src/data/products.json`, each with `id`, `name`, `description`, `price`, `period`, `tag`, `tagType`, `features`, and `icon`
- Product/cart view toggle (products shown first), initially empty cart, add/remove actions, duplicate-add feedback, item count, and separate monthly/one-time subtotals
- React-Toastify notifications for add, duplicate add, remove, and demo checkout
- Proceed to Checkout clears the local cart only. There is no payment processing or external checkout.
- Skip link, semantic page regions, accessible view buttons, cart control labels, focus styles, and reduced-motion handling

## Unverified assumptions and placeholders

- The reported DigiTools marketplace direction, requested section order, and screenshot are third-party notes, not the official course specification.
- Product titles, summaries, feature lists, categories/tags, icon choices, periods, and listed amounts follow the reported example content. They are illustrative and are not confirmed offers.
- The 50K+, 200+, and 4.9/5 banner figures are unverified screenshot figures, explicitly marked as illustrative in the page.
- Free, Plus, and Pro plan names, prices, and benefits are draft placeholders and are not confirmed requirements.
- “DigiTools” is a working name; no official branding, logos, or source assets were provided.
- Cart checkout is a local demo that clears the cart and states that no payment was processed. It is not a purchase, subscription, or delivery flow.

Replace or remove assumptions after checking the authoritative assignment brief and Figma.

## Run locally

Requires Node.js and npm. From this directory:

```sh
npm install
npm run dev
```

For a production build:

```sh
npm run build
npm run preview
```

Dependencies were added to `package.json` only; no install or command was run while preparing this update. The app uses system fonts and local CSS artwork, with no remote assets.

## Still to verify

- Compare the page, interactions, and visual details with the official course brief, Figma, and evaluation rubric.
- Install dependencies and run the Vite build, then manually test mobile layouts, cart totals/removal/duplicate handling, toast announcements, and the checkout-clears-cart demo behavior.
- Confirm React-Toastify styling and keyboard/screen-reader behavior in the target browsers.
