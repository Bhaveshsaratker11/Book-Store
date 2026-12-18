backend part

## How login works (simple explanation)

1. **Signup** - the frontend sends name, email and password to `POST /auth/signup`. The backend hashes the password with `bcryptjs` (we never store the real password), saves the user in MongoDB, and sends back a **JWT token**.
2. **Login** - `POST /auth/login` finds the user by email, uses `bcrypt.compare` to check the password, and sends back a token.
3. **The token** - the frontend saves it in `localStorage` (`src/auth.js`). It is like a pass that proves "this user is logged in".
4. **Protected pages** - `<Private>` in the frontend checks if a token exists. If not, it redirects to `/login`.
5. **Protected API** - every book request sends `Authorization: Bearer <token>`. The `protect` middleware in the backend (`middleware/auth.js`) verifies it with `jwt.verify`. Bad or missing token = `401`.
6. **Logout** - just removes the token from `localStorage`.

## Where things are

Backend: `model/userModel.js` (user schema), `routes/authRoute.js` (signup + login), `middleware/auth.js` (token check), `server.js` (connects it all: `app.use("/books", protect, router)`).

Frontend: `pages/Login.jsx`, `pages/Signup.jsx`, `auth.js` (token helpers), `Components/Private.jsx` (route guard), `Components/Shelf.jsx` (animated bookshelf).

## Animations (all in `src/index.css` + Tailwind classes)

- `rise` - books on the login shelf slide up one after another.
- `fade-in` - pages and book cards fade in (cards use a small delay each).
- `pop` - the modal and forms pop open.
- Tailwind `transition` + `hover:` - book covers lift on hover, buttons shrink slightly when clicked.

## Setup

Run `npm install` in both `backend/` and `frontend/`. Put a `JWT_SECRET=anyLongRandomText` line in `backend/config/config.env`.

