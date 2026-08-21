# Portfolio Setup Guide — Muhammad Saqlain Atta

## Project Structure

```
mee/
├── frontend/               ← Deploy to Netlify
│   ├── index.html
│   ├── netlify.toml
│   ├── css/styles.css
│   ├── js/main.js
│   └── assets/
│       └── profile.png     ← PUT YOUR PHOTO HERE
│
├── backend/                ← Deploy to Vercel / Render
│   ├── server.js
│   ├── package.json
│   ├── vercel.json
│   ├── .env.example        ← copy to .env and fill values
│   └── src/
│       ├── app.js
│       ├── db/
│       │   ├── index.js
│       │   └── schema.sql
│       └── routes/
│           └── contact.js
│
├── .gitignore
└── SETUP.md
```

---

## Step 1 — Add Your Profile Photo

Copy your photo to:  `frontend/assets/profile.png`

(Any PNG/JPG works — the CSS crops it to a circle automatically.)

---

## Step 2 — Neon PostgreSQL

1. Go to https://console.neon.tech and create a free project
2. Open the **SQL Editor** and paste the contents of `backend/src/db/schema.sql` → Run it
3. Go to **Connection Details** → copy the **connection string**

---

## Step 3 — Backend Local Setup

```powershell
cd backend
copy .env.example .env        # then edit .env with your values
npm install
npm run dev                   # starts on http://localhost:4000
```

Test it:
```powershell
Invoke-WebRequest -Uri http://localhost:4000/health -Method GET
```

---

## Step 4 — Frontend Local Preview

Open `frontend/index.html` directly in your browser, **or** use VS Code Live Server
(right-click → Open with Live Server).

The contact form points to `http://localhost:4000/api/contact` when running locally.

---

## Step 5 — Deploy Backend to Vercel

```powershell
cd backend
npm install -g vercel         # one-time install
vercel login
vercel                        # follow prompts
```

Then in the Vercel dashboard → your project → **Settings → Environment Variables**, add:
| Key | Value |
|-----|-------|
| `DATABASE_URL` | your Neon connection string |
| `NODE_ENV` | `production` |
| `ALLOWED_ORIGINS` | `https://your-site.netlify.app` |
| `ADMIN_API_KEY` | a random secret string |

After setting env vars: `vercel --prod`

Your API will be live at: `https://saqlain-portfolio-api.vercel.app`

---

## Step 6 — Update Frontend API URL

In `frontend/js/main.js`, find this line inside `initContactForm()`:

```js
const res = await fetch('http://localhost:4000/api/contact', {
```

Replace with your Vercel backend URL:

```js
const res = await fetch('https://saqlain-portfolio-api.vercel.app/api/contact', {
```

---

## Step 7 — Deploy Frontend to Netlify

**Option A — Drag & Drop (easiest):**
1. Go to https://app.netlify.com
2. Drag the entire `frontend/` folder onto the deploy zone
3. Done — you get a live URL instantly

**Option B — CLI:**
```powershell
npm install -g netlify-cli
netlify login
cd frontend
netlify deploy --prod --dir .
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Three.js r128, Anime.js 3.2.1 |
| Animations | Particle field, typed text, scroll reveal, custom cursor, stat counters |
| Backend | Node.js 18+, Express 4, Helmet, CORS |
| Database | Neon PostgreSQL (serverless) via pg |
| Deployment | Netlify (frontend) + Vercel (backend) |

---

## Contact

Muhammad Saqlain Atta · saqlainatta9898@gmail.com · +92 319 6889575
