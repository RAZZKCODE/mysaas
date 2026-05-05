# Reel Revenue Tracker SaaS

A full-stack revenue tracker for video reel work. The repo currently contains two frontend experiments plus a shared Express API:

- `frontend`: React + Vite dashboard that talks to the Express API.
- `backend`: Express API using Supabase Auth and a Supabase `entries` table.
- `next-saas-auth`: Next.js/Supabase auth dashboard prototype.

## Setup

### Supabase

Create a Supabase project with Auth enabled and an `entries` table containing the fields used by the API:

- `id`
- `user_id`
- `entry_date`
- `client_name`
- `source_url`
- `total_reels`
- `rate`
- `revenue`
- `payment_status`

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm start
```

Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `backend/.env`.

### React Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `frontend/.env`.

### Next Auth Prototype

```bash
cd next-saas-auth
npm install
npm run dev
```

Configure the Supabase environment values expected by that app in `next-saas-auth/.env.local`.

## Useful Checks

```bash
cd frontend && npm run lint
cd next-saas-auth && npm run lint
cd backend && npm run check
```
