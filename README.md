# Startify Enterprise Website

Conversion-focused Brand Experience Studio website for Dubai/UAE built with Next.js, Prisma, and PostgreSQL-ready infrastructure.

## Tech Stack

- Next.js (App Router, TypeScript, Tailwind)
- Prisma ORM (`postgresql` datasource)
- React Hook Form + Zod validation
- Nodemailer (SMTP notifications)
- GitHub Actions CI
- Deployment targets: Vercel (web) + Railway (PostgreSQL)

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Generate Prisma client:

```bash
npm run prisma:generate
```

4. (Optional) Push schema to your PostgreSQL database:

```bash
npm run prisma:push
```

5. Start development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Lead Storage Behavior

- Primary: PostgreSQL via Prisma (`DATABASE_URL` configured).
- Fallback: local file storage at `.data/leads.json` if DB is unavailable.

This ensures contact form submissions still work during local setup.

## Admin Lead Viewer

- Route: `/admin/leads`
- If `ADMIN_READ_TOKEN` is set, access with:
  - `/admin/leads?token=your-token`

## Deployment

### Vercel

- Import GitHub repo into Vercel.
- Set env vars from `.env.example` in Vercel project settings.
- Use default build command: `npm run build`.

### Railway

- Provision PostgreSQL service.
- Copy the connection string to `DATABASE_URL` in Vercel and local `.env.local`.
- Run `npm run prisma:push` against that database once schema is ready.

## CI

GitHub Actions workflow (`.github/workflows/ci.yml`) runs:

1. `npm ci`
2. `npm run prisma:generate`
3. `npm run lint`
4. `npm run build`

## Automated Deployments

Two deployment workflows are included:

- `.github/workflows/deploy-vercel.yml`
- `.github/workflows/deploy-railway.yml`

Both run on:

- Push to `main` / `master`
- Daily schedule
- Manual trigger (`workflow_dispatch`)

Set these GitHub repository secrets before enabling deploys:

### Vercel Secrets

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Railway Secrets

- `RAILWAY_TOKEN`
- `RAILWAY_PROJECT_ID`
- `RAILWAY_ENVIRONMENT_ID`
- `RAILWAY_SERVICE_NAME`
