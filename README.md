# Esraa Al-Noor Platform (Monorepo)

This repo contains:
- **apps/frontend**: Public website (students/visitors)
- **apps/admin**: Admin dashboard (manage courses, prices, content, media)
- **apps/backend**: API server (PostgreSQL + Prisma)

## Quick start (local)
1. Install Node.js LTS (18/20) and pnpm:
   - `npm i -g pnpm`

2. Copy env examples:
   - `cp apps/backend/.env.example apps/backend/.env`
   - `cp apps/frontend/.env.example apps/frontend/.env.local`
   - `cp apps/admin/.env.example apps/admin/.env.local`

3. Start Postgres + backend:
   - `docker compose up -d db`
   - `pnpm i`
   - `pnpm db:push`
   - `pnpm dev:backend`

4. Start frontend/admin:
   - `pnpm dev:frontend`
   - `pnpm dev:admin`

## Deploy (Linode)
See `docs/DEPLOY_LINODE.md`.

## Notes
- Media upload is prepared for **Cloudinary** (recommended). You can swap to Linode Object Storage later.
- Phone OTP login is designed for **Firebase Auth** in the Admin app (recommended for Iraq).
