# Assignment 3 – Making It Interactive

Same reference site as Assignment 2.

## Run
`fetch()` does not work on `file://`, so serve the folder, e.g. `python -m http.server` or VS Code Live Server, then open `index.html`.

## Files
- `products.json` – product data
- `script.js` – shared cart logic and header cart count (all pages)
- `shop.js` – loads `products.json` with fetch and renders the product grid (index)
- `cart-page.js` – cart page: quantity change, remove, running total (`cart.html`)
- `checkout.js` – regex form validation (`checkout.html`)
