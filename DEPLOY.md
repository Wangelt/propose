# Deploying to Vercel (fix the 500 on submit)

SQLite files (`file:./dev.db`) **do not work** on Vercel serverless.
That’s why `saveDatePlan` returned **500** in production.

## Quick fix already in code

If the DB write fails, the app still returns a ticket id so she can finish and download her love token.
To **actually save** submissions (and use `/inbox`), connect Turso:

## Setup Turso (free, SQLite-compatible)

1. Install CLI & sign in: https://docs.turso.tech/cli/installation
2. Create a DB:

```bash
turso db create date-proposal
turso db show date-proposal --url
turso db tokens create date-proposal
```

3. Push schema to Turso (from `my-app`):

```bash
# temporarily point DATABASE_URL at Turso for the push
$env:DATABASE_URL="libsql://YOUR-DB.turso.io?authToken=YOUR_TOKEN"
npx prisma db push
```

4. In **Vercel → Project → Settings → Environment Variables** add:

| Name | Value |
|------|--------|
| `TURSO_DATABASE_URL` | `libsql://YOUR-DB.turso.io` |
| `TURSO_AUTH_TOKEN` | your token |
| `DATABASE_URL` | `file:./dev.db` (placeholder so Prisma generate is happy) |
| `INBOX_PASSWORD` | your secret |

5. Redeploy.

Locally you can keep using `DATABASE_URL="file:./dev.db"` — Turso is only used when `TURSO_DATABASE_URL` is set.
