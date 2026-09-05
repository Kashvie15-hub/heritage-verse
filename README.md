# Heritage Verse — MERN Edition

Your original `heritage-verse` project was a static site: one `index.html` +
`script.js`, with "accounts" and the journal stored in the browser's
`localStorage` (passwords included, in plain text). That's fine for a demo,
but it isn't a MERN app — GitHub Pages can't run a database or a server.

This version is real MERN:

| Layer | Tech | What it does |
|---|---|---|
| **M**ongoDB | Mongoose | Stores users (bcrypt-hashed passwords) and each user's journal (favorites / plans / visited) |
| **E**xpress | Node | REST API: `/api/auth/*`, `/api/journal/*` |
| **R**eact | Vite | Recreates the original UI (login/register, gallery, Wikipedia search, journal) as components calling the API |
| **N**ode | — | Runs the Express server |

## What actually changed

- Passwords are now hashed with `bcrypt` server-side — never stored or sent in plain text.
- Login/registration hit real API endpoints and return a JWT, instead of reading/writing `localStorage`.
- The journal (favorites/plans/visited) lives in MongoDB per-user, not in the browser — it now persists across devices and survives clearing browser data.
- The 7 Wonders gallery and Wikipedia search work the same as before, just as React components.

## Project structure

```
heritage-verse-mern/
├── backend/           Express API + MongoDB models
│   ├── server.js
│   ├── config/db.js
│   ├── models/User.js
│   ├── middleware/auth.js
│   └── routes/{auth,journal}.js
└── frontend/          React (Vite) app
    └── src/
        ├── App.jsx
        ├── api.js
        └── components/
```

## Running it locally

**1. MongoDB** — either install locally or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and grab its connection string.

**2. Backend**
```bash
cd backend
cp .env.example .env      # then edit MONGO_URI and JWT_SECRET
npm install
npm run dev                # http://localhost:5000
```

**3. Frontend** (in a new terminal)
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173, register a new account, and it'll be a real user in your MongoDB database.

## Deploying it (so it's live, not just local)

GitHub Pages still can't run this — it only hosts static files. To get it live you'd deploy the two parts separately:
- **Backend** → Render, Railway, or Fly.io (set `MONGO_URI`/`JWT_SECRET` as environment variables there)
- **Database** → MongoDB Atlas (free tier is enough)
- **Frontend** → Vercel, Netlify, or GitHub Pages — set `VITE_API_URL` to your deployed backend's URL

## Talking about this in an interview

Worth mentioning explicitly what changed and why: moving auth off `localStorage` and onto a hashed-password + JWT flow, and moving the journal into a real database so it's actually per-user and persistent. That's the kind of before/after that shows you understand *why* a stack is structured the way it is, not just how to wire up the pieces.
