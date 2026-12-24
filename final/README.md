# Lab Final - MyShop Online

**Name:** Rumaan Adeel
**Roll number:** FA24-BCS-098

## My personal numbers

- N = 98
- P = (98 mod 5) + 8 = **11** products in the database
- S = (98 mod 4) + 4 = **6** products per page
- L = (98 mod 6) + 2 = **4**, so stock below 4 (but above 0) shows "Low stock"

## How to run

MongoDB must be running. Copy `.env.example` to `.env` and set these values:

| Variable | Meaning |
|---|---|
| PORT | port of the server (3000 if not set) |
| MONGO_URI | MongoDB connection string |
| ADMIN_PASSWORD | password for the admin login |
| SESSION_SECRET | any long random text, used to sign the session cookie |

Then run:

    npm install
    npm run seed
    npm start

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin/login.

## Routes

| Route | What it does |
|---|---|
| GET / | home page with search (q), category, sort and page |
| GET /products/:id | product page, or a 404 page |
| GET /admin/login | admin login form |
| POST /admin/login | checks the password and starts the admin session |
| POST /admin/logout | destroys the session |
| GET /admin/products | table of all products |
| GET /admin/products/new | form to add a product |
| POST /admin/products | creates a product |
| GET /admin/products/:id/edit | form to edit a product |
| POST /admin/products/:id | updates a product |
| POST /admin/products/:id/delete | deletes a product |
| any other URL | 404 page |

All `/admin` routes except the login page use the `requireAdmin` middleware.

## Files changed

The baseline is my Assignment 2 (its pages are in the git history of `assignment-2/`).

- `index.html` became `views/index.ejs`: product cards come from a loop, with search form, page links and stock labels
- `product.html` became `views/product.ejs`: shows one product from the database
- `style.css` moved to `public/style.css`: added colours for the page links
- `README.md`: rewritten
- Removed: `screenshot.png` and the Assignment 2 PDF (still in `assignment-2/`)
- New: `app.js`, `db.js`, `seed.js`, `models/Product.js`, `routes/shop.js`, `routes/admin.js`
- New: `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/partials/admin-bar.ejs`
- New: `views/error.ejs`, `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs`
- New: `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, `FA24-BCS-098-final.pdf`

## AI tools used

Claude (Claude Code by Anthropic)
