# STRYDE footwear storefront

A responsive storefront inspired by the supplied STRYDE homepage reference.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or run a local server from this folder:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

No build step or package installation is required.

## Working interactions
- Responsive desktop/mobile navigation
- Category filtering and product search
- Add-to-bag, quantity updates, remove items and subtotal
- Wishlist add/remove
- Cart and wishlist drawers
- Cart and wishlist persist in browser `localStorage`
- Newsletter form confirmation
- Toast messages and demo checkout action

## Important production notes
This is a functional front-end demo, not a connected commerce backend. Checkout is intentionally a demo message; no payment is taken and no order is submitted. Customer accounts, inventory, real order processing, tax/shipping calculations, email subscriptions, and payment processing require a backend and provider integrations (for example Shopify, WooCommerce, or a custom API).

Product photography is loaded from Unsplash URLs and Google Fonts are loaded online. Replace the demo products, prices, images, policies and contact details with your real store information before launch.


## Latest visual update
- Redesigned the homepage hero with a large editorial footwear image, clearer headline and two calls to action.
- Rebuilt the Minuwangoda and Hettipola store sections as responsive location cards with opening hours, contact links and map directions.
- Existing product filtering, cart, wishlist and other front-end interactions are retained.

## Before publishing
Please verify the store addresses, phone numbers, email addresses and opening hours with HiTec Shoes. The values currently shown are retained from the supplied website files and have not been independently verified. Product names, prices and checkout are still demo content.
