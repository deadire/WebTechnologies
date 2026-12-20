# Server (Node.js + Express + MongoDB)

**Database:** MongoDB running on `localhost:27017`. The database `myshop` is created automatically, and the 8 products are added to the `products` collection the first time the server starts. Accounts go in `users` and orders in `orders`.

Default connection: `mongodb://localhost:27017/myshop`. To use something else (for example MongoDB Atlas), set the `MONGODB_URI` environment variable. `JWT_SECRET` sets the token secret.

Quick MongoDB with Docker:

    docker run -d --name myshop-db -p 27017:27017 mongo:7

**Run:**

    cd server
    npm install
    npm start

Then open http://localhost:3000. The server also serves the frontend from `../public`.

## API

| Method and path | Auth | Success | Errors |
|---|---|---|---|
| GET /api/products | no | 200 | |
| GET /api/products/:id | no | 200 | 400 bad id, 404 not found |
| POST /api/auth/register | no | 201 | 400 invalid input, 409 email taken |
| POST /api/auth/login | no | 200 + token | 400 missing fields, 401 wrong login |
| POST /api/orders | Bearer token | 201 | 400 bad cart, 401 not logged in |

Middleware: a request logger for `/api` and `requireAuth` (checks the JWT) on `POST /api/orders`. Passwords are hashed with bcrypt.
